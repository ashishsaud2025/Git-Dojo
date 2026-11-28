/**
 * js/shell/dispatch.js
 * exec(): parses a typed line and hands it to the right shell command. While git add -p
 * is waiting for an answer, the line goes to the patch-mode prompt instead.
 */

function exec(line) {
  line = line.trim();
  if (!line) return "";
  const a = (line.match(/"[^"]*"|'[^']*'|\S+/g) || []).map((s) => /^(".*"|'.*')$/.test(s) ? s.slice(1, -1) : s), c = a[0];
  if (S.ap) return apAns(line);
  if (c == "git") return git(a.slice(1));
  const handler = SHELL_COMMANDS[c];
  if (handler) {
    const result = handler(a, line, c);
    if (result !== void 0) return result;
  }
  return `${c}: command not found (try help)`;
}
