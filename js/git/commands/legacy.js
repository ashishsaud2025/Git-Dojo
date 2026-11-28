/**
 * js/git/commands/legacy.js
 * Old experimental handlers that the simulator still answers to. Nothing in the app
 * calls them; safe to delete.
 */

registerGitCommand(["_old_diff"], (a, args, h, sub) => {
  const s = st();
  return s.mod.map(([f]) => `diff ${f}
-${S.index[f] ?? ""}
+${S.work[f] ?? ""}`).join("\n") || "";
});
registerGitCommand(["_oldpush"], (a, args, h, sub) => {
  if (!S.rurl) return "fatal: No configured push destination.\nAdd one with: git remote add origin <url>";
  const b = args.filter((x) => x != "origin")[0] || S.head.ref;
  if (a.includes("--tags")) {
    Object.assign(S.rtags, S.tags);
    return " * [new tags]";
  }
  if (S.tags[b]) {
    S.rtags[b] = S.tags[b];
    return ` * [new tag] ${b} -> ${b}`;
  }
  const l = S.br[b], r = S.rrefs[b];
  if (!l) return `error: src refspec ${b} does not match any`;
  if (r === l) return "Everything up-to-date";
  if (r && !anc(l).has(r) && !(a.includes("-f") || a.includes("--force"))) return ` ! [rejected] ${b} -> ${b} (non-fast-forward)
error: failed to push some refs to '${S.rurl}'
hint: history diverged, so rebase/merge, or force push with -f if you rewrote it on purpose.`;
  S.rrefs[b] = l;
  return `To ${S.rurl}
 ${r ? s7(r) + ".." + s7(l) : "* [new branch]"}  ${b} -> ${b}`;
});
