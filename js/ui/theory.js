/**
 * js/ui/theory.js
 * Theory dialog: opens a topic, wires the Theory button and the Esc key.
 */

let TI = 0;
function theory(i) {
  const o = $("#th");
  if (i < 0) {
    o.classList.remove("on");
    return;
  }
  TI = i;
  o.classList.add("on");
  $("#tn").innerHTML = TH.map((t, k) => `<button class="${k == i ? "a" : ""}" onclick="theory(${k})">${t[0]}</button>`).join("");
  const c = $("#tc");
  c.innerHTML = `<h2 style="margin:10px 0 0">${TH[i][0]}</h2>` + TH[i][1];
  c.scrollTop = 0;
}
$("#tb").onclick = () => theory(TM[ex]);
$("#th").onclick = (e) => {
  if (e.target.id == "th") theory(-1);
};
addEventListener("keydown", (e) => {
  if (e.key == "Escape") theory(-1);
});
