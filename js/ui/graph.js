/**
 * js/ui/graph.js
 * Commit graph drawing (SVG) and the branch labels.
 */

const nodes = new Map(), labs = new Map();
function draw() {
  const G = $("#graph"), names = Object.keys(S.br).sort((a, b) => a == "main" ? -1 : b == "main" ? 1 : a < b ? -1 : 1), tips = names.map((n) => S.br[n]);
  if (!S.head.ref && S.head.id) tips.push(S.head.id);
  Object.values(S.rrefs).forEach((t) => tips.push(t));
  const R = new Set();
  tips.forEach((t) => anc(t).forEach((x) => R.add(x)));
  const ids = [...R].sort((a, b) => S.commits[a].seq - S.commits[b].seq), lane = {}, X = {};
  let L = 0;
  const walk = (t) => {
    let n = 0;
    while (t && !(t in lane)) {
      lane[t] = L;
      n++;
      t = S.commits[t].parents[0];
    }
    if (n) L++;
  };
  tips.forEach(walk);
  [...ids].reverse().forEach(walk);
  ids.forEach((i) => X[i] = Math.max(-1, ...S.commits[i].parents.map((p2) => X[p2])) + 1);
  const px = (i) => 50 + X[i] * 100, py = (i) => 110 + lane[i] * 135, W = Math.max(...ids.map((i) => px(i)), 300) + 70, Hh = L * 135 + 170;
  G.style.width = W + "px";
  G.style.height = Hh + "px";
  const sv = $("#svg");
  sv.setAttribute("width", W);
  sv.setAttribute("height", Hh);
  let p = "";
  ids.forEach((i) => S.commits[i].parents.forEach((q, k) => {
    p += `<path d="M${px(q)} ${py(q) + 8}C${px(q) + 45} ${py(q) + 8},${px(i) - 45} ${py(i) + 8},${px(i)} ${py(i) + 8}" fill="none" stroke="${pal[lane[k ? q : i] % 7]}" stroke-width="3" ${k ? 'stroke-dasharray="5 4"' : ""}/>`;
  }));
  sv.innerHTML = p;
  const seen = new Set();
  ids.forEach((i) => {
    seen.add(i);
    let e = nodes.get(i);
    if (!e) {
      e = document.createElement("button");
      e.type = "button";
      e.className = "n";
      e.innerHTML = "<i></i><b></b><span></span>";
      e.onclick = () => inspect(i);
      G.appendChild(e);
      nodes.set(i, e);
    }
    e.style.left = px(i) + "px";
    e.style.top = py(i) - 8 + "px";
    e.firstChild.style.background = pal[lane[i] % 7];
    e.children[1].textContent = s7(i);
    e.children[2].textContent = msgOf(i);
    e.title = msgOf(i);
    e.setAttribute("aria-label", "Commit " + s7(i) + ": " + msgOf(i) + ". Show details");
  });
  for (const [k, e] of nodes) if (!seen.has(k)) {
    e.remove();
    nodes.delete(k);
  }
  const lb = {}, add = (id, k, t, c, cl) => {
    (lb[id] = lb[id] || []).push([k, t, c, cl, 0]);
  };
  names.forEach((n) => add(S.br[n], "b:" + n, n, pal[lane[S.br[n]] % 7], S.head.ref == n ? "cur" : ""));
  Object.entries(S.tags).forEach(([n, v]) => add(v, "t:" + n, "tag " + n, "", "tg"));
  Object.entries(S.rrefs).forEach(([n, v]) => add(v, "r:" + n, "origin/" + n, "", "rem"));
  const h = hid();
  if (h) (lb[h] = lb[h] || []).push(["HEAD", "HEAD" + (S.head.ref ? "" : " (detached)"), "", "head", 1]);
  const ls = new Set();
  for (const [id, arr] of Object.entries(lb)) {
    if (!R.has(id)) continue;
    let up = 0;
    for (const [k, t, c, cl, below] of arr) {
      ls.add(k);
      let e = labs.get(k);
      if (!e) {
        e = document.createElement("div");
        G.appendChild(e);
        labs.set(k, e);
      }
      e.className = "lb " + cl;
      e.textContent = t;
      if (c) e.style.background = c;
      e.style.left = px(id) + "px";
      e.style.top = (below ? py(id) + 46 : py(id) - 34 - 22 * up++) + "px";
    }
  }
  for (const [k, e] of labs) if (!ls.has(k)) {
    e.remove();
    labs.delete(k);
  }
  if (h && R.has(h)) {
    const w = $("#gw");
    w.scrollTo({ left: Math.max(0, px(h) - w.clientWidth / 2), top: Math.max(0, py(h) - w.clientHeight / 2), behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
  }
  $("#empty").style.display = ids.length ? "none" : "grid";
  $("#ei").hidden = !!S.init;
}
