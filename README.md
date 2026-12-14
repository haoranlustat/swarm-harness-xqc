<p align="center">
  <img src="assets/hero.png" alt="Title page set like a printed full score: Swarm Harness, inspired by xQc, beside six engraved staves named Cars, Island, Graphics, Gameplay, Loot and QA. The cue AND SWARM IT brings in the whole orchestra, and every part ends on a red fermata marked PAUSE." width="100%">
</p>
<p align="center"><sub>Repo is created by Claude Code's Swarm, aka, ultracode!</sub></p>

# Swarm Harness inspired by xQc

A swarm harness for Claude Code, Codex and other coding agents, packaged as
an agent skill and built on the words xQc actually used while directing
swarms of agents live on stream in December 2026. It is not a list of
prompts: it distills those streams, the wins and the crashes, into **The
Conductor's Method**, nine principles for running parallel agents like a
studio.

> `With all these AI tokens and Claude at my side with all his disciples I feel invincible, like a conductor at the orchestra.` [XQC-0001]

## The root idea

**The conductor keeps the judging and the swarm does all the doing.**

You bring intent, taste and the final call. The swarm brings everything
else, including the engineering you did not know to ask for. Every principle
below keeps that split true while the swarm runs as wide as you want.

## The principles at a glance

<p align="center">
  <img src="assets/principles.png" alt="A concert programme for The Conductor's Method: nine movements in four parts, from Overture to The season. Each has a tempo marking that sums it up, such as Allegro ma non troppo for the hard cap and Legato for the handoff, his key line in red, and a short engraved incipit." width="100%">
</p>

The phrases are the moves; the principles are why the moves work. Names and
mantras are ours. The key verse under each is his, verbatim.

| # | Principle | Mantra (ours) | Key verse (his) |
| --- | --- | --- | --- |
| 1 | **The Baton** | The conductor keeps the judging; the swarm does all the doing. Only the hand on the baton gives orders. | `like a conductor at the orchestra` [XQC-0001] |
| 2 | **Swarm in Departments** | Width is the default. Every disciple works inside one department, within its own fence. | `start mass swarming` [XQC-0006] |
| 3 | **The Civilian Computer** | Money buys tokens, not CPU. Width stops at the walls of the machine, and one word stops everything. | `I have like a civilian computer` [XQC-0009] |
| 4 | **Spells and the Code** | Say it twice, name it once. A code word works only if every agent in the house has been taught it. | `these guys are new. they don't know what kind of code words we use` [XQC-0011] |
| 5 | **Answer the Calls** | Cook in the background, listen in the foreground. The right agent answers, and only that one. | `cook 20 models at the same time, and answer my calls` [XQC-0010] |
| 6 | **Show Me the Work** | A claim is a rumor until there is an artifact. Answer doubt with receipts, not reassurance. | `just prove that you're not lying by showing what Astra has done so far` [XQC-0019] |
| 7 | **The Flat Verdict** | Judge with the name tag torn off, answer flat, and move only for new evidence, never for mood. | `give me a flat out yes or no answer` [XQC-0005] |
| 8 | **Patron's Purse, Producer's Ledger** | Spend boldly, count carefully. A wave that finishes nothing is the only real waste. | `8K down and nothing really was finished` [XQC-0030] |
| 9 | **The Smooth Transition** | Be loyal to people and let the work decide. The repo is the memory, and a handoff is not done until the successor can run without you. | `I need you to do a smooth transition` [XQC-0008] |

Each principle's story, practice, anti-patterns and check question:
[`references/principles.md`](skills/swarm-harness/references/principles.md).

## How a swarm runs

<p align="center">
  <img src="assets/swarm-loop.png" alt="One line of score between repeat signs, with rehearsal marks A to G: plan the wave, spawn disciples, hold the cap, stay responsive, proof and merge, ledger, handoff, then back to the start for the next wave. A red fermata marked G.P. is PAUSE, which stops every step." width="100%">
</p>

1. **Plan the wave.** Take the order: plain intent is enough, spells
   expand from `.swarm/spells.md`, and technical questions never go back up
   to you. Then split the work into departments with disjoint scopes, each
   with a done test and a weight tag (light or heavy).
2. **Spawn the disciples.** The whole wave in parallel, in the background,
   one git worktree per code department.
3. **Hold the cap.** Default 6 at once, one heavy local job per machine.
   `PAUSE PAUSE PAUSE IT PAUSE IT` [XQC-0012] stops everything.
4. **Stay responsive.** The orchestrator never blocks. Small requests jump
   the queue, and only the agent addressed answers.
5. **Proof and merge.** Done means an artifact you can see: a diff, test
   output, a screenshot. Competing versions are judged blind.
6. **Ledger.** One line per wave: width, spend, what was finished with
   proof.
7. **Handoff.** `.swarm/HANDOFF.md` and `.swarm/lexicon.md` kept current so
   any lead can be replaced.

The full loop is in [`SKILL.md`](skills/swarm-harness/SKILL.md).

## Why these rules

<p align="center">
  <img src="assets/failure-to-rule.png" alt="Rehearsal notes. Each row pairs a bar of notation with a failure on stream and the rule it became: about 50 subagents and a crash, Blender on his own machine, new agents who did not know the code words, instructions slipped into chat, 8K spent with nothing finished, and a messy handoff." width="100%">
</p>

The streams were a stress test of agent swarms, and every rule here was paid
for on camera:

