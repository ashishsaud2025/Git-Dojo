/**
 * js/core/gitignore.js
 * .gitignore engine: pattern to regexp, rule collection, last-match-wins decisions,
 * ignore info and IGN().
 */

function gi2re(p) {
  const anch = p.includes("/");
  if (p[0] == "/") p = p.slice(1);
  const E = (c) => c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let r = "";
  for (let i = 0; i < p.length; i++) {
    const ch = p[i];
    if (ch == "*") {
      if (p[i + 1] == "*") {
        if ((i == 0 || p[i - 1] == "/") && (p[i + 2] == "/" || i + 2 == p.length)) {
          if (p[i + 2] == "/") {
            r += "(?:.*/)?";
            i += 2;
          } else {
            r += ".*";
            i += 1;
          }
          continue;
        }
        r += "[^/]*";
        i++;
        continue;
      }
      r += "[^/]*";
    } else if (ch == "?") r += "[^/]";
    else if (ch == "[") {
      const j = p.indexOf("]", i + 1);
      if (j > 0) {
        r += "[" + p.slice(i + 1, j).replace(/^!/, "^").replace(/\\/g, "\\\\") + "]";
        i = j;
      } else r += "\\[";
    } else if (ch == "\\" && i + 1 < p.length) r += E(p[++i]);
    else r += E(ch);
  }
  return new RegExp("^" + (anch ? "" : "(?:.*/)?") + r + "$");
}
function gRules() {
  const R = [];
  for (const f of Object.keys(S.work)) {
    if (f != ".gitignore" && !f.endsWith("/.gitignore")) continue;
    const dir = f == ".gitignore" ? "" : f.slice(0, -11);
    S.work[f].split("\n").forEach((l, i) => {
      l = l.replace(/\r$/, "").replace(/(?<!\\)\s+$/, "");
      if (!l || l[0] == "#") return;
      const orig = l;
      let neg = false, dirOnly = false;
      if (l[0] == "!") {
        neg = true;
        l = l.slice(1);
      } else if (l.startsWith("\\!") || l.startsWith("\\#")) l = l.slice(1);
      if (l.length > 1 && l.endsWith("/")) {
        dirOnly = true;
        l = l.slice(0, -1);
      }
      if (!l) return;
      R.push({ dir, neg, dirOnly, re: gi2re(l), orig, src: f, ln: i + 1 });
    });
  }
  return R.sort((x, y) => x.dir.length - y.dir.length);
}
function gDecide(R, p, isDir) {
  let res = null;
  for (const r of R) {
    let rel = p;
    if (r.dir) {
      if (!p.startsWith(r.dir + "/")) continue;
      rel = p.slice(r.dir.length + 1);
    }
    if (r.dirOnly && !isDir) continue;
    if (r.re.test(rel)) res = r;
  }
  return res;
}
function ignInfo(f, R) {
  R = R || gRules();
  if (!R.length) return null;
  const P = f.split("/");
  for (let k = 1; k < P.length; k++) {
    const d = P.slice(0, k).join("/"), x2 = gDecide(R, d, true);
    if (x2 && !x2.neg) return { rule: x2, via: d };
  }
  const x = gDecide(R, f, false);
  return x ? { rule: x } : null;
}
function IGN(f) {
  if (f in S.index) return false;
  const i = ignInfo(f);
  return !!i && !i.rule.neg;
}
