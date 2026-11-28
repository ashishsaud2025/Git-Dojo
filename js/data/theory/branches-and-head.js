/**
 * js/data/theory/branches-and-head.js
 * Theory topic: Branches & HEAD. Shown in the Theory dialog. Edit the HTML below; keep
 * it inside the template literal.
 */

const THEORY_BRANCHES_AND_HEAD = [
  'Branches & HEAD',
  `<h3>Branching</h3>
<p><code>git branch name</code> creates a label at the current commit. <code>git checkout name</code> or <code>git switch name</code> moves HEAD to it and updates your files. <code>git checkout -b name</code> creates <i>and</i> switches. Branches are cheap: use one per feature or fix.</p>
<h3>Detached HEAD</h3>
<p><code>git checkout &lt;hash&gt;</code> points HEAD directly at a commit, not a branch. That’s great for looking around, but new commits made here have <b>no branch</b> and will be lost once you switch away. To keep them, run <code>git switch -c new-branch</code> first.</p>
<h3>Referring to commits</h3>
<table>
  <tr><td><code>HEAD~1</code> or <code>HEAD^</code></td><td>parent of HEAD</td></tr>
  <tr><td><code>HEAD~3</code></td><td>3 commits back</td></tr>
  <tr><td><code>main~2</code>, <code>v1.0</code>, <code>a1b2c3d</code></td><td>branch/tag/hash, relative or absolute</td></tr></table>
<h3>How a branch moves</h3>
<p>Committing moves the branch you are on forward and leaves every other branch where it was. Creating a branch is nearly free (in real Git it is a tiny file holding one hash). Commit, merge, rebase and reset are all just different ways of moving these labels.</p>

<h3>Deleting branches</h3>
<p><code>git branch -d</code> removes a label only if its commits are reachable from another branch. <code>-D</code> forces it. Deleting a label never deletes commits right away: unreachable commits stay recoverable through the reflog until Git cleans them up (in real Git usually after 30 to 90 days).</p>

<h3>Detached HEAD in depth</h3>
<p>While detached, new commits are reachable only from HEAD. When you switch away, nothing points at them any more. To keep them, run <code>git switch -c rescue</code> before leaving, or afterwards find the hash with <code>git reflog</code> and run <code>git branch rescue &lt;hash&gt;</code>.</p>

<h3>Naming</h3>
<p>Use short, lowercase, hyphenated names with a type prefix: <code>feature/login</code>, <code>fix/cart-crash</code>. Avoid spaces and anything that looks like a hash.</p>
`,
];
