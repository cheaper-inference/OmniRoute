import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, resolve } from "node:path";
import { createPrompt, printHeading, printInfo, printSuccess } from "../io.mjs";
import { openOmniRouteDb } from "../sqlite.mjs";
import { getSettings, hashManagementPassword, updateSettings } from "../settings-store.mjs";
import { testProviderApiKey } from "../provider-test.mjs";
import { updateProviderTestResult, upsertApiKeyProviderConnection } from "../provider-store.mjs";
import {
  formatProviderChoices,
  getProviderDisplayName,
  resolveProviderChoice,
} from "../provider-catalog.mjs";
import { registerSetupOpenCode } from "./setup-open-code.mjs";
import { t } from "../i18n.mjs";
import { maybePrintStarHint } from "../starHint.mjs";

const PROJECT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");

async function getListCliTools() {
  const { listCliTools } = await import(
    pathToFileURL(resolve(PROJECT_ROOT, "src/shared/constants/cliTools.ts")).href
  );
  return listCliTools;
}

function wantsProviderSetup(opts) {
  return opts.addProvider || Boolean(opts.provider) || Boolean(opts.apiKey);
}

async function resolvePassword(opts, prompt, nonInteractive, settings) {
  if (opts.password !== undefined) return opts.password;
  if (!settings.password && process.env.INITIAL_PASSWORD) return process.env.INITIAL_PASSWORD;
  if (nonInteractive) return "";

  const answer = await prompt.ask(`${t("setup.askPassword")} [y/N]`, "N");
  if (!/^y(es)?$/i.test(answer)) return "";

  const password = await prompt.askSecret(t("setup.passwordPrompt"));
  const confirm = await prompt.askSecret(t("setup.confirmPassword"));
  if (password !== confirm) {
    throw new Error(t("setup.passwordMismatch"));
  }
  return password;
}

async function setupPassword(db, opts, prompt, nonInteractive) {
  const settings = getSettings(db);
  const password = await resolvePassword(opts, prompt, nonInteractive, settings);
  if (!password) {
    if (!settings.password) {
      updateSettings(db, { requireLogin: false });
    }
    if (!nonInteractive) {
      printInfo(t("setup.passwordSkipped"));
    }
    return false;
  }

  if (password.length < 8) {
    throw new Error(t("setup.passwordTooShort"));
  }

  const hashedPassword = await hashManagementPassword(password);
  updateSettings(db, {
    password: hashedPassword,
    requireLogin: true,
  });
  printSuccess(t("setup.passwordSet"));
  return true;
}

async function resolveProviderInput(opts, prompt, nonInteractive) {
  let provider = opts.provider;
  let apiKey = opts.apiKey;
  let name = opts.providerName;
  const defaultModel = opts.defaultModel;
  const baseUrl = opts.providerBaseUrl;

  if (!provider && !nonInteractive) {
    console.log(t("setup.chooseProvider"));
    console.log(formatProviderChoices());
    provider = resolveProviderChoice(await prompt.ask(t("setup.provider"), "1"));
  }

  provider = provider || "openai";
  if (!apiKey && !nonInteractive) {
    apiKey = await prompt.ask(
      t("setup.providerApiKey", { name: getProviderDisplayName(provider) })
    );
  }

  if (!apiKey) {
    throw new Error(t("setup.providerApiKeyRequired"));
  }

  if (!name) {
    name = getProviderDisplayName(provider);
  }

  return {
    provider,
    apiKey,
    name,
    defaultModel: defaultModel || null,
    providerSpecificData: baseUrl ? { baseUrl } : null,
  };
}

async function setupProvider(db, opts, prompt, nonInteractive) {
  if (!wantsProviderSetup(opts) && nonInteractive) return null;

  if (!wantsProviderSetup(opts)) {
    const answer = await prompt.ask(`${t("setup.askProvider")} [Y/n]`, "Y");
    if (/^n(o)?$/i.test(answer)) return null;
  }

  const input = await resolveProviderInput(opts, prompt, nonInteractive);
  const connection = upsertApiKeyProviderConnection(db, input);
  printSuccess(t("setup.providerSet", { name: connection.name }));

  if (opts.testProvider) {
    printInfo(t("setup.testingProvider", { name: connection.provider }));
    const result = await testProviderApiKey({
      provider: input.provider,
      apiKey: input.apiKey,
      defaultModel: input.defaultModel,
      baseUrl: input.providerSpecificData?.baseUrl || null,
    });
    updateProviderTestResult(db, connection.id, result);

    if (result.valid) {
      printSuccess(t("setup.testPassed"));
    } else {
      printInfo(t("setup.testFailed", { error: result.error || "unknown error" }));
    }
  }

  return connection;
}

