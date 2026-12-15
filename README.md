<p align="center">
  <img src="assets/hero.gif" alt="A live stream: the caption SWARM IT appears, the lead agent hands out departments and a grid of coding-agent terminals starts working; and a title bar reading Swarm Harness, inspired by xQc: an agent skill for running a swarm of coding agents, for Claude Code, Codex, Antigravity and Grok Build." width="100%">
</p>
<p align="center"><sub>Repo is created by Claude Code's Swarm, aka, ultracode!</sub></p>

# Swarm Harness inspired by xQc

Say `SWARM IT` [XQC-0004] and your coding agent splits the work across a
swarm of parallel agents.

It's an agent skill for Claude Code, Codex, Antigravity and Grok Build,
built from the words xQc used while running agent swarms live on stream.

<p align="center">
  <img src="assets/slop-wide.jpg" alt="xQc on stream, pointing a thumb at himself, next to his line: You need to execute the code. That's your job. My job is to write slop prompts. Do your job. I'll do my job (XQC-0041)." width="100%">
</p>
<p align="center"><sub>Frame from a <a href="https://x.com/drahirt/status/2131113498423828853">clip of his stream</a>; the line is verbatim, <code>XQC-0041</code>.</sub></p>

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

## Install

```bash
git clone https://github.com/haoranlustat/swarm-harness-xqc ~/src/swarm-harness-xqc
~/src/swarm-harness-xqc/scripts/install.sh claude-code   # or codex, antigravity, grok-build, all
```

| Agent | Installs to | How it swarms there |
| --- | --- | --- |
| Claude Code | `~/.claude/skills` | [claude-code.md](skills/swarm-harness/references/platforms/claude-code.md) |
| Codex | `~/.agents/skills` | [codex.md](skills/swarm-harness/references/platforms/codex.md) |
| Antigravity | `~/.gemini/config/skills` | [antigravity.md](skills/swarm-harness/references/platforms/antigravity.md) |
| Grok Build | `~/.agents/skills` | [grok-build.md](skills/swarm-harness/references/platforms/grok-build.md) |
| Any other agent | `~/.agents/skills` (`install.sh agents`) | [other.md](skills/swarm-harness/references/platforms/other.md) |

Or in one line, with the [skills](https://skills.sh) CLI:
`npx skills add haoranlustat/swarm-harness-xqc`.

Add `--project <dir>` to copy it into one project instead. The skill is the
same everywhere; each page says how that agent starts, stops and checks
its agents.

## Use

Talk to your agent the way he did:

| You say | It does |
| --- | --- |
| `SWARM IT` [XQC-0004] | Splits the job into departments, one agent each |
| `start mass swarming` [XQC-0006] | Goes as wide as the job allows, up to the cap |
| `ZERG IT` [XQC-0038] | Swarms harder: top effort, as wide as the cap allows |
| `PAUSE PAUSE PAUSE IT PAUSE IT` [XQC-0012] | Stops every agent |
| `We have to repopulate the sweatshop before I get mad` [XQC-0043] | Restarts stalled agents on the latest version and fills every free seat |
| `just prove that you're not lying` [XQC-0019] | Shows the diffs and test output |
| `give me a flat out yes or no answer` [XQC-0005] | Researches, then answers YES or NO with sources |
| `I'm not trying to look broke` [XQC-0021] | Thinks harder |
| `You need to execute the code. That's your job. My job is to write slop prompts. Do your job. I'll do my job` [XQC-0041] | Writes, runs and tests the code itself; you only prompt |
| `I need you to do a smooth transition` [XQC-0008] | Hands the swarm over to another model |

Repeat an order and it offers to save it as a spell, so next time one word
does it. Every phrase it knows is in [`SKILL.md`](skills/swarm-harness/SKILL.md).

## Ten rules

<p align="center">
  <img src="assets/principles.png" alt="Swarm rules, each next to what xQc said: 1 You decide. The swarm builds. 2 Go wide, one agent per department. 3 Cap it to the machine. 4 Name your spells, teach every agent. 5 Stay on call while it cooks. 6 No proof, not done. 7 Yes or no, with sources. 8 Spend big, finish something. 9 Leave a handoff in the repo. 10 Use each platform's own tools." width="100%">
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
creators.
