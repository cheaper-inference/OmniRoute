import { setTimeout as sleep } from "node:timers/promises";
import type { Command } from "commander";
import { resolveDataDir } from "../data-dir.mjs";
import { t } from "../i18n.mjs";
import { emit, EXIT_CODES } from "../output.mjs";
import { openProjectJobDb } from "../sqlite.mjs";
import type { WorkerOptions } from "../../../src/lib/jobRegistry/projectWorker.ts";

export function registerSchedules(program: Command) {
  program
    .command("schedules")
    .description(t("schedules.description"))
    .command("run")
    .description(t("schedules.run"))
    .requiredOption("--owner <id>", t("schedules.owner"))
    .option("--once", t("schedules.once"))
    .option("--allow-current", t("schedules.current"))
    .option("--controller <script>", t("schedules.controller"))
    .option("--connection <id>", t("schedules.connection"))
    .option("--model <id>", t("schedules.model"))
    .option("--credit-limit <credits>", t("schedules.limit"), Number)
    .action(async (options: WorkerOptions & { owner: string; once?: boolean }, cmd: Command) => {
      const diagnostics = (level: "INFO" | "WARNING" | "ERROR" | "DEBUG", key: string) =>
        process.stderr.write(
          new Date().toISOString() + " " + level + " " + t("schedules." + key) + "\n"
        );
      let db: Awaited<ReturnType<typeof openProjectJobDb>> | undefined;
      try {
        const { workerGrant, workerTick } =
          await import("../../../src/lib/jobRegistry/projectWorker.ts");
        const directory = process.cwd();
        const grant = workerGrant(directory, options.owner, options, Date.now());
        db = await openProjectJobDb();
        if (!options.once) diagnostics("INFO", "online");
        do {
          const processed = await workerTick(db, resolveDataDir(), directory, grant, options);
          if (options.once || processed)
            emit(
              { project: grant.project, runner: grant.runner, processed },
              cmd.optsWithGlobals()
            );
          if (!options.once) await sleep(3000);
        } while (!options.once);
      } catch {
        diagnostics("ERROR", "failure");
        process.exitCode = EXIT_CODES.ERROR;
      } finally {
        db?.close();
      }
    });
}
