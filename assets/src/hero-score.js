// The full-score fragment shared by the hero banner and the cover.
// drawHeroScore(host, { origin: {x, y}, W, H, scale, bars, nameGap })
(function () {
  window.drawHeroScore = async function (host, o) {
  const E = window.Engrave, P = window.ScoreParts;
  await E.init();
  const ORIGIN = o.origin;
  const W = o.W, H = o.H, SCALE = o.scale;
  const s = E.surface(host, W, H, SCALE);
  const V = s.V;

  const parts = [
    { name: "Cars", clef: "treble", bars: [
      "e/4:q g/4:8 c/5:8 e/5:q d/5:q",
      "f/5:8d e/5:8d d/5:8d c/5:8d b/4:8d c/5:8d d/5:8d e/5:8d",
      "g/4:16u a/4:16u b/4:16u c/5:16u d/5:16u e/5:16u f/5:16u g/5:16u e/5:q c/5:q>",
      "c/5,e/5,g/5:w@" ] },
    { name: "Island", clef: "treble", bars: [
      "r:w",
      "c/4,e/4,g/4:q d/4,f/4,a/4:q e/4,g/4,b/4:q f/4,a/4,c/5:q",
      "e/4,g/4,c/5:qu e/4,g/4,c/5:qu f/4,a/4,c/5:qu g/4,b/4,d/5:qu",
      "e/4,g/4,c/5:w@" ] },
    { name: "Graphics", clef: "treble", bars: [
      "r:w",
      "g/4:h a/4:h",
      "e/4:8u g/4:8u f/4:8u a/4:8u g/4:8u b/4:8u a/4:8u c/5:8u",
      "g/4,c/5:w@" ] },
    { name: "Gameplay", clef: "treble", bars: [
      "r:w",
      "c/4:8 g/4:8 c/4:8 g/4:8 d/4:8 a/4:8 e/4:8 b/4:8",
      "e/4:16u f/4:16u g/4:16u a/4:16u b/4:16u a/4:16u g/4:16u f/4:16u e/4:hu",
      "e/4,g/4:w@" ] },
    { name: "Loot", clef: "bass", bars: [
      "r:w",
      "c/3:q e/3:q g/3:q e/3:q",
      "c/3:8u e/3:8u c/3:8u e/3:8u g/2:8u c/3:8u g/2:8u c/3:8u",
      "c/3,g/3:w@" ] },
    { name: "QA", clef: "bass", bars: [
      "r:w",
      "r:h c/3:q g/2:q",
      "c/3:q> e/3:q> g/3:q> c/3:q>",
      "c/3:w@" ] },
  ];

  const TOP = 100, PITCH = 82;                 // staff top line, distance between staves
  const BARS = o.bars || [218, 166, 210, 116]; // bar widths in score units
  const X0 = 6;
  const xs = [X0];
  BARS.forEach((w) => xs.push(xs[xs.length - 1] + w));

  // Build staves bar by bar.
  const staves = parts.map(() => []);
  parts.forEach((p, i) => {
    BARS.forEach((w, b) => {
      const st = E.stave(s, xs[b], TOP + i * PITCH, w, {
        clef: b === 0 ? p.clef : null,
        time: b === 0 ? "4/4" : null,
        end: b === BARS.length - 1 ? V.Barline.type.END : null,
      });
      staves[i].push(st);
    });
  });
  // Align the first bar's note start across treble and bass staves.
  if (V.Stave.formatBegModifiers) V.Stave.formatBegModifiers(staves.map((r) => r[0]));
  staves.flat().forEach((st) => st.draw());

  // Group bracket and barlines through the whole system.
  const first = staves[0], last = staves[staves.length - 1];
  const conn = (a, b, type) => new V.StaveConnector(a, b).setType(type).setContext(s.ctx).draw();
  conn(first[0], last[0], "bracket");
  conn(first[0], last[0], "singleLeft");
  for (let b = 0; b < BARS.length - 1; b++) conn(first[b], last[b], "singleRight");
  conn(first[BARS.length - 1], last[BARS.length - 1], "boldDoubleRight");

  // Notes, formatted per bar across all staves.
  const drawn = [];
  for (let b = 0; b < BARS.length; b++) {
    const pairs = parts.map((p, i) => [staves[i][b], P.notes(s, p.bars[b], p.clef)]);
    E.bar(s, pairs, { beamGroups: b === 0 ? [new V.Fraction(2, 8)] : [new V.Fraction(4, 8)] });
    drawn.push(pairs);
  }

  // Dynamics and hairpin.
  const bottom = (i) => TOP + i * PITCH + 40;
  const firstNoteX = (b, i) => drawn[b][i][1][0].getAbsoluteX();
  E.glyph(s, E.G.p, firstNoteX(0, 0) - 4, bottom(0) + 24, 30);
  E.glyph(s, E.G.ff, firstNoteX(2, 0) - 12, bottom(0) + 25, 30);
  E.glyph(s, E.G.ff, firstNoteX(2, parts.length - 1) - 12, bottom(parts.length - 1) + 25, 30);
  E.ink(s.svg);

  // HTML overlays positioned from score coordinates.
  const ov = document.getElementById("overlay");
  const put = (html, cls, x, y, style) => {
    const d = document.createElement("div");
    d.className = "abs " + cls;
    d.innerHTML = html;
    d.style.left = ORIGIN.x + x * SCALE + "px";
    d.style.top = ORIGIN.y + y * SCALE + "px";
    if (style) Object.assign(d.style, style);
    ov.appendChild(d);
    return d;
  };
  parts.forEach((p, i) => {
    const d = put(p.name, "serif italic partname", 0, TOP + i * PITCH + 20);
    d.style.left = ORIGIN.x - (o.nameGap || 104) + "px";
  });
  put("Allegro, ma non troppo", "serif tempo", xs[0] + 2, TOP - 72);
  put("AND SWARM IT", "verse cue", firstNoteX(1, 0) - 2, TOP - 34);
  const fn = drawn[3][0][1][0];
  const fx = fn.getAbsoluteX() + (fn.getGlyphWidth ? fn.getGlyphWidth() / 2 : 8);
  put("PAUSE", "verse cue", fx, TOP - 72, { transform: "translateX(-50%)" });
  return "ok";
  };
})();
