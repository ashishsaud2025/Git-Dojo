/**
 * js/git/lib/history.js
 * Investigating history: line diff (LCS), blame, per-commit diff, one bisect step.
 */

const L2 = (v) => v === void 0 || v === "" ? [] : String(v).split("\n"), au = (id) => S.commits[id].au || "you";
function ldiff(A, B) {
  const n = A.length, m = B.length, T = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i2 = n - 1; i2 >= 0; i2--) for (let j2 = m - 1; j2 >= 0; j2--) T[i2][j2] = A[i2] === B[j2] ? T[i2 + 1][j2 + 1] + 1 : Math.max(T[i2 + 1][j2], T[i2][j2 + 1]);
  const o = [];
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (A[i] === B[j]) {
      o.push([" ", A[i], i, j]);
      i++;
      j++;
    } else if (T[i + 1][j] >= T[i][j + 1]) {
      o.push(["-", A[i], i, -1]);
      i++;
    } else {
      o.push(["+", B[j], -1, j]);
      j++;
    }
  }
  while (i < n) {
    o.push(["-", A[i], i, -1]);
    i++;
  }
  while (j < m) {
    o.push(["+", B[j], -1, j]);
    j++;
  }
  return o;
}
function blameOf(id, f, memo) {
  const k = id + "|" + f;
  if (memo[k]) return memo[k];
  const c = S.commits[id], B = L2(c.tree[f]), r = B.map(() => id);
  for (const p of c.parents) {
    const pt = S.commits[p].tree[f];
    if (pt === void 0) continue;
    const pb = blameOf(p, f, memo);
    for (const [o, , i, j] of ldiff(L2(pt), B)) if (o == " " && r[j] === id) r[j] = pb[i];
  }
  return memo[k] = r;
}
function cdiff(id) {
  const c = S.commits[id], P = tree(c.parents[0]), T = c.tree;
  return [...new Set([...Object.keys(P), ...Object.keys(T)])].filter((f) => P[f] !== T[f]).sort().map((f) => ({ f, st: P[f] === void 0 ? "new file" : T[f] === void 0 ? "deleted" : "modified", ops: ldiff(L2(P[f]), L2(T[f])) }));
}
function bisStep() {
  const B = S.bis;
  if (!B.bad && !B.good.length) return "status: waiting for both good and bad commits";
  if (!B.bad) return `status: waiting for bad commit, ${B.good.length} good commit${B.good.length > 1 ? "s" : ""} known`;
  if (!B.good.length) return "status: waiting for good commit(s), bad commit known";
  const G = B.good.map(anc), C = [...anc(B.bad)].filter((x) => !G.some((g) => g.has(x)));
  if (!C.length) return "The good commit is not older than the bad one, so there is nothing to search.\nCheck which commit you marked good and which bad, or run git bisect reset and start again.";
  if (C.length == 1) {
    B.first = C[0];
    return `${C[0]} is the first bad commit
commit ${C[0]}
Author: ${au(C[0])}

    ${msgOf(C[0])}`;
  }
  const Cs = new Set(C);
  let best = null, bw = 1e9;
  for (const x of C) {
    const w = [...anc(x)].filter((y) => Cs.has(y)).length, d = Math.abs(C.length - 2 * w);
    if (d < bw || d == bw && S.commits[x].seq < S.commits[best].seq) {
      bw = d;
      best = x;
    }
  }
  const left = Math.floor((C.length - 1) / 2), steps = Math.max(1, Math.ceil(Math.log2(C.length))), r = goto(best, { ref: null, id: best });
  if (r) return r;
  return `Bisecting: ${left} revision${left == 1 ? "" : "s"} left to test after this (roughly ${steps} step${steps == 1 ? "" : "s"})
[${best}] ${msgOf(best)}`;
}
