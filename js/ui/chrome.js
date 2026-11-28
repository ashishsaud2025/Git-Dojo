/**
 * js/ui/chrome.js
 * Sidebar navigation and the "chrome" around the exercise: HEAD/clean chips, Dojo Rank,
 * active sidebar tab.
 */

function nav(i) {
  if (AS && AS.on) {
    asOpen();
    return;
  }
  load(i);
}
function chrome() {
  try {
    const t = $("#task");
    if (t) {
      t.querySelectorAll(".chips").forEach((x) => x.remove());
      const q = st(), n = q.staged.length + q.mod.length + q.unt.length, c = document.createElement("span");
      c.className = "chips";
      c.innerHTML = `<span class="chip ${S.head.ref ? "g" : "w"}">${S.head.ref ? "HEAD → " + esc(S.head.ref) : "HEAD detached at " + s7(S.head.id || "0000000")}</span><span class="chip ${n ? "w" : "p"}">${S.merging ? "merge in progress" : n ? n + " change" + (n > 1 ? "s" : "") : "clean working tree"}</span>`;
      t.appendChild(c);
    }
    const tot = E.length - 1, cl = solved.size, pc = Math.min(1, cl / tot), ix = Math.min(4, Math.floor(pc * 5)), sub = ["I", "II", "III"][Math.min(2, Math.floor((pc * 5 - ix) * 3))];
    $("#rk").textContent = ["Initiate", "Apprentice", "Ronin", "Samurai", "Sensei"][ix] + " " + sub;
    $("#rb").style.width = Math.round(pc * 100) + "%";
    $("#rc").textContent = cl + " / " + tot + " cleared";
    const on = AS.on ? "a" : ex >= 58 ? "u" : ex >= 47 ? "p" : ex >= 41 ? "h" : [10, 25, 26, 27].includes(ex) ? "m" : ex >= 32 && ex <= 36 ? "r" : [2, 4, 9, 12, 21, 23].includes(ex) ? "b" : "g";
    document.querySelectorAll("#sb nav button").forEach((b) => {
      const o = b.dataset.k == on;
      b.classList.toggle("on", o);
      o ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current");
    });
  } catch (e) {
  }
}
