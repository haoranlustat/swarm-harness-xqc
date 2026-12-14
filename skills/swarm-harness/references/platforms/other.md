# Other agents

Most coding agents now read skills from `.agents/skills/` (in a project)
and `~/.agents/skills/` (personal), and read `AGENTS.md`. That is enough to
play the score. What differs is the instrument for each move: find it
below, or in your agent's own docs, before the first wave.

## Install

- `scripts/install.sh agents` links the skill to
  `~/.agents/skills/swarm-harness`.
- `scripts/install.sh agents --project <dir>` copies it to
  `<dir>/.agents/skills/swarm-harness`.
- An agent that reads no skills at all: put one line in the project's
  `AGENTS.md` telling it to read `SKILL.md` and this page when the
  conductor asks for a swarm.

## Known halls

| Agent | Skills | Parallel disciples | Notes |
| --- | --- | --- | --- |
| GitHub Copilot | `.github/skills/`, `.agents/skills/`, `~/.copilot/skills/` | `/fleet` in Copilot CLI; subagents in VS Code agent mode | Custom agents live in `.github/agents/`. |
| OpenCode | `.opencode/skills/`, `.agents/skills/`, `~/.config/opencode/skills/` | Subagents (`mode: subagent` in `.opencode/agents/`), always in the background | Reads `AGENTS.md`, falling back to `CLAUDE.md`. |
| Gemini CLI | `.gemini/skills/`, `.agents/skills/`, `~/.gemini/skills/` | Subagents in `.gemini/agents/`, in parallel; a subagent cannot start another | Being replaced by the Antigravity CLI; see `antigravity.md`. Reads `GEMINI.md` unless set to read `AGENTS.md`. |

## Any hall: how to find each instrument

Ask these before the first wave, and write the answers in
`.swarm/HANDOFF.md` under Halls:

1. Can I start agents in parallel, in the background? If not, run the wave
   one department at a time, or launch the agent's own headless mode from
   the shell once per department, each in its own git worktree, and record
   the process ids on the board.
2. How do I stop one, and all of them? PAUSE must stop everything in one
   turn. If the hall cannot, keep the wave small enough that you can.
3. Where do I raise effort, and where is the usage meter?
4. Where do slash commands or skills live, so a spell can become one?
5. What proof does it leave, and is that proof in the repo?

If a move has no instrument here, say so in one line with the nearest
alternative. Never pretend.

Sources (checked 2026-12-14): docs.github.com (Copilot skills and custom
instructions), github.blog (fleet in Copilot CLI), code.visualstudio.com
(subagents), opencode.ai/docs (skills, instructions, agents),
geminicli.com/docs (skills, subagents), developers.googleblog.com (Gemini
CLI to Antigravity CLI).
