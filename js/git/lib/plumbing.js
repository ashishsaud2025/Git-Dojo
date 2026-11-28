/**
 * js/git/lib/plumbing.js
 * Plumbing helpers: objects are found by hashing content (trees, blobs, commits).
 */

function regTree(T, M) {
  const top = {}, ents = [];
  for (const [k, v] of Object.entries(T)) {
    const i = k.indexOf("/");
    if (i < 0) {
      const b = H("blob " + v);
      M.set(b, { t: "blob", v });
      ents.push(["100644", "blob", b, k]);
    } else (top[k.slice(0, i)] = top[k.slice(0, i)] || {})[k.slice(i + 1)] = v;
  }
  for (const [d, sub] of Object.entries(top)) ents.push(["040000", "tree", regTree(sub, M), d]);
  ents.sort((x, y) => x[3] < y[3] ? -1 : 1);
  const id = H("tree " + JSON.stringify(ents));
  M.set(id, { t: "tree", ents });
  return id;
}
function objMap() {
  const M = new Map();
  for (const c of Object.values(S.commits)) {
    M.set(c.id, { t: "commit", c });
    regTree(c.tree, M);
  }
  for (const v of Object.values(S.index)) M.set(H("blob " + v), { t: "blob", v });
  return M;
}
function objFind(x) {
  const M = objMap(), id = res(x);
  if (id && M.has(id)) return { id, o: M.get(id) };
  const ks = [...M.keys()].filter((k) => x.length >= 4 && k.startsWith(x));
  return ks.length == 1 ? { id: ks[0], o: M.get(ks[0]) } : null;
}
const entLine = (e) => `${e[0]} ${e[1]} ${e[2]}	${e[3]}`;
