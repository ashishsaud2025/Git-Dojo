/**
 * js/data/theory/common-mistakes.js
 * Theory topic: Common mistakes. Shown in the Theory dialog. Edit the HTML below; keep
 * it inside the template literal.
 */

const THEORY_COMMON_MISTAKES = [
  'Common mistakes',
  `<ul>
  <li><b>Using <code>git add .</code> blindly.</b> It stages secrets and build files. Check <code>git status</code> first and keep a <code>.gitignore</code>.</li>
  <li><b>Committing to main by accident.</b> Check the branch in <code>git status</code> before committing.</li>
  <li><b>Running <code>reset --hard</code> with uncommitted work.</b> It cannot be undone. Commit or stash first.</li>
  <li><b>Resolving a conflict by deleting only some markers.</b> Remove all three lines (<code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code>, <code>=======</code>, <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code>) and re-read the result before committing.</li>
  <li><b>Rewriting pushed history.</b> Rebase, amend and reset change commit IDs. Use revert on shared branches.</li>
  <li><b>Force pushing.</b> Use <code>--force-with-lease</code> if you must, and only on your own branch.</li>
  <li><b>Working in detached HEAD without noticing.</b> The prompt says so in <code>git status</code>; create a branch before you commit.</li>
  <li><b>Huge mixed commits.</b> They are hard to review and to revert. Commit one idea at a time.</li>
  <li><b>Assuming ignore removes a tracked file.</b> It does not; use <code>git rm --cached</code>.</li></ul>
`,
];
