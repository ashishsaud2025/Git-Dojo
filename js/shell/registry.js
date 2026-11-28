/**
 * js/shell/registry.js
 * Registry for shell commands (ls, cat, echo, hub...). Command files call
 * registerShellCommand(names, handler); exec() in dispatch.js looks the handler up.
 */

const SHELL_COMMANDS = Object.create(null);
function registerShellCommand(names, handler) {
  for (const name of [].concat(names)) SHELL_COMMANDS[name] = handler;
}
