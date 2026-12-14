# Changelog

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
