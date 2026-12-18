import { apiFetch, getBaseUrl, isLoopbackUrl } from "../api.mjs";
import { t } from "../i18n.mjs";
import { createPrompt } from "../io.mjs";
import { emit, EXIT_CODES, printError } from "../output.mjs";

const endpoint = "/api/usage/cheaper-inference";
const usd = (n) =>
  n == null
    ? "-"
    : n.toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: Math.abs(n) < 1 ? 8 : 2,
      });
const line = (message) => process.stdout.write(message + "\n");
// Usage labels can originate in untrusted requests. Do not interpret terminal controls.
const safe = (s) => s.replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, "?");

function showActive(active) {
  line(t("savings.active", { count: active.length }));
  for (const row of active)
    line("  " + safe(row.provider + "/" + row.model + " → cheaperinference/" + row.targetModel));
}

function preview(report, opts) {
  if (opts.output === "json" || opts.output === "jsonl") return emit(report, opts);
  const rows = report.rows.map((row) => ({
    route: safe(row.provider + "/" + row.model),
    currentCost: usd(row.currentCost),
    estimatedCost: usd(row.estimatedCost),
    savings: usd(row.savings),
    status: row.eligible ? t("savings.ready") : safe(row.reason || "-"),
  }));
  emit(rows, opts, [
    { key: "route", header: t("savings.route") },
    { key: "currentCost", header: t("savings.currentCost") },
    { key: "estimatedCost", header: t("savings.estimatedCost") },
    { key: "savings", header: t("savings.savings") },
    { key: "status", header: t("savings.status") },
  ]);
  if (opts.output === "csv") return;
  if (report.warning) line(safe(report.warning));
  line(
    t("savings.total", {
      period: report.range,
      matched: report.matchedRequests,
      requests: report.totalRequests,
      current: usd(report.currentCost),
      estimate: usd(report.estimatedCost),
      saving: usd(report.savings),
      percent: report.savingsPercent.toFixed(1),
    })
  );
  line(t("savings.eligible", { saving: usd(report.eligibleSavings) }));
  showActive(report.active);
  if (report.quoteId) line(t("savings.hint", { period: report.range }));
  if (report.active.length) line(t("savings.undoHint"));
}

function approve(action, report, server, prompt) {
  const models = new Set(report.rows.filter((r) => r.eligible).map((r) => r.model));
  const question =
    action === "undo"
      ? t("savings.remove", { server })
      : t("savings.apply", { server, count: models.size });
  return prompt.ask(question).then((answer) => answer.toLowerCase() === "yes");
}

async function requestApproval(action, report, server, prompt) {
  try {
    if (!(await approve(action, report, server, prompt))) return null;
    if (action === "undo") return { action, approved: true, revision: report.revision };
    const body = { action, approved: true, range: report.range, quoteId: report.quoteId };
    if (!report.connected) {
      const apiKey = await prompt.askSecret(t("savings.key"));
      if (!apiKey) return null;
      return { ...body, apiKey };
    }
    return body;
  } finally {
    prompt.close();
  }
}

function fail(message, code = EXIT_CODES.ERROR) {
  printError(message);
  return code;
}

