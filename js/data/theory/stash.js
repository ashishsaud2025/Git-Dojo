/**
 * js/data/theory/stash.js
 * Theory topic: Stash. Shown in the Theory dialog. Edit the HTML below; keep it inside
 * the template literal.
 */

const THEORY_STASH = [
  'Stash',
  `<h3>Shelve work without committing</h3>
<p><code>git stash</code> saves your staged and unstaged edits of tracked files as a separate snapshot and gives you a clean working tree, so you can switch branches or pull. Untracked files stay put unless you add <code>-u</code>. <code>git stash list</code> shows entries (<code>stash@{0}</code> is the newest); <code>show -p</code> displays one. <code>apply</code> restores it and keeps the entry; <code>pop</code> restores it and drops it, but <b>only if it applied cleanly</b>. If the file changed underneath, you get a conflict like a merge: fix the file, <code>git add</code> it, then <code>git stash drop</code>. By default staged work comes back unstaged; <code>--index</code> restores the staging too.</p>
<div class="tip">Stashes survive branch switches and show up in the Branches tab.</div>
<h3>What a stash holds</h3>
<p>A stash saves your tracked, modified files (staged and unstaged) and restores the working tree to HEAD. Untracked files are <i>not</i> included by default (real Git: <code>-u</code>). Stashes form a stack: <code>stash@{0}</code> is the newest.</p>

<h3>Commands</h3>
<table>
  <tr><td><code>git stash push -m "name"</code></td><td>Save with a label</td></tr>
  <tr><td><code>git stash list</code></td><td>Show the stack</td></tr>
  <tr><td><code>git stash show -p stash@{1}</code></td><td>Inspect without applying</td></tr>
  <tr><td><code>git stash apply</code></td><td>Restore but keep the entry</td></tr>
  <tr><td><code>git stash pop</code></td><td>Restore and drop the entry</td></tr>
  <tr><td><code>git stash drop</code> / <code>clear</code></td><td>Delete one entry or all</td></tr></table>

<h3>Conflicts on pop</h3>
<p>If the stash cannot apply cleanly, you get conflict markers and Git <b>keeps</b> the entry. Resolve the file, <code>git add</code> it, then <code>git stash drop</code> to clean up.</p>

<h3>When not to stash</h3>
<p>Stashes are local, easy to forget and have no branch name. For anything you will keep more than a day, make a work-in-progress commit on a branch instead.</p>
`,
];
