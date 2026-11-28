/**
 * js/core/state.js
 * Global simulator state. S is the whole fake repository (files, index, commits,
 * branches, remote...). Also drill/session variables and the small commit-graph
 * primitives (hash, parents, ancestors, merge base, make commit).
 */

let S, ex = 0, solved = new Set(), hist = [], hi = 0;
const H = (s) => {
  let h = 5381;
  for (const c of s) h = (h * 33 ^ c.charCodeAt(0)) >>> 0;
  return h.toString(16).padStart(8, "0").slice(0, 7);
};
var AS = { on: 0 };
const fresh = () => S = { cwd: "~", ext: {}, root: null, dirs: [], remote: { refs: {} }, rl: [], init: false, work: {}, index: {}, commits: {}, br: {}, head: { ref: "main", id: null }, tags: {}, rurl: null, rrefs: {}, rtags: {}, merging: null, n: 0 };
const hid = () => S.head.ref ? S.br[S.head.ref] : S.head.id, tree = (id) => id ? S.commits[id].tree : {}, msgOf = (id) => id && S.commits[id].msg;
const chain = (id) => {
  const r = [];
  while (id) {
    r.push(id);
    id = S.commits[id].parents[0];
  }
  return r;
};
const anc = (id) => {
  const s = new Set(), q = [id];
  while (q.length) {
    const x = q.pop();
    if (x && !s.has(x)) {
      s.add(x);
      q.push(...S.commits[x].parents);
    }
  }
  return s;
};
const mbase = (a, b) => {
  const A = anc(a), c = [...anc(b)].filter((x) => A.has(x));
  return c.find((x) => !c.some((y) => y != x && anc(y).has(x))) || null;
};
const mk = (m, p, t) => {
  const id = H(m + p + JSON.stringify(t) + S.n);
  if (S.commits[id]) return id;
  S.commits[id] = { id, parents: p, msg: m, tree: { ...t }, au: S.as || (S.cfg || {})["user.name"] || "you", seq: S.n++ };
  return id;
};
const move = (id) => {
  S.rl.unshift([id, S.cmd || ""]);
  if (S.head.ref) S.br[S.head.ref] = id;
  else S.head.id = id;
};
const PA = new Set();
let NC = 0;
let TAB = 0;
