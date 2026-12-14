# Agents

This repo ships one skill: `skills/swarm-harness/SKILL.md`. It works in
Claude Code, Codex, Antigravity, Grok Build and other coding agents; each
one has its own page in `skills/swarm-harness/references/platforms/`, and
`scripts/install.sh` puts the skill where each agent looks for it.

If your agent does not load skills, read `SKILL.md`, then your platform's
page, when the user asks for a swarm ("swarm it", "start mass swarming",
"PAUSE IT", and the other phrases listed there), and follow them. Before
the first wave, read the ten checks in `SKILL.md`; read a principle's full
section in `references/principles.md` (The Conductor's Method) when its step
is in doubt.

Illustrations for the README live in `assets/`, with their sources in
`assets/src/`; they are not part of the skill.

When editing the canon, follow `DOCTRINE.md` and `UPDATING.md`, then run
`python scripts/build_canon.py`.
