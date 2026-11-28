/**
 * js/shell/commands/echo.js
 * echo, including > and >> redirection into files.
 */

registerShellCommand(["echo"], (a, line, c) => {
  const i = a.findIndex((x) => x == ">" || x == ">>"), t = (i < 0 ? a.slice(1) : a.slice(1, i)).join(" ").replace(/\\n/g, "\n");
  if (i < 0) return t;
  const f = a[i + 1];
  if (!f) return "syntax error";
  const l = loc(f);
  if (l.repo && l.k.startsWith(".git/")) {
    const v = t.trim(), P = l.k.split("/");
    if (l.k == ".git/HEAD") {
      const m2 = v.match(/^ref: refs\/heads\/(.+)$/);
      if (m2) {
        if (!S.br[m2[1]]) return `error: branch '${m2[1]}' does not exist`;
        S.head = { ref: m2[1], id: null };
        return "";
      }
      if (S.commits[v]) {
        S.head = { ref: null, id: v };
        return "";
      }
      return 'fatal: HEAD must hold "ref: refs/heads/<branch>" or a commit hash';
    }
    if (P[1] == "refs" && (P[2] == "heads" || P[2] == "tags") && P.length >= 4) {
      const nm = P.slice(3).join("/");
      if (!S.commits[v]) return `error: '${v}' is not a valid commit hash (read one with git log --oneline)`;
      (P[2] == "heads" ? S.br : S.tags)[nm] = v;
      return "";
    }
    return `bash: ${f}: Permission denied (the simulator only lets you write HEAD and refs/heads, refs/tags)`;
  }
  if (isdirp(l.p)) return `echo: ${f}: Is a directory`;
  mkpar(l.p);
  const m = fm(l);
  m[l.k] = a[i] == ">>" && l.k in m ? m[l.k] + "\n" + t : t;
  return "";
});
