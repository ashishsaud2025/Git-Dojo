/**
 * js/ui/terminal.js
 * Terminal: printing output, running a line (with the "predict the result" gate), the
 * drill-solved check, history recall with the arrow keys, Tab completion and Ctrl+L.
 */

function out(txt, cls) {
  const d = document.createElement("pre");
  if (cls) d.className = cls;
  else if (/^(error|fatal|CONFLICT|!| !)/.test(txt)) d.className = "er";
  d.textContent = txt;
  $("#out").appendChild(d);
}
function run(line, go) {
  const qi = go || AS.on ? -1 : PQ.findIndex((p) => p[0].test(line.trim()));
  if (qi >= 0 && !PA.has(qi)) {
    PA.add(qi);
    return ask(qi, line);
  }
  doRun(line);
}
function doRun(line) {
  NC++;
  if (AS.on) {
    AS.cur.push(line.trim());
    AS.p = asPre();
  }
  out(`you@dojo:${S.cwd}$ ${line}`, "pr");
  let o = "";
  const bf = sig();
  try {
    o = exec(line);
  } catch (e) {
    o = "error: " + e.message;
  }
  if (AS.on) asPost(line.trim(), o);
  if (o) out(o);
  if (/^git +\w/.test(line.trim()) && !/^(error|fatal)/.test(o)) {
    const x = explain(bf, line.trim().split(/\s+/)[1]);
    if (x) out(x, "di");
  }
  chk();
  if (S.reb && S.reb.edit) openEd();
  sel();
  draw();
  $("#term").scrollTop = 1e9;
}
function chk() {
  if (AS.on) asSave();
  if (ex && !solved.has(E[ex].t)) {
    let ok = false;
    try {
      ok = !!E[ex].ck();
    } catch (e) {
    }
    if (ok) {
      solved.add(E[ex].t);
      try {
        localStorage.setItem("gd2", JSON.stringify([...solved]));
      } catch (e) {
      }
      out(`Cleared in ${NC} commands. Press › for the next one.`, "di");
      if (E[ex].note) out(E[ex].note, "di");
    }
  }
}
$("#cmd").addEventListener("keydown", (e) => {
  const i = $("#cmd");
  if (e.key == "Enter") {
    const v = i.value;
    i.value = "";
    if (v.trim()) {
      hist.push(v);
      hi = hist.length;
    }
    run(v);
  } else if (e.key == "ArrowUp") {
    if (hi > 0) i.value = hist[--hi];
    e.preventDefault();
  } else if (e.key == "ArrowDown") {
    i.value = hi < hist.length - 1 ? hist[++hi] : (hi = hist.length, "");
  }
});
addEventListener("keydown", (e) => {
  if (e.target.id != "cmd") return;
  const i = e.target;
  if (e.ctrlKey && e.key == "l") {
    e.preventDefault();
    $("#out").innerHTML = "";
  }
  if (e.key == "Tab") {
    e.preventDefault();
    const p = i.value.split(" "), w = p.pop(), c = [...Object.keys(S.work), ...Object.keys(S.br), ...Object.keys(S.tags)].filter((x) => w && x.startsWith(w));
    if (c.length == 1) {
      p.push(c[0]);
      i.value = p.join(" ") + " ";
    }
  }
});
