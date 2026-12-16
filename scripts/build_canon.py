#!/usr/bin/env python3
"""Validate the canon and regenerate the rendered canon pages.

Usage:
    python scripts/build_canon.py          # validate and write the pages
    python scripts/build_canon.py --check  # validate, fail if a page is stale

Checks:
  - every entry has the required fields, a known tier and known tags
  - ids are unique and well formed; texts are unique
  - every source has an https URL
  - tier S sources come from xQc's own account or his chat archive bot
  - every inline quote in the docs, written as `text` [XQC-0000], is an
    exact substring of that canon entry (verbatim, enforced)
  - clean edition: no profanity anywhere in the repo's text files,
    censored forms included
  - the skill loads on every supported platform: valid frontmatter within
    the strictest platform's limits, and a page for every platform
  - the pack (scripts/pack.py): every skill in skills/ has the same shape,
    the principle skills match principles.md, and the skill tables in the
    README and in swarm-help match the skills
"""

from __future__ import annotations

import argparse
import codecs
import re
import sys
from collections import defaultdict
from pathlib import Path

import yaml

import pack

ROOT = Path(__file__).resolve().parent.parent
CANON = ROOT / "canon" / "canon.yaml"
UNVERIFIED = ROOT / "canon" / "unverified.yaml"
OUT = ROOT / "canon" / "CANON.md"
# The skill folder carries its own copy so it works when installed alone.
SKILL_COPY = ROOT / "skills" / "swarm-harness" / "references" / "canon.md"
OUTPUTS = (OUT, SKILL_COPY)
TEXT_SUFFIXES = {".md", ".yaml", ".yml", ".py", ".txt", ".svg", ".html", ".css", ".js", ".cjs", ".json",
                 ".sh", ".toml"}

SKILL_DIR = ROOT / "skills" / "swarm-harness"
PLATFORMS = ("claude-code", "codex", "antigravity", "grok-build", "other")
SKILL_NAME = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
NAME_MAX = 64
# Strictest description limit among the supported platforms.
DESCRIPTION_MAX = 1024

CANON_TIERS = {"S", "A", "B"}
UNVERIFIED_TIERS = {"C"}
TIER_NAMES = {
    "S": "Scripture - his own written words",
    "A": "Attested - spoken on stream, transcribed in a post carrying the clip",
    "B": "Recap - spoken on stream, transcribed in a text recap",
    "C": "Reported - secondary source only",
}
S_TIER_PREFIXES = (
    "https://x.com/xQc/status/",
    "https://x.com/xQcChatMessages/status/",
)
KNOWN_TAGS = {
    "benediction", "blind-test", "budget", "conductor", "division-of-labor",
    "doctrine", "effort", "escalate", "halt", "handoff", "isolation",
    "launch", "lexicon", "loyalty", "max-width", "offload", "onboarding",
    "pivot", "proof", "proxy", "research-verdict", "resources",
    "platform", "responsiveness", "restart", "routing", "scale-down",
    "spells", "spend", "swarm",
}
CANON_FIELDS = {"id", "tier", "text", "medium", "addressed_to", "posted_utc",
                "context", "tags", "sources"}
UNVERIFIED_FIELDS = {"id", "tier", "text", "context", "tags", "sources",
                     "promote_when"}
CANON_ID = re.compile(r"^XQC-\d{4}$")
UNVERIFIED_ID = re.compile(r"^U-\d{4}$")
UTC = re.compile(r"^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$")
INLINE_QUOTE = re.compile(r"`([^`\n]+)` \[(XQC-\d{4})\]")

# Profanity list, stored rot13 so this file itself stays clean.
_ROT13_STEMS = ["shpx", "fuvg", "ovgpu", "nffubyr", "onfgneq", "zbgureshpxre"]
_ROT13_WORDS = ["phag", "qnza", "qnzarq", "qvpx", "cvff", "pencc", "penc",
                "fuvggl", "jgs", "fgsh", "ozs"]
