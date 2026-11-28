/**
 * js/data/theory/reading-history.js
 * Theory topic: Reading history. Shown in the Theory dialog. Edit the HTML below; keep
 * it inside the template literal.
 */

const THEORY_READING_HISTORY = [
  'Reading history',
  `<h3>git log options (real Git)</h3>
<table>
  <tr><td><code>--oneline</code></td><td>One line per commit</td></tr>
  <tr><td><code>--graph --all</code></td><td>ASCII graph of every branch</td></tr>
  <tr><td><code>-p</code> / <code>--stat</code></td><td>Show the diff / a change summary</td></tr>
  <tr><td><code>--author="Ana"</code>, <code>--since="2 weeks ago"</code></td><td>Filter by person or date</td></tr>
  <tr><td><code>--grep="login"</code></td><td>Search commit messages</td></tr>
  <tr><td><code>-S"token"</code></td><td>Commits that added or removed that text</td></tr></table>
<p>This simulator supports <code>git log</code> with <code>--oneline</code>, <code>--graph</code>, <code>--all</code>, <code>-p</code>, <code>--stat</code>, <code>--author=</code>, <code>--grep=</code>, <code>-S text</code>, <code>-n 3</code>, ranges such as <code>main..feature</code>, and a file path (<code>git log -- file</code>). Dates are not simulated, so there is no <code>--since</code>.</p>

<h3>Ranges</h3>
<table>
  <tr><td><code>main..feature</code></td><td>Commits in feature that are not in main</td></tr>
  <tr><td><code>origin/main..HEAD</code></td><td>What you would push</td></tr>
  <tr><td><code>HEAD~3</code>, <code>HEAD^</code></td><td>Ancestors of a commit</td></tr>
  <tr><td><code>HEAD@{2}</code></td><td>Where HEAD was two moves ago (reflog)</td></tr></table>

<h3>Investigating</h3>
<p><code>git show &lt;hash&gt;</code> displays one commit. <code>git blame file</code> shows who last changed each line. <code>git bisect</code> binary-searches history: you mark a good and a bad commit, Git checks out the middle, and you repeat until it names the commit that introduced a bug, in about log2(n) steps.</p>
<h3>Try them here</h3>
<table>
  <tr><td><code>git show</code>, <code>git show &lt;ref&gt;</code></td><td>The message, author and changes of one commit (add <code>--stat</code>, <code>--name-only</code> or <code>-s</code>)</td></tr>
  <tr><td><code>git show &lt;ref&gt;:&lt;file&gt;</code></td><td>A file exactly as it was in that commit, without checking anything out</td></tr>
  <tr><td><code>git blame &lt;file&gt;</code></td><td>For every line, the commit and author that last changed it (<code>-L 2,4</code> limits the lines)</td></tr>
  <tr><td><code>git bisect start [bad [good]]</code></td><td>Begin a search. Then run <code>git bisect good</code> or <code>git bisect bad</code> on each commit Git checks out for you</td></tr>
  <tr><td><code>git bisect reset</code></td><td>Stop searching and go back to where you started</td></tr></table>
<p><b>Bisect in practice:</b> pick a commit you know was good, test the one Git gives you (run the program, or here <code>cat</code> the file), answer good or bad, and repeat. Nine commits need about three tests instead of eight.</p>
`,
];
