/**
 * js/git/commands/remotes.js
 * remote, fetch, pull, push.
 */

registerGitCommand(["remote"], (a, args, h, sub) => {
  if (args[0] == "add") {
    S.rurl = args[2];
    return "";
  }
  return S.rurl ? `origin	${S.rurl} (fetch)
origin	${S.rurl} (push)` : "";
});
registerGitCommand(["fetch"], (a, args, h, sub) => {
  if (!S.rurl) return "fatal: No remote repository specified.";
  const o = [];
  for (const [n, v] of Object.entries(S.remote.refs)) {
    if (S.rrefs[n] !== v) {
      o.push(` ${S.rrefs[n] ? s7(S.rrefs[n]) + ".." + s7(v) : "* [new branch]"}  ${n} -> origin/${n}`);
      S.rrefs[n] = v;
    }
  }
  return o.length ? "From " + S.rurl + "\n" + o.join("\n") : "";
});
registerGitCommand(["pull"], (a, args, h, sub) => {
  if (!S.rurl) return "fatal: No remote repository specified.";
  const b = S.head.ref;
  if (!b) return "fatal: You are not currently on a branch.";
  const f = git(["fetch"]);
  const ub = S.up && S.up[b];
  if (!ub || !S.rrefs[ub]) return (f ? f + "\n" : "") + `There is no tracking information for this branch.
Set it with: git push -u origin ${b}  (or git branch --set-upstream-to=origin/${b})`;
  const r = git(a.includes("--rebase") ? ["rebase", "origin/" + ub] : ["merge", "origin/" + ub]);
  return (f ? f + "\n" : "") + r;
});
registerGitCommand(["push"], (a, args, h, sub) => {
  return doPush(a, args);
});
