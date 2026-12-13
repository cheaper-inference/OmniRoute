import { t } from "../i18n.mjs";

export function registerFork(program) {
  const fork = program.command("fork").description(t("fork.description"));

  const run = async (cmd, name) => {
    const { runFork } = await import("../fork/cli.ts");
    process.exitCode = await runFork(cmd.name(), {
      ...cmd.optsWithGlobals(),
      name,
      cwd: process.cwd(),
    });
  };

  fork
    .command("worktree <name>")
    .description(t("fork.worktree"))
    .option("--directory <path>", t("fork.directory"))
    .option("--compare <remote>", t("fork.compare"))
    .option("--include <path>", t("fork.include"), (value, previous) => [...previous, value], [])
    .option("--confirm <code>", t("fork.confirm"))
    .action((name, _opts, cmd) => run(cmd, name));

  fork
    .command("status <name>")
    .description(t("fork.status"))
    .action((name, _opts, cmd) => run(cmd, name));
  fork
    .command("restore <name>")
    .description(t("fork.restore"))
    .action((name, _opts, cmd) => run(cmd, name));

  const launchOptions = (cmd) =>
    cmd
      .requiredOption("--profile <name>", t("fork.profile"))
      .requiredOption("--model <id>", t("fork.model"))
      .option("--resume <uuid>", t("fork.resume"))
      .option("--resume-session-at <uuid>", t("fork.resumeAt"))
      .option("--handoff <path>", t("fork.handoff"))
      .option("--confirm <code>", t("fork.confirm"));
  launchOptions(fork.command("chat").description(t("fork.chat"))).action((_opts, cmd) => run(cmd));
  launchOptions(fork.command("launch <name>").description(t("fork.launch"))).action(
    (name, _opts, cmd) => run(cmd, name)
  );
}
