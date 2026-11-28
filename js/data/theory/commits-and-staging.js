/**
 * js/data/theory/commits-and-staging.js
 * Theory topic: Commits & staging. Shown in the Theory dialog. Edit the HTML below; keep
 * it inside the template literal.
 */

const THEORY_COMMITS_AND_STAGING = [
  'Commits & staging',
  `<h3>The basic loop</h3>
<p><code>git status</code> shows what changed. <code>git add file</code> (or <code>git add .</code>) copies the current version into the staging area. <code>git commit -m "message"</code> turns the staged snapshot into a commit.</p>
<p>Why staging? It lets you commit only <i>part</i> of your work so each commit is one logical change.</p>
<h3>Inspecting</h3>
<table>
  <tr><td><code>git diff</code></td><td>Working directory vs. staging (unstaged changes)</td></tr>
  <tr><td><code>git log --oneline</code></td><td>Compact history, newest first</td></tr>
  <tr><td><code>git status</code></td><td>Branch, staged, unstaged, untracked files</td></tr></table>
<h3>Fixing the last commit</h3>
<p><code>git commit --amend</code> replaces the latest commit with a new one (new message and/or newly staged changes). The old commit becomes orphaned: it still exists, but no branch points to it.</p>
<div class="tip">Good messages: short imperative summary (“Add login page”), explaining <i>what and why</i>. Never amend commits you’ve already pushed and shared.</div>
<h3>Anatomy of a good commit</h3>
<ul>
  <li><b>Atomic:</b> one logical change. The project should build and pass tests at every commit.</li>
  <li><b>Subject line:</b> imperative and about 50 characters, like "Fix crash when cart is empty", not "fixed stuff".</li>
  <li><b>Body (optional):</b> explain <i>why</i>. The diff already shows <i>what</i>.</li></ul>

<h3>Reading status and diff</h3>
<table>
  <tr><th>You want to see</th><th>Command</th></tr>
  <tr><td>Edits you have not staged</td><td><code>git diff</code> (working tree vs index)</td></tr>
  <tr><td>What the next commit will contain</td><td><code>git diff --staged</code> (index vs HEAD)</td></tr>
  <tr><td>Everything changed since the last commit</td><td><code>git diff HEAD</code> (working tree vs HEAD)</td></tr>
  <tr><td>Which files are in which state</td><td><code>git status</code></td></tr></table>

<h3>Staging is a draft, not a promise</h3>
<p>If you edit a file after <code>git add</code>, the index still holds the old version, so the file appears both staged and modified. Re-add it to include the newer edit. Real Git can also stage single hunks with <code>git add -p</code>; this simulator stages whole files.</p>

<h3>File states</h3>
<p><b>Untracked</b> (Git has never seen it), <b>tracked and clean</b>, <b>modified</b>, <b>staged</b>, and <b>ignored</b> (deliberately hidden, see the .gitignore topic).</p>
`,
];
