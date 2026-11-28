/**
 * js/git/lib/log-graph.js
 * git log --graph. Lays commits out in lanes; each column is one line of history still
 * waiting for its next commit.
 */

function glog(ids, fmt) {
  const cols = [], rows = [], set = new Set(ids), trim = (x) => x.replace(/\s+$/, "");
  const draw = (arr, n, f) => {
    const g = Array(Math.max(1, 2 * n - 1)).fill(" ");
    arr.forEach((x, i) => {
      if (x) g[2 * i] = "|";
    });
    if (f) f(g);
    return g.join("");
  };
  for (const id of ids) {
    const c = S.commits[id];
    let ix = cols.map((x, i) => x === id ? i : -1).filter((i) => i >= 0);
    if (!ix.length) {
      let e = cols.indexOf(null);
      if (e < 0) {
        cols.push(id);
        e = cols.length - 1;
      } else cols[e] = id;
      ix = [e];
    }
    const first = ix[0];
    if (ix.length > 1) {
      rows.push(trim(draw(cols, cols.length, (g) => {
        ix.slice(1).forEach((j) => {
          g[2 * j] = " ";
          g[2 * j - 1] = "/";
        });
      })));
      ix.slice(1).forEach((j) => cols[j] = null);
      while (cols.length && cols[cols.length - 1] === null) cols.pop();
    }
    const par = c.parents.filter((p) => set.has(p));
    cols[first] = par[0] || null;
    const snap = cols.slice();
    let two = false;
    if (par[1] && !cols.includes(par[1])) {
      let e = cols.indexOf(null);
      if (e < 0) {
        cols.push(par[1]);
        e = cols.length - 1;
      } else cols[e] = par[1];
      two = true;
    }
    const n = Math.max(snap.length, cols.length);
    fmt(id).forEach((t, i) => rows.push(trim(draw(snap, n, i == 0 ? (g) => {
      g[2 * first] = "*";
    } : null) + " " + t)));
    if (two) rows.push(trim(draw(snap, snap.length + 1, (g) => {
      g[2 * first + 1] = "\\";
    })));
    while (cols.length && cols[cols.length - 1] === null) cols.pop();
  }
  return rows.join("\n");
}