PROFANITY = [
    re.compile("|".join(codecs.decode(w, "rot13") for w in _ROT13_STEMS),
               re.IGNORECASE),
    re.compile(r"\b(?:" + "|".join(codecs.decode(w, "rot13") for w in _ROT13_WORDS)
               + r")\b", re.IGNORECASE),
    # Censored forms: a letter followed by 3+ asterisks, or asterisks inside
    # a word.
    re.compile(r"\b[A-Za-z]\*{3,}"),
    re.compile(r"\b[A-Za-z]+\*+[A-Za-z]+"),
]

TAG_SECTIONS = [
    ("Swarm orders", {"swarm", "max-width", "scale-down", "halt"}),
    ("Proof, tests and verdicts", {"proof", "blind-test", "research-verdict"}),
    ("Handoff, onboarding and routing",
     {"handoff", "onboarding", "lexicon", "routing", "escalate"}),
    ("Machines and load", {"resources", "offload", "isolation"}),
    ("Tokens and spend", {"budget", "spend", "effort"}),
    ("Spells and proxies", {"spells", "proxy"}),
    ("Loyalty and the conductor",
     {"loyalty", "conductor", "launch", "responsiveness"}),
    ("Halls and platforms", {"platform"}),
    ("Benediction", {"benediction"}),
]


def load(path: Path) -> dict:
    with path.open(encoding="utf-8") as fh:
        return yaml.safe_load(fh) or {}


def text_files():
    for path in sorted(ROOT.rglob("*")):
        if ".git" in path.parts or "node_modules" in path.parts or not path.is_file():
            continue
        if path.suffix in TEXT_SUFFIXES or path.name in {"LICENSE"}:
            yield path


def validate_entries(entries, *, fields, tiers, id_re, label, errors):
    seen_ids, seen_texts = set(), set()
    for i, e in enumerate(entries):
        where = f"{label}[{i}] {e.get('id', '?')}"
        missing = fields - set(e)
        if missing:
            errors.append(f"{where}: missing fields {sorted(missing)}")
            continue
        if not id_re.match(e["id"]):
            errors.append(f"{where}: bad id format")
        if e["id"] in seen_ids:
            errors.append(f"{where}: duplicate id")
        seen_ids.add(e["id"])
        if e["tier"] not in tiers:
            errors.append(f"{where}: tier {e['tier']!r} not allowed here")
        text = e["text"]
        if not isinstance(text, str) or not text.strip():
            errors.append(f"{where}: empty text")
        elif text in seen_texts:
            errors.append(f"{where}: duplicate text")
        seen_texts.add(text)
        unknown = set(e["tags"]) - KNOWN_TAGS
        if unknown:
            errors.append(f"{where}: unknown tags {sorted(unknown)}")
        if not e["sources"]:
            errors.append(f"{where}: no sources")
        for s in e["sources"]:
            url = s.get("url", "")
            if not url.startswith("https://"):
                errors.append(f"{where}: source url must be https: {url!r}")
        if "posted_utc" in fields and not UTC.match(str(e["posted_utc"])):
            errors.append(f"{where}: posted_utc must look like 2026-12-11T10:45:23Z")
        if e["tier"] == "S" and not any(
            s["url"].startswith(S_TIER_PREFIXES) for s in e["sources"]
        ):
            errors.append(f"{where}: tier S needs a source on @xQc or @xQcChatMessages")


def fold(text: str) -> str:
    """What normalization may change: letter case and apostrophes."""
    return re.sub(r"['\u2019]", "", text).lower()


def check_normalized(entries, errors):
    """A normalized verse differs from one of its variants only in case and
    apostrophes, and only spoken lines may be normalized."""
    for e in entries:
        if not e.get("normalized"):
            continue
        where = f"canon {e['id']}"
        if e.get("medium") != "stream-voice":
            errors.append(f"{where}: only spoken lines may be normalized")
        if not any(fold(v.get("text", "")) == fold(e["text"])
                   for v in e.get("variants", [])):
            errors.append(f"{where}: normalized text must match a variant "
                          "except for case and apostrophes")


