/**
 * js/drills/helpers.js
 * Shared set-up snippets for drills: mkc() makes a file+add+commit, and a few ready-made
 * starting histories (B4, FB, RB).
 */

const mkc = (f, v, m) => [`echo ${v} > ${f}`, "git add .", `git commit -m "${m}"`];
const B4 = (b = "two") => ["git init", ...mkc("a.txt", "one", "first"), ...mkc("b.txt", b, "second"), ...mkc("c.txt", "three", "third"), ...mkc("d.txt", "four", "fourth")];
const FB = ["git init", ...mkc("base.txt", "base", "base")];
const RB = [...B4().slice(0, 7), "git remote add origin https://github.com/you/repo.git", "git push -u origin main"];
