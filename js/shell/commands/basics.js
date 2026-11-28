/**
 * js/shell/commands/basics.js
 * Shell commands: git (hands over to git()) and clear.
 */

registerShellCommand(["git"], (a, line, c) => {
  return git(a.slice(1));
});
registerShellCommand(["clear"], (a, line, c) => {
  $("#out").innerHTML = "";
  return "";
});
