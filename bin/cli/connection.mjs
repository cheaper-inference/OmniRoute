import { resolveActiveContext } from "./contexts.mjs";

/**
 * --base-url, --context and --api-key choose the server and the credential of a command.
 *
 * Most commands call apiFetch() without passing these options on, so what was typed is kept here
 * and api.mjs uses it unless the caller names a server itself. It never goes into process.env: the
 * programs that the CLI starts would inherit the key.
 */
const CONNECTION_OPTIONS = ["baseUrl", "context", "apiKey"];

// Commander gives an option that both the program and a command declare to the program, wherever it
// was typed. These commands, and the ones with their own --remote, mean the same as the program. In
// any other command it is the command's own: a filter, a node's address, a kubeconfig context.
const SAME_MEANING = ["config contexts add", "contexts add"];

// In these, --api-key is a filter that goes in the address of the request.
const KEY_FILTERS = ["cost", "memory", "usage logs"];

// These have their own --remote and also read OMNIROUTE_BASE_URL.
const READ_ENV_BASE_URL = ["configure", "run", "setup opencode"];

// These ask for confirmation (--yes) before they change this machine, not a server.
const ASK_ABOUT_THIS_MACHINE = [
  "config",
  "contexts",
  "keys remove",
  "plugin",
  "providers rotate",
  "restore",
  "runtime",
  "uninstall",
  "update",
];

let typed = {};
let noticed = false;

/** What was typed for the running command: `{ baseUrl?, context?, apiKey? }`. */
export function typedConnection() {
  return typed;
}

/** Prints a line on stderr, once per command and never with --quiet. */
export function noticeOnce(line) {
  if (!noticed) process.stderr.write(`${line}\n`);
  noticed = true;
}

/** Hands --timeout to a command that has its own, when it was typed after the command's name. */
export function handBackTimeout(program, command) {
  const option = program.options.find((candidate) => candidate.attributeName() === "timeout");
  const { after } = typedAround(program, commandPath(command), option);
  // The event runs the command's own parser, and shows its error.
  if (after !== undefined) command.emit("option:timeout", after);
}

function declares(command, key) {
  return command.options.some((option) => option.attributeName() === key);
}

function commandPath(command) {
  const path = [];
  for (let current = command; current.parent; current = current.parent) path.unshift(current);
  return path;
}

function nameOf(path) {
  return path.map((command) => command.name()).join(" ");
}

/** True when the list has the command or a group it belongs to. */
function isIn(list, name) {
  return list.some((entry) => `${name} `.startsWith(`${entry} `));
}

/** True for a command that asks for confirmation before it changes something on a server. */
export function confirmsServerChange(command) {
  const local = isIn(ASK_ABOUT_THIS_MACHINE, nameOf(commandPath(command)));
  return declares(command, "yes") && !declares(command, "remote") && !local;
}

/** The values typed for a program option before and after the words that name the command. */
function typedAround(program, path, option) {
  const values = {};
  const argv = program.rawArgs;
  let named = 0;
  for (let i = 0; i < argv.length && argv[i] !== "--"; i++) {
    const [flag, ...inline] = argv[i].split("=");
    const known = program.options.find((candidate) => candidate.is(flag));
    if (known) {
      const value = inline.length ? inline.join("=") : known.required ? argv[++i] : undefined;
      if (known === option) values[named === path.length ? "after" : "before"] = value;
    } else if (named < path.length) {
      if ([path[named].name(), ...path[named].aliases()].includes(argv[i])) named++;
    }
  }
  return values;
}

/**
 * The value without the spaces around it. An empty variable in a script must not go unnoticed: it
 * leaves no value, or the option that comes next in the line.
 */
function cleaned(option, text) {
  const value = text.trim();
  if (!value || value.startsWith("-") || /[\r\n]/.test(value)) {
    throw new Error(`${option.long} needs a value, on one line.`);
  }
  return value;
}

/**
 * Reads what was typed and hands each value to its owner. Runs before every action (program.mjs).
 * Throws when a value is missing or cannot be right, or when the requested context is not saved,
 * before the command can use another server.
 */
export function readTypedConnection(program, command) {
  typed = {};
  noticed = program.getOptionValue("quiet") === true;
  const path = commandPath(command);
  const name = nameOf(path);
  const ownRemote = declares(command, "remote");

  for (const key of CONNECTION_OPTIONS) {
    if (program.getOptionValueSource(key) !== "cli") continue;
    const option = program.options.find((candidate) => candidate.attributeName() === key);
    let value = program.getOptionValue(key);
    if (declares(command, key)) {
      let own = value;
      if (!ownRemote && !SAME_MEANING.includes(name)) {
        ({ before: value, after: own } = typedAround(program, path, option));
      }
      if (own !== undefined) {
        own = cleaned(option, own);
        // Servers write the address of a request to their logs.
        if (key === "apiKey" && /^(sk-|oma_)/.test(own) && isIn(KEY_FILTERS, name)) {
          throw new Error(
            `After "${name}", --api-key takes the id of a key, not the key. ` +
              `To sign in with a key, type it before "${name}".`
          );
        }
        command.setOptionValueWithSource(key, own, "cli");
      }
    }
    if (value === undefined) {
      program.setOptionValueWithSource(key, process.env[option.envVar], "env");
      continue;
    }
    value = cleaned(option, value);
    // The message leaves the address out, because it can have a password.
    if (key === "baseUrl" && !/^https?:\/\//i.test(value)) {
      throw new Error(`${option.long} must start with http:// or https://.`);
    }
    program.setOptionValueWithSource(key, value, "cli");
    typed[key] = value;
  }

  // A command with its own --remote resolves the server and the credential from its own options.
  if (ownRemote) {
    const own = { remote: typed.baseUrl, context: typed.context };
    for (const [key, value] of Object.entries(own)) {
      if (value && command.getOptionValueSource(key) !== "cli") {
        command.setOptionValueWithSource(key, value, "cli");
      }
    }
  }

  // Commander also copies OMNIROUTE_BASE_URL into the options. A typed context wins over it.
  if (typed.context && !typed.baseUrl) {
    program.setOptionValueWithSource("baseUrl", undefined, "env");
  }

  // getBaseUrl() reports an unknown OMNIROUTE_CONTEXT, but the commands with their own --remote
  // read a failure as "no context" and would go on with the local server.
  const { OMNIROUTE_BASE_URL, OMNIROUTE_CONTEXT } = process.env;
  const byUrl =
    command.getOptionValue("remote") || (OMNIROUTE_BASE_URL && READ_ENV_BASE_URL.includes(name));
  const context = typed.context ?? (ownRemote && !byUrl ? OMNIROUTE_CONTEXT : undefined);
  if (context) resolveActiveContext(context);
}
