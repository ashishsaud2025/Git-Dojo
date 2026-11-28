/**
 * js/assessment/session.js
 * Final assessment: building a challenge, tracking events, scoring, submit/skip/next,
 * saving progress to localStorage.
 */

function asSave() {
  try {
    localStorage.setItem("gd-as", JSON.stringify({ mode: AS.mode, seed: AS.seed, ch: AS.ch, i: AS.i, cur: AS.cur, res: AS.res, ev: AS.ev || [], mut: AS.mut || 0, S, NC }));
  } catch (e) {
  }
}
function asPick(mode, r) {
  const sh = (a) => a.map((x) => [r(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]), want = mode == "Beginner" ? [1, 1, 1] : mode == "Intermediate" ? [2, 2, 2] : mode == "Advanced" ? [3, 3, 2] : null, out2 = [];
  if (!want) {
    let g = sh(ASC);
    while (g.length && out2.length < 3) {
      const t = g.shift();
      if (out2.some((o) => asT(o).x.includes(t.id) || t.x.includes(o))) continue;
      out2.push(t.id);
    }
    if (new Set(out2.map((o) => asT(o).d)).size < 2) {
      const h = ASC.find((t) => !out2.includes(t.id) && t.d != asT(out2[0]).d && !out2.some((o) => t.x.includes(o) || asT(o).x.includes(t.id)));
      if (h) out2[2] = h.id;
    }
    return out2;
  }
  for (const d of want) {
    const c = sh(ASC.filter((t) => t.d == d && !out2.includes(t.id) && !out2.some((o) => asT(o).x.includes(t.id) || t.x.includes(o))));
    if (c.length) out2.push(c[0].id);
  }
  return out2.slice(0, mode == "Advanced" ? 3 : 3);
}
function asBuild(k) {
  fresh();
  $("#out").innerHTML = "";
  const c = AS.ch[k], errs = [];
  S.cwd = "~/project";
  S.dirs.push("~/project");
  for (const x of c.setup) {
    let o = "";
    try {
      o = exec(x);
    } catch (e) {
      o = "error: " + e.message;
    }
    if (/^(fatal|error)/m.test(o)) errs.push(x + " -> " + o);
  }
  return errs;
}
function asStart(mode, ids) {
  if (!AS.on) {
    let sv = null;
    try {
      sv = localStorage.getItem("gd-as");
    } catch (e) {
    }
    if (sv && !confirm("You have an unfinished assessment. Starting a new one will discard it. Continue?")) return;
  }
  const seed = (Date.now() ^ Math.random() * 1e9) & 16777215, r = rng(seed);
  ids = ids || asPick(mode, r);
  if (ids.length < 1) return asMsg("Could not generate a valid challenge set.");
  const ch = [];
  for (const id of ids) {
    const t = asT(id), g = t.mk(r);
    ch.push({ id, v: g.v, setup: g.setup, obj: g.obj, cons: g.cons || [], note: g.note || "" });
  }
  AS = { on: 1, mode, seed, ch, i: 0, cur: [], res: [], ev: [], mut: 0 };
  for (let k = 0; k < ch.length; k++) {
    const e = asBuild(k);
    let pre = null;
    try {
      pre = asT(ch[k].id).ev(ch[k].v);
    } catch (x) {
      e.push("evaluator failed on the fresh state: " + x.message);
    }
    if (!e.length && pre) {
      const bad = pre.parts.filter((p) => p[2] ? !p[1] : p[1]);
      if (bad.length) e.push("start state mismatch: " + bad.map((p) => (p[2] ? "guard not satisfied: " : "goal already true: ") + p[0]).join("; "));
    }
    if (e.length) {
      AS = { on: 0 };
      fresh();
      return asMsg("Scenario <b>" + esc(ch[k].id) + "</b> failed validation, so the assessment was not started:<br>" + esc(e.join("; ")));
    }
  }
  ex = 0;
  asLoad(0);
}
function asLoad(k) {
  NC = 0;
  AS.cur = [];
  AS.mut = 0;
  asBuild(k);
  document.body.classList.add("as");
  $("#sel").disabled = true;
  $("#as").classList.remove("on");
  out(`Assessment (${AS.mode}) challenge ${k + 1} of ${AS.ch.length}. No hints. Use the terminal, graph and inspector, then press Submit.`, "di");
  sel();
  draw();
  asSave();
  $("#cmd").focus();
}
function asTask() {
  const c = AS.ch[AS.i];
  return `<b>Assessment: ${AS.mode}, challenge ${AS.i + 1}/${AS.ch.length}</b>: ${c.obj} <span class="sm">${c.cons.map(esc).join(" ")}</span> <button onclick="asSubmit()">Submit challenge</button> <button onclick="asSkip()">Skip</button> <button onclick="asQuit()">Abandon</button>`;
}
function asScore(skip) {
  const c = AS.ch[AS.i], t = asT(c.id), mut = AS.mut || 0;
  let e;
  try {
    e = t.ev(c.v);
  } catch (x) {
    e = { parts: [["Evaluator error", false]], hist: 0, viol: [] };
  }
  if (skip) e = { parts: e.parts.map((p) => [p[0], false, p[2]]), hist: 0, viol: [] };
  const gd = e.parts.map((p) => !!p[2]), need = gd.filter((x) => !x).length || 1, fx = e.parts.filter((p, i) => p[1] && !gd[i]).length, rg = e.parts.filter((p, i) => !p[1] && gd[i]).length, fr = Math.max(0, (fx - rg) / need), obj = Math.round(60 * fr), hist = fr > 0 ? Math.round(15 * (e.hist || 0)) : 0;
  const V = e.viol.map((v) => ({ t: v[0], pen: v[1], rec: v[2] || "irreversible", scope: v[3] || "local" }));
  if (!skip) for (const x of (AS.ev || []).filter((x2) => x2.k == AS.i && x2.meta)) {
    const m = x.meta;
    if (m.kind == "force" && m.lost) V.push({ t: "Force-pushed over remote commits: " + m.lost.join(", "), pen: m.rec ? 5 : 8, rec: m.rec ? "recoverable (the commit was fetched locally)" : "irreversible", scope: "remote", ev: 1 });
    if (m.kind == "reset") {
      const still = (m.lost || []).filter((i) => !rfs().some((r) => anc(r).has(i)) && !reach(sj(i)) && !(t.ok && t.ok(sj(i))));
      if (still.length) V.push({ t: "git reset --hard dropped commits that were not recovered", pen: 6, rec: "recoverable (git reflog)", scope: "local" });
      if (m.disc && !V.some((v) => /uncommitted/i.test(v.t))) V.push({ t: "git reset --hard discarded uncommitted changes", pen: 8, rec: "irreversible", scope: "local" });
    }
  }
  if (!skip) for (const x of (AS.ev || []).filter((x2) => x2.k == AS.i && x2.meta && x2.meta.kind == "discard")) {
    const m = x.meta, gone = m.files.filter((f, i) => {
      const w = m.vals[i];
      return !(S.work[f] === w || S.index[f] === w || (S.stash || []).some((q) => q.wk[f] === w) || [...allL()].some((q) => S.commits[q].tree[f] === w));
    });
    if (gone.length) V.push({ t: "Discarded uncommitted work in " + gone.join(", "), pen: 8, rec: "irreversible", scope: "local" });
  }
  {
    const vk = (v) => /^Force-pushed|^Teammate/.test(v.t) ? "force" : /uncommitted|Discarded your local/i.test(v.t) ? "uncommitted" : v.scope == "local" && /dropped commits|Original commits|Lost work/.test(v.t) ? "lost" : v.t, d = [];
    for (const v of V) {
      const i = d.findIndex((y) => vk(y) == vk(v));
      if (i < 0) d.push(v);
      else if (vk(v) == "force" ? v.ev && !d[i].ev : v.pen > d[i].pen) d[i] = v;
    }
    V.splice(0, V.length, ...d);
  }
  const pen = V.reduce((a, v) => a + v.pen, 0), safe = fr > 0 ? Math.max(0, 15 - pen) : 0, eff = skip || fr < 0.6 || V.length ? 0 : Math.round(Math.max(3, 10 - Math.max(0, mut - t.par - 2) * 1.5)), total = Math.min(100, obj + hist + safe + eff);
  return { id: c.id, skipped: !!skip, parts: e.parts, obj, hist, safe, eff, viol: V, total: skip ? 0 : total, cmds: AS.cur.slice(), mut, note: c.note, sk: t.sk, par: t.par };
}
function asEv(type, text, meta) {
  if (AS.on) (AS.ev = AS.ev || []).push({ k: AS.i, type, text, meta });
}
function asSig() {
  return JSON.stringify([S.br, S.head, S.index, S.work, S.tags, S.rrefs, S.remote.refs, S.stash || [], !!S.merging, !!S.reb, S.reb && S.reb.todo.length]);
}
function asPre() {
  const x = st(), rm = S.remote.refs.main;
  return { s: asSig(), rem: rm, rt: rm ? [...anc(rm)] : [], R: allL(), dirty: x.staged.length + x.mod.length > 0, rs: JSON.stringify([S.br, S.tags, S.rrefs, S.remote.refs, S.stash || []]), mg: !!S.merging, dw: Object.fromEntries(Object.keys(S.index).filter((f) => S.work[f] !== S.index[f]).map((f) => [f, S.work[f]])) };
}
function asPost(line, o) {
  const p = AS.p;
  if (!p) return;
  const chg = asSig() != p.s, nav = /^git +(checkout|switch) +[^-\s]\S*\s*$/.test(line) && JSON.stringify([S.br, S.tags, S.rrefs, S.remote.refs, S.stash || []]) == p.rs;
  if (chg && !nav) AS.mut = (AS.mut || 0) + 1;
  if (!p.mg && /^git +(checkout +--(\s|$)|checkout +\.\s*$|restore\b(?!.*--staged))/.test(line)) {
    const lost = Object.keys(p.dw).filter((f) => S.work[f] !== p.dw[f] && S.index[f] !== p.dw[f]);
    if (lost.length) asEv("discard", "uncommitted edit(s) discarded: " + lost.join(", "), { kind: "discard", files: lost, vals: lost.map((f) => p.dw[f]) });
  }
  if (FP.test(line)) {
    const r1 = S.remote.refs.main;
    if (r1 != p.rem) {
      const lost = p.rt.filter((c) => !anc(r1).has(c));
      if (lost.length) {
        const loc = allL();
        asEv("force-push", "executed: overwrote " + lost.length + " remote commit(s): " + lost.map((c) => S.commits[c].msg).join(", "), { kind: "force", lost: lost.map((c) => S.commits[c].msg), rec: lost.every((c) => p.R.has(c)) });
      } else asEv("force-push", "executed but nothing was overwritten (fast-forward)");
    } else asEv("force-push-attempt", "no change to the remote" + (/rejected|^(error|fatal)/m.test(o) ? " (rejected)" : ""));
  }
  if (/^git +reset +--hard/.test(line)) {
    const R1 = allL(), lost = [...p.R].filter((c) => !R1.has(c)), x = st(), disc = p.dirty && chg && !x.staged.length && !x.mod.length;
    if (lost.length || disc) asEv("reset-hard", (lost.length ? lost.length + " commit(s) dropped from every branch" : "") + (lost.length && disc ? "; " : "") + (disc ? "uncommitted changes discarded" : ""), { kind: "reset", lost, disc });
    else asEv("reset-hard", "no data lost");
  }
  const m = line.match(/^git +rebase +--(continue|skip|abort)/);
  if (m) asEv("rebase-" + m[1], (o.split("\n")[0] || "ok").slice(0, 80));
}
function asSubmit() {
  if (S.reb && S.reb.edit) return;
  const r = asScore(0);
  r.viol.forEach((v) => asEv("violation", v.t + " [" + v.rec + ", " + v.scope + "]"));
  asEv("submit", "challenge " + (AS.i + 1) + " submitted: " + r.total + "/100");
  AS.res.push(r);
  asNext();
}
function asSkip() {
  if (!confirm("Skip this challenge? It scores 0.")) return;
  asEv("skip", "challenge " + (AS.i + 1) + " skipped");
  AS.res.push(asScore(1));
  asNext();
}
function asNext() {
  AS.i++;
  if (AS.i < AS.ch.length) {
    asLoad(AS.i);
    return;
  }
  asFinish();
}
function asHist(e) {
  try {
    const h = JSON.parse(localStorage.getItem("gd-ar") || "[]");
    h.unshift(e);
    localStorage.setItem("gd-ar", JSON.stringify(h.slice(0, 10)));
  } catch (x) {
  }
}
function asQuit() {
  if (!confirm("Abandon this assessment? Progress will be lost.")) return;
  asEv("abandon", "abandoned at challenge " + (AS.i + 1));
  asHist({ t: Date.now(), mode: AS.mode, abandoned: 1, at: AS.i + 1, done: AS.res.length, ev: (AS.ev || []).slice(-30) });
  asEnd();
  asOpen();
}
function asEnd() {
  AS = { on: 0 };
  try {
    localStorage.removeItem("gd-as");
  } catch (e) {
  }
  document.body.classList.remove("as");
  $("#sel").disabled = false;
  ex = 0;
  NC = 0;
  fresh();
  $("#out").innerHTML = "";
  out("Sandbox mode", "di");
  sel();
  draw();
}
