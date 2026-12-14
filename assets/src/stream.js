// Building blocks for the stream-frame images: terminal panes, chat, captions.
// Only his canon lines are ever shown as his words; other chat is drawn as
// grey bars, never as invented text.
(function () {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  // "{g}text{/}" colour tags -> spans (see .c-* in stream.css)
  const fmt = (line) => esc(line).replace(/\{([a-z])\}/g, '<span class="c-$1">').replace(/\{\/\}/g, "</span>");

  // Small deterministic PRNG so every render is identical.
  function rng(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const T = (lines) => lines.trim().split("\n").map((l) => l.replace(/^ {4}/, ""));

  // What each department's agent is doing. Illustrative agent output only.
  const LOG = {
    lead: T(`
    {d}wave 3 · 6 departments · cap 6{/}
    {g}●{/} Task({c}cars: handling and drift{/})
    {g}●{/} Task({c}island: terrain and biomes{/})
    {g}●{/} Task({c}graphics: lighting and sky{/})
    {g}●{/} Task({c}gameplay: rounds and spawns{/})
    {g}●{/} Task({c}loot: drop tables{/})
    {g}●{/} Task({c}qa: tests for every merge{/})
      {d}⎿  6 agents running in the background{/}
    {o}✻ Conducting…{/} {d}(2m 04s){/}`),
    cars: T(`
    {g}●{/} Read({c}src/cars/Chassis.luau{/})
      {d}⎿  Read 214 lines{/}
    {g}●{/} Update({c}src/cars/Chassis.luau{/})
      {d}⎿  Updated with 18 additions and 4 removals{/}
    {g}●{/} Bash({c}rojo build -o game.rbxlx{/})
      {d}⎿  Built game.rbxlx in 1.9s{/}
    {g}●{/} Read({c}src/cars/Wheels.luau{/})
      {d}⎿  Read 96 lines{/}
    {o}✻ Cooking…{/} {d}(41s · ↑ 6.2k tokens){/}`),
    island: T(`
    {g}●{/} Task({c}island: terrain pass{/})
      {d}⎿  Spawned 3 helpers{/}
    {g}●{/} Read({c}src/island/Terrain.luau{/})
      {d}⎿  Read 388 lines{/}
    {g}●{/} Update({c}src/island/Biomes.luau{/})
      {d}⎿  Updated with 42 additions{/}
    {g}●{/} Bash({c}lune run scripts/heightmap.luau{/})
      {d}⎿  Wrote heightmap 2048x2048{/}
    {o}✻ Brewing…{/} {d}(1m 12s · ↑ 9.8k tokens){/}`),
    graphics: T(`
    {g}●{/} Read({c}src/graphics/Lighting.luau{/})
      {d}⎿  Read 120 lines{/}
    {g}●{/} Update({c}src/graphics/Lighting.luau{/})
      {d}⎿  Future lighting on, bloom 0.4{/}
    {g}●{/} Write({c}src/graphics/Sky.luau{/})
      {d}⎿  Wrote 64 lines{/}
    {g}●{/} Bash({c}npm run shot -- island{/})
      {d}⎿  Saved shots/island-dusk.png{/}
    {o}✻ Cooking…{/} {d}(22s · ↑ 3.4k tokens){/}`),
    gameplay: T(`
    {g}●{/} Read({c}src/gameplay/Round.server.luau{/})
      {d}⎿  Read 301 lines{/}
    {g}●{/} Update({c}src/gameplay/Round.server.luau{/})
      {d}⎿  Updated with 25 additions and 9 removals{/}
    {g}●{/} Grep({c}"OnPlayerSpawn"{/})
      {d}⎿  Found 4 files{/}
    {g}●{/} Update({c}src/gameplay/Spawn.server.luau{/})
      {d}⎿  Updated with 7 additions{/}
    {o}✻ Simmering…{/} {d}(35s · ↑ 4.1k tokens){/}`),
    loot: T(`
    {g}●{/} Read({c}src/loot/DropTable.luau{/})
      {d}⎿  Read 77 lines{/}
    {g}●{/} Update({c}src/loot/DropTable.luau{/})
      {d}⎿  Rarity weights rebalanced{/}
    {g}●{/} Write({c}tests/loot.spec.luau{/})
      {d}⎿  Wrote 58 lines{/}
    {g}●{/} Bash({c}lune run tests/loot.spec.luau{/})
      {d}⎿{/}  {g}12 passed{/}{d}, 0 failed{/}
    {o}✻ Cooking…{/} {d}(18s · ↑ 2.2k tokens){/}`),
    qa: T(`
    {g}●{/} Bash({c}lune run tests/all.luau{/})
      {d}⎿{/}  {g}86 passed{/}{d},{/} {r}2 failed{/}
    {g}●{/} Read({c}tests/cars.spec.luau{/})
      {d}⎿  Read 140 lines{/}
    {g}●{/} Update({c}src/cars/Wheels.luau{/})
      {d}⎿  Fixed nil grip on wet roads{/}
    {g}●{/} Bash({c}lune run tests/all.luau{/})
      {d}⎿{/}  {g}88 passed{/}{d}, 0 failed{/}
    {o}✻ Verifying…{/} {d}(9s · ↑ 1.1k tokens){/}`),
    ui: T(`
    {g}●{/} Read({c}src/ui/Hud.client.luau{/})
      {d}⎿  Read 166 lines{/}
    {g}●{/} Update({c}src/ui/Hud.client.luau{/})
      {d}⎿  Speedometer and lap timer{/}
    {g}●{/} Write({c}src/ui/Shop.client.luau{/})
      {d}⎿  Wrote 203 lines{/}
    {o}✻ Cooking…{/} {d}(27s · ↑ 5.0k tokens){/}`),
    npc: T(`
    {g}●{/} Glob({c}src/npc/**/Guard*.luau{/})
      {d}⎿  Found 75 files{/}
    {g}●{/} Update({c}src/npc/Guard.luau{/})
      {d}⎿  Arms added to guard 41 of 75{/}
    {g}●{/} Update({c}src/npc/Guard.luau{/})
      {d}⎿  Arms added to guard 42 of 75{/}
    {o}✻ Cooking…{/} {d}(3m 40s · ↑ 21k tokens){/}`),
    build: T(`
    {g}●{/} Bash({c}git worktree add ../wt-loot{/})
      {d}⎿  Preparing worktree (new branch 'loot'){/}
    {g}●{/} Bash({c}git merge --no-ff cars{/})
      {d}⎿  Merge made by the 'ort' strategy.{/}
    {g}●{/} Bash({c}rojo build -o game.rbxlx{/})
      {d}⎿  Built game.rbxlx in 2.3s{/}
    {o}✻ Merging…{/} {d}(31s · ↑ 3.0k tokens){/}`),
    render: T(`
    {g}●{/} Bash({c}blender -b island.blend -a{/})
      {d}⎿  Fra:12 Mem:7.9G | Rendering 64/400 samples{/}
      {d}⎿  Fra:13 Mem:8.1G | Rendering 12/400 samples{/}
    {o}✻ Rendering…{/} {d}(6m 18s){/}`),
  };

  function pane({ who, dept, st = "run", stLabel, lines, cls = "", log }) {
    const label = stLabel || { run: "running", wait: "waiting", done: "done", stop: "paused" }[st];
    const body = (lines || LOG[log || dept] || []).map(fmt).join("\n");
    return `<div class="pane ${cls}"><div class="pane-h"><span class="who">${esc(who)}</span>` +
      (dept ? `<span class="dept">${esc(dept)}</span>` : "") +
      `<span class="st ${st}">${label}</span></div><div class="pane-b">${body}</div></div>`;
  }

  // Chat: anonymous bars, with his own typed lines (canon) where asked.
  // items: numbers = how many anonymous messages; {text, id} = his message.
  const NAME_COLORS = ["#7aa2f7", "#9ece6a", "#e0af68", "#bb9af7", "#7dcfff", "#f7768e", "#73daca", "#ff9e64"];
  function chat(items, seed = 7) {
    const r = rng(seed);
    const anon = () => {
      const nameW = 34 + Math.round(r() * 46);
      const c = NAME_COLORS[Math.floor(r() * NAME_COLORS.length)];
      const lines = r() < 0.3 ? 2 : 1;
      let html = `<div class="msg"><span class="nb" style="width:${nameW}px;background:${c}"></span>`;
      for (let i = 0; i < lines; i++) {
        const w = i === 0 ? 60 + Math.round(r() * (lines === 2 ? 130 : 150)) : 40 + Math.round(r() * 160);
        html += `<span class="tb" style="width:${w}px"></span>`;
      }
      return html + "</div>";
    };
    return items.map((it) => {
      if (typeof it === "number") return Array.from({ length: it }, anon).join("");
      return `<div class="msg his"><span class="name">xQc</span>: ${esc(it.text)}<span class="id">${it.id}</span></div>`;
    }).join("");
  }

  // A live caption for something he said out loud (stream-voice lines).
  const cc = (text, id) => `<span class="cc">${esc(text)}<span class="id">${id}</span></span>`;

  window.S = { esc, fmt, rng, LOG, pane, chat, cc };
})();
