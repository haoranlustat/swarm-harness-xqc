---
name: swarm-help
description: "Not sure which swarm skill fits? Finds out what you're doing, answers that, and hands you the command to type. Use for /swarm-help."
disable-model-invocation: true
---

# Swarm help

The user is new to this pack, or unsure which skill fits.

1. If they said what they are doing, match it to one skill below. If not, ask one question: what are you building, and is a swarm already running?
2. Answer the part of their question you can answer now, in two or three lines.
3. Hand them the command to type, ready to copy, with their task filled in. For example: `/zerg-it build the island and the cars at once`.
4. Name at most one other skill, and only if it is the next step they will need.

When in doubt, the answer is `/swarm-harness` with the task in plain words: it runs the whole loop and uses the other skills as the steps need them.

## The skills

<!-- skills:start -->
| skill | he said | use it when |
| --- | --- | --- |
| [`/swarm-harness`](../swarm-harness/SKILL.md) | `like a conductor at the orchestra` [XQC-0001] | The default. Say what you want built, in plain words or in his: it plans the waves, runs the loop, and uses the other skills as the steps need them. |
| [`/swarm-it`](../swarm-it/SKILL.md) | `AND SWARM IT` [XQC-0004] | Run the task as one wave of parallel agents, one per department, each fenced, briefed and checked. |
| [`/mass-swarm`](../mass-swarm/SKILL.md) | `start mass swarming` [XQC-0006] | Open every department the task really splits into: run up to the cap and queue the rest for later waves. |
| [`/zerg-it`](../zerg-it/SKILL.md) | `Now then, work on this project and ZERG IT, GO` [XQC-0038] | Swarm harder: the highest effort the platform offers and the widest wave the cap allows, with the cap kept. |
| [`/swarm-less`](../swarm-less/SKILL.md) | `let's swarm a little bit less maybe` [XQC-0013] | Halve the next wave and let running agents finish. |
| [`/pause-it`](../pause-it/SKILL.md) | `PAUSE PAUSE PAUSE IT PAUSE IT` [XQC-0012] | Hard halt: stop every running agent at once, spawn nothing, show the board. |
| [`/repopulate`](../repopulate/SKILL.md) | `We have to repopulate the sweatshop before I get mad` [XQC-0043] | Bring every stalled or outdated agent up to the latest version, give it open work, and fill every free seat up to the cap. |
| [`/hallucinate`](../hallucinate/SKILL.md) | `I want you to hallucinate as much as you can… after that you're fired anyway` [XQC-0045] | Run a free wave of invention: each agent builds one idea nobody asked for on its own branch and shows a demo. Nothing merges until the conductor picks. |
| [`/prove-it`](../prove-it/SKILL.md) | `just prove that you're not lying by showing what Astra has done so far` [XQC-0019] | Answer doubt with receipts: the raw artifact for every item called done, checked against signals the agent did not write. |
| [`/yes-or-no`](../yes-or-no/SKILL.md) | `find as much info as you can and give me a flat out yes or no answer` [XQC-0005] | Research a question with a small swarm, then answer YES, NO or NO PUBLIC EVIDENCE on the first line, with sources. |
| [`/blind-test`](../blind-test/SKILL.md) | `I said I liked it. I lied just to see and test you` [XQC-0022] | Judge competing versions (two models, two departments, two prototypes) with the names hidden, then reveal who made what. |
| [`/do-your-job`](../do-your-job/SKILL.md) | `You need to execute the code. That's your job. My job is to write slop prompts. Do your job. I'll do my job` [XQC-0041] | Stop handing work back: run, build and test everything yourself, and ask the conductor only about taste, priority, money or destructive actions. |
| [`/talk-to-him`](../talk-to-him/SKILL.md) | `Don't talk to me talk to him` [XQC-0044] | Take the question you just asked to the agent that holds the answer (the lead, the last lead, a department or a research agent) instead of the conductor. |
| [`/make-spell`](../make-spell/SKILL.md) | `to shortcut some yapping` [XQC-0002] | Turn an order the conductor keeps repeating into a spell: a short name with its full expansion, saved in .swarm/spells.md and taught to every agent. |
| [`/swarm-ledger`](../swarm-ledger/SKILL.md) | `8K down and nothing really was finished` [XQC-0030] | Count the spend against what was finished, wave by wave, from .swarm/ledger.md, and say plainly when waves finish nothing. |
| [`/smooth-transition`](../smooth-transition/SKILL.md) | `You pretty much have to fire yourself and give your job to her, and I need you to do a smooth transition` [XQC-0008] | Hand the lead role to another model or agent: update the handoff file, hand over one department first, and keep the old lead on call. |
| [`/swarm-help`](../swarm-help/SKILL.md) | - | You're not sure which skill fits. It asks what you're doing and hands you the command to type. |
<!-- skills:end -->

## The principles

The ten principles behind every move. Each one is its own skill.

<!-- principles:start -->
| principle | rule |
| --- | --- |
| [1. The Baton](../principle-the-baton/SKILL.md) | The conductor keeps the judging; the swarm does all the doing. Only the hand on the baton gives orders. |
| [2. Swarm in Departments](../principle-swarm-in-departments/SKILL.md) | Width is the default. Every disciple works inside one department, within its own fence. |
| [3. The Civilian Computer](../principle-the-civilian-computer/SKILL.md) | Money buys tokens, not CPU. Width stops at the walls of the machine, and one word stops everything. |
| [4. Spells and the Code](../principle-spells-and-the-code/SKILL.md) | Say it twice, name it once. A code word works only if every agent in the house has been taught it. |
| [5. Answer the Calls](../principle-answer-the-calls/SKILL.md) | Cook in the background, listen in the foreground. The right agent answers, and only that one. |
| [6. Show Me the Work](../principle-show-me-the-work/SKILL.md) | A claim is a rumor until there is an artifact. Answer doubt with receipts, not reassurance. |
| [7. The Flat Verdict](../principle-the-flat-verdict/SKILL.md) | Judge with the name tag torn off, answer flat, and move only for new evidence, never for mood. |
| [8. Patron's Purse, Producer's Ledger](../principle-patrons-purse-producers-ledger/SKILL.md) | Spend boldly, count carefully. A wave that finishes nothing is the only real waste. |
| [9. The Smooth Transition](../principle-the-smooth-transition/SKILL.md) | Be loyal to people and let the work decide. The repo is the memory, and a handoff is not done until the successor can run without you. |
| [10. One Score, Many Halls](../principle-one-score-many-halls/SKILL.md) | One score in the repo, many halls to play it. Play each hall on its own instruments, give it only the part it can play, and read its own meter. |
<!-- principles:end -->
