// Render each page to PNG, by default into assets/ at 2x.
// Usage: node render.cjs [--scale 2] [--out dir] [page ...]
// Then: python3 quantize.py ../*.png   (shrinks the files about 3x)
// Pages with a photo are saved as JPEG instead and need no quantizing.
// "clip-<key>" renders the stream card <key> from clip.html.
const path = require("path");
const fs = require("fs");
const { chromium } = require("playwright");

const CLIPS = ["clip-zerg-go", "clip-something-new", "clip-will-not-rest", "clip-talk-to-him"];
const PAGES = ["hero", "principles", "failure-to-rule", "cover", "slop-wide", "slop-tall", "social", "icon", ...CLIPS];
const PHOTO_PAGES = new Set(["slop-wide", "slop-tall", "social", ...CLIPS]);

(async () => {
  const args = process.argv.slice(2);
  let scale = 2;
  let out = path.join(__dirname, "..");
  const names = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--scale") scale = Number(args[++i]);
    else if (args[i] === "--out") out = path.resolve(args[++i]);
    else names.push(args[i]);
  }
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  for (const name of names.length ? names : PAGES) {
    const isClip = name.startsWith("clip-");
    const file = path.join(__dirname, isClip ? "clip.html" : `${name}.html`);
    if (!fs.existsSync(file)) continue;
    const page = await browser.newPage({ viewport: { width: 1400, height: 2200 }, deviceScaleFactor: scale });
    page.on("pageerror", (e) => console.log(`[${name}] pageerror: ${e.message}`));
    page.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") console.log(`[${name}] ${m.type()}: ${m.text()}`); });
    await page.goto("file://" + file + (isClip ? `?c=${name.slice(5)}` : ""));
    await page.waitForFunction(() => window.renderDone !== undefined, null, { timeout: 10000 });
    const status = await page.evaluate(() => window.renderDone);
    if (status !== "ok") console.log(`[${name}] render: ${status}`);
    await page.evaluate(() => document.fonts.ready);
    const el = await page.$(".canvas");
    if (PHOTO_PAGES.has(name) || isClip) await el.screenshot({ path: path.join(out, `${name}.jpg`), type: "jpeg", quality: 88 });
    else await el.screenshot({ path: path.join(out, `${name}.png`), omitBackground: false });
    const box = await el.boundingBox();
    console.log(`${name}: ${Math.round(box.width)}x${Math.round(box.height)} @${scale}x`);
    await page.close();
  }
  await browser.close();
})();
