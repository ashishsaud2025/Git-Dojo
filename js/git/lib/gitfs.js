/**
 * js/git/lib/gitfs.js
 * A read-only (and partly writable) view of the .git folder, so ls/cat work on HEAD,
 * refs and so on.
 */

function gitfs(k) {
  const P = k.split("/").filter(Boolean);
  if (P[0] != ".git") return null;
  const L = (x) => ({ d: x.d || [], f: x.f || [] }), dirs = [...new Set(Object.keys(S.commits).map((i) => i.slice(0, 2)))].sort();
  if (P.length == 1) return { dir: L({ d: ["objects", "refs"], f: ["HEAD", "config", "index"] }) };
  if (P[1] == "HEAD" && P.length == 2) return { file: S.head.ref ? `ref: refs/heads/${S.head.ref}` : S.head.id };
  if (P[1] == "index" && P.length == 2) return { file: "(binary file: the staging area. Read it with git ls-files -s)" };
  if (P[1] == "config" && P.length == 2) return { file: `[core]
	bare = false
` + (S.rurl ? `[remote "origin"]
	url = ${S.rurl}
` : "") + Object.keys(S.up || {}).map((b) => `[branch "${b}"]
	remote = origin
	merge = refs/heads/${b}
`).join("") + Object.entries(S.cfg || {}).map(([a, b]) => `[${a.split(".")[0]}]
	${a.split(".").slice(1).join(".")} = ${b}
`).join("") };
  if (P[1] == "refs") {
    if (P.length == 2) return { dir: L({ d: ["heads", "tags"].concat(S.rurl ? ["remotes"] : []) }) };
    if (P[2] == "heads") {
      if (P.length == 3) return { dir: L({ f: Object.keys(S.br).sort() }) };
      if (P.length == 4 && S.br[P[3]]) return { file: S.br[P[3]] };
    }
    if (P[2] == "tags") {
      if (P.length == 3) return { dir: L({ f: Object.keys(S.tags).sort() }) };
      if (P.length == 4 && S.tags[P[3]]) return { file: S.tags[P[3]] };
    }
    if (P[2] == "remotes" && S.rurl) {
      if (P.length == 3) return { dir: L({ d: ["origin"] }) };
      if (P[3] == "origin") {
        if (P.length == 4) return { dir: L({ f: Object.keys(S.rrefs).sort() }) };
        if (P.length == 5 && S.rrefs[P[4]]) return { file: S.rrefs[P[4]] };
      }
    }
    return null;
  }
  if (P[1] == "objects") {
    if (P.length == 2) return { dir: L({ d: [...dirs, "info", "pack"] }) };
    if (P.length == 3 && dirs.includes(P[2])) return { dir: L({ f: Object.keys(S.commits).filter((i) => i.startsWith(P[2])).map((i) => i.slice(2)).sort() }) };
    if (P.length == 4) {
      const i = P[2] + P[3];
      if (S.commits[i]) return { file: `(compressed object. Read it with git cat-file -p ${i})` };
    }
  }
  return null;
}
