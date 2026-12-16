# Contributing

## Add a line he said

1. Find his post, his chat line, or a post that carries the clip.
2. `python scripts/fetch_post.py <post URL>` prints the exact text, the time
   and whether a clip is attached.
3. Add the entry to `canon/canon.yaml`, or to `canon/unverified.yaml` if you
   only have a secondary source. Copy the text exactly. If it contains
   profanity, leave it out, or keep only a clean, contiguous part of it.
4. `pip install pyyaml && python scripts/build_canon.py`, then open a pull
   request.

What counts as canon: [`DOCTRINE.md`](DOCTRINE.md). How the regular update
works: [`UPDATING.md`](UPDATING.md).

## Add a move

Copy a small skill such as `skills/zerg-it/` (its `SKILL.md` and
`agents/openai.yaml`), rename it, open it with his line quoted with its
canon id, add its name to `COMMANDS` in `scripts/pack.py`, and run
`python scripts/build_canon.py`. The tables in the README and in
`swarm-help` update themselves.

## Change a rule

Welcome. Keep the commentary ours, and ground every new claim in a canon line
or in something that happened on stream.
