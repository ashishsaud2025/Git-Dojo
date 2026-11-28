/**
 * js/data/theory/merging.js
 * Theory topic: Merging. Shown in the Theory dialog. Edit the HTML below; keep it inside
 * the template literal.
 */

const THEORY_MERGING = [
  'Merging',
  `<h3>Two kinds of merge</h3>
<p><b>Fast-forward:</b> if main hasn’t moved since you branched, Git just slides the main label forward. No new commit. <b>Three-way merge:</b> if both branches have new commits, Git compares both tips against their common ancestor and creates a <b>merge commit</b> with two parents.</p>
<p><code>git merge feature</code> merges feature <i>into the branch you’re on</i>. <code>--no-ff</code> forces a merge commit even when a fast-forward is possible.</p>
<h3>Conflicts</h3>
<p>If both sides changed the same lines, Git stops and writes markers into the file:</p>
<p><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</code> your side<br><code>=======</code><br><code>&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature</code> their side</p>
<p><b>To resolve:</b> 1) edit the file to the final content and remove the markers, 2) <code>git add file</code>, 3) <code>git commit</code>. Changed your mind? <code>git merge --abort</code>.</p>
<div class="tip">Conflicts aren’t errors; they’re Git asking a human to decide. Small, frequent merges mean smaller conflicts.</div>
<h3>Resolving a conflict</h3>
<p>When both sides changed the same lines, Git stops and writes <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</code> (yours), <code>=======</code>, then <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt; name</code> (theirs) into the file. Edit the file to the final text and remove the markers, <code>git add</code> it, then <code>git commit</code>. <code>git checkout --ours f</code> / <code>--theirs f</code> pick one whole side. <code>git merge --abort</code> returns you to before the merge. <code>git pull</code> is fetch + merge, so it can conflict too. Use <code>hub edit file "text" "msg"</code> to make a teammate change a file on origin/main.</p>
<h3>How Git decides what to merge</h3>
<p>Git finds the <b>merge base</b>, the most recent commit both branches share, then compares three versions of every file: <b>base</b>, <b>ours</b> (your branch) and <b>theirs</b> (the incoming branch).</p>
<table>
  <tr><th>Base vs ours vs theirs</th><th>Result</th></tr>
  <tr><td>Only theirs changed</td><td>Take theirs automatically</td></tr>
  <tr><td>Only ours changed</td><td>Keep ours automatically</td></tr>
  <tr><td>Both changed identically</td><td>Take either</td></tr>
  <tr><td>Both changed the same lines differently</td><td><b>Conflict</b>, a human decides</td></tr></table>

<h3>Resolving, step by step</h3>
<ol>
  <li><code>git status</code> lists the unmerged files.</li>
  <li>Open each file, keep one side, both, or write something new, and delete all three marker lines.</li>
  <li><code>git add file</code> for each one, then <code>git commit</code>.</li>
  <li>Confirm with <code>git log --oneline</code> that the result has a merge commit with two parents.</li></ol>
<p>Shortcuts: <code>git checkout --ours file</code> or <code>--theirs file</code> picks a whole side for one file. <code>git merge --abort</code> returns to exactly the state before the merge.</p>

<h3>Fast-forward or merge commit?</h3>
<p>A fast-forward keeps history a straight line but loses the record that a feature branch existed. <code>--no-ff</code> always creates a merge commit, which makes features easy to see and to revert as a unit. Teams pick one convention and stick to it.</p>
<div class="tip">Fewer conflicts: merge main into your branch often, keep branches short-lived, and avoid reformatting files you do not own.</div>
`,
];
