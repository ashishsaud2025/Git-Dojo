/**
 * js/data/theory/rewriting-history.js
 * Theory topic: Rewriting history. Shown in the Theory dialog. Edit the HTML below; keep
 * it inside the template literal.
 */

const THEORY_REWRITING_HISTORY = [
  'Rewriting history',
  `<h3>Interactive rebase</h3>
<p><code>git rebase -i HEAD~3</code> opens a plan of the last three commits, oldest first. Change the word at the start of each line: <b>pick</b> keep, <b>reword</b> change the message, <b>edit</b> stop so you can amend, <b>squash</b> meld into the commit above and combine messages, <b>fixup</b> meld and discard the message, <b>drop</b> delete. Reorder lines to reorder commits. Every rewritten commit gets a <b>new hash</b>, and the old ones stay reachable through <code>git reflog</code>.</p>
<p>If a replayed commit conflicts, Git pauses: fix the file, <code>git add</code> it, then <code>git rebase --continue</code>. <code>--skip</code> drops the commit being replayed, and <code>--abort</code> puts everything back.</p>
<div class="tip">Only rewrite commits that are not shared yet. If they are already on origin you would have to force-push, and teammates would have to re-sync their copies.</div>
<h3>The to-do commands</h3>
<table>
  <tr><th>Command</th><th>Effect</th></tr>
  <tr><td><code>pick</code></td><td>Keep the commit as is</td></tr>
  <tr><td><code>reword</code></td><td>Keep the changes, edit the message</td></tr>
  <tr><td><code>edit</code></td><td>Stop so you can amend the commit</td></tr>
  <tr><td><code>squash</code></td><td>Merge into the previous commit, combining messages</td></tr>
  <tr><td><code>fixup</code></td><td>Merge into the previous commit, discarding this message</td></tr>
  <tr><td><code>drop</code> or delete the line</td><td>Remove the commit</td></tr></table>
<p>Lines run oldest first. Reorder lines to reorder commits. The previous commit for squash and fixup is the nearest earlier line that was kept.</p>

<h3>A clean-up recipe</h3>
<p>Before opening a pull request, run <code>git rebase -i</code> on your private commits: fixup the typo fixes, squash noisy work-in-progress commits, reword vague messages, drop debug commits.</p>

<h3>Safety</h3>
<ul>
  <li>Only rewrite commits that are not pushed. The simulator warns when you rewrite pushed commits.</li>
  <li><code>git rebase --abort</code> restores the branch exactly as it was before you started.</li>
  <li>If you rewrote pushed history on your own branch, push with <code>--force-with-lease</code>, never plain <code>--force</code>.</li></ul>
`,
];
