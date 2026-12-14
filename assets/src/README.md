# Image sources

The README images are frames from a live stream, built in HTML and CSS: the
swarm is a grid of agent terminals, the chat runs down the side, and his
lines appear the way they were said. Lines he typed in chat show up in the
chat column; lines he said out loud show up as live captions. Every one is
verbatim and carries its canon id. Other viewers' messages are drawn as grey
bars, never as invented text.

| Page | Output | What it shows |
| --- | --- | --- |
| `hero.html` | `../hero.png` | The stream: agent terminals, chat, the title bar |
| `principles.html` | `../principles.png` | The nine principles as stream panels with chat-command nicknames |
| `swarm-loop.html` | `../swarm-loop.png` | The seven steps as video chapters on loop, paused |
| `failure-to-rule.html` | `../failure-to-rule.png` | Six clips from the streams and the rule each became |
| `cover.html` | `../cover.png` | A 3:4 cover for social posts |

Shared code: `stream.css` (colours, type, panes, chat, captions) and
`stream.js` (terminal panes, chat bars, captions). Agent output in the panes
is illustrative.

Rules for the pages:

- Only canon lines are shown as his words, with their ids. Names, mantras and
  command nicknames are ours.
- English only, no likeness of any real person, no platform logos.

An earlier edition drawn as a printed score is kept in the history at commit
`ea0f3fa`.

## Render

```bash
cd assets/src
npm install
npx playwright install chromium   # if no Chromium is installed yet
node render.cjs                   # writes ../*.png at 2x
python3 quantize.py ../*.png      # needs Pillow
```

`node render.cjs --scale 1 --out preview hero` renders one page at 1x for a
quick look.
