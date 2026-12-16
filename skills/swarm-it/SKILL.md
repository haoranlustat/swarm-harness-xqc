---
name: swarm-it
description: "Run the task as one wave of parallel agents, one per department, each fenced, briefed and checked. Use for /swarm-it."
disable-model-invocation: true
---

# SWARM IT

> `AND SWARM IT` [XQC-0004]

Load the **swarm-harness** skill if it is not loaded yet, and play this move the way it and your platform's page say.

1. Restate the order as one line of intent and start. The line is a receipt, not a request for approval.
2. Split the task into departments with disjoint scopes. Each gets a one-line goal, a fence, a done test and an effort level.
3. Default width 3, cap 6. Departments past the width wait as `queued` rows.
4. Spawn the wave in one message, in parallel, in the background. Each code department works on its own worktree or branch.
5. Merge finished departments one at a time and rerun the done tests after each merge.

**Reply:** the wave plan as a board, then `wave 1 started`. When the wave ends, the board again with proof on every row.
