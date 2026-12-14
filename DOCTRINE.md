# Doctrine

This repo is strict about one thing: **what xQc actually said.**

Other xQc skill repos write prompts *in his style*. That is fine, and some of
them are good engineering. This repo keeps the scripture (his verbatim words,
with sources) apart from the commentary (what a swarm should do when it hears
them), and enforces the split in CI.

## The articles

1. **Only his words.** The canon holds lines xQc said or wrote. Nothing written
   by fans, journalists, Claude, Astra or chat goes in, however good it sounds.
2. **Verbatim.** Character for character, as the source prints it: caps,
   typos (`IM`, `CANT`), ellipses. Nobody fixes his grammar. One exception,
   for spoken lines only: case and apostrophes cannot be heard, so a spoken
   line that a transcript sets in all caps may be written in sentence case
   with its apostrophes (`THATS` becomes `That's`). The words, their order
   and all other punctuation stay exactly as printed, the transcript is kept
   as a variant, and the verse is marked `normalized: true`. CI checks that
   nothing but case and apostrophes changed. His own typed words (tier S)
   are never normalized.
3. **Clean.** No profanity anywhere in the repo. A line that contains
   profanity is left out. It is never censored with asterisks and never
   reworded. If an exact, contiguous part of the line is clean and carries the
   meaning, that part may be kept and is marked as an excerpt. Parts are never
   stitched together.
4. **Provenance.** Every verse links to something anyone can open: his post,
   the bot that archives his chat, or a post carrying the clip.
5. **Tiers.**
   - **S - Scripture.** Written by him: his X account, or his Twitch chat
     archived word for word by the @xQcChatMessages bot.
   - **A - Attested.** Spoken on stream, transcribed in a post that carries
     the clip, so anyone can check the transcription.
   - **B - Recap.** Spoken on stream, transcribed in a text recap without the
     clip. Canon, but the weakest kind; promoted when the clip turns up.
   - **C - Reported.** Secondary sources only (articles, fan repos, search
     summaries). Not canon. Lives in the waiting room
     (`canon/unverified.yaml`).
6. **No harmonizing.** When two sources transcribe a line differently, the
   verse follows the higher tier and the others are kept as `variants`.
7. **Promotion and demotion.** A verse moves up when a better source is found
   (for example a VOD timestamp for a tier B line). It moves down, or out, if
   its source disappears or footage contradicts it. Every move is logged in
   `CHANGELOG.md`.
8. **Commentary is ours.** The skill's actions, the lexicon meanings and every
   explanation in this repo are our words. They are never attributed to him.
   Inline quotes are written as `` `text` [XQC-0000] `` and the build fails if
   the text is not an exact part of that verse.
9. **Neutral context.** Context notes say what he was doing with the swarm.
   They do not repeat claims about third parties.
10. **Misattributions are recorded**, so they are not added by mistake. See
    the `misattributed` list in `canon/unverified.yaml`.

Not affiliated with or endorsed by xQc, Anthropic or OpenAI.
