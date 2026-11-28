/**
 * js/data/theory/undoing-things.js
 * Theory topic: Undoing things. Shown in the Theory dialog. Edit the HTML below; keep it
 * inside the template literal.
 */

const THEORY_UNDOING_THINGS = [
  'Undoing things',
  `<h3>Pick the right undo</h3>
<table>
  <tr><th>Goal</th><th>Command</th></tr>
  <tr><td>Discard edits in a file</td><td><code>git restore file</code></td></tr>
  <tr><td>Unstage a file</td><td><code>git restore --staged file</code></td></tr>
  <tr><td>Undo commit, keep changes <b>staged</b></td><td><code>git reset --soft HEAD~1</code></td></tr>
  <tr><td>Undo commit, keep changes <b>unstaged</b></td><td><code>git reset HEAD~1</code> (mixed)</td></tr>
  <tr><td>Undo commit and <b>delete</b> changes</td><td><code>git reset --hard HEAD~1</code></td></tr>
  <tr><td>Undo a commit safely on shared history</td><td><code>git revert &lt;hash&gt;</code></td></tr></table>

<h3>reset vs. revert</h3>
<p><b>reset</b> moves the branch pointer backward (rewriting history). <b>--soft</b> moves only the branch; <b>--mixed</b> also resets staging; <b>--hard</b> also resets your files (dangerous). <b>revert</b> adds a <i>new</i> commit that is the inverse of an old one, so history is preserved and it’s safe for pushed commits.</p>
<div class="tip">Rule of thumb: private/local mistakes → reset. Already pushed/shared → revert. Lost a commit after a hard reset? Real Git keeps it for a while: <code>git reflog</code> shows where HEAD has been.</div>
<h3>Reset modes side by side</h3>
<table>
  <tr><th>Mode</th><th>Moves branch</th><th>Resets index</th><th>Resets files</th><th>Typical use</th></tr>
  <tr><td><code>--soft</code></td><td>yes</td><td>no</td><td>no</td><td>Redo a commit, changes stay staged</td></tr>
  <tr><td><code>--mixed</code> (default)</td><td>yes</td><td>yes</td><td>no</td><td>Unstage and re-split the changes</td></tr>
  <tr><td><code>--hard</code></td><td>yes</td><td>yes</td><td>yes</td><td>Throw everything away (destroys uncommitted work)</td></tr></table>

<h3>Choosing an undo</h3>
<ul>
  <li><b>Not committed yet:</b> <code>git restore file</code> (discard edit) or <code>git restore --staged file</code> (unstage).</li>
  <li><b>Committed, not pushed:</b> <code>git commit --amend</code> for the last commit, <code>git reset</code> for several.</li>
  <li><b>Already pushed or shared:</b> <code>git revert</code>, which adds a new inverse commit.</li>
  <li><b>Something vanished:</b> <code>git reflog</code>.</li></ul>

<h3>The reflog safety net</h3>
<p>The reflog records every place HEAD has been. After a bad <code>reset --hard</code>, <code>git reflog</code> shows the old position and <code>git reset --hard HEAD@{1}</code> returns to it. The reflog is local only and not pushed, and it does not protect uncommitted edits, because those were never recorded.</p>

<h3>Revert details</h3>
<p>Reverting never changes old commits. If the revert itself was a mistake, you can revert the revert. In real Git, reverting a merge commit needs <code>-m 1</code> to pick the parent to keep.</p>
`,
];