/**
 * Merge the `setup` subcommand options with the program-level ones.
 *
 * The program declares a global `--api-key` (the OmniRoute *server* key, see
 * bin/cli/program.mjs) and `setup` declares its own `--api-key` (the *provider*
 * key). Commander binds the value to the program-level option, so the
 * subcommand's `opts.apiKey` is always `undefined` and `--add-provider` failed
 * with "Provider API key is required" even when `--api-key` was passed. Falling
 * back to the global value also makes `OMNIROUTE_API_KEY` work, which the error
 * message already told users to use.
 *
 * @param {Record<string, unknown>} opts Subcommand options.
 * @param {Record<string, unknown>} globalOpts Result of `cmd.optsWithGlobals()`.
 * @returns {Record<string, unknown>} Options to hand to `runSetupCommand`.
 */
export function mergeSetupOptions(opts, globalOpts) {
  return {
    ...opts,
    apiKey: opts.apiKey ?? globalOpts.apiKey,
    output: globalOpts.output,
    quiet: globalOpts.quiet,
  };
}

export function registerSetup(program) {
  program
    .command("setup")
    .description(t("setup.title"))
    .option("--password <value>", "Set admin password")
    .option("--add-provider", "Add an API-key provider connection")
    .option("--provider <id>", "Provider id, for example openai or anthropic")
    .option("--provider-name <name>", "Display name for the connection")
    .option("--api-key <value>", "Provider API key")
    .option("--default-model <model>", "Optional default model")
    .option("--provider-base-url <url>", "Optional OpenAI-compatible base URL override")
    .option("--test-provider", "Test the provider after saving it")
    .option("--non-interactive", "Read all inputs from flags/env and do not prompt")
    .option("--list", "List all supported CLI tools")
    .action(async (opts, cmd) => {
      const globalOpts = cmd.optsWithGlobals();
      const exitCode = await runSetupCommand(mergeSetupOptions(opts, globalOpts));
      if (exitCode !== 0) process.exit(exitCode);
    });

  // Wire up `omniroute setup opencode` subcommand. Kept inside registerSetup
  // so it always travels with the parent command (avoids a separate register
  // call in the registry that would silently break if the parent renames).
  registerSetupOpenCode(program.commands.find((c) => c.name() === "setup"));
}

function loginStatusKey(loginRequired, passwordChanged) {
  if (!loginRequired) return "setup.loginDisabled";
  return passwordChanged ? "setup.loginEnabled" : "setup.loginUnchanged";
}

export async function runSetupCommand(opts = {}) {
  if (opts.list) {
    const listCliTools = await getListCliTools();
    const tools = listCliTools();
    if (opts.json || opts.output === "json") {
      console.log(JSON.stringify(tools, null, 2));
    } else {
      printHeading("Supported CLI Tools");
      for (const tool of tools) {
        const cmd = tool.defaultCommand || tool.defaultCommands?.[0] || "";
        const cmdStr = cmd ? `  \x1b[2m(${cmd})\x1b[0m` : "";
        console.log(`  • ${tool.name}${cmdStr}`);
      }
    }
    return 0;
  }

  const nonInteractive = opts.nonInteractive ?? false;
  const prompt = createPrompt();

  try {
    printHeading(t("setup.title"));
    const { db, dbPath } = await openOmniRouteDb();
    printInfo(t("setup.database", { path: dbPath }));

    const before = getSettings(db);
    const passwordChanged = await setupPassword(db, opts, prompt, nonInteractive);
    const providerConnection = await setupProvider(db, opts, prompt, nonInteractive);

    updateSettings(db, { setupComplete: true });
    const after = getSettings(db);
    db.close();

    console.log("");
    printSuccess(t("setup.done"));
    maybePrintStarHint(opts);
    printInfo(t(loginStatusKey(after.requireLogin === true, passwordChanged)));
    if (providerConnection) {
      const info = `${providerConnection.provider} (${providerConnection.name})`;
      printInfo(t("setup.providerInfo", { info }));
    } else if (!before.setupComplete) {
      printInfo(t("setup.providerSkipped"));
    }

    return 0;
  } finally {
    prompt.close();
  }
}
