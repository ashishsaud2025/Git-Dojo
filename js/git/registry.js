/**
 * js/git/registry.js
 * Registry for git subcommands. Command files call registerGitCommand(names, handler);
 * git() in dispatch.js looks the handler up.
 */

const GIT_COMMANDS = Object.create(null);
function registerGitCommand(names, handler) {
  for (const name of [].concat(names)) GIT_COMMANDS[name] = handler;
}
function isBuiltinGitCommand(name) {
  return name in GIT_COMMANDS || name === "init" || name === "clone" || name === "config";
}
