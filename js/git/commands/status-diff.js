/**
 * js/git/commands/status-diff.js
 * git status and git diff.
 */

registerGitCommand(["status"], (a, args, h, sub) => {
  const s = st();
  let o = S.head.ref ? "On branch " + S.head.ref : "HEAD detached at " + s7(h || "0000000");
  if (S.reb) o = "interactive rebase in progress; onto " + s7(S.reb.onto) + "\n(" + (S.reb.plan.length - S.reb.todo.length) + " of " + S.reb.plan.length + " steps done; use git rebase --continue, --skip or --abort)\n" + o;
  const rt = S.head.ref && S.rrefs[S.head.ref];
  if (rt && h) {
    const ah = [...anc(h)].filter((x) => !anc(rt).has(x)).length, bh = [...anc(rt)].filter((x) => !anc(h).has(x)).length, on = `'origin/${S.head.ref}'`;
    o += ah && bh ? `
Your branch and ${on} have diverged (${ah} ahead, ${bh} behind).` : ah ? `
Your branch is ahead of ${on} by ${ah} commit(s).` : bh ? `
Your branch is behind ${on} by ${bh} commit(s).` : `
Your branch is up to date with ${on}.`;
  }
  if (S.merging) o += "\nYou have unmerged paths. Fix conflicts, `git add` them, then " + (S.merging.rebase ? "`git rebase --continue`." : S.merging.stash ? "`git stash drop` if you used pop (stash apply needs no commit)." : "`git commit`.") + "\nUnmerged paths:\n" + S.merging.conf.map((f) => "	both modified: " + f).join("\n");
  if (s.staged.length) o += "\nChanges to be committed:\n" + stagedView(s.staged, h).join("\n");
  if (s.mod.length) o += "\nChanges not staged for commit:\n" + s.mod.map((x) => `	${x[1]}: ${x[0]}`).join("\n");
  if (s.unt.length) o += "\nUntracked files:\n" + s.unt.map((f) => "	" + f).join("\n");
  if (a.includes("--ignored")) {
    const ig = Object.keys(S.work).filter(IGN).sort();
    if (ig.length) o += '\nIgnored files:\n  (use "git add -f <file>..." to include in what will be committed)\n' + ig.map((f) => "	" + f).join("\n");
  }
  if (!s.staged.length && !s.mod.length && !s.unt.length && !S.merging) o += "\nnothing to commit, working tree clean";
  return o;
});
registerGitCommand(["diff"], (a, args, h, sub) => {
  const stg = a.includes("--staged") || a.includes("--cached"), refs = [];
  for (const t of args) {
    if (t.includes("..")) {
      const [x, y] = t.split("..");
      refs.push(x || "HEAD", y || "HEAD");
    } else if (res(t)) refs.push(t);
  }
  const paths = args.filter((t) => !t.includes("..") && !res(t)).map((t) => {
    const l = loc(t);
    return l.repo ? l.k : t;
  });
  for (const r of refs) if (!res(r)) return `fatal: bad revision '${r}'`;
  let A, B, inc = null;
  if (refs.length >= 2) {
    A = tree(res(refs[0]));
    B = tree(res(refs[1]));
  } else if (refs.length == 1) {
    A = tree(res(refs[0]));
    B = stg ? S.index : S.work;
    inc = (f) => f in A || f in S.index;
  } else if (stg) {
    A = tree(h);
    B = S.index;
  } else {
    A = S.index;
    B = S.work;
    inc = (f) => f in S.index;
  }
  const D = tdiff(A, B, (f) => (!inc || inc(f)) && (!paths.length || paths.some((p) => f === p || f.startsWith(p + "/"))));
  if (a.includes("--name-only")) return D.map((d) => d.f).join("\n");
  if (a.includes("--stat")) return dstat(D);
  return dtext(D);
});
