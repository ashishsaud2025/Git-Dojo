/**
 * js/data/theory/mental-model.js
 * Theory topic: Mental model. Shown in the Theory dialog. Edit the HTML below; keep it
 * inside the template literal.
 */

const THEORY_MENTAL_MODEL = [
  'Mental model',
  `<h3>Git stores snapshots, not diffs</h3>
<p>A <b>commit</b> is a full snapshot of your project plus a message, an author, and a pointer to its <b>parent</b> commit(s). Its ID (the hash, e.g. <code>a1b2c3d</code>) is computed from all of that, so changing anything about a commit creates a <i>different</i> commit. Commits are never edited in place.</p>

<h3>The four places your work lives</h3>
<table>
  <tr><th>Place</th><th>What it is</th><th>Moves via</th></tr>
  <tr><td>Working directory</td><td>The files you edit</td><td><code>git add</code> →</td></tr>
  <tr><td>Staging area (index)</td><td>The draft of your next commit</td><td><code>git commit</code> →</td></tr>
  <tr><td>Local repository</td><td>All your commits</td><td><code>git push</code> →</td></tr>
  <tr><td>Remote (GitHub)</td><td>Shared copy of the repo</td><td><code>git fetch/pull</code> ←</td></tr></table>

<h3>Branches and HEAD are just pointers</h3>
<p>A <b>branch</b> is a tiny label pointing to one commit; when you commit, the label moves forward. <b>HEAD</b> is “where you are now”: normally it points to a branch, which points to a commit. That’s why the graph on the right shows labels sliding around while the commits stay put.</p>
<div class="tip">Key idea: almost every Git command either <b>creates a commit</b> or <b>moves a pointer</b>. Watch the graph and ask “which one just happened?”</div>
<h3>What a commit contains</h3>
<p>A commit stores a pointer to a full snapshot of the project (a <b>tree</b>), the hash of its parent commit(s), the author and time, and the message. Its ID is a hash of all of that. Change anything, even just the message, and you get a different ID, which is why amend and rebase always produce new commits.</p>

<h3>History is a graph</h3>
<p>Each commit points to its parent, never to its children. A normal commit has one parent, a merge commit has two, the first commit has none. Following parent links backwards from a branch gives that branch's history. The graph on the right is drawn exactly this way.</p>

<h3>The three trees</h3>
<table>
  <tr><th>Tree</th><th>What it holds</th><th>Moves with</th></tr>
  <tr><td>Working tree</td><td>The files on disk you edit</td><td><code>git add</code> copies it to the index</td></tr>
  <tr><td>Index (staging)</td><td>The draft of your next commit</td><td><code>git commit</code> copies it to HEAD</td></tr>
  <tr><td>HEAD</td><td>The last commit on your current branch</td><td><code>git restore --staged</code> copies it back to the index; <code>reset --hard</code> copies it to both</td></tr></table>
<div class="tip">Most Git confusion is really confusion about which of these three a command touches. Use the Files tab in the inspector to watch all three at once.</div>

<h3>Everything is local until you push</h3>
<p>Commits, branches, tags, stashes and the reflog live only in your repository. Nobody else sees them until you push, which is why you can experiment freely and fix mistakes before sharing.</p>
`,
];
