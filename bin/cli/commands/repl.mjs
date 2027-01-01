import { getBaseUrl, resolveCredential } from "../api.mjs";
import { t } from "../i18n.mjs";
import { answerTimeout, MODEL_ANSWER_TIMEOUT_MS } from "../answerTimeout.mjs";

export function registerRepl(program) {
  program
    .command("repl")
    .description(t("repl.description"))
    .option("-m, --model <id>", t("repl.model"))
    .option("--combo <name>", t("repl.combo"))
    .option("-s, --system <prompt>", t("repl.system"))
    .option("--resume <session>", t("repl.resume"))
    .action(async (opts, cmd) => {
      const globalOpts = cmd.optsWithGlobals();
      const baseUrl = getBaseUrl(globalOpts);
      const apiKey = await resolveCredential({ ...globalOpts, inferenceOnly: true });
      const { runRepl } = await import("../tui/Repl.jsx");
      const timeout = answerTimeout(cmd, MODEL_ANSWER_TIMEOUT_MS);
      await runRepl({ ...opts, baseUrl, apiKey, timeout });
    });
}
