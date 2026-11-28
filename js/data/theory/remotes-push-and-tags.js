/**
 * js/data/theory/remotes-push-and-tags.js
 * Theory topic: Remotes, push & tags. Shown in the Theory dialog. Edit the HTML below;
 * keep it inside the template literal.
 */

const THEORY_REMOTES_PUSH_AND_TAGS = [
  'Remotes, push & tags',
  `<h3>Remotes</h3>
<p>A remote is another copy of your repo, usually on GitHub. <code>git remote add origin &lt;url&gt;</code> names it <i>origin</i>. <code>git push -u origin main</code> uploads your commits and sets the upstream so later you can just type <code>git push</code>. The dashed ☁ <code>origin/main</code> label shows where the remote branch was last seen.</p>
<h3>Rejected pushes</h3>
<p>If the remote has commits you don’t, or you rewrote history, the push is <b>rejected (non-fast-forward)</b>. Normal fix: fetch and merge/rebase first. If you rewrote your own branch on purpose, <code>git push --force-with-lease</code> (simulator: <code>-f</code>) overwrites the remote. Never force-push shared branches.</p>
<h3>Fetch vs pull</h3>
<p><code>git fetch</code> downloads new commits without touching your branches; <code>git pull</code> = fetch + merge (or <code>--rebase</code>). <code>git clone url</code> copies a whole remote repo.</p>
<h3>Tags</h3>
<p>A tag is a permanent label on a commit, used for releases (<code>git tag v1.0</code>, <code>git push origin v1.0</code>). Unlike branches, tags don’t move when you commit.</p>
<h3>Origin and tracking branches</h3>
<p><code>origin</code> is the name of the remote. <code>origin/main</code> is your last known copy of the remote's main. It updates only when you fetch, pull or push, so it can be out of date. <code>git status</code> compares your branch with it and reports ahead, behind or diverged.</p>

<h3>Fetch, pull and push</h3>
<table>
  <tr><th>Command</th><th>What it does</th><th>Changes your branches?</th></tr>
  <tr><td><code>git fetch</code></td><td>Downloads new commits and updates <code>origin/*</code></td><td>No</td></tr>
  <tr><td><code>git pull</code></td><td>Fetch, then merge into your branch</td><td>Yes</td></tr>
  <tr><td><code>git pull --rebase</code></td><td>Fetch, then replay your commits on top</td><td>Yes</td></tr>
  <tr><td><code>git push</code></td><td>Uploads your commits and moves the remote branch</td><td>Changes the remote</td></tr></table>

<h3>Why a push is rejected</h3>
<p>The remote only accepts a push that moves its branch <i>forward</i> from where it is. If a teammate pushed first, your history lacks their commits, so it would erase them. The fix is to integrate (pull, or fetch plus merge or rebase) and push again. <code>--force</code> overwrites the remote and can destroy teammates' work. <code>--force-with-lease</code> is the safer variant: it refuses if the remote moved since you last fetched.</p>

<h3>Tags</h3>
<p>Tags are fixed labels for releases, such as <code>v1.2.0</code> following semantic versioning (major.minor.patch). Real Git has lightweight tags and annotated tags (with a message and author). Tags are not pushed automatically: <code>git push origin v1.2.0</code>.</p>

<h3>The pull request flow</h3>
<p>Push a feature branch, open a pull request, review and fix with more commits, then merge on the hosting site. Pulling main afterwards brings the merged result into your local main.</p>
`,
];
