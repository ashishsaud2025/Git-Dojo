/**
 * js/data/theory/pro-workflow-tips.js
 * Theory topic: Pro workflow tips. Shown in the Theory dialog. Edit the HTML below; keep
 * it inside the template literal.
 */

const THEORY_PRO_WORKFLOW_TIPS = [
  'Pro workflow tips',
  `<h3>Habits of pros</h3>
<ul>
  <li>Small, focused commits; messages that explain <i>why</i>.</li>
  <li>One branch per task; open pull requests, review, then merge.</li>
  <li>Run <code>git status</code> and <code>git log --oneline</code> constantly; check before you destroy anything.</li>
  <li>Never rewrite shared history; use <code>revert</code> there.</li>
  <li>Pull/rebase often so conflicts stay small.</li></ul>
<h3>Commands to learn next (real Git)</h3>
<table>
  <tr><td><code>git stash</code> / <code>stash pop</code></td><td>Shelve uncommitted work temporarily</td></tr>
  <tr><td><code>git reflog</code></td><td>Recover “lost” commits and undo resets</td></tr>
  <tr><td><code>git rebase -i HEAD~4</code></td><td>Squash, reword, reorder, drop commits</td></tr>
  <tr><td><code>git bisect</code></td><td>Binary-search for the commit that introduced a bug</td></tr>
  <tr><td><code>git blame file</code></td><td>Who last changed each line</td></tr>
  <tr><td><code>.gitignore</code></td><td>Files Git should never track (builds, secrets)</td></tr></table>
<div class="tip">Study plan: do exercises 1–8 on day one, 9–14 on day two, then redo them from a reset without hints. Day three: learn stash, reflog and <code>rebase -i</code> in a real repo.</div>
<h3>Branching strategies</h3>
<table>
  <tr><th>Strategy</th><th>How it works</th><th>Fits</th></tr>
  <tr><td>GitHub Flow</td><td>main is always deployable; short feature branches; pull requests</td><td>Most web projects and small teams</td></tr>
  <tr><td>Trunk-based</td><td>Tiny branches merged to main many times a day, features behind flags</td><td>Teams with strong CI</td></tr>
  <tr><td>Git Flow</td><td>Long-lived develop, release and hotfix branches</td><td>Versioned products with scheduled releases</td></tr></table>

<h3>Commit message conventions</h3>
<p>Many teams use <b>Conventional Commits</b>: <code>feat: add search filters</code>, <code>fix: handle empty cart</code>, <code>docs:</code>, <code>refactor:</code>, <code>test:</code>, <code>chore:</code>. A consistent prefix makes history scannable and enables automatic changelogs.</p>

<h3>Before you push</h3>
<ul>
  <li><code>git status</code> and <code>git diff --staged</code>: is exactly what you intend in the commit?</li>
  <li><code>git log --oneline</code>: does the history read well? Clean up with interactive rebase if it is private.</li>
  <li>Run the tests, and check that no secret or generated file is included.</li></ul>
`,
];
