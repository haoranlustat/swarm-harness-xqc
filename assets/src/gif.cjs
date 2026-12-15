// Record ../hero.gif from the timeline in hero.html (window.setT).
// Usage: node gif.cjs [--fps 12] [--hold 2.5] [--width 2560] [--out file]
// Needs ffmpeg on PATH.
const path = require("path");
const fs = require("fs");
const os = require("os");
const { execFileSync } = require("child_process");
const { chromium } = require("playwright");

(async () => {
  const args = process.argv.slice(2);
  const opt = { fps: 12, hold: 2.5, width: 2560, out: path.join(__dirname, "..", "hero.gif") };
  for (let i = 0; i < args.length; i++) {
    const key = args[i].replace(/^--/, "");
    opt[key] = key === "out" ? path.resolve(args[++i]) : Number(args[++i]);
  }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "hero-gif-"));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: opt.width / 1280 });
  page.on("pageerror", (e) => console.log(`pageerror: ${e.message}`));
  await page.goto("file://" + path.join(__dirname, "hero.html"));
  await page.evaluate(() => window.renderDone);
  const end = await page.evaluate(() => window.END);
  const el = await page.$(".canvas");
  const frames = Math.round(end * opt.fps) + 1;
  for (let i = 0; i < frames; i++) {
    await page.evaluate((t) => window.setT(t), Math.min(end, i / opt.fps));
    await el.screenshot({ path: path.join(dir, `f${String(i).padStart(4, "0")}.png`) });
  }
  await browser.close();
  // Hold the last frame, then loop.
  const last = path.join(dir, `f${String(frames - 1).padStart(4, "0")}.png`);
  const holdFrames = Math.round(opt.hold * opt.fps);
  for (let i = 0; i < holdFrames; i++) fs.copyFileSync(last, path.join(dir, `f${String(frames + i).padStart(4, "0")}.png`));
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-framerate", String(opt.fps), "-i", path.join(dir, "f%04d.png"),
    "-vf", "split[a][b];[a]palettegen=max_colors=96:stats_mode=full[p];[b][p]paletteuse=dither=none:diff_mode=rectangle",
    "-loop", "0", opt.out], { stdio: "inherit" });
  fs.rmSync(dir, { recursive: true, force: true });
  console.log(`${path.basename(opt.out)}: ${frames + holdFrames} frames at ${opt.fps} fps, ${(fs.statSync(opt.out).size / 1e6).toFixed(2)} MB`);
})();
