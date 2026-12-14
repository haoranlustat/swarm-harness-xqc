# Agents

This repo ships one skill: `skills/swarm-harness/SKILL.md`.

If your agent does not load skills, read that file and its `references/`
folder when the user asks for a swarm ("swarm it", "start mass swarming",
"PAUSE IT", and the other phrases listed there), and follow it. Before the
first wave, read the nine checks in that file; read a principle's full
section in `references/principles.md` (The Conductor's Method) when its step
is in doubt.

Illustrations for the README live in `assets/`, with their sources in
`assets/src/`; they are not part of the skill.

When editing the canon, follow `DOCTRINE.md` and `UPDATING.md`, then run
`python scripts/build_canon.py`.
