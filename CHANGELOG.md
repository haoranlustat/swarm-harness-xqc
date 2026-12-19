# Changelog

## 2026-12-19 - Canon update: show what the tokens buy

- Added, tier A (a post carrying the clip):
  - `You're melting water as we speak. I want to be reassured that it's being used properly.`
    [XQC-0050], to Claude, Dec 12. Checked against the clip audio. Principle
    6 quotes it and adds a practice (small updates during long work, so the
    conductor sees what the spend buys), and the skill answers to it.
- Promoted: none. No post was found that transcribes XQC-0047 or the
  waiting-room lines, or that carries a clip for a tier B verse.
- Removed: none.
- Sources: six new official videos (Dec 18-19), lead 9 widened to the
  streams of Dec 15-19.
- Checked without a new verse: clip posts by @alexmichael from Dec 12-14
  (one transcribes only a line with profanity, the others carry captions,
  not his words) and recaps of the Dec 17-19 streams (paraphrases only).
  His own posts on X and the chat bot could not be listed without a login.
- Not done this run: the platform pages (checked 2026-12-14).

## 2026-12-18 - The zerg age

- The README now says, under its opening line, that his word since Dec 13 is
  ZERG IT, quoting `When I say ZERGING, you 10x the efforts` [XQC-0037], and
  points to `/zerg-it`. Nothing else changes: SWARM IT stays the headline.

## 2026-12-17 - Canon update: the token allowance

- Added, tier A (a post carrying the clip):
  - `Tibo loaded the tokens up, maxed out, juiced the tokens up crazy… since we're juicing up, can we crank it up a notch`
    [XQC-0049], to chat on the Codex stream, Dec 13. Checked against the
    clip audio.
- Promoted: none. No post was found that transcribes XQC-0047 or the
  waiting-room lines, or that carries a clip for a tier B verse.
- Removed: none.
- Sources: eight new official videos (Dec 15-17), lead 6 narrowed, and a new
  lead for the streams of Dec 15-17.
- Checked without a new verse: the clip posts about his motion capture and
  ping pong game, and recaps of his Dec 15-17 streams (paraphrases only).
  His own posts on X and the chat bot could not be listed without a login.
- Not done this run: the platform pages (checked 2026-12-14).

## 2026-12-16 - A pack of skills

Laid out like other popular skill packs: one main skill, small skills you
type, and one skill per principle.

- `swarm-harness` still runs the whole loop. Around it, fifteen moves named
  after what he said, each a small skill that runs when you type it:
  `/swarm-it`, `/mass-swarm`, `/zerg-it`, `/swarm-less`, `/pause-it`,
  `/repopulate`, `/hallucinate`, `/prove-it`, `/yes-or-no`, `/blind-test`,
  `/do-your-job`, `/talk-to-him`, `/make-spell`, `/swarm-ledger`,
  `/smooth-transition`. And `/swarm-help` for which one fits.
- Ten principle skills, `principle-the-baton` to
  `principle-one-score-many-halls`, generated from `principles.md`.
- A Claude Code plugin: `/plugin marketplace add haoranlustat/swarm-harness-xqc`,
  then `/plugin install swarm-harness@swarm-harness-xqc`.
- Every skill has `agents/openai.yaml`, so Codex shows it and runs the moves
  only when typed.
- `scripts/install.sh` installs all the skills. The build generates the
  principle skills and the skill tables, and checks that every skill has the
  same shape (`scripts/pack.py`).
- The README is laid out the same way: install per agent, get started, the
  skills, the principles.

## 2026-12-15 - Animated hero and link preview

- The README opens with `assets/hero.gif`: the caption `SWARM IT` [XQC-0004]
  lands, the lead hands out departments, and the agents start working. It is
  recorded from a timeline in `assets/src/hero.html` by `assets/src/gif.cjs`;
  its last frame is the still `hero.png`, unchanged.
- `assets/social.jpg`, a 2:1 link preview for the repo, built from
  `assets/src/social.html`.

## 2026-12-15 - Canon update: ZERG IT, the sweatshop, and stream cards

Run by hand after the scheduled run of 2026-12-15 could not push. Its
findings were checked again here against the posts and the clip audio.

- Added, tier A (posts carrying the clip):
  - `The swarm will not rest` [XQC-0042], to Claude, Dec 11.
  - `We have to repopulate the sweatshop before I get mad` [XQC-0043],
    to Claude, Dec 12. Excerpt: the post goes on with profanity.
  - `Don't talk to me talk to him` [XQC-0044], to Astra, Dec 12.
  - `I want you to hallucinate as much as you can… after that you're fired anyway`
    [XQC-0045], to the agent in the Codex app, Dec 14.
  - `These people are living in the past. I am making something new.`
    [XQC-0046], to the agent in the Codex app, Dec 13: the moment he coined
    ZERG IT.
- Added, tier B (a text recap of day 4):
  - `it means you are doing swarming times 10` [XQC-0047], his definition
    of zerging. It can be heard in two clip posts, but neither transcribes
    it.
  - `is there a way to increase that limit?` [XQC-0048], on the default
    subagent limit.
- Promoted XQC-0025 from tier B to A: a post carrying the clip turned up.
  Its text now follows that post, `This is way above my paygrade`
  [XQC-0025]; the recap's wording is kept as a variant.
