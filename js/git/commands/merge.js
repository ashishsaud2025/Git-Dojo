/**
 * js/git/commands/merge.js
 * git merge (fast-forward, conflicts, --squash, --abort).
 */

registerGitCommand(["merge"], (a, args, h, sub) => {
  if (a.includes("--continue")) return S.merging ? git(["commit", "--no-edit"]) : "fatal: There is no merge in progress";
  if (a.includes("--abort")) {
    if (!S.merging || S.merging.stash) return "fatal: There is no merge to abort";
    const T2 = tree(h), M = S.merging;
    if (M.pre) {
      for (const f of new Set([...Object.keys(M.ours), ...Object.keys(M.theirs)])) for (const [k, v] of [["work", M.pre.work], ["index", M.pre.index]]) {
        if (v[f] === void 0) delete S[k][f];
        else S[k][f] = v[f];
      }
    } else for (const f of new Set([...Object.keys(S.work), ...Object.keys(T2)])) if (f in T2) {
      S.work[f] = S.index[f] = T2[f];
    } else if (f in S.index) {
      delete S.work[f];
      delete S.index[f];
    }
    S.merging = null;
    return "Merge aborted.";
  }
  const o = res(args[0]);
  if (!o) return `merge: ${args[0]} - not something we can merge`;
  if (S.merging) return "error: You have not concluded your merge.";
  if (anc(h).has(o)) return "Already up to date.";
  const b = mbase(h, o);
  if (a.includes("--squash")) return mergeSquash(h, o, b, args[0]);
  if (b === h && !a.includes("--no-ff")) {
    const e = goto(o, S.head);
    if (e) return e;
    move(o);
    return `Updating ${s7(h)}..${s7(o)}
Fast-forward`;
  }
  const cur = tree(h), { T, C } = m3(tree(b), cur, tree(o), args[0]);
  const bad = [...new Set([...Object.keys(cur), ...Object.keys(T)])].filter((f) => T[f] !== cur[f] && (S.work[f] !== cur[f] || S.index[f] !== cur[f]));
  if (bad.length) return `error: Your local changes to the following files would be overwritten by merge:
	${bad.join("\n	")}
Please commit your changes or stash them before you merge.
Aborting`;
  const pre = { work: { ...S.work }, index: { ...S.index } };
  for (const f of new Set([...Object.keys(cur), ...Object.keys(T)])) {
    if (T[f] === void 0) {
      delete S.work[f];
      delete S.index[f];
    } else {
      S.work[f] = T[f];
      S.index[f] = C.includes(f) ? cur[f] ?? "" : T[f];
    }
  }
  if (!C.length) {
    const id = mk(`Merge branch '${args[0]}'`, [h, o], T);
    move(id);
    return "Merge made by the 'ort' strategy.";
  }
  S.merging = { id: o, name: args[0], conf: C, ours: cur, theirs: tree(o), pre };
  return C.map((f) => `CONFLICT (content): Merge conflict in ${f}`).join("\n") + "\nAutomatic merge failed; fix conflicts and then commit the result.";
});
