/**
 * js/data/theory/precision-tools.js
 * Theory topic: Precision tools. Shown in the Theory dialog. Edit the HTML below; keep
 * it inside the template literal.
 */

const THEORY_PRECISION_TOOLS = [
  'Precision tools',
  `<h3>Stage part of a file</h3>
<p><code>git add -p</code> shows each changed <b>hunk</b> and asks what to do: <b>y</b> stage it, <b>n</b> skip it, <b>a</b>/<b>d</b> stage or skip the rest of the file, <b>q</b> quit. It lets you commit one idea at a time even when your editor mixed several. Real Git can also split a hunk with <b>s</b> and edit it with <b>e</b>; here every separate change is already its own hunk.</p>

<h3>Fix an older commit</h3>
<p><code>git commit --fixup &lt;hash&gt;</code> records your staged change as a commit named <code>fixup! &lt;original message&gt;</code>. Later, <code>git rebase -i --autosquash &lt;base&gt;</code> moves each fixup right after its target and marks it <b>fixup</b>, so the plan is ready to save. The result looks as if you got it right the first time. Only do this to commits you have not pushed.</p>

<h3>Move a branch base</h3>
<p><code>git rebase --onto &lt;newbase&gt; &lt;oldbase&gt; &lt;branch&gt;</code> takes the commits after <i>oldbase</i> up to <i>branch</i> and replays them onto <i>newbase</i>. Use it to move work that was started on the wrong branch, or to drop the middle of a stack.</p>

<h3>Squash a branch into one commit</h3>
<p><code>git merge --squash &lt;branch&gt;</code> stages the branch's total change but makes no commit and no merge link. You then run <code>git commit</code> yourself. History stays linear, but Git no longer knows the branch was merged, so delete the branch afterwards.</p>

<h3>Bring back one file</h3>
<table>
  <tr><td><code>git diff &lt;a&gt; &lt;b&gt;</code></td><td>Compare any two commits (add <code>--stat</code> or <code>--name-only</code>)</td></tr>
  <tr><td><code>git restore --source=&lt;ref&gt; &lt;file&gt;</code></td><td>Put the file back to how it was at <i>ref</i> in your working folder (add <code>--staged</code> to restore the index instead)</td></tr></table>

<h3>Force-push safely</h3>
<p>After rewriting pushed history a plain push is rejected. <code>--force</code> overwrites the remote no matter what. <code>--force-with-lease</code> overwrites only if the remote is still where you last saw it, so a teammate's newer push makes it fail with <b>stale info</b>. Even then, fetching and forcing again would still erase their work: look at what arrived first.</p>

<h3>Rename and clean</h3>
<table>
  <tr><td><code>git mv old new</code></td><td>Rename a tracked file and stage it. Git detects renames by comparing contents, so this equals <code>mv</code> plus <code>git add</code></td></tr>
  <tr><td><code>git clean -n</code></td><td>Dry run: list the untracked files that would be deleted</td></tr>
  <tr><td><code>git clean -f</code> / <code>-fd</code> / <code>-fdx</code></td><td>Delete untracked files / and folders / and ignored files too. This cannot be undone, so always run <code>-n</code> first</td></tr></table>

<h3>Setup</h3>
<p><code>git config user.name "Ada"</code> sets who you are on new commits. <code>git config alias.lg "log --oneline"</code> creates your own command, used as <code>git lg</code>. <code>git config --list</code> shows what is set. Real Git also has <code>--global</code> for all repositories and a <code>~/.gitconfig</code> file.</p>

<h3>Clone</h3>
<p><code>git clone &lt;url&gt;</code> downloads a whole repository into a new folder, sets <b>origin</b> to the url, checks out the default branch and links it to <code>origin/main</code>. In this simulator the cloned project is a small demo, and you can have one repository at a time.</p>
`,
];
