/**
 * js/ui/predict.js
 * "Predict the result" questions that appear before risky commands, plus the short
 * explanation of what a command changed.
 */

const PQ = [
  [/^git reset +--hard/, "You are about to run git reset --hard HEAD~1. What will change?", ["Only the branch label moves back. Files and staging stay as they are.", "The branch label, the staging area and your files all go back to the older commit.", "A new commit is added that undoes the last one."], 1, "--hard resets all three. The old commit still exists, but nothing points to it any more."],
  [/^git reset +--soft/, "What does git reset --soft HEAD~1 touch?", ["Only the branch label. The undone changes stay staged.", "The branch label and your files, but not the staging area.", "Nothing, it only prints the log."], 0, "--soft moves just the label. The commit snapshot is still in the staging area, ready to recommit."],
  [/^git merge +(?!--abort|--squash)/, "If both branches have new commits, what will git merge create?", ["Nothing, Git just moves a label forward.", "A merge commit with two parents.", "A copy of every commit with new hashes."], 1, "Diverged branches get a merge commit. When one side is simply behind, Git fast-forwards the label instead."],
  [/^git rebase/, "What does rebase do to the commits on your branch?", ["Moves them unchanged to a new place.", "Replays them as brand new commits with new hashes.", "Squashes them into one commit."], 1, "Same changes, new parents, so new hashes. The old commits are left without a label."],
  [/^git revert/, "What does git revert do to history?", ["Deletes the chosen commit.", "Moves the branch label back.", "Adds a new commit that undoes the chosen one."], 2, "History stays intact, which is why revert is safe on shared branches."]
];
function ask(qi, line) {
  const p = PQ[qi], c = $("#pqc"), go = () => {
    $("#pq").classList.remove("on");
    run(line, 1);
    $("#cmd").focus();
  };
  $("#pq").classList.add("on");
  c.innerHTML = `<div class="lab">Predict first</div><h3 style="font:700 18px var(--display);margin:6px 0 4px">${p[1]}</h3><code>$ ${esc(line)}</code><div id="po"></div><div id="pf"></div>`;
  const po = c.querySelector("#po"), pf = c.querySelector("#pf");
  p[2].forEach((t, k) => {
    const b = document.createElement("button");
    b.textContent = t;
    b.style.cssText = "display:block;width:100%;text-align:left;margin:6px 0";
    b.onclick = () => {
      po.querySelectorAll("button").forEach((x) => x.disabled = true);
      pf.innerHTML = `<p><b>${k == p[3] ? "Correct." : "Not quite."}</b> ${p[4]}</p>`;
      const g = document.createElement("button");
      g.textContent = "Run the command";
      g.onclick = go;
      pf.appendChild(g);
      g.focus();
    };
    po.appendChild(b);
  });
  const sk = document.createElement("button");
  sk.textContent = "Skip prediction";
  sk.style.marginTop = "10px";
  sk.onclick = go;
  c.appendChild(sk);
}
const sig = () => ({ stage: JSON.stringify(S.index), work: JSON.stringify(S.work), head: (S.head.ref || "") + "@" + hid(), refs: JSON.stringify(S.br) });
const TIPS = { add: "Staging now holds a snapshot of the file as it is at this moment. Edit it again and you must re-add it.", commit: "A new commit was created and the branch label moved onto it. HEAD follows the branch.", checkout: "Pointers moved: HEAD changed, and your files were rewritten to match that commit.", switch: "Pointers moved: HEAD changed, and your files were rewritten to match that commit.", reset: "reset moves the branch label and, depending on the mode, the staging area and files. The old commit still exists, it just lost its label.", merge: "merge joins another branch into the current one. A merge commit has two parents.", rebase: "rebase replays commits as brand new copies. Same changes, new hashes.", revert: "revert added a new commit that undoes an old one. History is kept.", "cherry-pick": "cherry-pick copied one commit onto this branch as a new commit.", branch: "A branch is only a label on one commit.", tag: "A tag is a label that never moves.", push: "push copied your commits and branch label to the remote. Compare the origin/ labels in the graph.", restore: "restore copied content between the commit, staging area and working directory. No commit was created." };
function explain(b, sub) {
  const a = sig(), ch = [];
  if (b.head != a.head) ch.push("HEAD");
  if (b.refs != a.refs) ch.push("branch labels");
  if (b.stage != a.stage) ch.push("staging area");
  if (b.work != a.work) ch.push("working directory");
  return ch.length ? "Changed: " + ch.join(", ") + "." + (TIPS[sub] ? "\n" + TIPS[sub] : "") : "";
}
