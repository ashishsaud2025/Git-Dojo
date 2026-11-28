/**
 * js/shell/commands/filesystem.js
 * Shell commands that work on the virtual file system: cat, ls, touch, rm, mkdir, mv/cp,
 * pwd, cd.
 */

registerShellCommand(["cat"], (a, line, c) => {
  if (!a[1]) return "";
  const l = loc(a[1]), m = fm(l);
  if (l.repo && (l.k == ".git" || l.k.startsWith(".git/"))) {
    const g = gitfs(l.k);
    return g && "file" in g ? g.file : g && g.dir ? `cat: ${a[1]}: Is a directory` : `cat: ${a[1]}: No such file or directory`;
  }
  return l.k in m ? m[l.k] : isdirp(l.p) ? `cat: ${a[1]}: Is a directory` : `cat: ${a[1]}: No such file or directory`;
});
registerShellCommand(["ls"], (a, line, c) => {
  const t = a.slice(1).find((x) => !x.startsWith("-")), p = t ? abs(t) : S.cwd;
  {
    const l0 = loc(t || ".");
    if (l0.repo && (l0.k == ".git" || l0.k.startsWith(".git/"))) {
      const g = gitfs(l0.k);
      if (g && g.dir) return [...g.dir.d.map((x) => x + "/"), ...g.dir.f].join("  ");
      if (g && "file" in g) return t;
      return `ls: cannot access '${t}': No such file or directory`;
    }
  }
  if (t) {
    const l = loc(t);
    if (l.k in fm(l)) return t;
  }
  if (!isdirp(p)) return `ls: cannot access '${t}': No such file or directory`;
  const d = new Set(S.dirs.filter((x) => x.slice(0, x.lastIndexOf("/")) == p).map((x) => x.slice(x.lastIndexOf("/") + 1))), fl = [];
  for (const x of allp()) if (x.startsWith(p + "/")) {
    const r = x.slice(p.length + 1), k = r.indexOf("/");
    k < 0 ? fl.push(r) : d.add(r.slice(0, k));
  }
  return [...[...d].sort().map((x) => x + "/"), ...fl.sort()].join("  ");
});
registerShellCommand(["touch"], (a, line, c) => {
  a.slice(1).filter((f) => !f.startsWith("-")).forEach((f) => {
    const l = loc(f), m = fm(l);
    if (!(l.k in m) && !isdirp(l.p)) {
      mkpar(l.p);
      m[l.k] = "";
    }
  });
  return "";
});
registerShellCommand(["rm"], (a, line, c) => {
  const t = a.slice(1).find((x) => !x.startsWith("-"));
  if (!t) return "rm: missing operand";
  const l = loc(t), m = fm(l);
  if (!(l.k in m)) return isdirp(l.p) ? `rm: cannot remove '${t}': Is a directory` : `rm: cannot remove '${t}': No such file`;
  delete m[l.k];
  return "";
});
registerShellCommand(["mkdir"], (a, line, c) => {
  const pf = a.includes("-p");
  for (const d of a.slice(1).filter((x) => !x.startsWith("-"))) {
    const p = abs(d), l = loc(d);
    if (l.k in fm(l)) return `mkdir: cannot create directory '${d}': File exists`;
    if (isdirp(p)) {
      if (pf) continue;
      return `mkdir: cannot create directory '${d}': File exists`;
    }
    if (!pf && !isdirp(p.slice(0, p.lastIndexOf("/")))) return `mkdir: cannot create directory '${d}': No such file or directory`;
    mkpar(p + "/x");
  }
  return "";
});
registerShellCommand(["mv", "cp"], (a, line, c) => {
  const r = a.slice(1).filter((x) => x[0] != "-");
  if (r.length < 2) return `${c}: missing destination file operand`;
  const dst = r[r.length - 1], ld = loc(dst);
  for (const s0 of r.slice(0, -1)) {
    const ls = loc(s0), ms = fm(ls);
    if (!(ls.k in ms)) return isdirp(ls.p) ? `${c}: -r not specified; omitting directory '${s0}'` : `${c}: cannot stat '${s0}': No such file or directory`;
    const tp = isdirp(ld.p) ? ld.p + "/" + ls.p.split("/").pop() : ld.p, lt = loc(tp);
    if (lt.p == ls.p) return `${c}: '${s0}' and '${dst}' are the same file`;
    mkpar(lt.p);
    fm(lt)[lt.k] = ms[ls.k];
    if (c == "mv") delete ms[ls.k];
  }
  return "";
});
registerShellCommand(["pwd"], (a, line, c) => {
  return S.cwd.replace("~", "/home/you");
});
registerShellCommand(["cd"], (a, line, c) => {
  const d = a[1] || "~", p = abs(d);
  if (p != "~" && !isdirp(p)) {
    const l = loc(d);
    return l.k in fm(l) ? `cd: ${d}: Not a directory` : `cd: ${d}: No such file or directory`;
  }
  S.cwd = p;
  return "";
});
