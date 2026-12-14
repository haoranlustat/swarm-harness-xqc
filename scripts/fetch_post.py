#!/usr/bin/env python3
"""Print the exact text of X posts, for adding or checking canon entries.

Usage:
    python scripts/fetch_post.py https://x.com/xQc/status/2131339558121877607 [...]

Uses the public FxTwitter API (api.fxtwitter.com). For each post it prints
the author, the UTC time in canon format, whether a video is attached (which
decides tier A vs B), the post text and any quoted post.
Copy `text` into canon.yaml character for character. If the line contains
profanity, leave it out or keep only a clean, contiguous excerpt.
"""

from __future__ import annotations

import json
import re
import sys
import urllib.request
from datetime import datetime, timezone

STATUS = re.compile(r"(?:x|twitter)\.com/([^/]+)/status/(\d+)")


def fetch(post_id: str) -> dict:
    req = urllib.request.Request(
        f"https://api.fxtwitter.com/status/{post_id}",
        headers={"User-Agent": "canon-checker/1.0"},
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.load(resp)["tweet"]


def utc(created_at: str) -> str:
    dt = datetime.strptime(created_at, "%a %b %d %H:%M:%S %z %Y")
    return dt.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def main(urls: list[str]) -> int:
    if not urls:
        print(__doc__)
        return 2
    status = 0
    for url in urls:
        m = STATUS.search(url)
        if not m:
            print(f"skip (not a post url): {url}", file=sys.stderr)
            status = 1
            continue
        try:
            t = fetch(m.group(2))
        except Exception as exc:  # network or API error
            print(f"error {url}: {exc}", file=sys.stderr)
            status = 1
            continue
        media = [x.get("type") for x in ((t.get("media") or {}).get("all") or [])]
        print("=" * 72)
        print(f"url:        {t['url']}")
        print(f"author:     @{t['author']['screen_name']} ({t['author']['name']})")
        print(f"posted_utc: {utc(t['created_at'])}")
        print(f"media:      {media or 'none'}  -> {'clip attached' if 'video' in media else 'no clip'}")
        print("text:")
        print(t["text"])
        quote = t.get("quote")
        if quote:
            print(f"quoted post: {quote['url']}")
            print(quote["text"])
    return status


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
