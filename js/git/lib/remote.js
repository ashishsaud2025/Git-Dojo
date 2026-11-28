/**
 * js/git/lib/remote.js
 * Push logic against the single simulated remote.
 */

function doPush(a, args) {
  if (!S.rurl) return "fatal: No configured push destination.\nAdd one with: git remote add origin <url>";
  const b = args.filter((x) => x != "origin" && x[0] != "-")[0] || S.head.ref;
  if (a.includes("-u") || a.includes("--set-upstream")) (S.up = S.up || {})[b] = b;
  if (a.includes("--tags")) {
    Object.assign(S.rtags, S.tags);
    return " * [new tags]";
  }
  if (S.tags[b]) {
    S.rtags[b] = S.tags[b];
    return ` * [new tag] ${b} -> ${b}`;
  }
  const l = S.br[b], r = S.remote.refs[b];
  if (!l) return `error: src refspec ${b} does not match any`;
  if (r === l) return "Everything up-to-date";
  const lease = a.includes("--force-with-lease");
  if (lease && !(a.includes("-f") || a.includes("--force")) && r && r !== S.rrefs[b]) return ` ! [rejected] ${b} -> ${b} (stale info)
error: failed to push some refs to '${S.rurl}'
hint: the remote branch changed since your last fetch, so the lease check failed. Run git fetch and look at what changed before forcing anything.`;
  if (r && !anc(l).has(r) && !(a.includes("-f") || a.includes("--force") || lease)) return ` ! [rejected] ${b} -> ${b} (fetch first)
error: failed to push some refs to '${S.rurl}'
hint: the remote has commits you do not have. Run git pull (or git fetch, then merge or rebase), then push again.`;
  if (lease) S.lease = true;
  S.remote.refs[b] = l;
  S.rrefs[b] = l;
  return `To ${S.rurl}
 ${r ? s7(r) + ".." + s7(l) : "* [new branch]"}  ${b} -> ${b}`;
}
