# Image sources

The README images are built in HTML and CSS to look like a live stream: the
swarm is a grid of agent terminals, and what he said out loud shows up as a
live caption. Every line shown as his is verbatim and carries its canon id.
Agent output in the terminals is illustrative.

| Page | Output | What it shows |
| --- | --- | --- |
| `hero.html` | `../hero.png`, `../hero.gif` | The swarm on stream, his caption, the title bar. `gif.cjs` records the animated version from the page's timeline. |
| `principles.html` | `../principles.png` | The ten rules as one stream panel, each with what he said |
| `failure-to-rule.html` | `../failure-to-rule.png` | Four clips from the streams and the rule each became |
| `cover.html` | `../cover.png` | A 3:4 cover for social posts |
| `slop-wide.html` | `../slop-wide.jpg` | His line `My job is to write slop prompts.` [XQC-0041] next to a frame from his stream |
| `slop-tall.html` | `../slop-tall.jpg` | The same card at 3:4, for social posts |
| `social.html` | `../social.jpg` | The repo's link preview (Settings, Social preview) |
| `icon.html` | `../icon.png` | The plugin icon |
| `clip.html?c=<card>` | `../clip-<card>.jpg` | Stream cards at 3:4: a frame from a clip and his line from it. The cards and their lines are listed in the page. |

Shared code: `stream.css` (colours, type, panes, captions) and `stream.js`
(terminal panes and captions).

Rules for the pages:

- One idea per image.
- Only canon lines are shown as his words, with their ids. The rules and
  everything else are ours.
- English only, no platform logos.
- No likeness of any real person, with one exception: a frame of him from
  a public clip of his stream, credited. `slop-photo.jpg` is a frame from
  the "AND SWARM IT" clip (https://x.com/drahirt/status/2131113498423828853),
  cropped above the platform logo. The stream cards use frames from clips
  posted by @drahirt, each cropped above the platform logo:
  `photos/zerg-go.jpg` and `photos/something-new.jpg` from
  https://x.com/drahirt/status/2132225614715502898, `photos/will-not-rest.jpg`
  from https://x.com/drahirt/status/2131534152738435185 and
  `photos/talk-to-him.jpg` from https://x.com/drahirt/status/2131628868721369456.

Earlier editions are in the history: the printed score at commit `ea0f3fa`,
and a busier stream edition with a chat column at `06355af`.

## Render

```bash
cd assets/src
npm install
npx playwright install chromium   # if no Chromium is installed yet
node render.cjs                   # writes ../*.png at 2x
python3 quantize.py ../*.png      # needs Pillow; the .jpg cards need no quantizing
node gif.cjs                      # writes ../hero.gif (needs ffmpeg)
```

`node render.cjs --scale 1 --out preview hero` renders one page at 1x for a
quick look.
