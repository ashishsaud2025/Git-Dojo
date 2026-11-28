/**
 * js/data/theory/recovery-playbook.js
 * Theory topic: Recovery playbook. Shown in the Theory dialog. Edit the HTML below; keep
 * it inside the template literal.
 */

const THEORY_RECOVERY_PLAYBOOK = [
  'Recovery playbook',
  `<table>
  <tr><th>Situation</th><th>Fix</th><th>Why it works</th></tr>

  <tr><td>Committed to the wrong branch</td><td><code>git branch feature</code> then <code>git reset --hard HEAD~n</code> on main</td><td>The new label keeps the commits before main moves back</td></tr>

  <tr><td>Last commit message is wrong</td><td><code>git commit --amend -m "..."</code></td><td>Replaces the commit (new hash); local only</td></tr>

  <tr><td>Forgot a file in the last commit</td><td><code>git add file</code> then <code>git commit --amend --no-edit</code></td><td>Folds it into the previous commit</td></tr>

  <tr><td>Lost commits after reset or rebase</td><td><code>git reflog</code>, then <code>git reset --hard HEAD@{n}</code></td><td>The reflog remembers where HEAD was</td></tr>

  <tr><td>Bad commit already pushed</td><td><code>git revert &lt;hash&gt;</code> then push</td><td>Adds an inverse commit; no history rewrite</td></tr>

  <tr><td>Merge went wrong</td><td><code>git merge --abort</code> (during), or reset to the pre-merge commit (after)</td><td>Returns the branch label to before the merge</td></tr>

  <tr><td>Rebase went wrong</td><td><code>git rebase --abort</code>, or reflog and reset</td><td>The original commits still exist</td></tr>

  <tr><td>Staged the wrong file</td><td><code>git restore --staged file</code></td><td>Copies HEAD's version back into the index</td></tr>

  <tr><td>Push rejected</td><td><code>git pull --rebase</code> (or merge), then push</td><td>Integrates the remote commits first</td></tr>

  <tr><td>Secret committed, not pushed</td><td>Remove it, <code>git commit --amend</code>, rotate the key</td><td>The old commit becomes unreachable</td></tr>

  <tr><td>Secret already pushed</td><td><b>Rotate the key first</b>, then rewrite history with a tool such as git filter-repo</td><td>Anyone who fetched already has it</td></tr></table>

<div class="tip">Rule of thumb: committed work is almost always recoverable; uncommitted work is not. Commit or stash before experimenting.</div>
`,
];
