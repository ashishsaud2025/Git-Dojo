/**
 * js/core/repo.js
 * Repository queries and moves: resolve a ref, 3-way merge of trees, status, checkout of
 * a commit (goto), ref decorations.
 */

function res(r) {
  if (!r) return null;
  const rm = r.match(/^HEAD@\{(\d+)\}$/);
  if (rm) return (S.rl[+rm[1]] || [])[0] || null;
  const m = r.match(/^(.*?)((?:~\d*|\^)*)$/), b = m[1];
  let id;
  if (b == "HEAD") id = hid();
  else if (S.br[b]) id = S.br[b];
  else if (S.tags[b]) id = S.tags[b];
  else if (b.startsWith("origin/") && S.rrefs[b.slice(7)]) id = S.rrefs[b.slice(7)];
  else {
    const k = Object.keys(S.commits).filter((x) => x.startsWith(b));
    if (b.length >= 4 && k.length == 1) id = k[0];
  }
  for (const t of m[2].match(/~\d*|\^/g) || []) {
    let n = t.length > 1 ? +t.slice(1) : 1;
    while (n-- && id) id = S.commits[id].parents[0];
  }
  return id || null;
}
function m3(b, o, t, lab2) {
  const T = {}, C = [];
  for (const f of new Set([...Object.keys(b), ...Object.keys(o), ...Object.keys(t)])) {
    const [x, y, z] = [b[f], o[f], t[f]];
    let v;
    if (y === z) v = y;
    else if (y === x) v = z;
    else if (z === x) v = y;
    else {
      C.push(f);
      v = "<<<<<<< HEAD\n" + (y ?? "") + "\n=======\n" + (z ?? "") + "\n>>>>>>> " + lab2;
    }
    if (v !== void 0) T[f] = v;
  }
  return { T, C };
}
function st() {
  const h = tree(hid()), staged = [], mod = [], unt = [];
  for (const f of new Set([...Object.keys(h), ...Object.keys(S.index), ...Object.keys(S.work)])) {
    if (S.merging && S.merging.conf.includes(f)) continue;
    if (S.index[f] !== h[f]) staged.push([f, h[f] === void 0 ? "new file" : S.index[f] === void 0 ? "deleted" : "modified"]);
    if (f in S.index) {
      if (S.work[f] !== S.index[f]) mod.push([f, S.work[f] === void 0 ? "deleted" : "modified"]);
    } else if (f in S.work && !IGN(f)) unt.push(f);
  }
  return { staged, mod, unt };
}
function goto(id, head) {
  const cur = tree(hid()), tg = tree(id), s = st(), dirty = [...s.mod, ...s.staged].map((x) => x[0]), bad = dirty.filter((f) => cur[f] !== tg[f]);
  if (bad.length) return "error: Your local changes to " + bad.join(", ") + " would be overwritten.\nCommit or discard them first.";
  for (const f of new Set([...Object.keys(cur), ...Object.keys(tg)])) {
    if (dirty.includes(f)) continue;
    if (tg[f] === void 0) {
      delete S.work[f];
      delete S.index[f];
    } else S.work[f] = S.index[f] = tg[f];
  }
  S.head = head;
  S.rl.unshift([id, S.cmd || ""]);
  return null;
}
const dec = (id) => {
  const r = [];
  if (hid() == id) r.push(S.head.ref ? "HEAD -> " + S.head.ref : "HEAD");
  for (const [n, v] of Object.entries(S.br)) if (v == id && n != S.head.ref) r.push(n);
  for (const [n, v] of Object.entries(S.tags)) if (v == id) r.push("tag: " + n);
  for (const [n, v] of Object.entries(S.rrefs)) if (v == id) r.push("origin/" + n);
  return r.length ? " (" + r.join(", ") + ")" : "";
};
const s7 = (id) => id.slice(0, 7), lab = () => S.head.ref || "detached HEAD";
