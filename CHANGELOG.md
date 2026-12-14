# Changelog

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
