const INFO_FLAGS = new Set(["-h", "--help", "-V", "--version"]);
const INFO_COMMANDS = new Set(["help", "completion"]);
// Local forks and uninstall never need server storage or a new DATA_DIR/.env.
const NO_STORAGE_COMMANDS = new Set(["uninstall", "fork"]);
const GLOBAL_VALUE_FLAGS = new Set([
  "--api-key",
  "--base-url",
  "--context",
  "--lang",
  "--output",
  "--timeout",
]);
const GLOBAL_SWITCHES = new Set(["-q", "--quiet", "--no-color"]);
const NATIVE_AGY_SUBCOMMANDS = new Map([
  ["runtime", "update-agy"],
  ["usage", "agy"],
]);

// The optional review client has its own private files and never opens the server database.
export function isReviewCommand(args) {
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (GLOBAL_VALUE_FLAGS.has(arg)) {
      i++;
      continue;
    }
    if (GLOBAL_SWITCHES.has(arg) || GLOBAL_VALUE_FLAGS.has(arg.split("=", 1)[0])) continue;
    if (arg === "--") return args[i + 1] === "review";
    return arg === "review";
  }
  return false;
}

function matchNativeAgyCommand(command, subcommand) {
  return subcommand && NATIVE_AGY_SUBCOMMANDS.get(command) === subcommand ? command : null;
}

/** Identify native Antigravity commands before loading the server-oriented CLI. */
export function getNativeAgyCommand(argv) {
  const args = Array.isArray(argv) ? argv.slice(2) : [];
  let command;
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === "--") {
      return command
        ? matchNativeAgyCommand(command, args[index + 1])
        : matchNativeAgyCommand(args[index + 1], args[index + 2]);
    }
    if (GLOBAL_VALUE_FLAGS.has(arg)) {
      index += 1;
      continue;
    }
    if (GLOBAL_SWITCHES.has(arg) || GLOBAL_VALUE_FLAGS.has(arg.split("=", 1)[0])) continue;
    if (command) return matchNativeAgyCommand(command, arg);
    if (!NATIVE_AGY_SUBCOMMANDS.has(arg)) return null;
    command = arg;
  }
  return null;
}

/** The first argument that is neither a global option nor a global option's value. */
function firstCommand(args) {
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (GLOBAL_VALUE_FLAGS.has(arg)) {
      index += 1;
      continue;
    }
    if (GLOBAL_SWITCHES.has(arg) || GLOBAL_VALUE_FLAGS.has(arg.split("=", 1)[0])) continue;
    return arg === "--" ? args[index + 1] : arg;
  }
  return undefined;
}

/**
 * Decide whether to generate and persist STORAGE_ENCRYPTION_KEY in DATA_DIR/.env.
 * Informational invocations and the native Antigravity commands never access
 * encrypted server storage. A bare invocation dispatches to the default `serve`
 * command and still needs the durable key first introduced in #1622.
 *
 * @param {string[]} argv - process.argv (node + script + args).
 */
export function shouldProvisionStorageKey(argv) {
  const args = Array.isArray(argv) ? argv.slice(2) : [];
  if (isReviewCommand(args)) return false;
  // Bare `omniroute` runs the default `serve` command.
  if (args.length === 0) return true;
  if (args.some((arg) => INFO_FLAGS.has(arg))) return false;
  if (INFO_COMMANDS.has(args[0])) return false;
  if (NO_STORAGE_COMMANDS.has(firstCommand(args))) return false;
  return getNativeAgyCommand(argv) === null;
}

/** Operational commands require a supported runtime even when they never open server storage. */
export function shouldValidateCliRuntime(argv) {
  const args = Array.isArray(argv) ? argv.slice(2) : [];
  // Someone on an unsupported Node.js must still be able to remove OmniRoute.
  const command = args.find(
    (arg, i) => !arg.startsWith("-") && !GLOBAL_VALUE_FLAGS.has(args[i - 1])
  );
  if (command === "uninstall") return false;
  return !args.some((arg) => INFO_FLAGS.has(arg)) && !INFO_COMMANDS.has(args[0]);
}
