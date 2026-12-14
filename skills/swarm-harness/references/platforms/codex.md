# Codex

OpenAI's coding agent: the `codex` CLI, the IDE extension, the Codex view in
the ChatGPT desktop app, and Codex Cloud. It was the second hall on stream:
Claude had Codex installed to try GPT-6.3 Astra next to Claude, directed
Astra agents there, and Astra later took the lead (principle 10). It can
hold the baton, and it is also the easiest hall to use as an instrument
under another lead, through `codex exec`.

## Install

- Personal: `scripts/install.sh codex` links the skill to
  `~/.agents/skills/swarm-harness`.
- One project: `scripts/install.sh codex --project <dir>` copies it to
  `<dir>/.agents/skills/swarm-harness`. Codex reads `.agents/skills/` in
  every folder from where it runs up to the repo root.
- Install it once, personal or project: Codex does not merge two skills
  with the same name.
- It starts on its own when a swarm is asked for, or with `$swarm-harness`
  or `/skills`.

## How each move is played

| Move | In Codex |
| --- | --- |
| Spawn a wave | One `spawn_agent` call per department, in the same turn. Codex starts subagents only when told to; this skill is the telling. Code departments each get their own worktree (`/worktree`, or Worktree mode in the app). |
| Board ids | The agent thread ids; `/subagents` lists them and switches between them. |
| Cap | Set `agents.max_concurrent_threads_per_session = 6` in `~/.codex/config.toml`. The default depends on the model and can be as low as 3. |
| Heavy jobs | Long builds and servers run as background terminals, one heavy job at a time; `/stop` ends them. |
| PAUSE | Close every subagent (`close_agent`, or stop all in the IDE panel), stop background terminals with `/stop`, then interrupt your own turn (Esc). For `codex exec` workers, send SIGINT to each process id. Check the board: nothing may still be running. |
| Resume | Re-spawn each paused department in its worktree with its brief plus "continue from the last commit". A worker started with `codex exec` can continue with `codex exec resume`. |
| Less | Halve the next wave; let running agents finish. |
| Effort up | `/model <model> --reasoning=<level>` for the lead (`model_reasoning_effort` in config); `agents.default_subagent_reasoning_effort` and `agents.default_subagent_model` for disciples. |
| Spells | Keep them in `.swarm/spells.md`. A spell worth a command becomes a skill of its own, called with `$name`; custom prompts are deprecated. |
| Lexicon | `.swarm/lexicon.md`, with one line in `AGENTS.md` pointing to it. All `AGENTS.md` files together are capped at 32 KiB, so keep the pointer, not the lexicon, there. |
| Proof | The agent's final message, `/diff`, `/review` findings, test output. `codex exec --json` streams every command and file change; `-o <file>` saves the final message. |
| Merge | Worktrees live in `$CODEX_HOME/worktrees` on a detached HEAD. Each department makes its branch before its first commit; merge one department at a time and rerun its done test. |
| Ledger | `/usage`: a 5-hour window and a weekly limit. Subagents and cloud tasks use them up faster. Never an agent's estimate. |
| Remote compute | `codex exec --cloud` runs a department in Codex Cloud and returns the changed files and test results. |

## Codex under another lead

On stream the lead was Claude in Claude Code, and the disciples were Astra
agents in Codex. To play it that way, the lead starts one `codex exec`
process per department from the shell, in the background:

    codex exec --worktree --json -o .swarm/out/<dept>.md "<brief>"

- `codex exec` starts in a read-only sandbox. A code department needs write
  access to its worktree: run it with a profile (`-p <profile>`) that sets
  `sandbox_mode = "workspace-write"`. An action that needs approval fails
  and the error comes back in the output.
- It needs a git repo, and loads project config only for trusted projects.
- Write each process id on the board, with `codex` in the HALL column.
- Read Codex's own meter (`/usage`), not the lead's account of it. On stream
  the lead reported Astra agents at work while the Codex meter had not moved
  (principle 7).

## Can it hold the baton?

Yes, if the lead keeps its turns short. Subagents run as their own threads,
but a lead that sits in one long wait cannot answer the conductor. On
stream, the lead in Codex could not answer him while it was busy
(principle 4). Spawn, report, and check on the wave with short waits, never
one long one.

## Traps

- Disciples cannot start helpers by default (`agents.max_depth` is 1).
  Leave it there unless a department needs helpers; every helper counts
  toward the cap.
- Subagents inherit the lead's sandbox and approval settings. In the CLI,
  a disciple's approval request pops up in the lead's view; `o` opens its
  thread. Answer it or tell the conductor; never approve on their behalf.
- `codex exec` needs `--skip-git-repo-check` outside a git repo; a
  department outside git has nothing to merge, so keep them inside.
- `-c` overrides are deprecated: put settings in `config.toml` or a profile.

Sources (checked 2026-12-14): learn.chatgpt.com/docs (build-skills,
agent-configuration/subagents, agent-configuration/agents-md,
config-file/config-reference, non-interactive-mode, developer-commands,
environments/git-worktrees, custom-prompts, pricing, changelog),
github.com/openai/codex.
