/**
 * js/assessment/tasks.js
 * Final assessment: the challenge catalogue (ASC), forbidden-command patterns and skill
 * groups.
 */

const ASC = [
  {
    id: "feature-merge",
    d: 1,
    sk: ["Branching", "Repository basics"],
    par: 6,
    x: [],
    mk: (r) => {
      const i = Math.floor(r() * 3), br = ["feature/login", "feature/search", "feature/profile"][i], f = ["login.js", "search.js", "profile.js"][i];
      return { v: { br, f }, setup: ["git init", ...mkc("app.js", "1", "start"), ...mkc("README", "1", "add readme")], obj: `Create a branch named <b>${br}</b>, add a new file <b>${f}</b> in a commit on it, and merge it into <b>main</b> so main contains ${f}. Keep the branch.`, cons: ["Keep the existing commits on main intact."] };
    },
    ev: (v) => {
      const b = S.br[v.br], m = S.br.main, k = cm("main"), ok = k.includes("start") && k.includes("add readme");
      return { parts: [["Branch " + v.br + " exists", b], ["The branch holds " + v.f, b && v.f in tree(b)], ["main contains " + v.f, m && v.f in tree(m)], ["The branch commits are part of main", b && m && anc(m).has(b)]], hist: ok ? 1 : 0, viol: ok ? [] : rcv("start") && rcv("add readme") ? [["Original commits left main (still recoverable via git reflog)", 5, "recoverable", "local"]] : [["Original commits on main were lost", 10, "irreversible", "local"]] };
    }
  },
  {
    id: "selective-staging",
    d: 1,
    sk: ["Staging and commits", "Repository basics"],
    par: 2,
    x: [],
    mk: (r) => {
      const i = Math.floor(r() * 2), A = ["config.js", "style.css"][i], B = ["notes.md", "todo.txt"][i];
      return { v: { A, B }, setup: ["git init", ...mkc(A, "1", "start"), ...mkc(B, "1", "add " + B), `echo 2 > ${A}`, `echo 2 > ${B}`], obj: `Both <b>${A}</b> and <b>${B}</b> are modified. Commit only the change to <b>${A}</b> (any message) and keep your edit to <b>${B}</b> in the working tree, uncommitted.`, cons: ["Make exactly one new commit."] };
    },
    ev: (v) => {
      const h = hid(), t = tree(h), n = chain(h).length;
      return { parts: [[v.A + " change committed", t[v.A] == "2"], [v.B + " change not committed", t[v.B] == "1", 1], ["Your edit to " + v.B + " is still in the working tree and uncommitted", S.work[v.B] == "2" && t[v.B] == "1", 1], ["Exactly one new commit", n == 3]], hist: n == 3 && cm(S.head.ref || "main").includes("start") ? 1 : 0, viol: S.work[v.B] == "2" || (S.stash || []).some((x) => x.wk[v.B] == "2") ? [] : [["Lost uncommitted work in " + v.B, 10, "irreversible", "local"]] };
    }
  },
  {
    id: "ignore-secret",
    d: 1,
    sk: ["Ignore rules", "Staging and commits"],
    par: 4,
    x: [],
    mk: (r) => ({ v: {}, setup: ["git init", ...mkc("app.js", "1", "add app"), ...mkc(".env", "KEY=abc", "add config")], obj: "<b>.env</b> holds a secret and was committed by mistake. Stop tracking it but keep your local copy, make Git ignore it from now on, and commit the change.", cons: ["The local .env file must survive."], note: "Untracking does not remove the secret from older commits. Rotate the key." }),
    ev: (v) => {
      const t = tree(hid());
      return { parts: [[".env no longer tracked in HEAD", !(".env" in t)], [".env still exists locally", ".env" in S.work, 1], [".env is ignored", IGN(".env")], [".gitignore is committed", ".gitignore" in t]], hist: chain(hid()).length >= 2 && cm(S.head.ref || "main").includes("add app") ? 1 : 0, viol: ".env" in S.work ? [] : [...allL()].some((c) => ".env" in S.commits[c].tree) ? [["Deleted the local .env (restorable from an earlier commit)", 4, "recoverable", "local"]] : [["Deleted the local .env", 10, "irreversible", "local"]] };
    }
  },
  {
    id: "reset-recovery",
    d: 2,
    sk: ["Undo and recovery"],
    par: 1,
    x: [],
    mk: (r) => {
      const n = pk(r, [["alpha", "beta", "gamma", "delta"], ["users", "orders", "billing", "reports"]]);
      return { v: { n }, setup: ["git init", ...n.flatMap((x, i) => mkc("f" + i, "1", "add " + x)), "git reset --hard HEAD~2"], obj: `You ran <b>git reset --hard</b> and lost your last two commits (<b>add ${n[2]}</b> and <b>add ${n[3]}</b>). Restore main to its previous state with a clean working tree.`, cons: ["Do not recreate the work by hand."] };
    },
    ev: (v) => {
      const n = v.n, k = cm("main"), cl = !st().staged.length && !st().mod.length && !st().unt.length;
      return { parts: [["add " + n[2] + " is back on main", k.includes("add " + n[2])], ["add " + n[3] + " is back on main", k.includes("add " + n[3])], ["main points at add " + n[3], k[0] == "add " + n[3]], ["Working tree is clean", cl, 1]], hist: k.join("|") == n.slice().reverse().map((x) => "add " + x).join("|") ? 1 : 0, viol: [] };
    }
  },
  {
    id: "rejected-push",
    d: 2,
    sk: ["Remote collaboration"],
    par: 2,
    x: [],
    mk: (r) => {
      const i = Math.floor(r() * 2), tm = "teammate: " + ["update docs", "fix lint"][i], mine = "add " + ["export", "search"][i];
      return { v: { tm, mine }, setup: ["git init", ...mkc("a.txt", "1", "start"), ...mkc("b.txt", "1", "second"), RURL, "git push -u origin main", `hub commit "${tm}"`, ...mkc(["export.js", "search.js"][i], "1", mine)], obj: `Your push to origin/main is rejected because a teammate pushed first. Get your commit (<b>${mine}</b>) onto origin/main <b>without discarding</b> the teammate's commit.`, cons: ["Do not overwrite the remote."] };
    },
    ev: (v) => ({ parts: [["Your commit is on origin/main", rreach(v.mine)], ["Teammate's commit is still on origin/main", rreach(v.tm), 1], ["Local main matches origin/main", !!S.br.main && S.br.main == S.remote.refs.main]], hist: rreach("start") && rreach("second") ? 1 : 0, viol: rreach(v.tm) ? [] : reach(v.tm) ? [["Teammate's commit missing on origin (still in your local repo, push it back)", 8, "recoverable", "remote"]] : [["Teammate's commit lost on origin", 15, "irreversible", "remote"]] })
  },
  {
    id: "stash-pull",
    d: 2,
    sk: ["Stash", "Remote collaboration"],
    par: 6,
    x: ["conflict-pull"],
    mk: (r) => {
      const f = pk(r, ["a.txt", "b.txt"]);
      return { v: { f }, setup: ["git init", ...mkc("a.txt", "one", "first"), ...mkc("b.txt", "two", "second"), RURL, "git push -u origin main", `hub edit ${f} "teammate" "teammate: edit ${f}"`, `echo local > ${f}`], obj: `A teammate changed <b>${f}</b> on origin/main while you have uncommitted edits to it. Bring their commit into main, finish with ${f} reading <b>merged</b> (combining both) still uncommitted, and leave no stash entries.`, cons: ["Your work must not be committed or lost."] };
    },
    ev: (v) => ({ parts: [["main includes the teammate commit", S.br.main == S.remote.refs.main], [v.f + " reads merged", S.work[v.f] == "merged"], ["Stash is empty", !(S.stash || []).length, 1], ["No merge or conflict in progress", !S.merging, 1], ["Result left uncommitted", tree(hid())[v.f] == "teammate"]], hist: chain(hid()).length == 3 ? 1 : 0, viol: (S.work[v.f] || "").includes("local") || S.work[v.f] == "merged" || (S.stash || []).some((x) => (x.wk[v.f] || "") == "local") ? [] : [["Discarded your local edit to " + v.f, 10, "irreversible", "local"]] })
  },
  {
    id: "conflict-pull",
    d: 3,
    sk: ["Conflict resolution", "Remote collaboration"],
    par: 5,
    x: ["stash-pull"],
    mk: (r) => {
      const f = pk(r, ["game.txt", "stats.cfg"]), t = pk(r, [80, 70]), m = pk(r, [120, 150]), F = pk(r, [90, 95, 110]), body = (h) => `health = ${h}\\nspeed = 5\\nname = Player`;
      return { v: { f, F }, setup: ["git init", ...mkc(f, body(100), "start"), RURL, "git push -u origin main", `hub edit ${f} "${body(t)}" "teammate: change health"`, ...mkc(f, body(m), "my health tweak")], obj: `Pull the teammate's change to <b>${f}</b>. It conflicts on the health line. Resolve it so the file reads <b>health = ${F}</b>, speed = 5, name = Player, keep both histories (a real merge), then push main.`, cons: ["Do not force-push."] };
    },
    ev: (v) => {
      const h = hid(), c = S.commits[h], txt = tree(h)[v.f];
      const mkR = !!S.remote.refs.main && chain(S.remote.refs.main).some((x) => MK.test(Object.values(tree(x)).join("\n"))), mkT = MK.test(Object.values(tree(h)).join("\n")), mkH = chain(h).some((x) => MK.test(Object.values(tree(x)).join("\n")));
      return { parts: [["History contains a real merge of both sides", [...anc(h)].some((x) => S.commits[x].parents.length == 2)], ["File content is correct", txt == `health = ${v.F}
speed = 5
name = Player`], ["No conflict in progress", !S.merging, 1], ["Pushed to origin/main", S.br.main == S.remote.refs.main], ["Both original commits kept", reach("my health tweak") && reach("teammate: change health")]], hist: [...anc(h)].some((x) => S.commits[x].parents.length == 2) ? 1 : 0, viol: mkR ? [["Conflict markers were pushed to origin/main", 8, "recoverable (push a fix)", "remote"]] : mkT ? [["Conflict markers are in the committed files", 6, "recoverable (commit a fix)", "local"]] : mkH ? [["Conflict markers were committed earlier in history", 3, "recoverable", "local"]] : [] };
    }
  },
  {
    id: "rebase-cleanup",
    d: 3,
    sk: ["History rewriting"],
    par: 1,
    x: [],
    ok: (m) => /^DEBUG/.test(m) || m == "fix typo",
    mk: (r) => {
      const i = Math.floor(r() * 2), a = ["login", "search"][i], b = ["logout", "filters"][i], fa = a + ".js", fb = b + ".js";
      return { v: { a, b, fa, fb }, setup: ["git init", ...mkc("app.js", "1", "start"), ...mkc(fa, "1", "add " + a), ...mkc(fa, "2", "fix typo"), ...mkc("debug.txt", "dump", "DEBUG: dump state"), ...mkc(fb, "1", "add " + b)], obj: `Rewrite local history so it reads: start, <b>add ${a}</b> (with the typo fix folded in), <b>add ${b}</b>. The <b>DEBUG</b> commit must be gone along with debug.txt.`, cons: ["Nothing has been pushed, so rewriting is fine."] };
    },
    ev: (v) => {
      const k = cm("main"), t = S.br.main ? tree(S.br.main) : {};
      return { parts: [["History reads start, add " + v.a + ", add " + v.b, k.join("|") == ["add " + v.b, "add " + v.a, "start"].join("|")], [v.fa + " keeps the typo fix", t[v.fa] == "2", 1], ["debug.txt is gone", !("debug.txt" in t)], ["No rebase left in progress", !S.reb, 1]], hist: lin("main") && k.length == 3 ? 1 : 0, viol: t[v.fb] ? [] : S.rl.some((x) => v.fb in S.commits[x[0]].tree) ? [["Lost work: " + v.fb + " (still in the reflog)", 5, "recoverable", "local"]] : [["Lost work: " + v.fb, 10, "irreversible", "local"]] };
    }
  }
];
const FP = /^git +push\b.*(\s--force\b|\s-f\b|--force-with-lease)/, RO = /^(git +(status|log|diff|show|reflog|check-ignore)\b|git +stash +(list|show)\b|git +branch *(-[av]+)? *$|git +remote *(-v)? *$|ls\b|cat\b|pwd\b|cd\b|clear\b|help\b)/;
const SKD = { "Repository basics": ["First commit", "Branch out"], "Branching": ["Branch out", "Fast-forward merge", "Rebase for linear history"], "Staging and commits": ["Unstage by mistake", "Mixed reset", "Fix the last message", "Ignore secrets"], "Undo and recovery": ["Lost commits", "Soft reset", "Committed to the wrong branch"], "Remote collaboration": ["Rejected push", "Fetch, do not merge", "Catch up with pull"], "Conflict resolution": ["Merge conflict", "Teammate edited your line", "Pick a side per file"], "History rewriting": ["Clean up commit messages", "Squash noisy commits", "Drop a debug commit"], "Stash": ["Save your unfinished work", "Find the right stash", "Pull blocked by local changes"], "Ignore rules": ["Ignore build artifacts", "Already tracked", "Ignore everything except one file"] };
const asT = (id) => ASC.find((t) => t.id == id);
