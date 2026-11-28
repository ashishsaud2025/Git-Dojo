/**
 * js/data/theory/under-the-hood.js
 * Theory topic: Under the hood. Shown in the Theory dialog. Edit the HTML below; keep it
 * inside the template literal.
 */

const THEORY_UNDER_THE_HOOD = [
  'Under the hood',
  `<h3>Four kinds of object</h3>
<table>
  <tr><th>Object</th><th>Stores</th></tr>
  <tr><td><b>blob</b></td><td>The contents of one file (no name)</td></tr>
  <tr><td><b>tree</b></td><td>A folder: names pointing to blobs and sub-trees</td></tr>
  <tr><td><b>commit</b></td><td>A tree, parent commit(s), author, message</td></tr>
  <tr><td><b>tag</b></td><td>A named, optionally signed pointer (annotated tags)</td></tr></table>

<h3>Content-addressed storage</h3>
<p>Every object is stored under the hash of its contents. Identical files share one blob across all commits, so snapshots are cheap. Objects never change; "changing" a commit makes a new one.</p>

<h3>References</h3>
<p>A branch is a file under <code>.git/refs/heads/</code> holding a commit hash. Tags live in <code>refs/tags/</code>, remote branches in <code>refs/remotes/origin/</code>. <code>HEAD</code> is a file that normally says <code>ref: refs/heads/main</code>, or holds a hash when detached.</p>

<h3>Reachable and unreachable</h3>
<p>A commit is <b>reachable</b> if some branch, tag or HEAD leads back to it through parents. Unreachable commits are not deleted at once; the reflog remembers them, and Git's garbage collection removes them after a grace period. This is why "lost" commits can usually be recovered.</p>

<h3>Packfiles</h3>
<p>Git periodically packs objects and stores similar ones as deltas, so even long histories stay small, even though conceptually every commit is a full snapshot.</p>
<h3>Look inside, right here</h3>
<table>
  <tr><td><code>ls .git</code>, <code>cat .git/HEAD</code></td><td>The folder Git keeps everything in. HEAD says <code>ref: refs/heads/main</code> or holds a hash</td></tr>
  <tr><td><code>ls .git/refs/heads</code>, <code>cat .git/refs/heads/main</code></td><td>One file per branch, containing a commit hash</td></tr>
  <tr><td><code>echo &lt;hash&gt; &gt; .git/refs/heads/x</code></td><td>Creates branch x by hand. Also works for <code>refs/tags</code> and for <code>.git/HEAD</code></td></tr>
  <tr><td><code>git rev-parse &lt;ref&gt;</code></td><td>Turn a name such as HEAD~2 into a commit hash</td></tr>
  <tr><td><code>git ls-tree &lt;ref&gt;</code></td><td>A commit's files as <i>mode type hash name</i></td></tr>
  <tr><td><code>git cat-file -t|-p &lt;hash&gt;</code></td><td>The type of any object, or its contents</td></tr>
  <tr><td><code>git hash-object &lt;file&gt;</code></td><td>The hash Git would give that content. Two files with identical text give the same hash</td></tr>
  <tr><td><code>git ls-files -s</code></td><td>The staging area: every staged file with its blob hash</td></tr></table>
<p>Real hashes are 40 characters long. This simulator shortens them to 7 and shows only the top-level tree of a commit.</p>
`,
];
