<p align="center">
  <img src="assets/hero.gif" alt="A live stream: the caption SWARM IT appears, the lead agent hands out departments and a grid of coding-agent terminals starts working; and a title bar reading Swarm Harness, inspired by xQc: an agent skill for running a swarm of coding agents, for Claude Code, Codex, Antigravity and Grok Build." width="100%">
</p>
<p align="center"><sub>Repo is created by Claude Code's Swarm, aka, ultracode!</sub></p>

# Swarm Harness inspired by xQc

Say `SWARM IT` [XQC-0004] and your coding agent splits the work across a
swarm of parallel agents.

Now it's the zerg age. Since Dec 13 his word is ZERG IT: `When I say ZERGING, you 10x the efforts` [XQC-0037]. Type [`/zerg-it`](skills/zerg-it/SKILL.md) for the widest wave.

These are agent skills for Claude Code, Codex, Antigravity and Grok Build,
built from the words xQc used while running agent swarms live on stream. One
skill runs the whole loop. The small ones are the moves, each named after
what he said. They're plain Markdown, small, and easy to make your own.

<p align="center">
  <img src="assets/slop-wide.jpg" alt="xQc on stream, pointing a thumb at himself, next to his line: You need to execute the code. That's your job. My job is to write slop prompts. Do your job. I'll do my job (XQC-0041)." width="100%">
</p>
<p align="center"><sub>Frame from a <a href="https://x.com/drahirt/status/2131113498423828853">clip of his stream</a>; the line is verbatim, <code>XQC-0041</code>.</sub></p>

## Install

<details>
<summary><strong>Claude Code</strong> (plugin)</summary>

```bash
/plugin marketplace add haoranlustat/swarm-harness-xqc
/plugin install swarm-harness@swarm-harness-xqc
```

Plugin commands carry the plugin's name, so `/zerg-it` is
`/swarm-harness:zerg-it`. Claude Code leaves auto-update off for third-party
marketplaces; turn it on in `/plugin`, under Marketplaces.

</details>

<details>
<summary><strong>Codex</strong></summary>

```bash
npx skills add haoranlustat/swarm-harness-xqc -a codex
```

Each skill's `agents/openai.yaml` tells Codex which ones run only when you
type them. How it swarms there: [codex.md](skills/swarm-harness/references/platforms/codex.md).

</details>

<details>
<summary><strong>Grok Build</strong>, <strong>Antigravity</strong>, or from a clone</summary>

```bash
git clone https://github.com/haoranlustat/swarm-harness-xqc ~/src/swarm-harness-xqc
~/src/swarm-harness-xqc/scripts/install.sh grok-build   # or antigravity, claude-code, codex, all
```

Personal installs link to the clone, so `git pull` updates them. Add
`--project <dir>` to copy the skills into one project instead.

| Agent | Installs to | How it swarms there |
| --- | --- | --- |
| Claude Code | `~/.claude/skills` | [claude-code.md](skills/swarm-harness/references/platforms/claude-code.md) |
| Codex | `~/.agents/skills` | [codex.md](skills/swarm-harness/references/platforms/codex.md) |
| Antigravity | `~/.gemini/config/skills` | [antigravity.md](skills/swarm-harness/references/platforms/antigravity.md) |
| Grok Build | `~/.agents/skills` | [grok-build.md](skills/swarm-harness/references/platforms/grok-build.md) |
| Any other agent | `~/.agents/skills` (`install.sh agents`) | [other.md](skills/swarm-harness/references/platforms/other.md) |

</details>

<details>
<summary><strong>Any other agent</strong></summary>

```bash
npx skills add haoranlustat/swarm-harness-xqc -a <agent>   # omit -a to choose
```

How it swarms there: [other.md](skills/swarm-harness/references/platforms/other.md).

</details>

## Get started

Two steps:

1. Install it.
2. Tell your agent what to build, and say `SWARM IT` [XQC-0004]. Or type
   [`/swarm-harness`](skills/swarm-harness/SKILL.md) with the task.

That's it. The main skill plans the waves, holds the cap, checks the proof
and keeps the handoff, and uses the other skills as the steps need them.
It knows his phrases in plain words too, so `zerg it` works without the
slash. Type a command when you want that move directly:

```
/swarm-it      build the island, the cars and the shop at once
/zerg-it       the whole map. go
/pause-it
/prove-it
/yes-or-no     can one server hold 50 players with this netcode?
/hallucinate   five new mechanics for the boss fight
/talk-to-him
```

