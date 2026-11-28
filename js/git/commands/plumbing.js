/**
 * js/git/commands/plumbing.js
 * Low-level commands: ls-files, ls-tree, cat-file, rev-parse, hash-object.
 */

registerGitCommand(["ls-files"], (a, args, h, sub) => {
  const ks = Object.keys(S.index).sort();
  return a.includes("-s") || a.includes("--stage") ? ks.map((k) => `100644 ${H("blob " + S.index[k])} 0	${k}`).join("\n") : ks.join("\n");
});
registerGitCommand(["hash-object"], (a, args, h, sub) => {
  if (!args[0]) return "usage: git hash-object <file>";
  return args.map((f) => {
    const l = loc(f), m = fm(l);
    return l.k in m ? H("blob " + m[l.k]) : `fatal: could not open '${f}' for reading: No such file or directory`;
  }).join("\n");
});
registerGitCommand(["ls-tree"], (a, args, h, sub) => {
  const id = res(args[0] || "HEAD");
  if (!id) return `fatal: Not a valid object name ${args[0] || "HEAD"}`;
  const T = S.commits[id].tree;
  if (a.includes("-r")) return Object.keys(T).sort().map((k) => `100644 blob ${H("blob " + T[k])}	${k}`).join("\n");
  const M = new Map(), tid = regTree(T, M);
  return M.get(tid).ents.map(entLine).join("\n");
});
registerGitCommand(["cat-file"], (a, args, h, sub) => {
  const fl = a.slice(1).filter((x2) => x2[0] == "-"), x = args[0];
  if (!x || !fl.length) return "usage: git cat-file (-t | -s | -p) <object>";
  const r = objFind(x);
  if (!r) return `fatal: Not a valid object name ${x}`;
  const o = r.o;
  if (fl.includes("-t")) return o.t;
  const body = o.t == "blob" ? o.v : o.t == "tree" ? o.ents.map(entLine).join("\n") : `tree ${regTree(o.c.tree, new Map())}
${o.c.parents.map((p) => "parent " + p + "\n").join("")}author ${au(r.id)} <${au(r.id)}@example.com>
committer ${au(r.id)} <${au(r.id)}@example.com>

${o.c.msg}`;
  return fl.includes("-s") ? String(body.length) : body;
});
registerGitCommand(["rev-parse"], (a, args, h, sub) => {
  if (a.includes("--show-toplevel")) return repoRoot().replace("~", "/home/you");
  if (a.includes("--git-dir")) return ".git";
  if (a.includes("--is-inside-work-tree")) return "true";
  if (a.includes("--abbrev-ref")) {
    const r = args[0] || "HEAD";
    return r == "HEAD" ? S.head.ref || "HEAD" : res(r) ? r : `fatal: ambiguous argument '${r}': unknown revision or path not in the working tree.`;
  }
  if (!args.length) return "usage: git rev-parse <ref>";
  return args.map((r) => res(r) || `fatal: ambiguous argument '${r}': unknown revision or path not in the working tree.`).join("\n");
});
