# Agents

This repo is a pack of agent skills in `skills/`, one folder each:

- `swarm-harness/`: the main skill. It runs the whole loop (The Conductor's
  Method) and holds the references: one page per platform in
  `references/platforms/`, the full principles, the lexicon, the protocol
  and a copy of the canon.
- One small skill per move, named after what xQc said (`swarm-it`,
  `zerg-it`, `pause-it`, `prove-it`, ...). They run only when the user types
  them (`disable-model-invocation: true`, and
  `policy.allow_implicit_invocation: false` in `agents/openai.yaml` for
  Codex). Each opens with his line, quoted with its canon id.
- `swarm-help/`: which skill fits.
- `principle-*/`: one skill per principle, generated from
  `swarm-harness/references/principles.md`. Edit that file, never these.

It works in Claude Code (also as a plugin, `.claude-plugin/`), Codex,
Antigravity, Grok Build and other agents; `scripts/install.sh` puts the
skills where each agent looks for them.

If your agent does not load skills, read `skills/swarm-harness/SKILL.md`,
then your platform's page, when the user asks for a swarm ("swarm it",
"zerg it", "PAUSE IT", and the other phrases listed there), and follow them.

`python scripts/build_canon.py` validates everything and regenerates the
canon pages, the principle skills and the skill tables in `README.md` and
`skills/swarm-help/SKILL.md`. CI runs it with `--check`. A new move needs a
folder in `skills/` and an entry in `COMMANDS` in `scripts/pack.py`.

Illustrations for the README live in `assets/`, with their sources in
`assets/src/`; they are not part of the skills.

When editing the canon, follow `DOCTRINE.md` and `UPDATING.md`.