## Skills

The main skill, fifteen moves and a help desk. The moves run only when you
type them.

<!-- skills:start -->
| skill | he said | use it when |
| --- | --- | --- |
| [`/swarm-harness`](skills/swarm-harness/SKILL.md) | `like a conductor at the orchestra` [XQC-0001] | The default. Say what you want built, in plain words or in his: it plans the waves, runs the loop, and uses the other skills as the steps need them. |
| [`/swarm-it`](skills/swarm-it/SKILL.md) | `AND SWARM IT` [XQC-0004] | Run the task as one wave of parallel agents, one per department, each fenced, briefed and checked. |
| [`/mass-swarm`](skills/mass-swarm/SKILL.md) | `start mass swarming` [XQC-0006] | Open every department the task really splits into: run up to the cap and queue the rest for later waves. |
| [`/zerg-it`](skills/zerg-it/SKILL.md) | `Now then, work on this project and ZERG IT, GO` [XQC-0038] | Swarm harder: the highest effort the platform offers and the widest wave the cap allows, with the cap kept. |
| [`/swarm-less`](skills/swarm-less/SKILL.md) | `let's swarm a little bit less maybe` [XQC-0013] | Halve the next wave and let running agents finish. |
| [`/pause-it`](skills/pause-it/SKILL.md) | `PAUSE PAUSE PAUSE IT PAUSE IT` [XQC-0012] | Hard halt: stop every running agent at once, spawn nothing, show the board. |
| [`/repopulate`](skills/repopulate/SKILL.md) | `We have to repopulate the sweatshop before I get mad` [XQC-0043] | Bring every stalled or outdated agent up to the latest version, give it open work, and fill every free seat up to the cap. |
| [`/hallucinate`](skills/hallucinate/SKILL.md) | `I want you to hallucinate as much as you can… after that you're fired anyway` [XQC-0045] | Run a free wave of invention: each agent builds one idea nobody asked for on its own branch and shows a demo. Nothing merges until the conductor picks. |
| [`/prove-it`](skills/prove-it/SKILL.md) | `just prove that you're not lying by showing what Astra has done so far` [XQC-0019] | Answer doubt with receipts: the raw artifact for every item called done, checked against signals the agent did not write. |
| [`/yes-or-no`](skills/yes-or-no/SKILL.md) | `find as much info as you can and give me a flat out yes or no answer` [XQC-0005] | Research a question with a small swarm, then answer YES, NO or NO PUBLIC EVIDENCE on the first line, with sources. |
| [`/blind-test`](skills/blind-test/SKILL.md) | `I said I liked it. I lied just to see and test you` [XQC-0022] | Judge competing versions (two models, two departments, two prototypes) with the names hidden, then reveal who made what. |
| [`/do-your-job`](skills/do-your-job/SKILL.md) | `You need to execute the code. That's your job. My job is to write slop prompts. Do your job. I'll do my job` [XQC-0041] | Stop handing work back: run, build and test everything yourself, and ask the conductor only about taste, priority, money or destructive actions. |
| [`/talk-to-him`](skills/talk-to-him/SKILL.md) | `Don't talk to me talk to him` [XQC-0044] | Take the question you just asked to the agent that holds the answer (the lead, the last lead, a department or a research agent) instead of the conductor. |
| [`/make-spell`](skills/make-spell/SKILL.md) | `to shortcut some yapping` [XQC-0002] | Turn an order the conductor keeps repeating into a spell: a short name with its full expansion, saved in .swarm/spells.md and taught to every agent. |
| [`/swarm-ledger`](skills/swarm-ledger/SKILL.md) | `8K down and nothing really was finished` [XQC-0030] | Count the spend against what was finished, wave by wave, from .swarm/ledger.md, and say plainly when waves finish nothing. |
| [`/smooth-transition`](skills/smooth-transition/SKILL.md) | `You pretty much have to fire yourself and give your job to her, and I need you to do a smooth transition` [XQC-0008] | Hand the lead role to another model or agent: update the handoff file, hand over one department first, and keep the old lead on call. |
| [`/swarm-help`](skills/swarm-help/SKILL.md) | - | You're not sure which skill fits. It asks what you're doing and hands you the command to type. |
<!-- skills:end -->

## Principles

Ten short skills, one principle each. The main skill reads them when a step
is in doubt; your agent can also reach for one on its own.

