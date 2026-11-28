/**
 * js/git/lib/merge.js
 * merge --squash helper.
 */

function mergeSquash(h, o, b, name) {
  const cur = tree(h), { T, C } = m3(tree(b), cur, tree(o), name);
  const bad = [...new Set([...Object.keys(cur), ...Object.keys(T)])].filter((f) => T[f] !== cur[f] && (S.work[f] !== cur[f] || S.index[f] !== cur[f]));
  if (bad.length) return `error: Your local changes to the following files would be overwritten by merge:
	${bad.join("\n	")}
Please commit your changes or stash them before you merge.
Aborting`;
  for (const f of new Set([...Object.keys(cur), ...Object.keys(T)])) {
    if (T[f] === void 0) {
      delete S.work[f];
      delete S.index[f];
    } else {
      S.work[f] = T[f];
      S.index[f] = C.includes(f) ? cur[f] ?? "" : T[f];
    }
  }
  return C.length ? C.map((f) => `CONFLICT (content): Merge conflict in ${f}`).join("\n") + "\nSquash commit -- not updating HEAD\nAutomatic merge failed; fix conflicts and then commit the result." : "Squash commit -- not updating HEAD\nAutomatic merge went well; stopped before committing as requested";
}
