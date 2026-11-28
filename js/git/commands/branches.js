/**
 * js/git/commands/branches.js
 * branch, checkout/switch, tag.
 */

registerGitCommand(["branch"], (a, args, h, sub) => {
  if (a.some((x) => x == "-u" || x.startsWith("--set-upstream-to"))) {
    const r = (a.find((x) => x.startsWith("--set-upstream-to=")) || "").split("=")[1] || args[0] || "", n = S.head.ref, rn = r.replace(/^origin\//, "");
    if (!n || !S.rrefs[rn]) return `fatal: the requested upstream branch '${r}' does not exist`;
    (S.up = S.up || {})[n] = rn;
    return `branch '${n}' set up to track 'origin/${rn}'.`;
  }
  if (a.includes("-d") || a.includes("-D")) {
    const n = args[0];
    if (!S.br[n]) return `error: branch '${n}' not found.`;
    if (S.head.ref == n) return `error: cannot delete checked-out branch '${n}'`;
    delete S.br[n];
    return `Deleted branch ${n}.`;
  }
  if (a.includes("-f")) {
    const s = res(args[1]);
    if (!s) return "fatal: not a valid object name";
    if (S.head.ref == args[0]) return "fatal: cannot force-update the checked-out branch";
    S.br[args[0]] = s;
    return "";
  }
  if (args.length) {
    const s = res(args[1] || "HEAD");
    if (!s) return "fatal: not a valid object name: no commits yet";
    if (S.br[args[0]]) return `fatal: a branch named '${args[0]}' already exists`;
    S.br[args[0]] = s;
    return "";
  }
  return Object.keys(S.br).sort().map((n) => (S.head.ref == n ? "* " : "  ") + n).join("\n");
});
registerGitCommand(["checkout", "switch"], (a, args, h, sub) => {
  const ot = a.includes("--ours") ? "ours" : a.includes("--theirs") ? "theirs" : null;
  if (ot) {
    if (!S.merging) return "error: --ours/--theirs only work while a merge is in progress";
    for (const f of args) {
      if (!S.merging.conf.includes(f)) return `error: path '${f}' does not have both sides`;
      S.work[f] = S.merging[ot][f] ?? "";
    }
    return `Updated ${args.length} path from the index (still unresolved until you git add it)`;
  }
  const bi = ["-b", "-c", "-B"].map((f) => a.indexOf(f)).find((i) => i >= 0);
  if (bi !== void 0) {
    const n = a[bi + 1];
    if (S.br[n] && a[bi] != "-B") return `fatal: a branch named '${n}' already exists`;
    const s2 = a[bi + 2] ? res(a[bi + 2]) : h;
    if (!s2) {
      if (!h) {
        S.head.ref = n;
        return `Switched to a new branch '${n}'`;
      }
      return "fatal: invalid reference";
    }
    const e2 = s2 != h ? goto(s2, { ref: n }) : (S.head = { ref: n }, null);
    if (e2) return e2;
    S.br[n] = s2;
    const sp = a[bi + 2] || "";
    if (/^origin\//.test(sp) && S.rrefs[sp.slice(7)]) (S.up = S.up || {})[n] = sp.slice(7);
    return `Switched to a new branch '${n}'${S.up && S.up[n] ? "\nbranch " + n + " set up to track " + sp : ""}`;
  }
  const di = a.indexOf("--");
  if (di >= 0) {
    for (const f of a.slice(di + 1)) {
      S.index[f] === void 0 ? delete S.work[f] : S.work[f] = S.index[f];
    }
    return "";
  }
  const t = args[0];
  if (S.br[t] && !a.includes("--detach")) {
    if (S.head.ref == t) return `Already on '${t}'`;
    const e2 = goto(S.br[t], { ref: t });
    return e2 || `Switched to branch '${t}'`;
  }
  if (!S.br[t] && S.rrefs[t] && !a.includes("--detach")) {
    const e2 = goto(S.rrefs[t], { ref: t });
    if (e2) return e2;
    S.br[t] = S.rrefs[t];
    (S.up = S.up || {})[t] = t;
    return `branch '${t}' set up to track 'origin/${t}'.
Switched to a new branch '${t}'`;
  }
  const s = res(t);
  if (!s) return `error: pathspec '${t}' did not match any file(s) known to git`;
  const e = goto(s, { ref: null, id: s });
  return e || `HEAD is now at ${s7(s)} ${msgOf(s)}
(detached HEAD: commits made here belong to no branch!)`;
});
registerGitCommand(["tag"], (a, args, h, sub) => {
  if (a.includes("-d")) {
    delete S.tags[args[0]];
    return "";
  }
  if (!args.length) return Object.keys(S.tags).sort().join("\n");
  const mi = a.indexOf("-m"), nm = args.filter((x) => mi < 0 || x != a[mi + 1]);
  const s = res(nm[1] || "HEAD");
  if (!s) return "fatal: no commits";
  S.tags[nm[0]] = s;
  return "";
});
