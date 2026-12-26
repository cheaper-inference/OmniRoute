import { logFork } from "./log.ts";
import { emit, EXIT_CODES } from "../output.mjs";
import { ForkError } from "./git.ts";
import { launch, prepareLaunch, type LaunchOptions } from "./launch.ts";
import type { Options } from "./receipt.ts";
import { createWorktree, previewWorktree, readWorktree, restoreWorktree } from "./worktree.ts";

type Cli = Options &
  LaunchOptions & { quiet?: boolean; confirm?: string; directory?: string; output?: string };

function report(data: Record<string, unknown>, options: Cli) {
  // A vertical table keeps the full revision and the confirmation readable in a narrow terminal.
  if (options.output === "table") {
    emit(
      Object.entries(data)
        .filter(([, v]) => v !== undefined)
        .map(([field, value]) => ({ field, value: JSON.stringify(value) })),
      options
    );
  } else emit(data, options);
}

type Logger = (key: string, level?: "INFO" | "WARNING" | "ERROR" | "DEBUG") => void;

function worktreeAction(action: string, options: Cli, log: Logger) {
  const opts = { ...options, destination: options.directory };
  const progress = (phase: string) => log("progress." + phase);
  if (action === "worktree" && !options.confirm) {
    const plan = previewWorktree(opts);
    report(plan, options);
    log(plan.selected.files ? "transferNotice" : "clean");
    log("review");
    return EXIT_CODES.SUCCESS;
  }
  const result =
    action === "status"
      ? readWorktree(opts)
      : action === "restore"
        ? restoreWorktree(opts, progress)
        : createWorktree(opts, options.confirm ?? "", progress);
  report(result, options);
  if (result.state !== "ready") {
    log("error." + result.state, "WARNING");
    return EXIT_CODES.ERROR;
  }
  return EXIT_CODES.SUCCESS;
}

export async function runFork(action: string, options: Cli) {
  function log(key: string, level: "INFO" | "WARNING" | "ERROR" | "DEBUG" = "INFO") {
    logFork(key, level, options.quiet);
  }
  log("debug", "DEBUG");
  try {
    if (action === "launch" || action === "chat") {
      if (!options.confirm) {
        report(prepareLaunch(options), options);
        log("review");
        return EXIT_CODES.SUCCESS;
      }
      log("starting");
      const result = await launch(options, options.confirm);
      if (result !== 0) log("error.child", "ERROR");
      return result;
    }
    return worktreeAction(action, options, log);
  } catch (error) {
    const code = error instanceof ForkError ? error.code : "failed";
    log("error." + code, "ERROR");
    if ((action === "worktree" && options.confirm) || action === "restore")
      log("inspect", "WARNING");
    if (code === "gateway") return EXIT_CODES.AUTH;
    return ["name", "path", "file", "handoff", "model"].includes(code)
      ? EXIT_CODES.INVALID_ARG
      : EXIT_CODES.ERROR;
  }
}
