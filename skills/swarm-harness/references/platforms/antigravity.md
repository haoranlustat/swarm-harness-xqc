# Antigravity

Google's agent platform: the Antigravity app, the IDE and the `agy` CLI. It
can hold the baton. Its lead starts subagents of its own, gives each one a
worktree if asked, and records proof as artifacts. It also ships its own
orchestrators (`/swarm`, `/teamwork`), so the first rule here is one
conductor per studio.

## Install

- Personal: `scripts/install.sh antigravity` links the skill to
  `~/.gemini/config/skills/swarm-harness`, which the app, the IDE and the
  CLI all read.
- One project: `scripts/install.sh antigravity --project <dir>` copies it to
  `<dir>/.agents/skills/swarm-harness`.
- Every turn the agent sees the skill's name and description and opens it
  when a swarm is asked for; `/swarm-harness` calls it directly.

## How each move is played

| Move | In Antigravity |
| --- | --- |
| Spawn a wave | One `invoke_subagent` call per department, in the same turn. Code departments get the `branch` workspace (their own worktree); research departments use the built-in `research` subagent; UI proof uses the `browser` subagent. |
| Board ids | The subagent names, as listed in the app or in the CLI's `/agents` panel. |
| Cap | No documented cap: you hold it. Quota is the other wall: a wide swarm burns it much faster. |
| Heavy jobs | Commands run in a sandbox by default, and anything outside it asks first. Treat that prompt as the heavy-job check: one heavy local job per machine. |
| PAUSE | Stop each subagent ("Stop Subagent" in the app, `k` in the CLI's `/agents` panel), then the main agent (the stop button, or Esc in the CLI). A stopped subagent is gone and its worktree is cleaned up, so only committed work survives. |
| Resume | Re-spawn each paused department on its branch with its brief plus "continue from the last commit". |
| Less | Halve the next wave; let running subagents finish. |
| Effort up | A stronger model or a higher effort level in the model picker (Gemini models offer Low to Extra; Claude Opus 5.5 Thinking on paid plans). Custom subagents set `model` in their frontmatter. |
| Spells | Keep them in `.swarm/spells.md`. A spell worth a slash command becomes a skill in `.agents/skills/<spell>/`; old-style workflows are deprecated. |
| Lexicon | `.swarm/lexicon.md`, with one line in `AGENTS.md` pointing to it. Antigravity reads `AGENTS.md` and `GEMINI.md` and adds them together. |
| Proof | Artifacts: the walkthrough (verification output, screenshots, recordings), diffs, saved screenshots. They are stored outside the repo, so copy the proof that matters into the department's branch or name its path on the board. |
| Merge | Merge each department's branch one at a time and rerun its done test. |
| Ledger | The quota shown in the model picker (Gemini and Claude limits are separate), not an agent's estimate. |

## Can it hold the baton?

Yes. Its lead runs several subagents at once, stops any one of them, and
keeps state in the board and branches.

## Traps

- Built-in `/swarm` (preview), `/teamwork` and `/run-workflow` are
  orchestrators of their own. Use this skill or one of them per
  conversation, never two conductors at once.
- An implementation plan waits for Proceed when Plan Review is set to
  "Always Ask", which stalls a wave. Tell the conductor; whether disciples
  may proceed on their own is the conductor's call, not yours.
- A subagent that runs out of quota pauses and does not resume on its own.
  A `running` row with no progress may be out of quota: check the meter.
- Subagents can start subagents (up to ten levels). Every helper counts
  toward the cap, so briefs allow helpers only when the department needs
  them.
- A file read returns at most 800 lines, and the skill body is cut at
  24,000 bytes. This skill stays under both; keep your `.swarm/` files short
  too.

Sources (checked 2026-12-14): antigravity.google/docs/skills,
/customization-discovery, /rules, /subagents, /swarm, /artifacts,
/permissions, /plans, /models, /changelog.