- XQC-0007 gets an earlier clip post as a second source, and XQC-0037 a
  second transcription as a variant.
- The skill answers to XQC-0043, XQC-0044, XQC-0045 and XQC-0048; principles
  1 to 4 quote the new verses, and principle 2 adds two practices (keep the
  seats full; a free wave of unasked-for ideas merges nothing until the
  conductor picks).
- Apocrypha: the prompt translator @poteto offered him on the prompting call
  (her prompt, not his words), and three new fan repos built around that
  call.
- README: four stream cards, each a frame from a clip with his line from it
  (`assets/clip-*.jpg`, built from `assets/src/clip.html`).
- Sources: seven new official videos, a new clip account, two open leads
  (his translator idea, and a clip transcription to promote XQC-0047).
- Not done this run: the platform pages (checked 2026-12-14).

## 2026-12-14 - The slop-prompts card

- The README now opens with his line `My job is to write slop prompts.`
  [XQC-0041] next to a frame from his stream, and a 3:4 version for social
  posts (`assets/slop-wide.jpg`, `assets/slop-tall.jpg`).
- The image rules allow one exception to "no likeness of a real person": a
  credited frame of him from a public clip of his stream.

## 2026-12-14 - Promoted: "My job is to write slop prompts"

- Promoted U-0008 to XQC-0041, the full line: `You need to execute the code. That's your job. My job is to write slop prompts. Do your job. I'll do my job` [XQC-0041]
  The post's caption names no speaker, but its clip shows his stream, the
  account name xQc in the app, and the line filling his prompt box as he
  dictates it; the audio has all five sentences.
- New rule (DOCTRINE, article 2): case and apostrophes cannot be heard, so a
  spoken line set in all caps may be written in sentence case. The words
  stay exactly as printed, the caps transcript is kept as a variant, and CI
  checks that nothing else changed. His typed words are never touched.
- The line joins principle 1, The Baton, and the skill answers to it: the
  swarm writes, runs and tests the code; the conductor only prompts.

## 2026-12-14 - Every major coding agent, and a tenth principle

- The skill now works in Claude Code, Codex, Antigravity and Grok Build,
  with a page for each in `skills/swarm-harness/references/platforms/` (and
  `other.md` for Copilot, OpenCode, Gemini CLI and the rest). Each page maps
  every move (spawn, cap, pause, effort, spells, proof, merge, ledger) onto
  that agent's own features, and names its traps.
- `scripts/install.sh` puts the skill where each agent looks for it.
- Principle 10, One Score, Many Halls: keep the state of the swarm in plain
  files any agent can read, play each move with the platform's own tools,
  and check each platform's work against its own meter. Drawn from his
  switch from Claude to Astra in Codex, and from the next stream.
- Added XQC-0033 to XQC-0040, from the platform switch and the Codex stream
  of Dec 13-14, including his new word for swarming harder: `ZERG IT`
  [XQC-0038]. The skill answers to it.
- Promoted U-0006 (now XQC-0033, his own post) and U-0007 (now XQC-0035,
  from a post carrying the clip).
- The build checks the skill's frontmatter and that every platform page
  exists.

## 2026-12-14 - Shorter README, simpler images

- README cut down to what the skill does, how to install and use it, the
  nine rules and the note on his words. The steps for adding a line moved to
  `CONTRIBUTING.md`.
- Images simplified to one idea each: the swarm with one caption, the nine
  rules as a single stream panel, and four clips instead of six. The loop
  image and the chat-command nicknames are gone. The busier edition is in
  the history at commit `06355af`.
- The README and the captions say `SWARM IT` [XQC-0004]. He tacked the line
  onto the end of a prompt, so the AND only made sense there. The skill
  still answers to both.

## 2026-12-14 - Stream-frame illustrations

- All README images redrawn as frames from a live stream: the swarm as a
  grid of agent terminals, his typed lines in the chat column, his spoken
  lines as live captions, the principles as stream panels with chat-command
  nicknames, the loop as video chapters, and the failures as clips. A 3:4
  cover for social posts is included.
- Sources in `assets/src/`, rendered with Playwright; the build now also
  scans them for profanity. An earlier same-day edition, drawn as a printed
  score, is kept in the history at commit `ea0f3fa`.

## 2026-12-14 - First release

- Canon: 32 verses from the December 2026 streams, posted 2026-12-10 to
  2026-12-12 (3 tier S, 7 tier A, 22 tier B), 3 of them clean excerpts.
- Waiting room: 8 lines without a primary source yet.
- Misattributions recorded: 7.
- Skill `swarm-harness`, built around "The Conductor's Method": nine
  principles (The Baton; Swarm in Departments; The Civilian Computer; Spells
  and the Code; Answer the Calls; Show Me the Work; The Flat Verdict;
  Patron's Purse, Producer's Ledger; The Smooth Transition), each grounded
  in canon verses and in what happened on stream. Full method in
  `references/principles.md`; the seven-step swarm loop, phrase table,
  lexicon and templates in `SKILL.md`, `lexicon.md` and `protocol.md`.
- Illustrations in `assets/`: hero banner, the principles tree, the swarm
  loop, and what broke on stream mapped to the rule that fixes it.
- Clean edition: profanity check added to the build.
