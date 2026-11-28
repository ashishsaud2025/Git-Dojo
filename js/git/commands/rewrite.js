/**
 * js/git/commands/rewrite.js
 * Moving and rewriting commits: reset, revert, cherry-pick, rebase.
 */

registerGitCommand(["reset"], (a, args, h, sub) => {
  const mode = a.includes("--hard") ? "h" : a.includes("--soft") ? "s" : "m", r = args[0], t = res(r || "HEAD");
  if (r && !t && (r in S.work || r in S.index)) {
    const x = tree(h)[r];
    x === void 0 ? delete S.index[r] : S.index[r] = x;
    return "Unstaged changes after reset";
  }
  if (!t) return `fatal: ambiguous argument '${r}': unknown revision`;
  const old = tree(h), pi = { ...S.index };
  move(t);
  const T = tree(t);
  if (mode != "s") S.index = { ...T };
  if (mode == "h") {
    for (const f of new Set([...Object.keys(old), ...Object.keys(T), ...Object.keys(pi)])) T[f] === void 0 ? delete S.work[f] : S.work[f] = T[f];
    S.merging = null;
    return `HEAD is now at ${s7(t)} ${msgOf(t)}`;
  }
  return "";
});
registerGitCommand(["revert", "cherry-pick"], (a, args, h, sub) => {
  const c = res(args[0]);
  if (!c) return `fatal: bad revision '${args[0]}'`;
  const p = S.commits[c].parents[0], rv = sub == "revert";
  const { T, C } = rv ? m3(tree(c), tree(h), tree(p), "revert") : m3(tree(p), tree(h), tree(c), s7(c));
  if (C.length) return `error: conflict in ${C.join(", ")}: this simulator aborts conflicting ${sub}s; try another order or a merge.`;
  const id = mk(rv ? `Revert "${msgOf(c)}"` : msgOf(c), [h], T);
  const cur = tree(h);
  move(id);
  for (const f of new Set([...Object.keys(cur), ...Object.keys(T)])) T[f] === void 0 ? (delete S.work[f], delete S.index[f]) : S.work[f] = S.index[f] = T[f];
  return `[${lab()} ${s7(id)}] ${msgOf(id)}`;
});
registerGitCommand(["rebase"], (a, args, h, sub) => {
  if (a.includes("--continue") || a.includes("--abort") || a.includes("--skip")) return rebCtl(a.includes("--continue") ? "c" : a.includes("--abort") ? "a" : "s");
  if (S.reb) return "fatal: A rebase is already in progress. Use git rebase --continue, --skip or --abort.";
  if (a.includes("--onto")) return rebOnto(args, h);
  if (a.includes("-i") || a.includes("--interactive") || a.includes("--autosquash")) return rebStart(args[0], h, a.includes("--autosquash"));
  if (!S.head.ref) return "fatal: cannot rebase a detached HEAD";
  const t = res(args[0]);
  if (!t) return `fatal: invalid upstream '${args[0]}'`;
  if (anc(h).has(t)) return `Current branch ${S.head.ref} is up to date.`;
  if (anc(t).has(h)) {
    const e2 = goto(t, S.head);
    if (e2) return e2;
    move(t);
    return "Fast-forwarded " + S.head.ref;
  }
  const b = mbase(h, t), list = [];
  let x = h;
  while (x && x != b) {
    list.unshift(x);
    x = S.commits[x].parents[0];
  }
  let cur = t;
  for (const c of list) {
    const { T, C } = m3(tree(S.commits[c].parents[0]), tree(cur), tree(c), s7(c));
    if (C.length) return `CONFLICT in ${C.join(", ")}: rebase aborted (this simulator can't pause a rebase). Use merge for conflicts.`;
    cur = mk(msgOf(c), [cur], T);
  }
  const e = goto(cur, S.head);
  if (e) return e;
  move(cur);
  return `Successfully rebased and updated refs/heads/${S.head.ref}.`;
});
