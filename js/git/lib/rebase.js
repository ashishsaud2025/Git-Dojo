/**
 * js/git/lib/rebase.js
 * Rebase support: todo-list builder and --onto, plus the interactive rebase engine (plan
 * parsing, running, continue/skip/abort, the todo editor dialog).
 */

function rebTodo(list, auto) {
  const first = (c) => S.commits[c].msg.split("\n")[0];
  if (!auto) return list.map((c) => `pick ${s7(c)} ${first(c)}`);
  const target = (c) => {
    const m = first(c).match(/^(fixup|squash)! (.*)$/);
    if (!m) return null;
    return list.find((x) => list.indexOf(x) < list.indexOf(c) && (first(x) == m[2] || first(x).startsWith(m[2]) || s7(x) == m[2])) || null;
  };
  const out2 = [], used = new Set(), add = (cc) => {
    for (const d of list) if (target(d) === cc && !used.has(d)) {
      used.add(d);
      out2.push(`${first(d).startsWith("fixup!") ? "fixup" : "squash"} ${s7(d)} ${first(d)}`);
      add(d);
    }
  };
  for (const c of list) {
    if (target(c)) continue;
    out2.push(`pick ${s7(c)} ${first(c)}`);
    add(c);
  }
  return out2;
}
function rebOnto(args, h) {
  const [nb, up, br] = args;
  if (!nb || !up) return "usage: git rebase --onto <newbase> <upstream> [<branch>]";
  const n = res(nb), u = res(up);
  if (!n) return `fatal: Does not point to a valid commit '${nb}'`;
  if (!u) return `fatal: invalid upstream '${up}'`;
  if (br && br != S.head.ref) {
    if (!S.br[br]) return `fatal: no such branch '${br}'`;
    const e2 = goto(S.br[br], { ref: br, id: null });
    if (e2) return e2;
  }
  const ref = S.head.ref;
  if (!ref) return "fatal: cannot rebase a detached HEAD";
  const tip = S.br[ref], U = anc(u), list = [];
  let x = tip;
  while (x && !U.has(x)) {
    list.unshift(x);
    x = S.commits[x].parents[0];
  }
  if (!list.length) return `Current branch ${ref} is up to date.`;
  let cur = n;
  for (const c of list) {
    const { T, C } = m3(tree(S.commits[c].parents[0]), tree(cur), tree(c), s7(c));
    if (C.length) return `CONFLICT in ${C.join(", ")}: rebase aborted (this simulator cannot pause a rebase). Use merge for conflicts.`;
    const o = S.as;
    S.as = au(c);
    cur = mk(msgOf(c), [cur], T);
    S.as = o;
  }
  const e = goto(cur, S.head);
  if (e) return e;
  move(cur);
  return `Successfully rebased and updated refs/heads/${ref}.`;
}
const RT = "\n\n# Commands:\n# p, pick <commit>   = use commit\n# r, reword <commit> = use commit, but edit the message\n# e, edit <commit>   = use commit, but stop to amend it\n# s, squash <commit> = use commit, but meld into previous commit\n# f, fixup <commit>  = like squash, but discard this commit message\n# d, drop <commit>   = remove commit\n#\n# Lines run top to bottom, oldest first. You can reorder them.\n# If you remove a line, that commit is dropped.";
function setTree(T, old) {
  for (const f of new Set([...Object.keys(T), ...Object.keys(old)])) {
    if (T[f] === void 0) {
      delete S.work[f];
      delete S.index[f];
    } else S.work[f] = S.index[f] = T[f];
  }
}
function rebParse(txt) {
  const R = S.reb, CM = { p: "pick", pick: "pick", r: "reword", reword: "reword", e: "edit", edit: "edit", s: "squash", squash: "squash", f: "fixup", fixup: "fixup", d: "drop", drop: "drop" }, L = [];
  for (const raw of txt.split("\n")) {
    const l = raw.trim();
    if (!l || l[0] == "#") continue;
    const m = l.match(/^(\S+)\s+(\S+)/);
    if (!m || !CM[m[1]]) return { err: `error: invalid command '${m ? m[1] : l}'. Use pick, reword, edit, squash, fixup or drop.` };
    const id = R.plan.find((c) => m[2].length >= 4 && c.startsWith(m[2]));
    if (!id) return { err: `error: could not find commit '${m[2]}' in this rebase.` };
    if (L.some((x) => x.id == id)) return { err: `error: commit ${m[2]} is listed twice.` };
    L.push({ cmd: CM[m[1]], id });
  }
  let seen = false;
  for (const x of L) {
    if (x.cmd == "drop") continue;
    if ((x.cmd == "squash" || x.cmd == "fixup") && !seen) return { err: `error: cannot '${x.cmd}' without a previous commit. Put a pick first.` };
    seen = true;
  }
  return { L };
}
function rebEnd() {
  const R = S.reb, cur = hid();
  S.br[R.ref] = cur;
  S.head = { ref: R.ref, id: null };
  S.rl.unshift([cur, "rebase (finish)"]);
  S.reb = null;
  S.merging = null;
  return `Successfully rebased and updated refs/heads/${R.ref}.` + (R.pub ? `
warning: ${R.pub} rewritten commit(s) were already on origin. Their hashes changed, so pushing needs --force and teammates must re-sync. Avoid rewriting shared history.` : "");
}
function rebRun() {
  const R = S.reb, o = [];
  for (; ; ) {
    if (R.edit) break;
    const t = R.todo[0];
    if (!t) return o.concat(rebEnd()).join("\n");
    const c = S.commits[t.id], cur = hid();
    if (t.cmd == "drop") {
      R.todo.shift();
      o.push(`Dropped ${s7(t.id)} ${c.msg}`);
      continue;
    }
    let T = R.T;
    if (!T) {
      const r = m3(tree(c.parents[0]), tree(cur), tree(t.id), s7(t.id));
      if (r.C.length) {
        const K = tree(cur);
        for (const f of new Set([...Object.keys(K), ...Object.keys(r.T)])) {
          if (r.C.includes(f)) {
            S.work[f] = r.T[f];
            S.index[f] = K[f] ?? "";
          } else if (r.T[f] === void 0) {
            delete S.work[f];
            delete S.index[f];
          } else S.work[f] = S.index[f] = r.T[f];
        }
        S.merging = { id: null, name: "rebase", stash: true, rebase: true, conf: r.C, ours: K, theirs: tree(t.id) };
        R.cflt = true;
        return o.concat(r.C.map((f) => `CONFLICT (content): Merge conflict in ${f}`), `error: could not apply ${s7(t.id)}... ${c.msg}`, "Resolve the conflict, mark it with git add, then run git rebase --continue (or --skip, --abort).").join("\n");
      }
      T = r.T;
    }
    let msg = c.msg;
    if (t.cmd == "reword") {
      if (R.msg == null) {
        R.T = T;
        R.edit = { kind: "msg", title: `Reword ${s7(t.id)}`, text: c.msg + "\n\n# Edit the message above. Lines starting with # are ignored." };
        break;
      }
      msg = R.msg;
      R.msg = null;
    }
    delete R.T;
    const sq = t.cmd == "squash" || t.cmd == "fixup";
    let id;
    if (sq) {
      const P = S.commits[cur];
      R.acc = (R.acc ?? P.msg) + (t.cmd == "squash" ? "\n\n" + c.msg : "");
      if (t.cmd == "squash") R.sq = true;
      id = mk(R.acc, P.parents, T);
    } else {
      R.acc = null;
      R.sq = false;
      id = mk(msg, [cur], T);
    }
    setTree(T, tree(cur));
    move(id);
    R.todo.shift();
    if (t.cmd == "edit") {
      R.paused = "edit";
      o.push(`Stopped at ${s7(id)} ${msg}
You can amend the commit now: change files, git add, git commit --amend, then git rebase --continue.`);
      return o.join("\n");
    }
    if (sq && R.sq && !(R.todo[0] && ["squash", "fixup"].includes(R.todo[0].cmd))) {
      R.edit = { kind: "msg", squash: true, title: "Combined commit message", text: R.acc + "\n\n# This combines several commits. Edit the message above. Lines starting with # are ignored." };
      break;
    }
  }
  return o.join("\n");
}
function rebStart(spec, h, auto) {
  if (!spec) return "fatal: usage: git rebase -i <commit>  (for example HEAD~3)";
  if (!S.head.ref) return "fatal: cannot rebase a detached HEAD";
  const t = res(spec);
  if (!t) return `fatal: invalid upstream '${spec}'`;
  const b = mbase(h, t);
  if (!b) return "fatal: no common ancestor";
  const s = st();
  if (s.staged.length || s.mod.length) return "error: cannot rebase: You have uncommitted changes. Commit or stash them first.";
  const list = [];
  let x = h;
  while (x && x != b) {
    list.unshift(x);
    x = S.commits[x].parents[0];
  }
  if (!list.length) return "Nothing to do: there are no commits to rewrite.";
  if (list.some((c) => S.commits[c].parents.length > 1)) return "error: this simulator cannot interactively rebase merge commits.";
  const pub = list.filter((c) => Object.values(S.rrefs).some((r) => anc(r).has(c))).length;
  S.reb = { orig: h, ref: S.head.ref, onto: t, plan: list, todo: [], pub, edit: { kind: "todo", title: `Rebase ${s7(b)}..${s7(h)} onto ${s7(t)} (${list.length} commands)`, text: rebTodo(list, auto).join("\n") + RT } };
  return pub ? `warning: ${pub} of these commits are already on origin. Rewriting them means a force-push later.` : "";
}
function rebCtl(k) {
  const R = S.reb;
  if (!R || R.edit) return "fatal: No rebase in progress?";
  if (k == "a") {
    const cur = hid();
    setTree(tree(R.orig), { ...tree(cur), ...S.index });
    S.rl.unshift([R.orig, "rebase --abort"]);
    S.merging = null;
    S.head = { ref: R.ref, id: null };
    S.br[R.ref] = R.orig;
    S.reb = null;
    return "";
  }
  if (k == "s") {
    if (!R.cflt) return "error: Nothing to skip here: the current commit is already applied. Use git rebase --continue.";
    R.todo.shift();
    R.cflt = false;
    delete R.T;
    S.merging = null;
    setTree(tree(hid()), { ...tree(hid()), ...S.index });
    return rebRun();
  }
  if (R.cflt) {
    if (S.merging) return "error: Committing is not possible because you have unmerged files.\nFix them, git add them, then run git rebase --continue.";
    R.T = { ...S.index };
    R.cflt = false;
  } else if (R.paused) {
    const s = st();
    if (s.staged.length || s.mod.length) return "error: You have uncommitted changes. Commit them with git commit --amend (or discard them) first.";
    R.paused = null;
  }
  return rebRun();
}
function openEd() {
  const E0 = S.reb.edit;
  $("#ed").classList.add("on");
  $("#edc").innerHTML = `<div class="lab">${E0.kind == "todo" ? "Rebase plan (your editor)" : "Commit message (your editor)"}</div><h3 style="margin:6px 0">${esc(E0.title)}</h3><textarea id="edt" spellcheck="false"></textarea><div style="margin-top:8px;display:flex;gap:8px"><button id="eds">Save and close</button><button id="edx">Cancel</button></div>`;
  const t = $("#edt");
  t.value = E0.text;
  t.focus();
  $("#eds").onclick = () => edDone(t.value);
  $("#edx").onclick = () => edDone(null);
}
function edDone(txt) {
  $("#ed").classList.remove("on");
  const R = S.reb;
  if (!R || !R.edit) return;
  const E0 = R.edit;
  S.cmd = "rebase -i";
  let o = "";
  const clean = (x) => x.split("\n").filter((l) => !l.trim().startsWith("#")).join("\n").trim();
  if (E0.kind == "todo") {
    if (txt === null) {
      asEv("rebase-cancel", "plan editor cancelled");
      S.reb = null;
      o = "Rebase cancelled. Nothing was changed.";
    } else {
      const r = rebParse(txt);
      if (r.err) {
        asEv("rebase-plan-error", r.err);
        out(r.err, "er");
        E0.text = txt;
        return openEd();
      }
      if (!r.L.length) {
        S.reb = null;
        o = "Nothing to do.";
      } else {
        {
          const ids = r.L.map((x) => x.id), kept = R.plan.filter((i) => ids.includes(i));
          asEv("rebase-plan", r.L.map((x) => x.cmd + " " + s7(x.id)).join(", ") + (ids.some((i, k) => i != kept[k]) ? " (reordered)" : "") + (R.plan.length > r.L.length ? " (" + (R.plan.length - r.L.length) + " line(s) removed)" : ""));
        }
        R.todo = r.L;
        R.edit = null;
        setTree(tree(R.onto), tree(R.orig));
        S.head = { ref: null, id: R.onto };
        S.rl.unshift([R.onto, "rebase -i (start): checkout " + s7(R.onto)]);
        o = rebRun();
      }
    }
  } else {
    const m = clean(txt === null ? E0.text : txt) || clean(E0.text);
    R.edit = null;
    asEv("rebase-message", (E0.squash ? "combined message: " : "reworded: ") + m.split("\n")[0].slice(0, 60));
    if (E0.squash) {
      const P = S.commits[hid()], id = mk(m, P.parents, P.tree);
      move(id);
      R.acc = null;
      R.sq = false;
    } else R.msg = m;
    o = rebRun();
  }
  if (o) out(o);
  chk();
  sel();
  draw();
  $("#term").scrollTop = 1e9;
  if (S.reb && S.reb.edit) openEd();
}
