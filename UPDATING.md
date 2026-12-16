# Daily update

Run once a day while the streams continue. The goal is a small, exact diff:
new verses with sources, promotions, and nothing else.

1. **Collect.** Check every source in `sources/SOURCES.md` for posts, chat
   lines and clips since the last entry in `CHANGELOG.md`. Search X and
   YouTube for new clips of him prompting Claude, Codex or other agents.
2. **Fetch exact text.** For every X post: `python scripts/fetch_post.py <url>`.
   It prints the author, `posted_utc` and whether a clip is attached.
3. **Grade.**
   - His own post or his chat bot: tier S.
   - A post carrying the clip: tier A.
   - A text recap without the clip: tier B.
   - Anything weaker (articles, fan repos, summaries): `canon/unverified.yaml`, tier C.
   - Written by someone else in his style: `apocrypha/APOCRYPHA.md`, never the canon.
4. **Keep it clean.** A line with profanity is left out. If an exact,
   contiguous part of it is clean and carries the meaning, add that part with
   `excerpt: true` and a note. Never censor with asterisks, never reword.
5. **Add.** Copy the text character for character. Give it the next free id
   (`XQC-0041`, ...). Write a neutral, one-line context: what he was doing with
   the swarm. No claims about third parties.
6. **Promote.** If a waiting line (`U-`) or a tier B verse now has a better
   source, move or upgrade it and note the move.
7. **Build.** `python scripts/build_canon.py`. It must print `ok`.
8. **Skill.** If a new verse maps to a new swarm behaviour, add a row to
   `skills/swarm-harness/SKILL.md`. Quote it as `` `text` [XQC-00NN] ``. If
   it is a move the conductor would type as a command, it can also become a
   small skill of its own (see `CONTRIBUTING.md`).
9. **Platforms.** Agents change fast. Open the sources listed at the foot of
   each page in `skills/swarm-harness/references/platforms/` and fix any
   folder, command or limit that moved; update its "checked" date. If a
   skills folder moved, fix `scripts/install.sh` and test it with a
   throwaway home: `HOME=$(mktemp -d) scripts/install.sh all`.
10. **Log and push.** Add a dated section to `CHANGELOG.md` (added, promoted,
   removed, with ids). Commit as `canon: YYYY-MM-DD daily update` and push.
   If nothing new was found, do not commit.
