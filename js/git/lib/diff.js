/**
 * js/git/lib/diff.js
 * Diff helpers: tree-to-tree diff, text and --stat rendering, staged-vs-working view.
 */

function tdiff(A, B, inc) {
  return [...new Set([...Object.keys(A), ...Object.keys(B)])].filter((f) => A[f] !== B[f] && (!inc || inc(f))).sort().map((f) => ({ f, st: A[f] === void 0 ? "new file" : B[f] === void 0 ? "deleted" : "modified", ops: ldiff(L2(A[f]), L2(B[f])) }));
}
const dtext = (D) => D.map((d) => `diff ${d.f} (${d.st})
` + d.ops.map((x) => x[0] + x[1]).join("\n")).join("\n\n");
const dstat = (D) => D.map((d) => ` ${d.f} | ${d.ops.filter((x) => x[0] != " ").length} ${"+".repeat(d.ops.filter((x) => x[0] == "+").length)}${"-".repeat(d.ops.filter((x) => x[0] == "-").length)}`).join("\n") + (D.length ? `
 ${D.length} file${D.length == 1 ? "" : "s"} changed` : "");
function stagedView(stg, h) {
  const T = tree(h), pair = {}, used = new Set();
  for (const x of stg) if (x[1] == "new file") {
    const d = stg.find((y) => y[1] == "deleted" && !used.has(y[0]) && T[y[0]] === S.index[x[0]]);
    if (d) {
      used.add(d[0]);
      pair[x[0]] = d[0];
    }
  }
  const o = [];
  for (const x of stg) {
    if (used.has(x[0])) continue;
    o.push(x[0] in pair ? `	renamed: ${pair[x[0]]} -> ${x[0]}` : `	${x[1]}: ${x[0]}`);
  }
  return o;
}
