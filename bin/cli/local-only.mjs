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
};

/**
 * For a command that has no way to act on another server: true, with the reason and what to run
 * instead on stderr, when the target is not this machine's server.
 */
export function refusesOtherServer(command, opts, alternative) {
  if (isLocalServer(opts)) return false;
  console.error(t("localOnly.refused", { command, server: serverAddress(opts) }));
  console.error(
    alternative ? t("localOnly.useThere", { alternative }) : t("localOnly.runOnThatMachine")
  );
  console.error(t("localOnly.runHere", { url: localServerUrl() }));
  return true;
}

/**
 * The same limit, for a command that always acts here: only a server typed by the user is refused.
 * One that comes from the environment or from the current context gets a warning, or else nobody
 * could start their own server or recover the password with a remote context on.
 */
function refusesTypedServer(command, typed, alternative) {
  const isTyped = Boolean(typed.baseUrl || typed.context);
  try {
    if (isTyped) {
      // The context is read here because OMNIROUTE_BASE_URL must not win over a typed one.
      const baseUrl = typed.baseUrl || resolveActiveContext(typed.context).baseUrl;
      return refusesOtherServer(command, { baseUrl }, alternative);
    }
    if (!isLocalServer()) {
      console.error(t("localOnly.actsHere", { command, server: serverAddress() }));
    }
  } catch (err) {
    // The context does not exist.
    console.error(err.message);
    return isTyped;
  }
  return false;
}

/** For the commands that bin/omniroute.mjs runs without Commander. */
export function refusesServerInArgv(command, argv) {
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
