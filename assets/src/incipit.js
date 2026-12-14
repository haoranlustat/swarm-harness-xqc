// A short engraved fragment on one stave (an "incipit"), used by the
// catalogue and the rehearsal pages.
//
// spec = {
//   w, h, scale,              surface size in CSS px and notation scale
//   top,                      y of the top staff line, in score units
//   clef, time,               "treble" | "bass"; "4/4" or false
//   bars: [{ voices: ["tokens", ...], begin, end, beam, groups,
//            prepare(voices, s) -> drawables }],
//   after(ctx)                extra drawing; ctx = { s, staves, drawn, x(n), css(x, y) }
// }
(function () {
  const E = () => window.Engrave;
  const P = () => window.ScoreParts;

  function draw(el, spec) {
    const SC = spec.scale || 0.8;
    const s = E().surface(el, spec.w, spec.h, SC);
    const V = s.V;
    const clef = spec.clef || "treble";
    const top = spec.top == null ? 30 : spec.top;
    const unitsW = spec.w / SC - 2;
    const first = spec.firstExtra == null ? (spec.time === false ? 40 : 62) : spec.firstExtra;
    const n = spec.bars.length;
    const widths = spec.widths || spec.bars.map((b, i) => (unitsW - first) / n + (i === 0 ? first : 0));

    let x = 1;
    const staves = spec.bars.map((b, i) => {
      const last = i === n - 1;
      const st = E().stave(s, x, top, widths[i], {
        clef: i === 0 && clef !== "none" ? clef : null,
        time: i === 0 && spec.time !== false ? spec.time || "4/4" : null,
        begin: b.begin,
        end: b.end != null ? b.end : last ? (spec.final || V.Barline.type.END) : null,
        leftBar: spec.leftBar,
      });
      x += widths[i];
      return st;
    });
    staves.forEach((st) => st.draw());

    const drawables = [];
    const drawn = spec.bars.map((b, i) => {
      if (b.custom) return b.custom(staves[i], s) || [];
      if (!b.voices || !b.voices.length) return [];
      const voices = b.voices.map((tok) => P().notes(s, tok, clef));
      if (b.prepare) drawables.push(...(b.prepare(voices, s) || []));
      const groups = b.groups ? b.groups.map(([a, c]) => new V.Fraction(a, c)) : null;
      E().bar(s, voices.map((ns) => [staves[i], ns]), {
        beam: b.beam !== false,
        beamGroups: groups,
        pad: b.pad,
      });
      return voices;
    });
    drawables.forEach((d) => d.setContext(s.ctx).draw());

    const box = el.getBoundingClientRect();
    const canvas = el.closest(".canvas").getBoundingClientRect();
    const ctx = {
      s, V, staves, drawn,
      // horizontal centre of a note head, in score units
      x: (note) => note.getAbsoluteX() + (note.getGlyphWidth ? note.getGlyphWidth() / 2 : 6),
      // score units -> CSS px relative to the canvas
      css: (ux, uy) => ({ left: box.left - canvas.left + ux * SC, top: box.top - canvas.top + uy * SC }),
      top,
    };
    if (spec.after) spec.after(ctx);
    E().ink(s.svg);
    return ctx;
  }

  // Place an HTML label on the canvas at score coordinates.
  function label(ctx, html, cls, ux, uy, style) {
    const p = ctx.css(ux, uy);
    const d = document.createElement("div");
    d.className = "abs " + cls;
    d.innerHTML = html;
    d.style.left = p.left + "px";
    d.style.top = p.top + "px";
    if (style) Object.assign(d.style, style);
    document.querySelector(".canvas").appendChild(d);
    return d;
  }

  window.Incipit = { draw, label };
})();