def check_inline_quotes(canon_by_id, errors):
    for path in text_files():
        if path.suffix != ".md":
            continue
        for lineno, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            for quote, qid in INLINE_QUOTE.findall(line):
                if qid == "XQC-0000":  # placeholder used in format examples
                    continue
                rel = path.relative_to(ROOT)
                entry = canon_by_id.get(qid)
                if entry is None:
                    errors.append(f"{rel}:{lineno}: {qid} is not in the canon")
                elif quote not in entry["text"]:
                    errors.append(
                        f"{rel}:{lineno}: quote is not verbatim from {qid}: {quote!r}"
                    )


def check_clean(errors, extra_texts=()):
    """Fail on profanity in any text file or in text about to be written."""
    for path in text_files():
        rel = path.relative_to(ROOT)
        for lineno, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            for pattern in PROFANITY:
                if pattern.search(line):
                    errors.append(f"{rel}:{lineno}: profanity is not allowed in the clean edition")
                    break
    for label, text in extra_texts:
        if any(p.search(text) for p in PROFANITY):
            errors.append(f"{label}: profanity is not allowed in the clean edition")


def check_skill(errors):
    """The skill must load unchanged on every supported platform."""
    skill = SKILL_DIR / "SKILL.md"
    text = skill.read_text(encoding="utf-8")
    match = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not match:
        errors.append("SKILL.md: missing YAML frontmatter")
        return
    try:
        meta = yaml.safe_load(match.group(1)) or {}
    except yaml.YAMLError as exc:
        errors.append(f"SKILL.md: frontmatter is not valid YAML: {exc}")
        return
    name, desc = str(meta.get("name", "")), str(meta.get("description", ""))
    if not SKILL_NAME.match(name) or len(name) > NAME_MAX or name != SKILL_DIR.name:
        errors.append(f"SKILL.md: name {name!r} must be lowercase-hyphenated, at most "
                      f"{NAME_MAX} characters, and match the folder name")
    if not desc.strip() or len(desc) > DESCRIPTION_MAX:
        errors.append(f"SKILL.md: description must be 1 to {DESCRIPTION_MAX} characters "
                      f"(now {len(desc)})")
    for platform in PLATFORMS:
        page = SKILL_DIR / "references" / "platforms" / f"{platform}.md"
        if not page.exists():
            errors.append(f"missing platform page: {page.relative_to(ROOT)}")
        elif f"{platform}.md" not in text:
            errors.append(f"SKILL.md does not point to references/platforms/{platform}.md")


def md_escape(text: str) -> str:
    return text.replace("|", "\\|")


def sources_md(sources) -> str:
    return " ".join(f"[{s['kind']}]({s['url']})" for s in sources)


