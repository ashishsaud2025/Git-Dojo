/**
 * js/data/theory/gitignore.js
 * Theory topic: .gitignore. Shown in the Theory dialog. Edit the HTML below; keep it
 * inside the template literal.
 */

const THEORY_GITIGNORE = [
  '.gitignore',
  `<h3>Keeping files out of Git</h3>
<p>A file named <code>.gitignore</code> lists patterns of files Git should not offer to track: <code>*.log</code> any log, <code>build/</code> a folder, <code>/config.local</code> only at the top level, <code>!keep.log</code> an exception. The last matching line wins, so order matters. A <code>.gitignore</code> inside a folder applies to that folder. <code>git status --ignored</code> lists what is hidden, and <code>git check-ignore -v file</code> names the rule responsible.</p>
<p>Two traps. <b>Ignoring does not untrack:</b> a file that is already committed stays tracked, so run <code>git rm --cached file</code> (keeps your local copy) and commit. <b>You cannot re-include inside an ignored folder:</b> with <code>assets/</code> ignored, <code>!assets/logo.png</code> does nothing; ignore the contents instead (<code>assets/*</code>) and then add the exception.</p>
<div class="tip">Ignoring a secret only prevents future accidents. If it was ever committed or pushed, rotate it.</div>
<h3>Pattern syntax</h3>
<table>
  <tr><th>Pattern</th><th>Matches</th></tr>
  <tr><td><code>*.log</code></td><td>Any file ending in .log, in any folder</td></tr>
  <tr><td><code>build/</code></td><td>A folder named build (trailing slash means folder)</td></tr>
  <tr><td><code>/todo.txt</code></td><td>Only todo.txt in the repository root</td></tr>
  <tr><td><code>docs/**/*.tmp</code></td><td>.tmp files at any depth under docs</td></tr>
  <tr><td><code>!keep.log</code></td><td>Exception: do not ignore this file</td></tr>
  <tr><td><code># note</code></td><td>Comment</td></tr></table>

<h3>Rules that bite</h3>
<ul>
  <li>The <b>last matching rule wins</b>, so put exceptions after the rule they override.</li>
  <li>You cannot re-include a file if a <i>parent folder</i> is ignored. Ignore the folder's contents (<code>assets/*</code>) rather than the folder (<code>assets/</code>).</li>
  <li>Ignoring does nothing for files already tracked. Untrack them with <code>git rm --cached file</code>.</li>
  <li><code>git check-ignore -v path</code> shows which rule matches a path.</li></ul>

<h3>Where rules live</h3>
<p>The repository's <code>.gitignore</code> is shared with the team. Personal rules go in <code>.git/info/exclude</code> or a global ignore file. Ignore build output, dependency folders, logs, editor files and secrets.</p>
<div class="tip">Ignoring a secret does not remove it from history. If a key was ever committed or pushed, rotate it.</div>
`,
];
