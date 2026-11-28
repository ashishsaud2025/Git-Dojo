/**
 * js/assessment/results.js
 * Final assessment: finishing, the results report, history of past attempts, resume, and
 * the Assessment button.
 */

function asFinish() {
  const R = AS.res, overall = Math.round(R.reduce((a, r) => a + r.total, 0) / R.length), sk = {};
  R.forEach((r) => r.sk.forEach((k) => (sk[k] = sk[k] || []).push(r.total / 100)));
  const rec = { t: Date.now(), mode: AS.mode, overall, res: R, ev: AS.ev || [], sk: Object.fromEntries(Object.entries(sk).map(([k, v]) => [k, Math.round(100 * v.reduce((a, b) => a + b, 0) / v.length)])) };
  try {
    const h = JSON.parse(localStorage.getItem("gd-ar") || "[]");
    h.unshift({ t: rec.t, mode: rec.mode, overall, sk: rec.sk, rec: { ...rec, ev: (rec.ev || []).slice(0, 60) } });
    localStorage.setItem("gd-ar", JSON.stringify(h.slice(0, 10)));
  } catch (e) {
  }
  const mode = AS.mode;
  asEnd();
  asResults(rec, mode);
}
function asResults(rec, mode) {
  const R = rec.res, done = R.filter((r) => r.parts.every((p) => p[1])).length, sk = rec.sk, viol = R.flatMap((r) => r.viol.map((v) => v.t + " [" + v.rec + ", " + v.scope + "] (" + r.id + ")"));
  const strong = Object.entries(sk).filter(([k, v]) => v >= 80).map(([k]) => k), weak = Object.entries(sk).filter(([k, v]) => v < 70).map(([k]) => k);
  const dr = weak.flatMap((k) => (SKD[k] || []).slice(0, 2).map((t) => {
    const n = E.findIndex((e) => e.t == t);
    return n > 0 ? `Exercise ${n}: ${t}` : t;
  }));
  const L = (a) => a.length ? '<ul style="margin:2px 0 2px 18px;padding:0">' + a.map((x) => "<li>" + x + "</li>").join("") + "</ul>" : '<span class="sm">none</span>';
  $("#asc").innerHTML = `<div class="sm">Final assessment: ${esc(mode)}</div><h2 style="margin:4px 0">Score ${rec.overall} / 100</h2><div>${done} of ${R.length} challenges fully completed</div>
 <h3>Challenges</h3><table><tr><th>Challenge</th><th>Objective /60</th><th>History /15</th><th>Safety /15</th><th>Efficiency /10</th><th>Total</th></tr>${R.map((r) => `<tr><td>${esc(r.id)}${r.skipped ? " (skipped)" : ""}</td><td>${r.obj}</td><td>${r.hist}</td><td>${r.safe}</td><td>${r.eff}</td><td><b>${r.total}</b></td></tr><tr><td colspan="6" class="sm">${r.parts.map((p) => (p[1] ? "✓ " : "✗ ") + esc(p[0]) + (p[2] ? " (must stay true)" : "")).join("<br>")}${r.note ? "<br><i>" + esc(r.note) + "</i>" : ""}<br>Commands (${r.mut} changing, par ${r.par}): <code>${esc(r.cmds.join("; ") || "none")}</code></td></tr>`).join("")}</table>
 <h3>Skills</h3><table>${Object.entries(sk).map(([k, v]) => `<tr><td>${esc(k)}</td><td>${v}%</td></tr>`).join("")}</table>
 <h3>Safety violations</h3>${L(viol.map(esc))}<h3>Timeline</h3>${L((rec.ev || []).slice(0, 30).map((x) => "Challenge " + (x.k + 1) + ": " + esc(x.type) + ": " + esc(x.text)))}<h3>Strengths</h3>${L(strong.map(esc))}<h3>Concepts to revisit</h3>${L(weak.map(esc))}<h3>Recommended drills</h3>${L(dr.map(esc))}
 <div style="margin-top:12px;display:flex;gap:8px"><button onclick="asStart('${mode}')">Replay (fresh repository)</button><button onclick="asOpen()">Assessment menu</button><button onclick="$('#as').classList.remove('on')">Close</button></div>`;
  $("#as").classList.add("on");
}
function asView(i) {
  let h;
  try {
    h = JSON.parse(localStorage.getItem("gd-ar") || "[]")[i];
  } catch (e) {
  }
  if (!h || !h.rec) return asMsg("That report was not saved.");
  asResults(h.rec, h.mode);
}
function asMsg(h) {
  $("#asc").innerHTML = `<p>${h}</p><button onclick="asOpen()">Back</button>`;
  $("#as").classList.add("on");
}
function asOpen() {
  let sv = null, hist = [];
  try {
    sv = JSON.parse(localStorage.getItem("gd-as") || "null");
    hist = JSON.parse(localStorage.getItem("gd-ar") || "[]");
  } catch (e) {
  }
  $("#asc").innerHTML = `<div class="sm">Final assessment</div><h2 style="margin:4px 0">Practical Git challenge</h2><p>Three challenges, no hints, no predictions. Your final repository state is scored: objective 60, history 15, safety 15, efficiency 10. Your drill progress is not affected.</p>
 ${AS.on ? `<p><b>An assessment is in progress.</b> <button onclick="$('#as').classList.remove('on')">Continue</button> <button onclick="asQuit()">Abandon</button></p>` : sv ? `<p><b>Unfinished ${esc(sv.mode)} assessment</b> (challenge ${sv.i + 1} of ${sv.ch.length}). <button onclick="asResume()">Resume</button> <button onclick="try{localStorage.removeItem('gd-as')}catch(e){};asOpen()">Abandon</button></p>` : ""}
 ${AS.on ? "" : `<div style="display:flex;gap:8px;flex-wrap:wrap">${AM.map((m) => `<button onclick="asStart('${m}')">${m}</button>`).join("")}</div>`}
 <h3>Past results</h3>${hist.length ? "<table>" + hist.map((h, i) => `<tr><td>${new Date(h.t).toLocaleString()}</td><td>${esc(h.mode)}</td><td>${h.abandoned ? "abandoned at challenge " + h.at + (h.ev && h.ev.length ? " (" + h.ev.length + " events logged)" : "") : "<b>" + h.overall + "</b>/100"}</td><td>${h.rec ? `<button onclick="asView(${i})">View report</button>` : ""}</td></tr>`).join("") + "</table>" : '<span class="sm">No assessments completed yet.</span>'}
 <div style="margin-top:12px"><button onclick="$('#as').classList.remove('on')">Close</button></div>`;
  $("#as").classList.add("on");
}
function asResume() {
  let d;
  try {
    d = JSON.parse(localStorage.getItem("gd-as"));
  } catch (e) {
  }
  if (!d || !d.S) return asMsg("Saved assessment could not be read.");
  AS = { on: 1, mode: d.mode, seed: d.seed, ch: d.ch, i: d.i, cur: d.cur || [], res: d.res || [], ev: d.ev || [], mut: d.mut || 0 };
  S = d.S;
  NC = d.NC || 0;
  ex = 0;
  document.body.classList.add("as");
  $("#sel").disabled = true;
  $("#as").classList.remove("on");
  $("#out").innerHTML = "";
  out(`Assessment resumed: challenge ${AS.i + 1} of ${AS.ch.length}. Your repository state was restored.`, "di");
  sel();
  draw();
  if (S.reb && S.reb.edit) openEd();
}
$("#asb").onclick = asOpen;
