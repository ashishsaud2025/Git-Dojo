/**
 * js/data/theory/cherry-pick-and-rebase.js
 * Theory topic: Cherry-pick & rebase. Shown in the Theory dialog. Edit the HTML below;
 * keep it inside the template literal.
 */

const THEORY_CHERRY_PICK_AND_REBASE = [
  'Cherry-pick & rebase',
  `<h3>Cherry-pick</h3>
<p><code>git cherry-pick &lt;hash&gt;</code> copies <i>one</i> commit onto your current branch as a new commit (same changes and message, new hash, new parent). Great for hotfixes or pulling a single change from another branch.</p>
<h3>Rebase</h3>
<p><code>git rebase main</code> (while on feature) takes the commits unique to feature and <b>replays</b> them on top of main’s tip. Result: a straight line of history with no merge commit. The replayed commits are brand-new commits, so the old ones are orphaned.</p>
<table>
  <tr><th>Merge</th><th>Rebase</th></tr>
  <tr><td>Preserves true history</td><td>Clean linear history</td></tr>
  <tr><td>Safe on shared branches</td><td>Rewrites commits</td></tr></table>
<div class="tip"><b>Golden rule:</b> never rebase commits that others already have. Rebase your own local/feature work; merge public branches.</div>
<h3>Rewriting an old commit</h3>
<p>Commits are immutable, so “changing the past” means building new commits: check out the old one, amend it, then replay the later commits on top (cherry-pick), and finally move the branch label there. Real Git automates this with <code>git rebase -i</code> (edit/squash/reword/drop). This simulator includes it: see the Rewriting history topic.</p>
<h3>Rebase step by step</h3>
<ol>
  <li>Find the commits that exist only on your branch.</li>
  <li>Move to the new base (the tip of the target).</li>
  <li>Replay each commit there as a new copy, one at a time.</li>
  <li>Point your branch label at the last copy.</li></ol>
<p>If a replayed commit conflicts, real Git pauses so you can resolve and run <code>git rebase --continue</code>. This simulator aborts a plain rebase on conflict, but interactive rebase supports pausing.</p>

<h3>Merge or rebase?</h3>
<table>
  <tr><th></th><th>Merge</th><th>Rebase</th></tr>
  <tr><td>History</td><td>True, branching record</td><td>Linear and tidy</td></tr>
  <tr><td>Commit IDs</td><td>Unchanged</td><td>New IDs for replayed commits</td></tr>
  <tr><td>Safe on shared branches</td><td>Yes</td><td>No</td></tr>
  <tr><td>Best for</td><td>Integrating finished work</td><td>Updating your private branch</td></tr></table>

<h3>Why the golden rule exists</h3>
<p>If teammates built on commits you then rebase, those commits no longer exist under their old IDs. Their history and yours diverge and someone must untangle it. Rebase only commits that nobody else has.</p>

<h3>Cherry-pick pitfalls</h3>
<p>A cherry-picked commit is a <i>copy</i> with a different ID. Merging the source branch later can show the same change twice, which is usually harmless but can conflict. Use cherry-pick for hotfix backports and single commits; use merge or rebase to move a whole branch.</p>
`,
];
