# Claude Code

The hall the method was born in. He ran the studio here: Claude as the lead
at his side, subagents as the disciples. It plays every move natively and
can hold the baton.

## Install

- Personal: `scripts/install.sh claude-code` links the skill to
  `~/.claude/skills/swarm-harness`.
- One project: `scripts/install.sh claude-code --project <dir>` copies it to
  `<dir>/.claude/skills/swarm-harness`; commit it to share it with the team.
- It starts on its own when the conductor asks for a swarm, or with
  `/swarm-harness`.

## How each move is played

| Move | In Claude Code |
| --- | --- |
| Spawn a wave | One message with one Agent tool call per department, all with `run_in_background: true`. Code departments add `isolation: "worktree"`, which gives each disciple its own temporary git worktree. |
| Board ids | Each Agent call returns an agent id. Write it in the AGENT column. |
| Cap | Nothing enforces it for you. Count the running background agents before every spawn. |
| Heavy jobs | Long builds and servers run as background shell commands, one heavy job at a time. |
| PAUSE | Stop every running agent and background shell by its id with TaskStop, then read the board back to confirm nothing is still running. |
| Resume | A stopped agent cannot be resumed. Re-spawn each paused department in its worktree with its brief plus "continue from the current worktree state". A finished agent can take a follow-up through SendMessage. |
| Less | Halve the next wave; let running agents finish. |
| Effort up | Per disciple, the Agent tool's `effort` field or a custom subagent's `effort` frontmatter; for the lead, the session's model and effort setting. |
| Spells | Keep them in `.swarm/spells.md`. A spell used across projects can become its own skill, called with `/name`. |
| Lexicon | `.swarm/lexicon.md`; add one line to the project's `CLAUDE.md` pointing to it so every new session reads it. |
| Proof | The agent's final report, the diff in its worktree, test output, screenshots. |
| Merge | The Agent result names the worktree path and branch. Merge one department at a time and rerun its done test. |
| Ledger | Read the hall's own usage view (`/usage`, or `/cost` on API billing), not an agent's estimate. |
| Remote compute | A cloud session can take a heavy department and send back only artifacts. |

## Can it hold the baton?

Yes. It runs disciples in the background, stops them by id in one turn, and
answers the conductor while they cook.

## Traps

- Disciples cannot spawn their own disciples. The lead spawns the whole
  wave.
- A worktree with no changes is removed when its agent finishes; a
  department that must leave files behind commits them on its branch.
- For a fixed, repeatable multi-agent pipeline, Claude Code also has
  workflow scripts, but only when the conductor opts in. A normal swarm does
  not need them.
