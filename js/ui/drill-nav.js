/**
 * js/ui/drill-nav.js
 * Loading a drill, the drill dropdown, previous/next/reset buttons, hints, and restoring
 * solved drills from localStorage.
 */

function load(i) {
  if (AS.on) return;
  ex = i;
  $("#ed").classList.remove("on");
  PA.clear();
  HL = 0;
  NC = 0;
  fresh();
  $("#out").innerHTML = "";
  if (E[i].setup.length) {
    S.cwd = "~/project";
    S.dirs.push("~/project");
  }
  for (const c of E[i].setup) exec(c);
  out(i ? `Exercise ${i}: ${E[i].t}` : "Sandbox mode", "di");
  sel();
  draw();
}
function sel() {
  const s = $("#sel");
  s.innerHTML = E.map((e, i) => `<option value="${i}">${i ? i + ". " : ""}${e.r ? "Rescue: " : ""}${e.t}${solved.has(E[i].t) ? " ✓" : ""}</option>`).join("");
  s.value = ex;
  $("#task").innerHTML = '<div class="tk">' + (AS.on ? asTask() : `<b>${ex ? E[ex].r ? "Rescue mission: " : "Exercise " + ex + ": " : ""}${E[ex].t}</b>: ${E[ex].d} ${solved.has(E[ex].t) ? '<span class="ok">Cleared</span>' : ""} <button onclick="theory(TM[ex])">Theory</button><div id="hint"${HL ? "" : " hidden"}>${hintText()}</div>`) + "</div>";
  $("#pg").textContent = `${[...solved].length}/${E.length - 1} drills cleared`;
  $("#pp").textContent = `you@dojo:${S.cwd}$ `;
  $("#term").dataset.title = `you@dojo:${S.cwd}`;
  $("#hb").textContent = HL ? `Hint ${HL}/3` : "Hint";
}
$("#sel").onchange = (e) => load(+e.target.value);
$("#rs").onclick = () => load(ex);
$("#pv").onclick = () => load((ex + E.length - 1) % E.length);
$("#nx").onclick = () => load((ex + 1) % E.length);
let HL = 0;
$("#hb").onclick = () => {
  HL = Math.min(3, HL + 1);
  sel();
};
function hintText() {
  const h = E[ex].h || "";
  return HL == 1 ? `Hint 1 of 3. Re-read the Theory topic "${TH[TM[ex]][0]}", then run git status and git log --oneline to see where you are.` : HL == 2 ? "Hint 2 of 3. Start with: " + esc(h.split(/ → |, then /)[0]) : "Hint 3 of 3, the full route: " + esc(h);
}
try {
  solved = new Set(JSON.parse(localStorage.getItem("gd2") || "[]"));
  JSON.parse(localStorage.getItem("gd") || "[]").forEach((n) => E[n] && solved.add(E[n].t));
} catch (e) {
}
