/**
 * js/git/commands/stash.js
 * git stash (push/save, list, show, apply, pop, drop, clear).
 */

registerGitCommand(["stash"], (a, args, h, sub) => {
  const SS = S.stash = S.stash || [], sb = args[0], mi = a.indexOf("-m"), K = ["list", "show", "apply", "pop", "drop", "clear"], ri = () => {
    const r = args.slice(1).find((x) => /^stash@\{\d+\}$/.test(x));
    return r ? +r.match(/\d+/)[0] : 0;
  };
  if (sb == "clear") {
    S.stash = [];
    return "";
  }
  if (sb == "list") return SS.map((e2, i) => `stash@{${i}}: ${e2.msg}`).join("\n");
  if (K.includes(sb)) {
    if (!SS.length) return "No stash entries found.";
    const i = ri(), e2 = SS[i];
    if (!e2) return `error: stash@{${i}} is not a valid reference`;
    if (sb == "drop") {
      SS.splice(i, 1);
      return `Dropped stash@{${i}} (${s7(e2.base)})`;
    }
    const B = tree(e2.base);
    if (sb == "show") {
      const d = e2.files.filter((f) => B[f] !== e2.wk[f]);
      return a.includes("-p") || a.includes("--patch") ? d.map((f) => `diff ${f}
-${B[f] ?? "(none)"}
+${e2.wk[f] ?? "(deleted)"}`).join("\n") : d.map((f) => ` ${f} | ${B[f] === void 0 ? "new" : e2.wk[f] === void 0 ? "deleted" : "modified"}`).join("\n") + `
 ${d.length} file(s) changed`;
    }
    if (S.merging) return "error: you have unmerged paths. Finish or abort the merge first.";
    const H2 = tree(h), ix = a.includes("--index"), bad = e2.files.filter((f) => S.index[f] !== H2[f] || S.work[f] !== H2[f]);
    if (bad.length) return `error: Your local changes to the following files would be overwritten by merge:
	${bad.join("\n	")}
Please commit your changes or stash them before you merge.
Aborting`;
    const b0 = {}, o0 = {}, t0 = {};
    e2.files.forEach((f) => {
      b0[f] = B[f];
      o0[f] = H2[f];
      t0[f] = e2.wk[f];
    });
    const { T, C } = m3(b0, o0, t0, "Stashed changes");
    if (ix && C.length) return "error: Conflicts in index. Try without --index.";
    for (const f of e2.files) {
      const v = T[f];
      if (v === void 0) delete S.work[f];
      else S.work[f] = C.includes(f) ? v.replace("<<<<<<< HEAD", "<<<<<<< Updated upstream") : v;
      if (C.includes(f)) S.index[f] = H2[f] ?? "";
      else if (ix) {
        if (e2.idx[f] === void 0) delete S.index[f];
        else S.index[f] = e2.idx[f];
      } else if (H2[f] === void 0 && e2.idx[f] !== void 0) S.index[f] = T[f];
    }
    if (C.length) {
      S.merging = { id: null, name: "stash", stash: true, conf: C, ours: H2, theirs: e2.wk };
      return C.map((f) => `CONFLICT (content): Merge conflict in ${f}`).join("\n") + `
The stash entry is kept in case you need it again. Resolve the conflict, git add the file${sb == "pop" ? ", then git stash drop" : ""}.`;
    }
    if (sb == "pop") SS.splice(i, 1);
    return git(["status"]) + (sb == "pop" ? `
Dropped stash@{${i}} (${s7(e2.base)})` : "");
  }
  if (sb && sb != "push" && sb != "save" && mi < 0) return `error: unknown subcommand: ${sb}`;
  if (!h) return "You do not have the initial commit yet";
  if (S.merging) return "error: you have unmerged paths. Finish or abort the merge first.";
  const H = tree(h), inc = a.includes("-u") || a.includes("--include-untracked"), ch = [], un = [];
  for (const f of new Set([...Object.keys(H), ...Object.keys(S.index), ...Object.keys(S.work)])) {
    if (f in H || f in S.index) {
      if (S.index[f] !== H[f] || S.work[f] !== S.index[f]) ch.push(f);
    } else if (!IGN(f)) un.push(f);
  }
  const files = [...ch, ...inc ? un : []];
  if (!files.length) return "No local changes to save";
  const m = mi >= 0 ? a[mi + 1] : sb == "save" && args[1] ? args.slice(1).join(" ") : null, br = S.head.ref || "(no branch)", e = { msg: m ? `On ${br}: ${m}` : `WIP on ${br}: ${s7(h)} ${msgOf(h)}`, base: h, files, idx: {}, wk: {} };
  for (const f of files) {
    e.idx[f] = S.index[f];
    e.wk[f] = S.work[f];
    if (un.includes(f)) delete S.work[f];
    else if (H[f] === void 0) {
      delete S.index[f];
      delete S.work[f];
    } else S.index[f] = S.work[f] = H[f];
  }
  SS.unshift(e);
  return `Saved working directory and index state ${e.msg}`;
});
