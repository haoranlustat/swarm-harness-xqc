# Image sources

The README images are typeset pages, not drawings: HTML and CSS for the
text, and real music engraving for the notation, drawn with
[VexFlow](https://www.vexflow.com/) and the Bravura font. The design is a
concert programme. In it, the departments of a swarm are the parts of an
orchestra, a whole-bar fermata is `PAUSE`, and the loop is a repeat sign.

| Page | Output | What it shows |
| --- | --- | --- |
| `hero.html` | `../hero.png` | Title page with a six-part full score |
| `principles.html` | `../principles.png` | The nine principles as a programme with incipits |
| `swarm-loop.html` | `../swarm-loop.png` | The seven steps as rehearsal marks A to G |
| `failure-to-rule.html` | `../failure-to-rule.png` | What broke on stream and the rule it became |
| `cover.html` | `../cover.png` | A 3:4 cover for social posts |

Shared code: `style.css` (paper, ink and one red; Bodoni Moda, EB Garamond,
IBM Plex Mono), `engrave.js` (VexFlow helpers), `score-parts.js` (a short
note syntax), `incipit.js` (one-stave fragments) and `hero-score.js` (the
full score used by the hero and the cover).

Rules for the pages:

- Red is only for his words, verbatim. Lines carry their canon id; the two
  short cues in the score are `AND SWARM IT` [XQC-0004] and
  `PAUSE` [XQC-0012], which the red fermatas stand for. Names, tempo
  markings and glosses are ours.
- English only, no likeness of any real person, no logos.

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
