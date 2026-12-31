import { t } from "../i18n.mjs";
import { emit, EXIT_CODES } from "../output.mjs";
import { openReview } from "./client.ts";
import { copyText, localPanel, present, safe, type Panel } from "./panel.ts";
import { ensure, pullNumber, ReviewError, textFile } from "./schema.ts";
import type { Listing } from "./github.ts";

type Options = {
  filter: Listing;
  remove?: boolean;
  input: string;
  path?: string;
  line?: string;
  start?: string;
  side?: "LEFT" | "RIGHT";
  revision: string;
  suggestion?: boolean;
  expandTests?: boolean;
  search: string;
  event: "comment" | "approve" | "request-changes";
  confirm?: string;
  output?: string;
  quiet?: boolean;
};

function render(panel: Panel, opts: Options) {
  if (opts.output === "table") process.stdout.write(present(panel, !opts.expandTests) + "\n");
  else emit(panel, opts);
}
function report(value: unknown, opts: Options) {
  if (opts.output === "table") {
    process.stdout.write(safe(JSON.stringify(value, null, 2)) + "\n");
  } else emit(value, opts);
}

function log(opts: Options, key: string, level: "INFO" | "DEBUG" | "ERROR" | "WARNING" = "INFO") {
  if (level === "DEBUG" && process.env.OMNIROUTE_REVIEW_DEBUG !== "1") return;
  if (opts.quiet && (level === "INFO" || level === "DEBUG")) return;
  process.stderr.write(new Date().toISOString() + " " + level + " " + t("review." + key) + "\n");
}
type Review = ReturnType<typeof openReview>;
function saveDraft(review: Review, number: number, opts: Options) {
  ensure(!opts.side || opts.side === "LEFT" || opts.side === "RIGHT", "anchor");
  return review.save(number, {
    revision: opts.revision,
    text: textFile(opts.input, 240000),
    suggestion: opts.suggestion,
    path: opts.path,
    side: opts.side,
    line: opts.line === undefined ? undefined : Number(opts.line),
    start: opts.start === undefined ? undefined : Number(opts.start),
  });
}
function pullAction(review: Review, action: string, args: string[], opts: Options) {
  const [, id, third, fourth] = args;
  ensure(/^[1-9]\d*$/.test(id), "target");
  const number = pullNumber(Number(id));
  switch (action) {
    case "show":
      return review.show(number);
    case "pin":
      return review.pin(number, !opts.remove);
    case "draft":
      return saveDraft(review, number, opts);
    case "drafts":
      return review.drafts(number, opts.revision);
    case "discard":
      return review.discard(number, third);
    case "pending":
      return review.pending(number);
    case "resolve":
      ensure(fourth === "applied" || fourth === "not-applied", "event");
      return review.resolve(number, third, fourth);
    case "copy":
      return review.copy(number, third, opts.revision);
    case "submit":
      return review.submit(number, third, opts.event, opts.confirm);
    case "label":
      ensure(third === "add" || third === "remove", "event");
      return review.label(number, third, fourth, opts.confirm);
    default:
      throw new ReviewError("target");
  }
}
function remote(action: string, args: string[], opts: Options) {
  const review = openReview(args[0]);
  if (action === "list") return review.list(opts.filter);
  if (action === "labels") return review.labels(opts.search);
  return pullAction(review, action, args, opts);
}
function outputRemote(action: string, args: string[], opts: Options) {
  const result = remote(action, args, opts);
  if (result && "kind" in result) {
    render(result, opts);
    if (result.stale) {
      log(opts, "failedRefresh", "WARNING");
      return EXIT_CODES.ERROR;
    }
  } else if (result && "replacement" in result && opts.output === "table")
    process.stdout.write(copyText(result.replacement, process.stdout.isTTY === true));
  else report(result, opts);
  if (result && "submitted" in result) {
    if (result.submitted) log(opts, "submitted");
    else log(opts, "confirmNotice", "WARNING");
  }
  return EXIT_CODES.SUCCESS;
}
export function runReview(action: string, args: string[], opts: Options) {
  try {
    log(opts, "command", "DEBUG");
    const [repo] = args;
    if (action === "local") {
      log(opts, "localOnly");
      render(localPanel(repo), opts);
      return EXIT_CODES.SUCCESS;
    }
    log(opts, "loading");
    return outputRemote(action, args, opts);
  } catch (error) {
    const code = error instanceof ReviewError ? error.code : "failed";
    log(opts, "error." + code, "ERROR");
    if (code === "permission" || code === "owner") return EXIT_CODES.AUTH;
    return ["target", "anchor", "event", "file", "label"].includes(code)
      ? EXIT_CODES.INVALID_ARG
      : EXIT_CODES.ERROR;
  }
}