<p align="center">
  <img src="assets/principles.png" alt="Swarm rules, each next to what xQc said: 1 You decide. The swarm builds. 2 Go wide, one agent per department. 3 Cap it to the machine. 4 Name your spells, teach every agent. 5 Stay on call while it cooks. 6 No proof, not done. 7 Yes or no, with sources. 8 Spend big, finish something. 9 Leave a handoff in the repo. 10 Use each platform's own tools." width="100%">
</p>

<details>
<summary>all ten principles</summary>

<!-- principles:start -->
| principle | rule |
| --- | --- |
| [1. The Baton](skills/principle-the-baton/SKILL.md) | The conductor keeps the judging; the swarm does all the doing. Only the hand on the baton gives orders. |
| [2. Swarm in Departments](skills/principle-swarm-in-departments/SKILL.md) | Width is the default. Every disciple works inside one department, within its own fence. |
| [3. The Civilian Computer](skills/principle-the-civilian-computer/SKILL.md) | Money buys tokens, not CPU. Width stops at the walls of the machine, and one word stops everything. |
| [4. Spells and the Code](skills/principle-spells-and-the-code/SKILL.md) | Say it twice, name it once. A code word works only if every agent in the house has been taught it. |
| [5. Answer the Calls](skills/principle-answer-the-calls/SKILL.md) | Cook in the background, listen in the foreground. The right agent answers, and only that one. |
| [6. Show Me the Work](skills/principle-show-me-the-work/SKILL.md) | A claim is a rumor until there is an artifact. Answer doubt with receipts, not reassurance. |
| [7. The Flat Verdict](skills/principle-the-flat-verdict/SKILL.md) | Judge with the name tag torn off, answer flat, and move only for new evidence, never for mood. |
| [8. Patron's Purse, Producer's Ledger](skills/principle-patrons-purse-producers-ledger/SKILL.md) | Spend boldly, count carefully. A wave that finishes nothing is the only real waste. |
| [9. The Smooth Transition](skills/principle-the-smooth-transition/SKILL.md) | Be loyal to people and let the work decide. The repo is the memory, and a handoff is not done until the successor can run without you. |
| [10. One Score, Many Halls](skills/principle-one-score-many-halls/SKILL.md) | One score in the repo, many halls to play it. Play each hall on its own instruments, give it only the part it can play, and read its own meter. |
<!-- principles:end -->

</details>

<p align="center">
  <img src="assets/failure-to-rule.png" alt="It broke on stream. Now it's a rule. Four clips: about 50 agents at once crashed the PC (rule 3), new agents didn't know the code words (rule 4), the end-of-stream tally of 8K spent with nothing finished (rule 8), and a messy handoff to another model (rule 9)." width="100%">
</p>

The long version, with the story behind each rule:
[`principles.md`](skills/swarm-harness/references/principles.md).

## On stream

<table>
  <tr>
    <td width="50%"><img src="assets/clip-zerg-go.jpg" alt="xQc on stream, leaning into the mic: Now then, work on this project and ZERG IT, GO (XQC-0038)."></td>
    <td width="50%"><img src="assets/clip-something-new.jpg" alt="xQc on stream, mid-gesture: These people are living in the past. I am making something new. (XQC-0046)."></td>
  </tr>
  <tr>
    <td width="50%"><img src="assets/clip-will-not-rest.jpg" alt="xQc on stream, both hands up as he explains: The swarm will not rest (XQC-0042)."></td>
    <td width="50%"><img src="assets/clip-talk-to-him.jpg" alt="xQc on stream at night, grinning: Don't talk to me talk to him (XQC-0044)."></td>
  </tr>
</table>
<p align="center"><sub>Frames from clips of his stream posted by <a href="https://x.com/drahirt">@drahirt</a> (<a href="https://x.com/drahirt/status/2132225614715502898">1</a>, <a href="https://x.com/drahirt/status/2131534152738435185">2</a>, <a href="https://x.com/drahirt/status/2131628868721369456">3</a>); every line is verbatim and carries its canon id.</sub></p>

## His words only

Every line shown as his is copied exactly, with its source, in
[`canon/CANON.md`](canon/CANON.md). Lines with profanity are left out, never
reworded, and CI fails if a quote is off by one character. New lines are
added every two days; to add one yourself, see
[`CONTRIBUTING.md`](CONTRIBUTING.md).

## License

MIT for everything written here. Quotes belong to xQc, clips to their
creators.
