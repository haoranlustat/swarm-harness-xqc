# Image sources

The README images are built in HTML and CSS to look like a live stream: the
swarm is a grid of agent terminals, and what he said out loud shows up as a
live caption. Every line shown as his is verbatim and carries its canon id.
Agent output in the terminals is illustrative.

| Page | Output | What it shows |
| --- | --- | --- |
| `hero.html` | `../hero.png` | The swarm on stream, his caption, the title bar |
| `principles.html` | `../principles.png` | The nine rules as one stream panel, each with what he said |
| `failure-to-rule.html` | `../failure-to-rule.png` | Four clips from the streams and the rule each became |
| `cover.html` | `../cover.png` | A 3:4 cover for social posts |

Shared code: `stream.css` (colours, type, panes, captions) and `stream.js`
(terminal panes and captions).

Rules for the pages:

- One idea per image.
- Only canon lines are shown as his words, with their ids. The rules and
  everything else are ours.
- English only, no likeness of any real person, no platform logos.

Earlier editions are in the history: the printed score at commit `ea0f3fa`,
and a busier stream edition with a chat column at `06355af`.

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
