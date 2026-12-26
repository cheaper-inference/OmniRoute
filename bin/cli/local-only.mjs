import { parseArgs } from "node:util";
import { isLocalServer, localServerUrl, serverAddress } from "./api.mjs";
import { resolveActiveContext } from "./contexts.mjs";
import { t } from "./i18n.mjs";

/** The commands that can only act on this machine, and what to run for another server, if anything. */
const LOCAL_COMMANDS = {
  serve: null,
  stop: null,
  restart: null,
  setup: "providers add <provider>",
  "providers list": "providers status",
  "providers test": "test <connection>",
  "providers test-all": "test --all-providers",
  "providers validate": null,
  "auth export": null,
  backup: null,
  "backup create": null,
  "backup auto enable": null,
  "backup auto disable": null,
  "backup auto status": null,
  restore: null,
  update: null,
  uninstall: null,
  doctor: null,
  status: "health",
};

/**
 * For a command that has no way to act on another server: true, with the reason and what to run
 * instead on stderr, when the target is not this machine's server. `target` is `opts` with the
 * address already resolved.
 */
export function refusesOtherServer(command, opts, alternative, target = opts) {
  if (isLocalServer(target)) return false;
  console.error(t("localOnly.refused", { command, server: serverAddress(target) }));
  console.error(
    alternative
      ? t("localOnly.useThere", { alternative: alternative + serverOptions(opts) })
      : t("localOnly.runOnThatMachine")
  );
  console.error(t("localOnly.runHere", { url: localServerUrl() }));
  return true;
}

/**
 * The options that chose the server. Without them, the suggested command could act on this machine.
 * A context name with a character that a shell can change, such as $, is left for the user to type.
 */
function serverOptions({ baseUrl, context }) {
  const url = baseUrl ? ` --base-url ${serverAddress({ baseUrl })}` : "";
  if (!context) return url;
  const name = /^[\p{L}\p{N}_.: -]+$/u.test(context) ? context : "<context>";
  return `${url} --context ${name.includes(" ") ? `"${name}"` : name}`;
}

/**
 * True for an option typed without its value, which is what an empty variable leaves in a script.
 * The option that comes next in the line, such as --force, can end up as the value.
 */
const lacksValue = (value) => value === true || /^\s*(-|$)/.test(value ?? "not typed");

/**
 * The same limit, for a command that always acts here: only a server typed by the user is refused.
 * One that comes from the environment or from the current context gets a warning, or else nobody
 * could start their own server or recover the password with a remote context on.
 */
function refusesTypedServer(command, typed, alternative) {
  if (lacksValue(typed.baseUrl) || lacksValue(typed.context)) {
    console.error(t("localOnly.needsValue"));
    return true;
  }
  const isTyped = Boolean(typed.baseUrl || typed.context);
  try {
    if (isTyped) {
      // The context is read here because OMNIROUTE_BASE_URL must not win over a typed one.
      const baseUrl = typed.baseUrl || resolveActiveContext(typed.context).baseUrl;
      return refusesOtherServer(command, typed, alternative, { baseUrl });
    }
    if (!isLocalServer()) {
      console.error(t("localOnly.actsHere", { command, server: serverAddress() }));
    }
  } catch (err) {
    // The target cannot be read.
    console.error(err.message);
    return isTyped;
  }
  return false;
}

/** For the commands that bin/omniroute.mjs runs without Commander. */
export function refusesServerInArgv(command, argv = process.argv.slice(2)) {
  const string = { type: "string" };
  const options = { "base-url": string, context: string };
  const { "base-url": baseUrl, context } = parseArgs({ args: argv, options, strict: false }).values;
  return refusesTypedServer(command, { baseUrl, context });
}

/** Puts the limit in front of every command of the list. */
export function limitLocalCommands(program) {
  for (const [line, alternative] of Object.entries(LOCAL_COMMANDS)) {
    const command = line
      .split(" ")
      .reduce((parent, name) => parent.commands.find((child) => child.name() === name), program);
    command.hook("preAction", (limited, running) => {
      if (running !== limited) return; // A subcommand, which can have another rule.
      const typed = (option) =>
        running.getOptionValueSourceWithGlobals(option) === "cli"
          ? running.optsWithGlobals()[option]
          : undefined;
      const target = { baseUrl: typed("baseUrl"), context: typed("context") };
      if (refusesTypedServer(line, target, alternative)) process.exit(2);
    });
  }
}
