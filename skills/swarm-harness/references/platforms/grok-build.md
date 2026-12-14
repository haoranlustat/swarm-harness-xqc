# Grok Build

xAI's coding agent. Since 2026-11-30 it is two apps over one agent harness:
the desktop app (Cursor renamed, with its Agents Window) and the `grok`
terminal app. Both read skills, both run subagents in the background, and
both can hold the baton. He did not play this hall on stream; the score
carries over as is.

## Install

- Personal: `scripts/install.sh grok-build` links the skill to
  `~/.agents/skills/swarm-harness`, the one personal folder both apps read.
- One project: `scripts/install.sh grok-build --project <dir>` copies it to
  `<dir>/.claude/skills/swarm-harness`, the one project folder both apps
  read. (The desktop app also reads `.agents/skills/` and `.cursor/skills/`;
  the terminal app reads `.grok/skills/`.)
- If Claude Code is installed in the same project, both share that copy.
- It starts on its own when a swarm is asked for, or with `/swarm-harness`.

## How each move is played

| Move | In Grok Build |
| --- | --- |
| Spawn a wave | One `Task` call per department, in the same turn. Custom disciples live in `.grok/agents/` (terminal) or `.cursor/agents/` with `is_background: true` (desktop). A code department works in its own git worktree: brief it to make one, or run it headless with `grok -p "<brief>" -w`. |
| Board ids | The subagent ids in the tasks pane (Ctrl+G) or `grok dashboard`; for headless runs, the session id that `-r <id>` resumes. |
| Cap | No documented cap: you hold it. Workflows take `--agent-budget N`; set it to the cap. |
| Heavy jobs | Background tasks show in the tasks pane (Ctrl+G); one heavy local job at a time. |
| PAUSE | Ctrl+C cancels the turn (Esc does not). Set `cancel_subagents_on_turn_cancel` to always stop, or subagents may keep running: then kill each one in the tasks pane (Ctrl+G, then `x`) or in `grok dashboard` (Ctrl+X twice). `/workflow stop` for workflows. Check the board: nothing may still be running. |
| Resume | Re-spawn each paused department in its worktree with its brief plus "continue from the last commit"; a headless run continues with `grok -r <id>`. A stopped workflow cannot be resumed. |
| Less | Halve the next wave; let running agents finish. |
| Effort up | `/effort` or `--effort` for the lead (Grok 4.7: low, medium, high, xhigh; fixed at medium on the Plus plan); `[subagents.models]` in the config picks each disciple's model. |
| Spells | Keep them in `.swarm/spells.md`. A spell worth a command becomes a skill of its own, called with `/name`; `disable-model-invocation: true` keeps it command-only. |
| Lexicon | `.swarm/lexicon.md`, with one line in `AGENTS.md` pointing to it. Both apps read `AGENTS.md`; the terminal app also reads `CLAUDE.md`. |
| Proof | Diffs in the transcript, test output, `grok export` for the session. In the desktop app, `/agent-review`; Cloud Agents attach screenshots, videos and logs to their PRs. |
| Merge | Merge one department at a time and rerun its done test. `grok worktree list`, `rm` and `gc` clean up after. |
| Ledger | The hall's own usage limits: a weekly pool shared with the Grok apps, with third-party models billed to prepaid credit. Never an agent's estimate. |
| Remote compute | `grok cloud send -m "<brief>"` hands a department to a Cloud Agent; `grok cloud list` shows them. |

## Can it hold the baton?

Yes. Subagents run in the background while the lead answers, and agents
can message each other.

## Traps

- The two apps read different folders and rule formats. Check with
  `grok inspect` (terminal) or Customize, Skills (desktop) that the skill
  was found.
- A disciple can send the lead at most 16 messages (64 in all) until the
  conductor writes to the lead again. Disciples report once, at the end.
- Subagents can start subagents (five levels). Every helper counts toward
  the cap, so briefs allow helpers only when the department needs them.
- Workflows (`.grok/workflows/`) are orchestrators of their own: one
  conductor per studio. Quitting Grok kills unfinished workflow runs.
- `grok cloud send` pushes uncommitted files to a branch on `origin`. Ask
  the conductor before sending a department that holds work in progress.
- The sandbox is off by default; Auto mode lets a classifier approve
  commands. Whether disciples may run unattended is the conductor's call.

Sources (checked 2026-12-14): docs.grok.com/build (agents-window/skills,
features/skills-plugins-marketplaces, features/subagents,
agents-window/subagents, features/agent-messaging, features/workflows,
cli/headless-scripting, features/worktrees, features/cloud-send,
features/dashboard, features/background-tasks, keyboard-shortcuts,
settings/reference, features/permissions, features/sandbox), grok.com
(Grok Build changelog), forum.cursor.com (Cursor is now Grok Build).