def render(canon_entries, unverified_doc) -> str:
    tiers = defaultdict(int)
    for e in canon_entries:
        tiers[e["tier"]] += 1
    excerpts = sum(1 for e in canon_entries if e.get("excerpt"))
    lines = [
        "# The Canon",
        "",
        "<!-- Generated by scripts/build_canon.py from canon/canon.yaml. Do not edit by hand. -->",
        "",
        "Verbatim words of xQc from the December 2026 swarm streams, copied exactly "
        "as the source prints them. Clean edition: lines with profanity are left out, "
        "never censored or reworded. Verses marked (excerpt) are an exact, contiguous "
        "part of a longer line.",
        "",
        f"**{len(canon_entries)} verses** - "
        + ", ".join(f"{tiers[t]} tier {t}" for t in ("S", "A", "B"))
        + f" ({excerpts} excerpts)",
        "",
        "| Tier | Meaning |",
        "| --- | --- |",
    ]
    for t in ("S", "A", "B", "C"):
        lines.append(f"| {t} | {TIER_NAMES[t]} |")
    lines.append("")

    placed = set()
    groups = [(title, [e for e in canon_entries if tags & set(e["tags"])])
              for title, tags in TAG_SECTIONS]
    groups.append(("Other verses", list(canon_entries)))
    for title, members in groups:
        group = [e for e in members if e["id"] not in placed]
        if not group:
            continue
        lines += [f"## {title}", "", "| Id | Tier | Verse | To | Context | Source |",
                  "| --- | --- | --- | --- | --- | --- |"]
        for e in group:
            placed.add(e["id"])
            verse = md_escape(e["text"]) + (" (excerpt)" if e.get("excerpt") else "")
            lines.append(
                f"| {e['id']} | {e['tier']} | {verse} | {e['addressed_to']} | "
                f"{md_escape(e['context'])} | {sources_md(e['sources'])} |"
            )
        lines.append("")

    lines += [
        "## Waiting room (not canon)",
        "",
        "Attributed to him but not yet tied to his post or a clip. "
        "Never quote these as his words.",
        "",
        "| Id | Line | Why not canon | Sources |",
        "| --- | --- | --- | --- |",
    ]
    for e in unverified_doc.get("entries", []):
        lines.append(
            f"| {e['id']} | {md_escape(e['text'])} | {md_escape(e['context'])} | "
            f"{sources_md(e['sources'])} |"
        )
    lines += [
        "",
        "## Misattributed (not his words)",
        "",
        "| Line | Truth |",
        "| --- | --- |",
    ]
    for m in unverified_doc.get("misattributed", []):
        lines.append(f"| {md_escape(m['text'])} | {md_escape(m['truth'])} |")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true",
                        help="fail if a generated page is out of date")
    args = parser.parse_args()

    errors: list[str] = []
    canon_doc = load(CANON)
    unverified_doc = load(UNVERIFIED)
    canon_entries = canon_doc.get("entries", [])
    validate_entries(canon_entries, fields=CANON_FIELDS, tiers=CANON_TIERS,
                     id_re=CANON_ID, label="canon", errors=errors)
    check_normalized(canon_entries, errors)
    validate_entries(unverified_doc.get("entries", []), fields=UNVERIFIED_FIELDS,
                     tiers=UNVERIFIED_TIERS, id_re=UNVERIFIED_ID,
                     label="unverified", errors=errors)

    canon_texts = {e["text"] for e in canon_entries}
    for e in unverified_doc.get("entries", []):
        if e.get("text") in canon_texts:
            errors.append(f"unverified {e['id']}: already in canon, remove it here")

    canon_by_id = {e["id"]: e for e in canon_entries if "id" in e}
    check_inline_quotes(canon_by_id, errors)
    check_skill(errors)
    pack_files = pack.generate(errors)
    n_skills = pack.check_pack(pack_files, errors)

    rendered = render(canon_entries, unverified_doc) if not errors else ""
    check_clean(errors, [("rendered canon", rendered)]
                + [(str(p.relative_to(ROOT)), t) for p, t in pack_files.items()])

    if errors:
        for err in errors:
            print(f"ERROR {err}", file=sys.stderr)
        return 1

    if args.check:
        wanted = {o: rendered for o in OUTPUTS} | pack_files
        stale = [o for o, text in wanted.items()
                 if not o.exists() or o.read_text(encoding="utf-8") != text]
        if stale:
            for o in stale:
                print(f"ERROR {o.relative_to(ROOT)} is stale: run python scripts/build_canon.py",
                      file=sys.stderr)
            return 1
        print(f"ok: {len(canon_entries)} canon verses, {n_skills} skills, clean, "
              "generated pages up to date")
        return 0

    for o in OUTPUTS:
        o.write_text(rendered, encoding="utf-8")
        print(f"wrote {o.relative_to(ROOT)}")
    changed = 0
    for path, text in pack_files.items():
        if not path.exists() or path.read_text(encoding="utf-8") != text:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(text, encoding="utf-8")
            changed += 1
    print(f"wrote {changed} pack files")
    print(f"ok: {len(canon_entries)} canon verses, {n_skills} skills, clean")
    return 0


if __name__ == "__main__":
    sys.exit(main())
