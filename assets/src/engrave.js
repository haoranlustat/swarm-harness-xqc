// Small helpers around VexFlow for art-directed score fragments.
// Classic script (not a module) so pages work over file://.
(function () {
  const INK = "#1c1915";
  const RED = "#c4362b";
  const MUTED = "#a59c8e";

  const G = {
    // SMuFL code points (Bravura)
    fermata: "\uE4C0",
    p: "\uE520",
    ff: "\uE52F",
    fff: "\uE530",
    sfz: "\uE539",
    noteheadX: "\uE0A9",
    noteheadBlack: "\uE0A4",
    restHBar: "\uE4EE",
    timeSig: (d) => String.fromCharCode(0xe080 + d),
  };

  async function init() {
    const V = window.VexFlow;
    if (V.loadFonts) {
      await V.loadFonts("Bravura", "Academico");
      V.setFonts("Bravura", "Academico");
    }
    await document.fonts.ready;
  }

  // A drawing surface: cssW x cssH pixels on the page, drawn in VexFlow units
  // scaled by `scale` (scale < 1 makes the notation smaller).
  function surface(el, cssW, cssH, scale) {
    const V = window.VexFlow;
    const r = new V.Renderer(el, V.Renderer.Backends.SVG);
    const w = cssW / scale;
    const h = cssH / scale;
    r.resize(w, h);
    const ctx = r.getContext();
    const svg = el.querySelector("svg");
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.setAttribute("width", cssW);
    svg.setAttribute("height", cssH);
    svg.style.width = cssW + "px";
    svg.style.height = cssH + "px";
    ctx.setFillStyle(INK);
    ctx.setStrokeStyle(INK);
    return { V, ctx, svg, el, scale, px: (v) => v * scale };
  }

  function stave(s, x, y, w, opts = {}) {
    const V = s.V;
    const st = new V.Stave(x, y, w, {
      spaceAboveStaffLn: 0,
      spaceBelowStaffLn: 0,
      leftBar: opts.leftBar !== false,
    });
    if (opts.clef) st.addClef(opts.clef);
    if (opts.time) st.addTimeSignature(opts.time);
    if (opts.end) st.setEndBarType(opts.end);
    if (opts.begin) st.setBegBarType(opts.begin);
    if (opts.section) st.setSection(opts.section, opts.sectionShift || 0);
    st.setContext(s.ctx);
    return st;
  }

  function note(s, keys, duration, opts = {}) {
    const V = s.V;
    const cfg = { keys: [].concat(keys), duration, clef: opts.clef || "treble" };
    if (opts.stem === "up") cfg.stemDirection = V.Stem.UP;
    else if (opts.stem === "down") cfg.stemDirection = V.Stem.DOWN;
    else cfg.autoStem = true;
    const n = new V.StaveNote(cfg);
    n.__stemFixed = opts.stem === "up" || opts.stem === "down";
    if (opts.color) n.setStyle({ fillStyle: opts.color, strokeStyle: opts.color });
    return n;
  }

  function articulate(s, n, type, color, above) {
    const V = s.V;
    const a = new V.Articulation(type);
    if (above !== false && type === "a@a") a.setPosition(V.Modifier.Position.ABOVE);
    if (color) a.setStyle({ fillStyle: color, strokeStyle: color });
    n.addModifier(a, 0);
    return n;
  }

  // Format several (stave, notes) pairs of the same bar together so that
  // notes on the same beat line up vertically across staves.
  function bar(s, pairs, opts = {}) {
    const V = s.V;
    const voices = pairs.map(([st, notes]) => {
      const v = new V.Voice({ numBeats: opts.beats || 4, beatValue: 4 });
      v.setMode(V.Voice.Mode.SOFT);
      v.addTickables(notes);
      return v;
    });
    const beams = pairs.map(([, notes], i) => {
      if (opts.beam === false) return [];
      // Keep hand-set stem directions; let VexFlow choose for the rest.
      const cfg = { maintainStemDirections: notes.some((n) => n.__stemFixed) };
      const groups = (opts.groupsFor && opts.groupsFor(i)) || opts.beamGroups;
      if (groups) cfg.groups = groups;
      return V.Beam.generateBeams(notes.filter((n) => !n.isRest()), cfg);
    });
    const st0 = pairs[0][0];
    const width = st0.getNoteEndX() - st0.getNoteStartX() - (opts.pad == null ? 12 : opts.pad);
    const f = new V.Formatter();
    voices.forEach((v) => f.joinVoices([v]));
    f.format(voices, width);
    voices.forEach((v, i) => v.draw(s.ctx, pairs[i][0]));
    beams.forEach((bs, i) => bs.forEach((b) => {
      const c = opts.beamColors && opts.beamColors[i];
      if (c) b.setStyle({ fillStyle: c, strokeStyle: c });
      b.setContext(s.ctx).draw();
    }));
    return voices;
  }

  function glyph(s, code, x, y, size, color) {
    const ctx = s.ctx;
    ctx.save();
    ctx.setFont("Bravura", size);
    ctx.setFillStyle(color || INK);
    ctx.fillText(code, x, y);
    ctx.restore();
  }

  function line(s, x1, y1, x2, y2, color, width) {
    const ctx = s.ctx;
    ctx.save();
    ctx.setStrokeStyle(color || INK);
    ctx.setLineWidth(width || 1);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  // Hairpin drawn by hand: cresc ("<") or dim (">").
  function hairpin(s, x1, x2, y, kind, color, open) {
    const h = (open || 9) / 2;
    if (kind === "dim") {
      line(s, x1, y - h, x2, y, color, 1.1);
      line(s, x1, y + h, x2, y, color, 1.1);
    } else {
      line(s, x1, y, x2, y - h, color, 1.1);
      line(s, x1, y, x2, y + h, color, 1.1);
    }
  }

  // Quadratic slur from (x1,y1) to (x2,y2), bulging by `bend` (negative = up).
  function slur(s, x1, y1, x2, y2, bend, color, gap) {
    const ctx = s.ctx;
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2 + bend;
    ctx.save();
    ctx.setStrokeStyle(color || INK);
    ctx.setFillStyle(color || INK);
    const t = 2.2; // thickness at the middle
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(mx, my, x2, y2);
    ctx.quadraticCurveTo(mx, my + (bend < 0 ? t : -t), x1, y1);
    ctx.fill();
    ctx.restore();
  }

  // Recolour anything VexFlow drew in plain black to the ink colour.
  function ink(svg) {
    svg.querySelectorAll("*").forEach((e) => {
      for (const attr of ["fill", "stroke"]) {
        const v = e.getAttribute(attr);
        if (v && /^(black|#000|#000000)$/i.test(v)) e.setAttribute(attr, INK);
      }
    });
  }

  window.Engrave = { INK, RED, MUTED, G, init, surface, stave, note, articulate, bar, glyph, line, hairpin, slur, ink };
})();
