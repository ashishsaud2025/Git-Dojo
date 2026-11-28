/**
 * js/core/paths.js
 * Virtual file system paths. A file belongs to the folder it was created in; helpers map
 * between absolute paths and repository-relative names.
 */

const abs = (f) => {
  f = f.startsWith("/home/you") ? "~" + f.slice(9) : f;
  const o = [];
  for (const x of (f.startsWith("~") ? f : S.cwd + "/" + f).split("/")) {
    if (!x || x == ".") continue;
    if (x == "..") {
      if (o.length > 1) o.pop();
      continue;
    }
    o.push(x);
  }
  return o.join("/") || "~";
};
const repoRoot = () => S.root || (S.init ? S.root = "~/project" : null);
const loc = (f) => {
  const p = abs(f), r = repoRoot();
  return r && (p == r || p.startsWith(r + "/")) ? { p, repo: 1, k: p.slice(r.length + 1) } : { p, repo: 0, k: p };
};
const fm = (l) => l.repo ? S.work : S.ext = S.ext || {};
const allp = () => {
  const r = repoRoot();
  return [...r ? Object.keys(S.work).map((k) => r + "/" + k) : [], ...Object.keys(S.ext || {})];
};
const isdirp = (p) => {
  const r = repoRoot();
  if (r && S.init && (p == r + "/.git" || p.startsWith(r + "/.git/"))) {
    const g = gitfs(p.slice(r.length + 1));
    return !!(g && g.dir);
  }
  return p == "~" || S.dirs.includes(p) || allp().some((x) => x.startsWith(p + "/"));
};
const mkpar = (p) => {
  const o = p.split("/");
  for (let i = 2; i < o.length; i++) {
    const d = o.slice(0, i).join("/");
    if (!S.dirs.includes(d)) S.dirs.push(d);
  }
};
function pspec(f, sub, force) {
  const l = loc(f);
  if (!l.repo) return [f];
  const k = l.k, w = new Set([...Object.keys(S.work), ...Object.keys(S.index)]);
  if (k && w.has(k)) return [k];
  if (sub == "add" && k == "") return ["."];
  const pre = k ? k + "/" : "", src = sub == "add" ? w : new Set([...w, ...Object.keys(tree(hid()))]);
  let ks = [...src].filter((x) => x.startsWith(pre));
  if (sub == "add") ks = ks.filter((x) => force || !IGN(x));
  return ks.length ? ks : f == "." ? [] : [k || f];
}
