/**
 * js/git/commands/inspect.js
 * Reading history: log, show, blame, bisect, reflog.
 */

registerGitCommand(["log"], (a, args, h, sub) => {
  const vals = new Set(), opt = (n) => {
    const i = a.findIndex((x) => x == n || x.startsWith(n + "="));
    if (i < 0) return null;
    if (a[i].includes("=")) {
      return a[i].split("=").slice(1).join("=");
    }
    vals.add(a[i + 1]);
    return a[i + 1];
  };
  const one = a.includes("--oneline"), graph = a.includes("--graph"), pat = a.includes("-p") || a.includes("--patch"), stat = a.includes("--stat"), A_ = opt("--author"), G_ = opt("--grep");
  let lim = null;
  {
    const i = a.findIndex((x) => /^-\d+$/.test(x) || x == "-n" || x.startsWith("--max-count"));
    if (i >= 0) {
      if (/^-\d+$/.test(a[i])) lim = -a[i];
      else if (a[i] == "-n") {
        lim = +a[i + 1];
        vals.add(a[i + 1]);
      } else {
        const v = a[i].split("=")[1];
        lim = +(v || a[i + 1]);
        if (!v) vals.add(a[i + 1]);
      }
    }
  }
  let sx = null;
  {
    const i = a.findIndex((x) => x.startsWith("-S"));
    if (i >= 0) {
      if (a[i].length > 2) sx = a[i].slice(2);
      else {
        sx = a[i + 1];
        vals.add(a[i + 1]);
      }
    }
  }
  const tg = args.filter((x) => !vals.has(x)), tips = [], ex_ = new Set(), paths = [];
  const known = (q) => q in S.work || q in S.index || Object.values(S.commits).some((c) => Object.keys(c.tree).some((k) => k === q || k.startsWith(q + "/")));
  for (const t of tg) {
    if (t.includes("..") && !t.includes("...")) {
      const [x, y] = t.split(".."), ia = res(x || "HEAD"), ib = res(y || "HEAD");
      if (!ia || !ib) return `fatal: ambiguous argument '${t}': unknown revision or path not in the working tree.`;
      tips.push(ib);
      for (const c of anc(ia)) ex_.add(c);
    } else {
      const r = res(t);
      if (r) tips.push(r);
      else {
        const l = loc(t), q = l.repo ? l.k : t;
        if (!known(q)) return `fatal: ambiguous argument '${t}': unknown revision or path not in the working tree.`;
        paths.push(q);
      }
    }
  }
  if (a.includes("--all")) {
    for (const v of [...Object.values(S.br), ...Object.values(S.tags), ...Object.values(S.rrefs)]) tips.push(v);
    if (hid()) tips.push(hid());
  }
  if (!tips.length) {
    if (!hid()) return "fatal: your current branch has no commits yet";
    tips.push(hid());
  }
  let ids = new Set();
  for (const t of tips) for (const c of anc(t)) if (!ex_.has(c)) ids.add(c);
  const P0 = (id) => tree(S.commits[id].parents[0]), touch = (id, p) => {
    const T = S.commits[id].tree, Ps = S.commits[id].parents.length ? S.commits[id].parents.map((q) => tree(q)) : [{}];
    return Ps.every((P) => [...new Set([...Object.keys(T), ...Object.keys(P)])].some((k) => (k === p || k.startsWith(p + "/")) && T[k] !== P[k]));
  };
  ids = [...ids].sort((x, y) => S.commits[y].seq - S.commits[x].seq).filter((id) => {
    const c = S.commits[id];
    if (A_ && !au(id).toLowerCase().includes(A_.toLowerCase())) return false;
    if (G_ && !c.msg.toLowerCase().includes(G_.toLowerCase())) return false;
    if (paths.length && !paths.some((p) => touch(id, p))) return false;
    if (sx != null) {
      if (c.parents.length > 1) return false;
      const T = c.tree, P = P0(id), n = (v) => v === void 0 ? 0 : String(v).split(sx).length - 1;
      if (![...new Set([...Object.keys(T), ...Object.keys(P)])].some((k) => n(T[k]) !== n(P[k]))) return false;
    }
    return true;
  });
  if (lim) ids = ids.slice(0, lim);
  if (!ids.length) return "";
  const fmt = (id) => {
    const c = S.commits[id];
    let L = one ? [`${s7(id)}${dec(id)} ${c.msg}`] : [`commit ${id}${dec(id)}`, `Author: ${au(id)}`, "", `    ${c.msg}`, ""];
    if (pat || stat) {
      const D = tdiff(tree(c.parents[0]), c.tree);
      L = L.concat((stat ? dstat(D) : dtext(D)).split("\n"), one ? [] : [""]);
    }
    return L;
  };
  return graph ? glog(ids, fmt) : ids.map((id) => fmt(id).join("\n")).join(one ? "\n" : "\n");
});
registerGitCommand(["show"], (a, args, h, sub) => {
  const t = args[0] || "HEAD";
  if (t.includes(":")) {
    const [r, q] = t.split(":"), id2 = res(r || "HEAD");
    if (!id2) return `fatal: invalid object name '${r}'.`;
    const v = S.commits[id2].tree[q];
    return v === void 0 ? `fatal: path '${q}' does not exist in '${r || "HEAD"}'` : v;
  }
  const id = res(t);
  if (!id) return args[0] ? `fatal: ambiguous argument '${t}': unknown revision or path not in the working tree.` : "fatal: your current branch has no commits yet";
  const c = S.commits[id], D = cdiff(id);
  let o = `commit ${id}${dec(id)}
` + (c.parents.length > 1 ? `Merge: ${c.parents.map(s7).join(" ")}
` : "") + `Author: ${au(id)}

    ${c.msg}
`;
  if (a.includes("-s") || a.includes("--no-patch")) return o;
  if (a.includes("--name-only")) return o + "\n" + D.map((d) => d.f).join("\n");
  if (a.includes("--stat")) return o + "\n" + D.map((d) => ` ${d.f} | ${d.ops.filter((x) => x[0] != " ").length} ${"+".repeat(d.ops.filter((x) => x[0] == "+").length)}${"-".repeat(d.ops.filter((x) => x[0] == "-").length)}`).join("\n") + `
 ${D.length} file${D.length == 1 ? "" : "s"} changed`;
  return o + "\n" + D.map((d) => `diff ${d.f} (${d.st})
` + d.ops.map((x) => x[0] + x[1]).join("\n")).join("\n\n");
});
registerGitCommand(["blame"], (a, args, h, sub) => {
  const li = a.indexOf("-L"), rg = li >= 0 ? a[li + 1] : null;
  if (rg) args = args.filter((x2) => x2 !== rg);
  const f0 = args[args.length - 1], r0 = args.length > 1 ? args[0] : null;
  if (!f0) return "usage: git blame [-L start,end] [rev] <file>";
  const l = loc(f0), f = l.repo ? l.k : f0, rid = r0 ? res(r0) : null;
  if (r0 && !rid) return `fatal: bad revision '${r0}'`;
  const base = r0 ? rid : hid();
  if (!base) return "fatal: no commits yet";
  const memo = {};
  let own, txt;
  if (r0) {
    const v = S.commits[base].tree[f];
    if (v === void 0) return `fatal: no such path '${f0}' in ${r0}`;
    txt = L2(v);
    own = blameOf(base, f, memo);
  } else {
    const v = S.work[f];
    if (v === void 0) return `fatal: no such path '${f0}' in HEAD`;
    txt = L2(v);
    own = txt.map(() => null);
    const hv = S.commits[base].tree[f];
    if (hv !== void 0) {
      const pb = blameOf(base, f, memo);
      for (const [o, , i, j] of ldiff(L2(hv), txt)) if (o == " ") own[j] = pb[i];
    }
  }
  let [x, y] = rg ? rg.split(",").map(Number) : [1, txt.length];
  y = y || txt.length;
  const nm = own.map((i) => i ? au(i) : "Not Committed Yet"), w = Math.max(0, ...nm.map((n) => n.length)), nw = String(txt.length).length;
  return txt.map((t, i) => i + 1 < x || i + 1 > y ? null : `${own[i] ? s7(own[i]) : "0000000"} (${nm[i].padEnd(w)} ${String(i + 1).padStart(nw)}) ${t}`).filter((v) => v !== null).join("\n");
});
registerGitCommand(["bisect"], (a, args, h, sub) => {
  const sc = args[0], rv = args.slice(1);
  if (sc == "start") {
    if (S.bis) return "status: already bisecting. Run git bisect reset first.";
    if (!hid()) return "fatal: no commits yet";
    S.bis = { orig: { ref: S.head.ref, id: hid() }, bad: null, good: [], first: null };
    if (!rv.length) return "status: waiting for both good and bad commits";
    const b = res(rv[0]);
    if (!b) {
      S.bis = null;
      return `error: Bad rev input: ${rv[0]}`;
    }
    S.bis.bad = b;
    for (const g of rv.slice(1)) {
      const id = res(g);
      if (!id) {
        S.bis = null;
        return `error: Bad rev input: ${g}`;
      }
      S.bis.good.push(id);
    }
    return bisStep();
  }
  if (sc == "reset") {
    if (!S.bis) return "We are not bisecting.";
    const o = S.bis.orig;
    S.bis = null;
    const r = o.ref ? goto(S.br[o.ref], { ref: o.ref, id: null }) : goto(o.id, { ref: null, id: o.id });
    return r || (o.ref ? `Switched to branch '${o.ref}'` : `HEAD is now at ${s7(o.id)} ${msgOf(o.id)}`);
  }
  if (["good", "old", "bad", "new"].includes(sc)) {
    if (!S.bis) return 'You need to start by "git bisect start"';
    const t = rv[0] ? res(rv[0]) : hid();
    if (!t) return `error: Bad rev input: ${rv[0]}`;
    if (sc == "bad" || sc == "new") S.bis.bad = t;
    else if (!S.bis.good.includes(t)) S.bis.good.push(t);
    return bisStep();
  }
  return "usage: git bisect start [<bad> [<good>...]] | good [<rev>] | bad [<rev>] | reset  (run, skip and log are not simulated)";
});
registerGitCommand(["reflog"], (a, args, h, sub) => {
  return S.rl.map((x, i) => `${s7(x[0])} HEAD@{${i}}: git ${x[1] || "commit"} (${msgOf(x[0])})`).join("\n");
});
