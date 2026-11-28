/**
 * js/drills/01-basics.js
 * Sandbox plus the first everyday drills: commits, branches, detached HEAD, reset,
 * revert, fast-forward merge. Each drill: t (title), d (description), setup (commands
 * run first), ck (solved check), h (hint), r (1 = rescue).
 */

const DRILLS_BASICS = [
  { t: "Sandbox", d: "Free play. Type <b>help</b> to see supported commands and experiment freely.", setup: [], ck: () => 0 },
  { t: "First commit", d: "Make a folder (<b>mkdir proj</b>, <b>cd proj</b>), run <b>git init</b>, create a file, stage it and commit it.", setup: [], h: 'echo "hello" > readme.md → git add . → git commit -m "first"', ck: () => S.init && !!hid() },
  { t: "Branch out", d: "Create a branch called <b>feature</b>, switch to it and make a commit there.", setup: ["git init", ...mkc("readme.md", "hi", "init"), ...mkc("two.txt", "2", "second")], h: "git checkout -b feature, then edit/add/commit.", ck: () => S.br.feature && S.br.feature != S.br.main && anc(S.br.feature).has(S.br.main) && S.head.ref == "feature" },
  { t: "Time travel: detach HEAD", d: "Move HEAD to the commit whose message is <b>second</b>.", setup: B4(), h: "git log --oneline, then git checkout <hash>.", ck: () => !S.head.ref && msgOf(S.head.id) == "second" },
  { t: "Back home", d: "You are in detached HEAD. Re-attach HEAD to <b>main</b>.", setup: [...B4(), "git checkout HEAD~2"], h: "git checkout main (or git switch main).", ck: () => S.head.ref == "main" },
  { t: "Soft reset", d: "Undo the last commit but keep its changes <b>staged</b>. main must end at <b>second</b> with staged changes.", setup: B4().slice(0, 10), h: "git reset --soft HEAD~1", ck: () => S.br.main && msgOf(S.br.main) == "second" && st().staged.length > 0 },
  { t: "Hard reset", d: "Throw away the last two commits completely. main should end at <b>second</b>, working tree clean.", setup: B4(), h: "git reset --hard HEAD~2", ck: () => msgOf(S.br.main) == "second" && !st().staged.length && !st().mod.length },
  { t: "Fix the last message", d: 'The last commit message has a typo ("pgae"). Fix it without adding a new commit (still 3 commits total).', setup: ["git init", ...mkc("a.txt", "1", "first"), ...mkc("b.txt", "2", "second"), ...mkc("login.txt", "3", "add login pgae")], h: 'git commit --amend -m "add login page"', ck: () => chain(hid()).length == 3 && /login/.test(msgOf(hid())) && !/pgae/.test(msgOf(hid())) },
  { t: "Revert a bad commit", d: "The commit <b>oops: add bug</b> broke app.txt. Undo it <b>without rewriting history</b> (a new Revert commit; app.txt must lose BUG).", setup: ["git init", ...mkc("app.txt", "ok", "good"), ...mkc("app.txt", '"ok BUG"', "oops: add bug"), ...mkc("notes.txt", "done", "later work")], h: "git log --oneline, then git revert <hash-of-oops>.", ck: () => chain(hid()).length == 4 && !(tree(hid())["app.txt"] || "BUG").includes("BUG") },
  { t: "Fast-forward merge", d: "main is behind <b>feature</b>. Merge feature into main so main catches up with no merge commit.", setup: [...FB, "git checkout -b feature", ...mkc("f1.txt", "1", "f1"), ...mkc("f2.txt", "2", "f2"), "git checkout main"], h: "You are on main: git merge feature.", ck: () => S.br.main == S.br.feature && S.head.ref == "main" }
];
