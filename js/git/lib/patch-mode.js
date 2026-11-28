/**
 * js/git/lib/patch-mode.js
 * git add -p: walks through the hunks of every modified file and stages the ones you
 * accept.
 */

function apStart(args) {
  const want = args.filter((x) => x != ".").map((f) => {
    const l = loc(f);
    return l.repo ? l.k : f;
  });
  const files = Object.keys(S.work).filter((f) => f in S.index && S.work[f] !== S.index[f] && (!want.length || want.some((w) => f === w || f.startsWith(w + "/")))).sort();
  if (!files.length) return "No changes.";
  const F = files.map((f) => {
    const ops = ldiff(L2(S.index[f]), L2(S.work[f])), H = [], pos = [];
    let k = -1, oi = 0, nj = 0;
    ops.forEach((o, n) => {
      pos[n] = [oi, nj];
      if (o[0] != " ") {
        if (k < 0) {
          H.push({ s: n, e: n + 1, sel: null });
          k = H.length - 1;
        } else H[k].e = n + 1;
      } else k = -1;
      if (o[0] != "+") oi++;
      if (o[0] != "-") nj++;
    });
    return { f, ops, H, pos };
  });
  S.ap = { F, fi: 0, hi: 0 };
  return apShow();
}
function apShow() {
  const A = S.ap, fl = A.F[A.fi], h = fl.H[A.hi], s0 = Math.max(0, h.s - 1), e0 = Math.min(fl.ops.length, h.e + 1), win = fl.ops.slice(s0, e0), oc = win.filter((o) => o[0] != "+").length, nc = win.filter((o) => o[0] != "-").length, [o0, n0] = fl.pos[s0];
  const tot = A.F.reduce((n, x) => n + x.H.length, 0), idx = A.F.slice(0, A.fi).reduce((n, x) => n + x.H.length, 0) + A.hi + 1;
  return `${A.hi == 0 ? "diff " + fl.f + "\n" : ""}@@ -${o0 + 1},${oc} +${n0 + 1},${nc} @@
${win.map((o) => o[0] + o[1]).join("\n")}
(${idx}/${tot}) Stage this hunk [y,n,q,a,d,?]? `;
}
function apFinish() {
  const A = S.ap;
  S.ap = null;
  for (const fl of A.F) {
    const o = [];
    fl.ops.forEach((x, n) => {
      const hi = fl.H.findIndex((h) => n >= h.s && n < h.e), sel = hi >= 0 && fl.H[hi].sel === true;
      if (x[0] == " ") o.push(x[1]);
      else if (x[0] == "+") {
        if (sel) o.push(x[1]);
      } else if (!sel) o.push(x[1]);
    });
    S.index[fl.f] = o.join("\n");
  }
  return "";
}
function apAns(line) {
  const A = S.ap, ans = line.trim().toLowerCase(), fl = A.F[A.fi], h = fl.H[A.hi];
  if (ans == "?") return "y - stage this hunk\nn - do not stage this hunk\nq - quit; do not stage this hunk or any of the remaining ones\na - stage this hunk and all later hunks in the file\nd - do not stage this hunk or any later hunks in the file\n" + apShow();
  if (!["y", "n", "q", "a", "d"].includes(ans)) return "Invalid input. Answer y, n, q, a, d or ?\n" + apShow();
  if (ans == "q") return apFinish();
  if (ans == "y" || ans == "n") h.sel = ans == "y";
  else {
    for (let i = A.hi; i < fl.H.length; i++) fl.H[i].sel = ans == "a";
    A.hi = fl.H.length - 1;
  }
  A.hi++;
  if (A.hi >= fl.H.length) {
    A.fi++;
    A.hi = 0;
  }
  return A.fi >= A.F.length ? apFinish() : apShow();
}
