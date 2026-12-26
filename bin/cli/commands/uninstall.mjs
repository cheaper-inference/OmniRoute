import { spawnSync } from "node:child_process";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";
import { resolveDataDir } from "../data-dir.mjs";
import { printError, printInfo } from "../io.mjs";
import { t } from "../i18n.mjs";

/**
 * `omniroute uninstall [--full]` runs scripts/build/uninstall.mjs, the uninstaller behind
 * `npm run uninstall` and `npm run uninstall:full`, so a global npm install has it too. It stops
 * the PM2 process and removes the global npm package. With --full it also erases the data
 * directory, after copying the client configuration backups out of it.
 */
export const UNINSTALL_SCRIPT = fileURLToPath(
  new URL("../../../scripts/build/uninstall.mjs", import.meta.url)
);

/**
 * Asks a yes/no question; only "y" confirms. Ctrl-D, or input that ends without an answer,
 * closes readline without calling the answer callback, so the close counts as "no".
 */
export function confirmPrompt(question, { input = process.stdin, output = process.stdout } = {}) {
  const rl = createInterface({ input, output });
  return new Promise((resolve) => {
    let answered = false;
    rl.on("close", () => {
      if (!answered) resolve(false);
    });
    rl.question(`${question} [y/N] `, (answer) => {
      answered = true;
      resolve(answer.trim().toLowerCase() === "y");
      rl.close();
    });
  });
}

export function registerUninstall(program) {
  program
    .command("uninstall")
    .description(t("uninstall.description"))
    .option("--full", t("uninstall.full"))
    .option("--yes", t("uninstall.yes"))
    .action(async (opts) => {
      const exitCode = await runUninstallCommand(opts);
      if (exitCode !== 0) process.exit(exitCode);
    });
}

/**
 * @param {{ full?: boolean, yes?: boolean }} [opts]
 * @param {{ isTTY?: boolean, confirm?: (question: string) => Promise<boolean>,
 *   spawnSync?: typeof spawnSync }} [deps]  Test seams for the prompt and the child process.
 */
export async function runUninstallCommand(opts = {}, deps = {}) {
  if (opts.full && !opts.yes) {
    const dataDir = resolveDataDir();
    const interactive = deps.isTTY ?? Boolean(process.stdin.isTTY);
    if (!interactive) {
      printError(t("uninstall.needsYes", { dataDir }));
      return 2;
    }
    const confirmed = await (deps.confirm ?? confirmPrompt)(
      t("uninstall.confirmFull", { dataDir })
    );
    if (!confirmed) {
      printInfo(t("uninstall.cancelled"));
      return 1;
    }
  }
  const run = deps.spawnSync ?? spawnSync;
  // No shell: node receives the script path and the flag as separate arguments.
  const result = run(process.execPath, [UNINSTALL_SCRIPT, ...(opts.full ? ["--full"] : [])], {
    stdio: "inherit",
  });
  if (result.error) {
    printError(t("uninstall.failed", { reason: result.error.message }));
    return 1;
  }
  return result.status ?? 1;
}
