/**
 * js/git/dispatch.js
 * git(): shared pre-checks (alias expansion, init, "not a repository", rebase/merge in
 * progress, pathspec expansion), then the handler for the subcommand is called with (a,
 * args, h, sub).
 */

function git(a) {
  S.cmd = a.join(" ");
  const sub = a[0], h = hid();
  let args = a.slice(1).filter((x) => !x.startsWith("-"));
  if (sub == "config") return gconfig(a);
  if (sub == "clone") return gclone(args);
  {
    const al = (S.cfg || {})["alias." + sub];
    if (al && !isBuiltinGitCommand(sub)) return git([...al.split(/\s+/), ...a.slice(1)]);
  }
  if (sub == "init") {
    if (!S.init) {
      S.root = S.cwd;
      const e = S.ext || {};
      for (const q of Object.keys(e)) if (q.startsWith(S.root + "/")) {
        S.work[q.slice(S.root.length + 1)] = e[q];
        delete e[q];
      }
    }
    S.init = true;
    return `Initialized empty Git repository in ${S.cwd}/.git/`;
  }
  if (!S.init) return "fatal: not a git repository (or any of the parent directories): .git";
  if (repoRoot() && !(S.cwd == S.root || S.cwd.startsWith(S.root + "/"))) return "fatal: not a git repository (or any of the parent directories): .git";
  if (sub == "restore") {
    const si = a.findIndex((x) => x == "--source" || x == "-s" || x.startsWith("--source="));
    if (si >= 0) {
      const t = a[si], rf = t.includes("=") ? t.split("=").slice(1).join("=") : a[si + 1];
      if (!rf || !res(rf)) return `fatal: could not resolve ${rf || ""}`;
      a._src = rf;
      if (!t.includes("=")) args = args.filter((x) => x !== rf);
    }
  }
  if (sub == "add" || sub == "rm" || sub == "restore" || sub == "check-ignore" || sub == "checkout" && (a.includes("--") || a.includes("--ours") || a.includes("--theirs"))) args = args.flatMap((f) => pspec(f, sub, a.includes("-f") || a.includes("--force")));
  if (["merge", "revert", "cherry-pick", "rebase"].includes(sub) && !h) return "fatal: your current branch has no commits yet";
  if (S.reb && ["checkout", "switch", "merge", "pull", "cherry-pick", "revert"].includes(sub) && !(sub == "checkout" && (a.includes("--ours") || a.includes("--theirs") || a.includes("--")))) return "error: You are in the middle of a rebase. Use git rebase --continue, --skip or --abort.";
  if (S.merging && ["checkout", "switch", "rebase", "cherry-pick", "revert", "pull"].includes(sub) && !(sub == "checkout" && (a.includes("--ours") || a.includes("--theirs"))) && !(sub == "rebase" && S.reb)) return "error: you have unmerged paths. Finish the merge (git add, then git commit) or run git merge --abort first.";
  const handler = GIT_COMMANDS[sub];
  if (handler) return handler(a, args, h, sub);
  return `git: '${sub}' is not supported here. Type help.`;
}
