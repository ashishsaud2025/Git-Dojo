/**
 * js/ui/inspector.js
 * Inspector under the graph: Files tab (repository as a tree), commit list, commit
 * details. Hooks into draw() so it refreshes after every command.
 */

function ftree(fs, h, pv) {
  const R = { dirs: {}, files: [] };
  fs.forEach((f) => {
    const p = f.split("/").filter(Boolean), n = p.pop();
    let d = R;
    p.forEach((x) => d = d.dirs[x] = d.dirs[x] || { dirs: {}, files: [] });
    d.files.push([n, f]);
  });
  const cell = (v, r) => `<span class="${v !== r ? "df" : ""}">${pv(v)}</span>`, rows = [];
  const walk = (d, pre) => {
    const all = [...Object.keys(d.dirs).sort().map((x) => [0, x]), ...d.files.sort((a, b) => a[0] < b[0] ? -1 : 1).map((x) => [1, x])];
    all.forEach(([isf, x], i) => {
      const last = i == all.length - 1, br = pre + (last ? "└── " : "├── "), np = pre + (last ? "    " : "│   ");
      if (!isf) {
        rows.push(`<div class="fr"><span class="fn d">${br}${esc(x)}/</span></div>`);
        walk(d.dirs[x], np);
      } else {
        const f = x[1];
        rows.push(`<div class="fr"><span class="fn">${br}${esc(x[0])}</span>${cell(h[f], h[f])}${cell(S.index[f], h[f])}${cell(S.work[f], S.index[f])}</div>`);
      }
    });
  };
  walk(R, "");
  return `<div class="ft"><div class="fr fh"><span class="fn">${esc((S.root || S.cwd).split("/").pop())}/</span><span>HEAD</span><span>index</span><span>working</span></div>${rows.join("")}</div>`;
}
function insp() {
  const h = tree(hid()), fs = [...new Set([...Object.keys(h), ...Object.keys(S.index), ...Object.keys(S.work)])].sort(), pv = (v) => v === void 0 ? "<i>-</i>" : esc(v.length > 16 ? v.slice(0, 15) + "..." : v || "(empty)"), cell = (v, r) => `<td class="${v !== r ? "df" : ""}">${pv(v)}</td>`;
  $("#itb").innerHTML = ["Files", "Next commit", "Branches", "Remote", "Commits"].map((t, k) => `<button role="tab" aria-selected="${k == TAB}" class="${k == TAB ? "a" : ""}" onclick="TAB=${k};insp()">${t}</button>`).join("");
  ["wd", "sa", "rf", "rm", "cx"].forEach((p, k) => $("#" + p).classList.toggle("on", k == TAB));
  $("#cx").innerHTML = TAB == 4 ? cx() : "";
  $("#wd").innerHTML = fs.length ? `${ftree(fs, h, pv)}<small>A shaded cell differs from the column on its left. git add copies working to index. git commit copies index to HEAD.</small>` : "<i>No files yet. Try: echo hi > a.txt</i>";
  if (S.merging) {
    const M = S.merging, q = (x) => esc(x ?? "(deleted)");
    $("#wd").innerHTML += `<p>${M.rebase ? "<b>Rebase paused on a conflict.</b> Fix the file, git add it, then git rebase --continue (or --skip, --abort)." : M.stash ? "<b>Stash applied with conflicts.</b> Edit the file, git add it, then git stash drop if you used pop." : `<b>Merge in progress:</b> ${esc(M.name)} into ${esc(S.head.ref || "HEAD")} (second parent ${s7(M.id)})`}</p>` + (M.conf.map((f) => {
      const w = S.work[f] ?? "";
      return `<table class="mx"><tr><th colspan="2">${esc(f)}: <span class="m">unresolved${/^<<<<<<< /m.test(w) ? ", markers still in the file" : ""}</span></th></tr><tr><td>ours (HEAD)</td><td>${q(M.ours[f])}</td></tr><tr><td>theirs (${esc(M.name)})</td><td>${q(M.theirs[f])}</td></tr><tr><td>working file</td><td>${esc(w)}</td></tr></table>`;
    }).join("") || '<span class="s">All conflicts staged. Run git commit to finish, or git merge --abort.</span>');
  }
  const s = st();
  $("#sa").innerHTML = (s.staged.length ? "<b>Will be in the next commit</b>" + s.staged.map((x) => `<div class="s">${x[1]}: ${esc(x[0])}</div>`).join("") : "<b>The next commit is empty.</b> Stage something with git add.") + (s.mod.length ? "<br><b>Changed, not staged</b>" + s.mod.map((x) => `<div class="m">${x[1]}: ${esc(x[0])}</div>`).join("") : "") + (s.unt.length ? "<br><b>Untracked</b>" + s.unt.map((f) => `<div class="u">${esc(f)}</div>`).join("") : "") + (S.merging ? `<br><b>Merging ${esc(S.merging.name)}</b><div class="m">conflicts left: ${esc(S.merging.conf.join(", ") || "none, run git commit")}</div>` : "");
  const nm = Object.keys(S.br).sort(), ab = (l, r) => {
    const A = [...anc(l)].filter((x) => !anc(r).has(x)).length, B = [...anc(r)].filter((x) => !anc(l).has(x)).length;
    return A || B ? ` (${A} ahead, ${B} behind origin)` : " (in sync with origin)";
  };
  $("#rf").innerHTML = `<div>HEAD ${S.head.ref ? "→ <b>" + esc(S.head.ref) + "</b>" : "(detached) at <b>" + s7(S.head.id || "0000000") + "</b>"}</div>` + (nm.map((n) => `<div>${S.head.ref == n ? "* " : "&nbsp; "}<b>${esc(n)}</b> ${s7(S.br[n])} ${esc(msgOf(S.br[n]) || "")}${S.rrefs[n] ? ab(S.br[n], S.rrefs[n]) : ""}${S.rurl ? S.up && S.up[n] ? " <small>upstream origin/" + esc(S.up[n]) + "</small>" : " <small>no upstream set</small>" : ""}</div>`).join("") || "<i>no branches yet</i>") + Object.entries(S.rrefs).map(([n, v]) => `<div>origin/${esc(n)} ${s7(v)} <small>remote-tracking, ${(() => {
    const l = S.br[n];
    if (!l) return "no local branch";
    const A = [...anc(l)].filter((x) => !anc(v).has(x)).length, B = [...anc(v)].filter((x) => !anc(l).has(x)).length;
    return A || B ? A + " ahead, " + B + " behind local" : "matches local";
  })()}</small></div>`).join("") + Object.entries(S.tags).map(([n, v]) => `<div>tag ${esc(n)} ${s7(v)}</div>`).join("") + (S.stash || []).map((e, i) => `<div>stash@{${i}} ${esc(e.msg)} <small>${e.files.length} file(s)</small></div>`).join("") + (S.reb && S.reb.todo ? `<div><b>Rebase in progress</b> onto ${s7(S.reb.onto)}: ${S.reb.plan.length - S.reb.todo.length}/${S.reb.plan.length} steps, next: ${S.reb.todo[0] ? esc(S.reb.todo[0].cmd + " " + s7(S.reb.todo[0].id) + " " + msgOf(S.reb.todo[0].id)) : "finishing"}</div>` : "");
  $("#rm").innerHTML = S.rurl ? `<div><b>origin</b> ${esc(S.rurl)}</div>` + (Object.entries(S.remote.refs).map(([n, v]) => `<div>${esc(n)} ${s7(v)} ${esc(msgOf(v) || "")}${S.rrefs[n] === v ? "" : ' <span class="m">(you have not fetched this)</span>'}</div>`).join("") || "<i>origin is empty. Try: git push -u origin main</i>") + Object.keys(S.rtags).map((n) => `<div>tag ${esc(n)}</div>`).join("") : "<i>No remote yet. Try: git remote add origin &lt;url&gt;</i>";
}
let SEL = null;
function cx() {
  const ids = Object.keys(S.commits).reverse();
  if (!ids.length) return "<i>No commits yet.</i>";
  const live = new Set();
  [hid(), ...Object.values(S.br), ...Object.values(S.tags), ...Object.values(S.rrefs), ...Object.values(S.remote.refs)].forEach((x) => x && anc(x).forEach((y) => live.add(y)));
  if (!S.commits[SEL]) SEL = hid() || ids[0];
  const c = S.commits[SEL], A = tree(c.parents[0]), B = c.tree, kids = ids.filter((i) => S.commits[i].parents.includes(SEL));
  const lk = (i) => `<a onclick="SEL='${i}';insp()">${s7(i)}</a>`, df = [...new Set([...Object.keys(A), ...Object.keys(B)])].filter((f) => A[f] !== B[f]).sort().map((f) => `<b>${A[f] === void 0 ? "added" : B[f] === void 0 ? "deleted" : "modified"}: ${esc(f)}</b><span class="dd">${A[f] === void 0 ? "" : String(A[f]).split("\n").map((l) => '<span class="r">- ' + esc(l) + "</span>").join("\n") + "\n"}${B[f] === void 0 ? "" : String(B[f]).split("\n").map((l) => '<span class="a">+ ' + esc(l) + "</span>").join("\n")}</span>`).join("") || "<i>no file changes</i>";
  return `<table class="mx"><tr><th>commit</th><th>message</th><th>refs</th></tr>${ids.map((i) => `<tr class="c ${i == SEL ? "on" : ""}" onclick="SEL='${i}';insp()"><td>${s7(i)}</td><td>${esc(S.commits[i].msg)}</td><td>${esc(dec(i)) || ""}${live.has(i) ? "" : ' <span class="lost">unreachable (see git reflog)</span>'}</td></tr>`).join("")}</table>
 <p><b>${esc(c.msg)}</b> ${s7(SEL)}${esc(dec(SEL))}<br>parents: ${c.parents.map(lk).join(", ") || "none (root commit)"}${c.parents.length > 1 ? " (merge commit)" : ""} &nbsp; children: ${kids.map(lk).join(", ") || "none"}<br>${live.has(SEL) ? "reachable from a branch, tag or HEAD" : '<span class="lost">no branch, tag or HEAD reaches this commit</span>'}</p>${df}<br><small>Diff is against the first parent.</small>`;
}
function inspect(id) {
  const c = S.commits[id], A = tree(c.parents[0]), B = c.tree, ch = [...new Set([...Object.keys(A), ...Object.keys(B)])].filter((f) => A[f] !== B[f]).sort().map((f) => (A[f] === void 0 ? "A " : B[f] === void 0 ? "D " : "M ") + f + " [" + (A[f] === void 0 ? "" : A[f].slice(0, 24) + " > ") + (B[f] === void 0 ? "" : B[f].slice(0, 24)) + "]").join("   ") || "no file changes", e = $("#ci");
  SEL = id;
  nodes.forEach((el, k) => el.style.outline = k == id ? "2px dashed var(--ac)" : "");
  e.style.display = "block";
  e.innerHTML = `<b>${esc(c.msg)}</b> &nbsp; ${id}${esc(dec(id))}<br>parents: ${c.parents.map(s7).join(", ") || "none (root commit)"} &nbsp; changes: ${esc(ch)} <a href="#" onclick="this.parentNode.style.display='none';return false" style="float:right;color:var(--ac)">close</a>`;
}
{
  const _d = draw;
  draw = () => {
    _d();
    insp();
  };
}
