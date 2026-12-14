# Claude Code

The hall the method was born in. He ran the studio here: Claude as the lead
at his side, subagents as the disciples. It plays every move natively and
can hold the baton.

## Install

- Personal: `scripts/install.sh claude-code` links the skill to
  `~/.claude/skills/swarm-harness`.
- One project: `scripts/install.sh claude-code --project <dir>` copies it to
  `<dir>/.claude/skills/swarm-harness`; commit it to share it with the team.
- Claude Code does not read `.agents/skills/`, so it needs its own copy.
- It starts on its own when the conductor asks for a swarm, or with
  `/swarm-harness`.

## How each move is played

| Move | In Claude Code |
| --- | --- |
| Spawn a wave | One message with one Agent tool call per department. Subagents run in the background. Code departments add `isolation: "worktree"`, which gives each disciple its own git worktree and branch. |
| Board ids | Each Agent call returns an agent id. Write it in the AGENT column. |
| Cap | The hall can hold it for you: start Claude Code with `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS=6` (the default allows far more). Without it, count running agents before every spawn. |
| Heavy jobs | Long builds and servers run as background shell commands, one heavy job at a time. |
| PAUSE | Stop every running agent and background shell by its id with TaskStop, then check the board: nothing may still be running. The conductor can also stop them from `/tasks`. |
| Resume | A stopped agent cannot be resumed. Re-spawn each paused department in its worktree with its brief plus "continue from the current worktree state". A finished agent can take a follow-up through SendMessage. |
| Less | Halve the next wave; let running agents finish. |
| Effort up | `/effort` (low, medium, high, xhigh, max) for the lead; the Agent tool's `effort` field or a subagent's `effort` frontmatter per disciple. If `CLAUDE_CODE_EFFORT_LEVEL` is set, it overrides all of these: say so. |
| Spells | Keep them in `.swarm/spells.md`. A spell used across projects can become its own skill, called with `/name`; commands in `.claude/commands/` still work too. |
| Lexicon | `.swarm/lexicon.md`, with one line in the project's `CLAUDE.md` pointing to it. Claude Code reads `AGENTS.md` only when there is no `CLAUDE.md`. |
| Proof | The agent's final report, the diff on its branch, test output, screenshots. |
| Merge | The Agent result names the worktree path and branch. Merge one department at a time and rerun its done test. |
| Ledger | The hall's own usage view (`/usage`; `/cost` on API billing), not an agent's estimate. |
| Remote compute | A cloud session can take a heavy department and send back only artifacts. |

## Can it hold the baton?

Yes. It runs disciples in the background, stops them by id in one turn, and
answers the conductor while they cook.

## Traps

- Disciples can start helpers of their own (three levels deep by default).
  Every helper counts toward the cap, so briefs allow helpers only when the
  department needs them.
- A worktree with no changes is removed when its agent finishes; a
  department that must leave files behind commits them on its branch.
- Claude Code has other multi-agent features: `/batch` spreads one change
  over many worktree agents, workflow scripts run when the conductor opts in
  (the `ultracode` keyword), and agent teams are experimental and share one
  folder. Use one orchestrator per studio: this skill, or one of those, not
  both at once.

Sources (checked 2026-12-14): code.claude.com/docs/en/skills, /sub-agents,
/worktrees, /memory, /model-config, /workflows, /agent-teams.
