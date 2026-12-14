<p align="center">
  <img src="assets/hero.png" alt="A frame from a live stream: a grid of coding-agent terminals with the live caption AND SWARM IT, and a title bar reading Swarm Harness, inspired by xQc: a Claude Code skill for running a swarm of coding agents." width="100%">
</p>
<p align="center"><sub>Repo is created by Claude Code's Swarm, aka, ultracode!</sub></p>

# Swarm Harness inspired by xQc

Say `AND SWARM IT` [XQC-0004] and your coding agent splits the work across a
swarm of parallel agents.

It's a skill for Claude Code (Codex and other agents can use it too), built
from the words xQc used while running agent swarms live on stream.

## Install

```bash
git clone https://github.com/haoranlustat/swarm-harness-xqc ~/src/swarm-harness-xqc
mkdir -p ~/.claude/skills
ln -s ~/src/swarm-harness-xqc/skills/swarm-harness ~/.claude/skills/swarm-harness
```

Other agents: copy `skills/swarm-harness/` to wherever they load skills, or
point them at [`AGENTS.md`](AGENTS.md).

## Use

Talk to your agent the way he did:

| You say | It does |
| --- | --- |
| `AND SWARM IT` [XQC-0004] | Splits the job into departments, one agent each |
| `start mass swarming` [XQC-0006] | Goes as wide as the job allows, up to the cap |
| `PAUSE PAUSE PAUSE IT PAUSE IT` [XQC-0012] | Stops every agent |
| `just prove that you're not lying` [XQC-0019] | Shows the diffs and test output |
| `give me a flat out yes or no answer` [XQC-0005] | Researches, then answers YES or NO with sources |
| `I'm not trying to look broke` [XQC-0021] | Thinks harder |
| `I need you to do a smooth transition` [XQC-0008] | Hands the swarm over to another model |

Repeat an order and it offers to save it as a spell, so next time one word
does it. Every phrase it knows is in [`SKILL.md`](skills/swarm-harness/SKILL.md).

## Nine rules

<p align="center">
  <img src="assets/principles.png" alt="Swarm rules, each next to what xQc said: 1 You decide. The swarm builds. 2 Go wide, one agent per department. 3 Cap it to the machine. 4 Name your spells, teach every agent. 5 Stay on call while it cooks. 6 No proof, not done. 7 Yes or no, with sources. 8 Spend big, finish something. 9 Leave a handoff in the repo." width="100%">
</p>

<p align="center">
  <img src="assets/failure-to-rule.png" alt="It broke on stream. Now it's a rule. Four clips: about 50 agents at once crashed the PC (rule 3), new agents didn't know the code words (rule 4), the end-of-stream tally of 8K spent with nothing finished (rule 8), and a messy handoff to another model (rule 9)." width="100%">
</p>

The long version, with the story behind each rule:
[`principles.md`](skills/swarm-harness/references/principles.md).

## His words only

Every line shown as his is copied exactly, with its source, in
[`canon/CANON.md`](canon/CANON.md). Lines with profanity are left out, never
reworded, and CI fails if a quote is off by one character. New lines are
added every two days; to add one yourself, see
[`CONTRIBUTING.md`](CONTRIBUTING.md).

## License

MIT for everything written here. Quotes belong to xQc, clips to their
creators. Fan-made and unofficial: not affiliated with xQc, Anthropic or
OpenAI.