| On stream | The rule now |
| --- | --- |
| About 50 subagents at once, then a PC crash | 3: a hard cap, ramped in steps |
| Agents ran Blender on his machine: `ALL OF THEM?` [XQC-0016] | 3: one heavy local job per machine |
| New Astra agents did not know the code words: `they don't know what kind of code words we use` [XQC-0011] | 4: the lexicon lives in the repo, and newcomers define it back |
| A viewer slipped instructions into the chat the agents read | 1: only the conductor gives orders; everything else is data |
| `8K down and nothing really was finished` [XQC-0030] | 8: a ledger, and every wave must finish something |
| `switching over to Astra was a big, big problem` [XQC-0031] | 9: a handoff file kept current, one department handed over first |

What worked is kept at full strength: width, speed, spells, blind tests,
proof on demand, and research verdicts that held even when he disliked the
answer.

## What makes this different

- **His words, not imitations.** Every line attributed to him is verbatim,
  with a link to his post, his chat log or the clip.
- **Graded sources.** Each verse has a tier: S (he wrote it), A (clip
  attached), B (text recap). Unproven lines wait in
  [`canon/unverified.yaml`](canon/unverified.yaml) until a source turns up.
- **Apocrypha kept apart.** Prompts other people wrote in his style live in
  [`apocrypha/`](apocrypha/APOCRYPHA.md), never in the canon.
- **Clean edition.** No profanity, by rule. Lines that only exist with
  profanity are left out, never censored or reworded.
- **Enforced in CI.** The build fails if a quote in the docs is not an exact
  part of the canon, or if profanity slips in.

## Install

Claude Code (personal skills folder). Clone once, then link, so `git pull`
brings the daily updates:

```bash
git clone https://github.com/haoranlustat/swarm-harness-xqc ~/src/swarm-harness-xqc
mkdir -p ~/.claude/skills
ln -s ~/src/swarm-harness-xqc/skills/swarm-harness ~/.claude/skills/swarm-harness
```

Or copy `skills/swarm-harness/` into a project's `.claude/skills/`.

Other agents (Codex, Cursor, Gemini CLI and others): point them at
[`AGENTS.md`](AGENTS.md), or copy `skills/swarm-harness/` to wherever your
agent loads skills from. The skill is plain Markdown.

## Use

Talk to your agent the way he did. A short session:

```text
you    add a garage with five car types, AND SWARM IT
agent  WAVE 1 · width 3/6 · heavy 0/1 · effort medium
       DEPT      GOAL                     DONE TEST
       models    5 car models             files load, 0 errors
       garage    garage scene + spawns    map loads with garage
       ui        car picker menu          picker opens and selects
you    PAUSE IT
agent  Paused. 3 disciples stopped, nothing new spawned. Board above.
you    ok go. and prove it when it's done
agent  WAVE 1 done · tests 12/12 · screenshot garage.png · ledger updated
```

| You say | The swarm does |
| --- | --- |
| `AND SWARM IT` [XQC-0004] | Splits the work into departments, one parallel agent each |
| `start mass swarming` [XQC-0006] | Widest swarm the task supports, up to the cap |
| `let's swarm a little bit less maybe` [XQC-0013] | Halves the next wave |
| `PAUSE PAUSE PAUSE IT PAUSE IT` [XQC-0012] | Stops every agent now |
| `give me a flat out yes or no answer` [XQC-0005] | Research swarm: YES, NO or NO PUBLIC EVIDENCE, with sources |
| `just prove that you're not lying` [XQC-0019] | Shows the files, diffs and test output behind every claim |
| `I need you to do a smooth transition` [XQC-0008] | Hands over from the repo so another model can take command |
| `I'm not trying to look broke` [XQC-0021] | Raises reasoning effort |
| "new spell: ship = run tests, fix, commit, push" | Saves a spell; later just say "ship" |

The full mapping is in [`SKILL.md`](skills/swarm-harness/SKILL.md).

## The canon

[`canon/CANON.md`](canon/CANON.md) lists every verse with its tier, context
and source. A few:

| Id | Tier | Verse |
| --- | --- | --- |
| XQC-0002 | S | kk tomorrow we need to work on new "spells" aka like, prompt-abilities, to shortcut some yapping. then I can use those spells like a caster and basically shorten the prompts into a few words and get ideas out in SECONDS |
| XQC-0006 | A | start mass swarming |
| XQC-0009 | A | I have like a civilian computer… I don't have like a Jensen Super Titan |
| XQC-0012 | B | PAUSE PAUSE PAUSE IT PAUSE IT |
| XQC-0029 | B | me and Claude, we have a code |
| XQC-0032 | B | and remember, don't use your brain. use AI. bye. |

Rules for what counts as canon: [`DOCTRINE.md`](DOCTRINE.md).

## Contributing a verse

1. Find his post, his chat line, or a post carrying the clip.
2. `python scripts/fetch_post.py <post URL>` prints the exact text, time and
   whether a clip is attached.
3. Add the entry to `canon/canon.yaml` (or to `canon/unverified.yaml` if you
   only have a secondary source). Copy the text exactly. If it contains
   profanity, leave it out or keep only a clean, contiguous excerpt.
4. `pip install pyyaml && python scripts/build_canon.py`, then open a PR.

Changes to the principles are welcome too. Keep the commentary ours and
ground every new claim in a canon verse or in what happened on stream.

## Daily updates

New verses are added from his posts, his chat log and clip accounts, and
waiting lines are promoted when their clip turns up. See
[`UPDATING.md`](UPDATING.md) and [`CHANGELOG.md`](CHANGELOG.md).

## Disclaimer

Fan-made and unofficial. Not affiliated with or endorsed by xQc, Anthropic or
OpenAI. Quotes are short, attributed excerpts for commentary; they belong to
their speaker and are not covered by this repo's license. Clips belong to
their creators. Transcriptions by clip accounts may contain errors; the tier
tells you how much to trust each line. The principle names, mantras,
illustrations and all other commentary are this repo's own work.

License: MIT for the code, the illustrations and the text written for this
repo.

Repo is created by Claude Code's Swarm, aka, ultracode!
