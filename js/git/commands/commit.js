/**
 * js/git/commands/commit.js
 * git commit (-m, -a, --amend, --fixup).
 */

registerGitCommand(["commit"], (a, args, h, sub) => {
  let i = a.findIndex((x) => x == "-m" || x == "-am"), m = i >= 0 ? a[i + 1] : null;
  if (a.includes("-am") || a.includes("-a")) for (const f of Object.keys(S.index)) {
    f in S.work ? S.index[f] = S.work[f] : delete S.index[f];
  }
  if (S.merging) {
    if (S.merging.conf.length) return "error: Committing is not possible because you have unmerged files.\nFix them, then `git add` them.";
    const id2 = mk(m || `Merge branch '${S.merging.name}'`, [h, S.merging.id], S.index);
    move(id2);
    S.merging = null;
    return `[${lab()} ${s7(id2)}] ${msgOf(id2)}`;
  }
  if (a.includes("--amend")) {
    if (!h) return "fatal: You have nothing to amend.";
    const o = S.commits[h], id2 = mk(m ?? o.msg, o.parents, S.index);
    move(id2);
    return `[${lab()} ${s7(id2)}] ${msgOf(id2)}`;
  }
  const fx = a.findIndex((x) => x == "--fixup" || x == "--squash" || x.startsWith("--fixup=") || x.startsWith("--squash="));
  if (fx >= 0) {
    const kind = a[fx].startsWith("--fixup") ? "fixup" : "squash", tg = a[fx].includes("=") ? a[fx].split("=")[1] : a[fx + 1], tid = res(tg);
    if (!tid) return `fatal: could not lookup commit ${tg}`;
    m = `${kind}! ${msgOf(tid).split("\n")[0]}`;
  }
  if (!st().staged.length) return 'nothing to commit (use "git add" to stage changes)';
  if (m == null) return 'Aborting commit due to empty commit message. Use -m "message".';
  const id = mk(m, h ? [h] : [], S.index);
  move(id);
  return `[${lab()}${h ? "" : " (root-commit)"} ${s7(id)}] ${m}`;
});