// Resolve and pin the context once so the approval and API key go to the reviewed server.
export async function runSavings(
  action,
  opts,
  {
    request = apiFetch,
    prompt = createPrompt,
    interactive = process.stdin.isTTY && process.stdout.isTTY,
  } = {}
) {
  const { z } = await import("zod");
  // The installed CLI runs in node_modules where plain Node cannot import the server's TS.
  const savingsRangeSchema = z.enum(["1d", "7d", "30d", "90d", "ytd"]);
  const model = { provider: z.string(), model: z.string() };
  const activeRoutes = z.array(z.object({ ...model, targetModel: z.string() }));
  const savingsReportSchema = z.object({
    active: activeRoutes,
    revision: z.string(),
    range: savingsRangeSchema,
    reviewUrl: z.string(),
    quotedAt: z.string().nullable(),
    quoteId: z.string().nullable(),
    connected: z.boolean(),
    rows: z.array(
      z.object({
        ...model,
        targetModel: z.string().nullable(),
        requests: z.number(),
        inputTokens: z.number(),
        outputTokens: z.number(),
        cachedTokens: z.number(),
        cacheWriteTokens: z.number(),
        currentCost: z.number(),
        estimatedCost: z.number().nullable(),
        savings: z.number().nullable(),
        eligible: z.boolean(),
        reason: z.string().optional(),
      })
    ),
    totalRequests: z.number(),
    matchedRequests: z.number(),
    currentCost: z.number(),
    estimatedCost: z.number(),
    savings: z.number(),
    savingsPercent: z.number(),
    eligibleSavings: z.number(),
    warning: z.string().optional(),
  });
  const savingsResultSchema = z.object({
    active: activeRoutes,
    benchmarks: z.array(
      z.object({
        model: z.string(),
        passed: z.boolean(),
        latencyMs: z.number(),
        cost: z.number().nullable(),
      })
    ),
  });
  const range = savingsRangeSchema.safeParse(opts.period ?? "30d");
  if (!range.success) return fail(t("savings.period"), EXIT_CODES.INVALID_ARG);
  const baseUrl = getBaseUrl(opts);
  const server = URL.parse(baseUrl);
  if (
    !server ||
    server.username ||
    server.password ||
    server.search ||
    server.hash ||
    !(server.protocol === "https:" || (server.protocol === "http:" && isLoopbackUrl(baseUrl)))
  )
    return fail(t("savings.secure"), EXIT_CODES.INVALID_ARG);
  const options = {
    baseUrl,
    context: opts.context,
    apiKey: opts.apiKey,
    timeout: opts.timeout,
    redirect: "error",
  };
  try {
    const response = await request(endpoint + "?range=" + range.data, options);
    if (!response.ok)
      return fail(t("savings.http", { status: response.status }), response.exitCode);
    const report = savingsReportSchema.parse(await response.json());
    if (report.range !== range.data) return fail(t("savings.changed"));
    preview(report, opts);
    if (action === "preview" || opts.dryRun) return EXIT_CODES.SUCCESS;
    if (!interactive || opts.output !== "table" || opts.quiet)
      return fail(t("savings.interactive"), EXIT_CODES.INVALID_ARG);
    if (
      action === "undo"
        ? !report.active.length
        : !report.quoteId || !report.rows.some((r) => r.eligible)
    )
      return fail(t("savings.empty"));
    const body = await requestApproval(action, report, server.origin, prompt());
    if (!body) {
      line(t("common.cancelled"));
      return EXIT_CODES.SUCCESS;
    }
    const result = await request(endpoint, {
      ...options,
      method: "POST",
      body,
      retry: false,
      timeout: Math.max(60000, Number(opts.timeout) || 0),
    });
    if (!result.ok)
      return fail(
        result.status === 409 ? t("savings.changed") : t("savings.http", { status: result.status }),
        result.exitCode
      );
    const { benchmarks, active } = savingsResultSchema.parse(await result.json());
    for (const b of benchmarks)
      line(
        t("savings.probe", {
          model: safe(b.model),
          status: b.passed ? t("savings.pass") : t("savings.failed"),
          latency: b.latencyMs,
          cost: usd(b.cost),
        })
      );
    showActive(active);
    if (active.length) line(t("savings.undoHint"));
    return action === "switch" && !benchmarks.some((b) => b.passed)
      ? EXIT_CODES.ERROR
      : EXIT_CODES.SUCCESS;
  } catch (error) {
    return fail(
      t("savings.check"),
      error?.exitCode === EXIT_CODES.TIMEOUT ? EXIT_CODES.TIMEOUT : EXIT_CODES.SERVER_OFFLINE
    );
  }
}

export function registerSavings(program) {
  const savings = program
    .command("savings")
    .description(t("savings.description"))
    .option("--period <range>", t("savings.period"), "30d");
  const run = (action) => async (_opts, cmd) => {
    const code = await runSavings(action, cmd.optsWithGlobals());
    if (code) process.exitCode = code;
  };
  savings.action(run("preview"));
  for (const action of ["switch", "undo"])
    savings
      .command(action)
      .description(action === "undo" ? t("savings.undo") : t("savings.switch"))
      .option("--dry-run", t("savings.dry"))
      .action(run(action));
}
