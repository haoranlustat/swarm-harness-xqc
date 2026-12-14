// Tiny note-spec parser shared by the pages.
// Token: "c/4,e/4,g/4:q>"  keys:duration, optional suffix
//   ">" accent   "^" marcato   "@" fermata (red)   "(" ghost (parenthesised, muted)
//   "u" / "d" stem up / down   "c" centre in the bar (whole-bar rests are centred anyway)
//   "." dotted   "_" flat sign on every key
// Rest:  "r:w"  "r:h"  "r:q"  "r:8"   placed rest: "r=e/5:q"
(function () {
  const E = () => window.Engrave;

  function parse(s, token, clef) {
    const V = s.V;
    const m = token.match(/^([^:]+):(w|h|q|8|16|32)([>^@(udc._]*)$/);
    if (!m) throw new Error("bad token " + token);
    const [, keysRaw, base, flags] = m;
    const dotted = flags.includes(".");
    const dur = base + (dotted ? "d" : "");
    if (keysRaw === "r" || keysRaw.startsWith("r=")) {
      const restKey = keysRaw.startsWith("r=") ? keysRaw.slice(2) : clef === "bass" ? "d/3" : "b/4";
      const r = E().note(s, [restKey], dur + "r", { clef });
      if (dotted) V.Dot.buildAndAttach([r], { all: true });
      if (dur === "w" || flags.includes("c")) r.setCenterAlignment && r.setCenterAlignment(true);
      return r;
    }
    const keys = keysRaw.split(",");
    const stem = flags.includes("u") ? "up" : flags.includes("d") ? "down" : undefined;
    const n = E().note(s, keys, dur, { clef, stem });
    if (dotted) V.Dot.buildAndAttach([n], { all: true });
    if (flags.includes("_")) keys.forEach((k, i) => n.addModifier(new V.Accidental("b"), i));
    if (flags.includes("c") && n.setCenterAlignment) n.setCenterAlignment(true);
    if (flags.includes(">")) E().articulate(s, n, "a>");
    if (flags.includes("^")) E().articulate(s, n, "a^");
    if (flags.includes("@")) E().articulate(s, n, "a@a", E().RED);
    if (flags.includes("(")) {
      n.setStyle({ fillStyle: E().MUTED, strokeStyle: E().MUTED });
      if (V.Parenthesis && V.Parenthesis.buildAndAttach) V.Parenthesis.buildAndAttach([n]);
    }
    return n;
  }

  function notes(s, spec, clef) {
    return spec.trim().split(/\s+/).map((t) => parse(s, t, clef));
  }

  window.ScoreParts = { parse, notes };
})();
