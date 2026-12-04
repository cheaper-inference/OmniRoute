import { rmSync } from "node:fs";
import { t } from "../i18n.mjs";
import { emit } from "../output.mjs";
import { withSpinner } from "../spinner.mjs";
import {
  getRuntimeNodeModules,
  hasModule,
  isBetterSqliteBinaryValid,
  ensureBetterSqliteRuntime,
  installedAppDir,
  prepareInstalledKeytar,
  probeBetterSqlite,
} from "../runtime/nativeDeps.mjs";

async function confirm(msg) {
  const readline = await import("node:readline");
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const answer = await new Promise((r) => rl.question(`${msg} [y/N] `, r));
  rl.close();
  return /^y(es)?$/i.test(answer);
}

/** Both repair entry points use the same explicit installed-package repair. */
async function runRepairAction(opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  const name = opts.keytar ? "keytar" : "better-sqlite3";
  const ok = await withSpinner(
    `Preparing ${name}`,
    async () =>
      opts.keytar
        ? prepareInstalledKeytar()
        : ensureBetterSqliteRuntime({ force: opts.force }).betterSqlite,
    globalOpts
  );
  if (ok) {
    process.stdout.write(`✓ ${name} ready\n`);
  } else {
    process.stderr.write(
      `✗ ${name} repair failed. Check the installed version and package permissions.\n`
    );
    process.exitCode = 1;
  }
}

export function registerRuntime(program) {
  const runtime = program
    .command("runtime")
    .description(t("runtime.description") || "Manage native runtime dependencies");

  runtime
    .command("check")
    .description("Check status of native deps in runtime directory")
    .action(async (opts, cmd) => {
      const globalOpts = cmd.optsWithGlobals();
      const status = {
        runtimeDir: getRuntimeNodeModules(),
        betterSqlite3: {
          installed: hasModule("better-sqlite3"),
          valid: isBetterSqliteBinaryValid(),
          serverReady: probeBetterSqlite(installedAppDir()),
        },
      };
      emit(status, globalOpts);
    });

  runtime
    .command("repair")
    .description("Repair the installed native package")
    .option("--force", "Rebuild SQLite even if the native query succeeds")
    .option(
      "--keytar",
      "Prepare the optional keychain binding (may download its upstream prebuild)"
    )
    .action(runRepairAction);

  // Top-level discoverability alias: `omniroute repair` invokes the SAME action
  // as `omniroute runtime repair` (no duplicated logic). Surfaced in the
  // native-error / startup hints for a broken better-sqlite3 binding.
  program
    .command("repair")
    .description("Repair native deps (alias for `runtime repair`)")
    .option("--force", "Rebuild SQLite even if the native query succeeds")
    .option(
      "--keytar",
      "Prepare the optional keychain binding (may download its upstream prebuild)"
    )
    .action(runRepairAction);

  runtime
    .command("clean")
    .description("Remove runtime directory (frees disk space)")
    .option("--yes", "Skip confirmation")
    .action(async (opts) => {
      if (!opts.yes) {
        const ok = await confirm(`Remove ${getRuntimeNodeModules()}?`);
        if (!ok) {
          process.stdout.write("Cancelled.\n");
          return;
        }
      }
      try {
        rmSync(getRuntimeNodeModules(), { recursive: true, force: true });
        process.stdout.write("Cleaned runtime directory.\n");
      } catch (e) {
        process.stderr.write(`Failed: ${e instanceof Error ? e.message : String(e)}\n`);
        process.exit(1);
      }
    });
}
