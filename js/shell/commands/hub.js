/**
 * js/shell/commands/hub.js
 * hub: pretend teammate. "hub commit" / "hub edit" push to origin/main; "hub as" changes
 * the author.
 */

registerShellCommand(["hub"], (a, line, c) => {
  if (a[1] == "as") {
    S.as = a[2] && a[2] != "you" ? a[2] : null;
    return "";
  }
  if (a[1] == "edit") {
    const p2 = S.remote.refs.main;
    if (!p2) return "hub: origin has no main yet. Push first.";
    if (!a[2] || a[3] === void 0) return 'usage: hub edit <file> "<content>" "message"  (a teammate changes a file on origin/main)';
    const mg = a[4] || "teammate edit", id2 = mk(mg, [p2], { ...tree(p2), [a[2]]: a[3].replace(/\\n/g, "\n") });
    S.commits[id2].au = "teammate";
    S.remote.refs.main = id2;
    return `A teammate pushed ${s7(id2)} "${mg}" to origin/main (edited ${a[2]}). You have not fetched it yet.`;
  }
  if (a[1] != "commit" || !a[2]) return 'usage: hub commit "message"  or  hub edit <file> "<content>" "message"  (pretends a teammate pushed to origin/main)';
  const p = S.remote.refs.main;
  if (!p) return "hub: origin has no main yet. Push first.";
  const id = mk(a[2], [p], { ...tree(p), ["hub" + S.n + ".txt"]: a[2] });
  S.commits[id].au = "teammate";
  S.remote.refs.main = id;
  return `A teammate pushed ${s7(id)} "${a[2]}" to origin/main. You have not fetched it yet.`;
});
