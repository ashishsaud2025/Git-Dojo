/**
 * js/git/commands/staging.js
 * add, rm, restore, check-ignore, mv, clean: commands that touch the working tree and
 * the index.
 */

registerGitCommand(["add"], (a, args, h, sub) => {
  if (a.includes("-p") || a.includes("--patch")) return apStart(args);
  if (!args.length && !a.includes("-A")) return "Nothing specified, nothing added.";
  const all = a.includes("-A") || args.includes(".");
  if (!all && !a.includes("-f") && !a.includes("--force")) {
    const ig = args.filter((f) => f in S.work && IGN(f));
    if (ig.length) return "The following paths are ignored by one of your .gitignore files:\n" + ig.join("\n") + "\nhint: Use -f if you really want to add them.";
  }
  for (const f of all ? [...new Set([...Object.keys(S.work), ...Object.keys(S.index)])].filter((f2) => a.includes("-f") || a.includes("--force") || !IGN(f2)) : args) {
    if (!(f in S.work) && !(f in S.index)) return `fatal: pathspec '${f}' did not match any files`;
    if (f in S.work) S.index[f] = S.work[f];
    else delete S.index[f];
    if (S.merging) S.merging.conf = S.merging.conf.filter((x) => x != f);
  }
  const bad0 = S.merging;
  if (S.merging && S.merging.stash && !S.merging.conf.length) S.merging = null;
  const bad = bad0 ? Object.keys(S.index).filter((f) => /^(<<<<<<< |=======$|>>>>>>> )/m.test(S.index[f])) : [];
  return bad.map((f) => `warning: ${f} is staged but still contains conflict markers (<<<<<<<, =======, >>>>>>>). Git allows this, but the merge is not really resolved.`).join("\n");
});
registerGitCommand(["rm"], (a, args, h, sub) => {
  const ch = a.includes("--cached");
  if (!args.length) return "usage: git rm [--cached] <file>...";
  for (const f of args) if (!(f in S.index)) return `fatal: pathspec '${f}' did not match any files`;
  for (const f of args) {
    delete S.index[f];
    if (!ch) delete S.work[f];
  }
  return args.map((f) => `rm '${f}'`).join("\n");
});
registerGitCommand(["restore"], (a, args, h, sub) => {
  if (a._src) {
    const T = tree(res(a._src)), stg = a.includes("--staged") || a.includes("-S"), wt = a.includes("--worktree") || a.includes("-W") || !stg;
    for (const f of args) {
      const v = T[f];
      if (stg) v === void 0 ? delete S.index[f] : S.index[f] = v;
      if (wt) v === void 0 ? delete S.work[f] : S.work[f] = v;
    }
    return "";
  }
  for (const f of args) {
    if (a.includes("--staged")) {
      const t = tree(h)[f];
      t === void 0 ? delete S.index[f] : S.index[f] = t;
    } else {
      S.index[f] === void 0 ? delete S.work[f] : S.work[f] = S.index[f];
    }
  }
  return "";
});
registerGitCommand(["check-ignore"], (a, args, h, sub) => {
  if (!args.length) return "fatal: no path specified";
  const v = a.includes("-v") || a.includes("--verbose"), ni = a.includes("--no-index"), R = gRules(), o = [];
  for (const f of args) {
    if (!ni && (f in S.index || f in tree(h))) continue;
    const i = ignInfo(f, R);
    if (!i || i.rule.neg && !v) continue;
    o.push(v ? `${i.rule.src}:${i.rule.ln}:${i.rule.orig}	${f}` : f);
  }
  return o.join("\n");
});
registerGitCommand(["mv"], (a, args, h, sub) => {
  if (args.length < 2) return "usage: git mv <source> <destination>";
  const dl = loc(args[args.length - 1]), srcs = args.slice(0, -1);
  for (const s0 of srcs) {
    const ls = loc(s0);
    if (!ls.repo || !(ls.k in S.index)) return `fatal: not under version control, source=${s0}, destination=${args[args.length - 1]}`;
    const tp = isdirp(dl.p) ? dl.p + "/" + ls.p.split("/").pop() : dl.p, lt = loc(tp);
    if (!lt.repo) return "fatal: cannot move outside the repository";
    if (lt.k in S.index || lt.k in S.work) return `fatal: destination exists, source=${s0}, destination=${args[args.length - 1]}`;
    mkpar(lt.p);
    if (ls.k in S.work) S.work[lt.k] = S.work[ls.k];
    S.index[lt.k] = S.index[ls.k];
    delete S.work[ls.k];
    delete S.index[ls.k];
  }
  return "";
});
registerGitCommand(["clean"], (a, args, h, sub) => {
  const fl = a.slice(1).filter((x2) => /^-[a-z]+$/.test(x2)).join("").replace(/-/g, ""), n = fl.includes("n") || a.includes("--dry-run"), f = fl.includes("f") || a.includes("--force"), d = fl.includes("d"), x = fl.includes("x");
  if (!n && !f) return "fatal: clean.requireForce defaults to true and neither -i, -n, nor -f given; refusing to clean";
  const tracked = Object.keys(S.index);
  let u = Object.keys(S.work).filter((k) => !(k in S.index) && (x || !IGN(k))).sort();
  u = u.filter((k) => {
    const i = k.lastIndexOf("/");
    return i < 0 || d || tracked.some((t) => t.startsWith(k.slice(0, i + 1)));
  });
  if (!u.length) return "";
  if (!n) {
    u.forEach((k) => delete S.work[k]);
    if (d) for (const k of u) {
      const P = k.split("/");
      P.pop();
      while (P.length) {
        const dp = repoRoot() + "/" + P.join("/");
        if (!allp().some((y) => y.startsWith(dp + "/"))) {
          const ix = S.dirs.indexOf(dp);
          if (ix >= 0) S.dirs.splice(ix, 1);
        }
        P.pop();
      }
    }
  }
  return u.map((k) => (n ? "Would remove " : "Removing ") + k).join("\n");
});
