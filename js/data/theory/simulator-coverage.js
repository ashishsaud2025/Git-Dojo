/**
 * js/data/theory/simulator-coverage.js
 * Theory topic: Simulator coverage. Shown in the Theory dialog. Edit the HTML below;
 * keep it inside the template literal.
 */

const THEORY_SIMULATOR_COVERAGE = [
  'Simulator coverage',
  `<h3>What this simulator does</h3>
<p>init, add, rm, commit (<code>-m -a --amend</code>), status, diff (<code>--staged</code>, <code>HEAD</code>), log, branch, checkout/switch, restore, merge, rebase, reset, revert, cherry-pick, tag, remote add, fetch, pull, push, reflog (and <code>HEAD@{n}</code>), rebase <code>-i</code> (pick, reword, edit, squash, fixup, drop; <code>--continue</code>, <code>--skip</code>, <code>--abort</code>), .gitignore rules (patterns, <code>!</code> exceptions, nested files) with <code>check-ignore -v</code>, <code>status --ignored</code>, <code>add -f</code> and <code>rm --cached</code>, show (<code>--stat</code>, <code>--name-only</code>, <code>-s</code>, <code>rev:file</code>), blame (<code>-L</code>), bisect (start, good, bad, reset), stash (push/save, <code>-m</code>, <code>-u</code>, list, show <code>-p</code>, apply/pop <code>--index</code>, drop, clear)., <code>add -p</code>, <code>commit --fixup</code>, <code>rebase --autosquash</code> and <code>--onto</code>, <code>merge --squash</code>, <code>restore --source</code>, <code>push --force-with-lease</code>, mv, clean, config (with aliases), clone, <code>log</code> filters and <code>--graph</code>, <code>diff</code> between two refs, and the plumbing commands ls-files, ls-tree, cat-file, rev-parse and hash-object. You can also read (and write HEAD and branch files in) <code>.git</code>.</p>
<h3>Real Git, not simulated yet</h3>
<table>
  <tr><td>Real remotes</td><td>There is one pretend remote. <code>git clone</code> copies a small demo project, and <code>hub commit "msg"</code> pretends a teammate pushed to origin/main.</td></tr>
  <tr><td><code>bisect run</code>, <code>skip</code>, <code>log</code></td><td>Bisect is simulated with start, good, bad and reset. You test each commit by hand.</td></tr>
  <tr><td>Hooks, worktrees, submodules, sparse checkout</td><td>Specialist features that are not simulated.</td></tr></table>
<h3>Simplifications</h3>
<p>Conflicting cherry-picks, reverts and rebases abort instead of pausing. Merge conflicts work fully. Files live in the folder where you created them, but <code>git status</code> lists paths from the repository root.</p>
`,
];
