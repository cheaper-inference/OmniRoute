import { Command, Option } from "commander";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { registerCommands } from "./commands/registry.mjs";
import { announceServer } from "./api.mjs";
import { confirmsServerChange, handBackTimeout, readTypedConnection } from "./connection.mjs";
import { t } from "./i18n.mjs";
// Startup plugin hook (#21056), exported here so bin/omniroute.mjs loads it in one import.
export { loadCliPlugins } from "./plugins.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(readFileSync(join(__dirname, "..", "..", "package.json"), "utf8"));

export function createProgram({ operatorAgyEnv } = {}) {
  const program = new Command();

  program
    .name("omniroute")
    .description(t("program.description"))
    .version(pkg.version, "-v, --version", t("program.version"))
    .addOption(
      new Option("--output <format>", t("program.output"))
        .choices(["table", "json", "jsonl", "csv"])
        .default("table")
    )
    .addOption(new Option("-q, --quiet", t("program.quiet")))
    .addOption(new Option("--no-color", t("program.no_color")))
    .addOption(new Option("--timeout <ms>", t("program.timeout")).default("30000"))
    .addOption(new Option("--api-key <key>", t("program.api_key")).env("OMNIROUTE_API_KEY"))
    .addOption(new Option("--base-url <url>", t("program.base_url")).env("OMNIROUTE_BASE_URL"))
    .addOption(
      new Option(
        "--context <name>",
        t("program.context") || "Server context/profile to use for this command"
      ).env("OMNIROUTE_CONTEXT")
    )
    .addOption(new Option("--lang <code>", t("program.lang")))
    .showHelpAfterError(true)
    .exitOverride()
    .hook("preAction", (program, command) => {
      readTypedConnection(program, command);
      handBackTimeout(program, command);
      // It comes above the question, which does not say on which server.
      if (confirmsServerChange(command)) announceServer();
    });

  registerCommands(program, { operatorAgyEnv });
  return program;
}
