/**
 * js/data/theory/command-cheat-sheet.js
 * Theory topic: Command cheat sheet. Shown in the Theory dialog. Edit the HTML below;
 * keep it inside the template literal.
 */

const THEORY_COMMAND_CHEAT_SHEET = [
  'Command cheat sheet',
  `<table>
  <tr><th>Area</th><th>Commands</th></tr>

  <tr><td>Start</td><td><code>init</code> <code>clone</code>* <code>remote add</code></td></tr>

  <tr><td>Snapshot</td><td><code>status</code> <code>add</code> <code>rm</code> <code>commit</code> (<code>-m -a --amend</code>) <code>diff</code> (<code>--staged</code>, <code>HEAD</code>)</td></tr>

  <tr><td>Branch</td><td><code>branch</code> (<code>-d -D -f</code>) <code>switch</code> <code>checkout</code> (<code>-b</code>) <code>merge</code> (<code>--abort --no-ff</code>) <code>rebase</code> (<code>-i</code>)</td></tr>

  <tr><td>Undo</td><td><code>restore</code> (<code>--staged</code>) <code>reset</code> (<code>--soft --mixed --hard</code>) <code>revert</code> <code>reflog</code></td></tr>

  <tr><td>Move commits</td><td><code>cherry-pick</code> <code>rebase</code> <code>rebase -i</code></td></tr>

  <tr><td>Inspect</td><td><code>log</code> (<code>--oneline</code>) <code>show</code>* <code>blame</code>* <code>bisect</code>* <code>check-ignore</code></td></tr>

  <tr><td>Park work</td><td><code>stash push/list/show/apply/pop/drop</code></td></tr>

  <tr><td>Share</td><td><code>fetch</code> <code>pull</code> (<code>--rebase</code>) <code>push</code> (<code>-u -f</code>) <code>tag</code></td></tr></table>
<p>* real Git only, not simulated here. See the Simulator coverage tab for details.</p>
`,
];
