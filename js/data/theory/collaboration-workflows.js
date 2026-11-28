/**
 * js/data/theory/collaboration-workflows.js
 * Theory topic: Collaboration workflows. Shown in the Theory dialog. Edit the HTML
 * below; keep it inside the template literal.
 */

const THEORY_COLLABORATION_WORKFLOWS = [
  'Collaboration workflows',
  `<h3>Everyday team loop</h3>
<ol>
  <li><code>git switch main</code> and <code>git pull</code> to start from the latest.</li>
  <li><code>git switch -c feature/search</code> and commit in small steps.</li>
  <li>Keep up to date: merge or rebase main into your branch.</li>
  <li>Push the branch and open a pull request.</li>
  <li>Address review comments with new commits (or fixups), then merge.</li>
  <li>Delete the branch and pull main.</li></ol>

<h3>Protected branches</h3>
<p>Hosting sites can forbid direct pushes and force pushes to main and require reviews and passing checks. This is why pull requests exist, and why a rejected push to main is often policy rather than an error.</p>

<h3>Forks</h3>
<p>On open-source projects you cannot push to the original repository. You fork it, push to your copy, and open a pull request from your fork. A second remote, conventionally named <code>upstream</code>, points to the original so you can fetch its changes.</p>

<h3>Etiquette</h3>
<ul>
  <li>Pull before you start and before you push.</li>
  <li>Never force-push a branch other people use.</li>
  <li>Do not commit generated files, dependencies or secrets.</li>
  <li>Write messages for the reviewer reading them next month.</li></ul>
`,
];
