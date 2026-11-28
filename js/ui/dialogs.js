/**
 * js/ui/dialogs.js
 * Dialog behaviour: focus trap, focus restore, Esc, mobile sidebar drawer, empty-state
 * button. initDialogs() is called once from main.js.
 */

function initDialogs() {
  const ovs = ["#th", "#pq", "#ed", "#as"].map((x) => $(x)), prev = new Map(), body = document.body;
  const foc = (o) => [...o.querySelectorAll("button,[href],input,select,textarea")].filter((x) => !x.disabled && x.offsetParent !== null);
  const top = () => [...ovs].reverse().find((o) => o.classList.contains("on"));
  new MutationObserver((ms) => {
    for (const m of ms) {
      const o = m.target, on = o.classList.contains("on"), was = prev.has(o);
      if (on && !was) {
        prev.set(o, document.activeElement);
        setTimeout(() => {
          if (!o.contains(document.activeElement)) {
            const t = foc(o)[0] || o.querySelector(".tbx");
            if (t) t.focus();
          }
        }, 0);
      } else if (!on && was) {
        const p = prev.get(o);
        prev.delete(o);
        (p && p.isConnected ? p : $("#cmd")).focus();
      }
    }
  }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["class"] });
  const sbo = (v) => {
    body.classList.toggle("sbo", v);
    $("#mn").setAttribute("aria-expanded", v);
  };
  $("#mn").onclick = () => sbo(!body.classList.contains("sbo"));
  $("#sc").onclick = () => sbo(false);
  $("#sb").addEventListener("click", (e) => {
    if (e.target.closest("nav button")) sbo(false);
  });
  addEventListener("keydown", (e) => {
    if (e.key == "Tab") {
      const o = top();
      if (!o) return;
      const f = foc(o);
      if (!f.length) return;
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        f[f.length - 1].focus();
      } else if (!e.shiftKey && (i < 0 || i == f.length - 1)) {
        e.preventDefault();
        f[0].focus();
      }
    }
    if (e.key == "Escape") {
      sbo(false);
      if (top() == $("#as")) $("#as").classList.remove("on");
    }
  });
  $("#ei").onclick = () => {
    const i = $("#cmd");
    i.value = "git init";
    i.focus();
  };
}
