/**
 * js/git/lib/config-clone.js
 * git config (with aliases) and git clone.
 */

function gconfig(a) {
  const C = S.cfg = S.cfg || {}, fl = a.slice(1).filter((x) => x[0] == "-"), r = a.slice(1).filter((x) => x[0] != "-");
  if (fl.includes("--list") || fl.includes("-l")) return Object.keys(C).sort().map((k2) => `${k2}=${C[k2]}`).join("\n");
  if (!r.length) return "usage: git config [--global] <name> [<value>]  |  git config --list";
  const k = r[0].toLowerCase();
  if (fl.includes("--unset")) {
    delete C[k];
    return "";
  }
  if (r.length == 1 || fl.includes("--get")) return C[k] ?? "";
  if (!/^[a-z0-9-]+(\.[a-z0-9._-]+)+$/.test(k)) return `error: key does not contain a section: ${r[0]}`;
  C[k] = r.slice(1).join(" ");
  return "";
}
function gclone(args) {
  if (S.init) return "fatal: this simulator keeps one repository at a time. Press Reset (or open a drill that starts in an empty folder) to practise cloning.";
  const url = args[0];
  if (!url) return "fatal: You must specify a repository to clone.";
  const nm = args[1] || url.replace(/\/+$/, "").split("/").pop().replace(/\.git$/, "") || "repo", p = abs(nm);
  if (isdirp(p)) return `fatal: destination path '${nm}' already exists and is not an empty directory.`;
  const T1 = { "README.md": "# " + nm }, T2 = { ...T1, "app.js": "start" }, T3 = { ...T2, "notes.txt": "ideas" }, o = S.as;
  S.as = "maintainer";
  const c1 = mk("initial commit", [], T1), c2 = mk("add app", [c1], T2), c3 = mk("add notes", [c2], T3);
  S.as = o;
  mkpar(p + "/x");
  S.root = p;
  S.init = true;
  S.work = { ...T3 };
  S.index = { ...T3 };
  S.br = { main: c3 };
  S.head = { ref: "main", id: null };
  S.rurl = url;
  S.remote = { refs: { main: c3 } };
  S.rrefs = { main: c3 };
  S.up = { main: "main" };
  S.rl.unshift([c3, "clone: from " + url]);
  return `Cloning into '${nm}'...
remote: Enumerating objects: 9, done.
remote: Total 9 (delta 0), reused 0 (delta 0)
Receiving objects: 100% (9/9), done.
Next: cd ${nm}`;
}
