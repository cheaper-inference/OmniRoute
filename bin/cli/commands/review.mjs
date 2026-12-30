import { t } from "../i18n.mjs";

export function registerReview(program) {
  const review = program.command("review").description(t("review.description"));
  const command = (syntax, description) => review.command(syntax).description(description);
  const run = async (...args) => {
    const cmd = args.pop();
    args.pop();
    const { runReview } = await import("../review/cli.ts");
    process.exitCode = runReview(cmd.name(), args, cmd.optsWithGlobals());
  };
  const panel = (cmd) => cmd.option("--expand-tests", t("review.expand")).action(run);
  const write = (cmd) => cmd.option("--confirm <code>", t("review.confirm")).action(run);
  panel(command("local <patch>", t("review.local")));
  panel(command("show <repository> <number>", t("review.show")));
  command("list <repository>", t("review.list"))
    .option("--filter <name>", t("review.filter"), "recent")
    .action(run);
  command("pin <repository> <number>", t("review.pin"))
    .option("--remove", t("review.remove"))
    .action(run);
  command("draft <repository> <number>", t("review.draft"))
    .requiredOption("--revision <sha>", t("review.revision"))
    .requiredOption("--input <file>", t("review.input"))
    .option("--path <file>", t("review.path"))
    .option("--line <number>", t("review.line"))
    .option("--start <number>", t("review.start"))
    .option("--side <side>", t("review.side"))
    .option("--suggestion", t("review.asSuggestion"))
    .action(run);
  command("drafts <repository> <number>", t("review.drafts"))
    .option("--revision <sha>", t("review.revision"))
    .action(run);
  command("discard <repository> <number> <id>", t("review.discard")).action(run);
  command("copy <repository> <number> <id>", t("review.copy"))
    .requiredOption("--revision <sha>", t("review.revision"))
    .action(run);
  write(
    command("submit <repository> <number> <id>", t("review.submit")).requiredOption(
      "--event <kind>",
      t("review.event")
    )
  );
  command("labels <repository>", t("review.labels"))
    .option("--search <text>", t("review.search"), "")
    .action(run);
  write(command("label <repository> <number> <action> <label>", t("review.label")));
  command("pending <repository> <number>", t("review.pending")).action(run);
  command("resolve <repository> <number> <code> <outcome>", t("review.resolve")).action(run);
}
