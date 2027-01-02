import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { Option } from "commander";
import { apiFetch } from "../api.mjs";
import { buildSafeCliLaunchEnv } from "../launch-env.mjs";
import { confirm } from "./contexts.mjs";
import { emit, EXIT_CODES, maskSecret } from "../output.mjs";
import { t } from "../i18n.mjs";
import { parsePositiveInt } from "../utils/positiveInteger.mjs";

const fmtTs = (v) => (v ? new Date(v).toISOString().replace("T", " ").slice(0, 19) : "-");
const maskKey = (v) => (typeof v === "string" ? maskSecret(v) : (v ?? "-"));
const fmtCost = (v) => (v ? `$${Number(v).toFixed(4)}` : "-");
const fmtTokens = (v) => {
  if (!v) return "0";
  if (v > 1e6) return `${(v / 1e6).toFixed(1)}M`;
  if (v > 1e3) return `${(v / 1e3).toFixed(1)}K`;
  return String(v);
};

const analyticsSchema = [
  { key: "provider", header: "Provider", width: 20 },
  { key: "requests", header: "Reqs", formatter: (v) => (v != null ? v.toLocaleString() : "0") },
  { key: "tokensIn", header: "Tokens In", formatter: fmtTokens },
  { key: "tokensOut", header: "Tokens Out", formatter: fmtTokens },
  { key: "costUsd", header: "Cost (USD)", formatter: fmtCost },
];

const historySchema = [
  { key: "model", header: "Model", width: 30 },
  ...analyticsSchema,
  { key: "lastUsed", header: "Last Used", formatter: (v) => (Date.parse(v) ? fmtTs(v) : "-") },
];

const budgetSchema = [
  { key: "scope", header: "Scope", width: 25 },
  { key: "period", header: "Period" },
  { key: "limit", header: "Limit (USD)", formatter: (v) => `$${Number(v).toFixed(2)}` },
  { key: "used", header: "Used (USD)", formatter: (v) => `$${Number(v).toFixed(2)}` },
  { key: "remaining", header: "Remaining", formatter: (v) => `$${Number(v).toFixed(2)}` },
  { key: "pct", header: "%", formatter: (v) => `${(Number(v) * 100).toFixed(1)}%` },
];

/** The limit each `--period` value sets, by its name in the budget API. */
const BUDGET_LIMIT_FIELDS = {
  daily: "dailyLimitUsd",
  weekly: "weeklyLimitUsd",
  monthly: "monthlyLimitUsd",
};

const quotaSchema = [
  { key: "provider", header: "Provider", width: 20 },
  { key: "limit", header: "Limit", formatter: fmtTokens },
  { key: "used", header: "Used", formatter: fmtTokens },
  { key: "remaining", header: "Remaining", formatter: fmtTokens },
  { key: "resetAt", header: "Reset At", formatter: fmtTs },
  { key: "state", header: "State" },
];

const OPENCODE_GO_WINDOWS = ["session", "weekly", "mcp_monthly"];

function subscriptionQuotaColumn() {
  return {
    key: "subscriptionWindows",
    header: t("usage.quota.subscriptionWindows"),
    formatter: (windows) =>
      windows
        .map(({ window, percentRemaining, resetAt }) =>
          resetAt
            ? t("usage.quota.subscriptionWindowReset", { window, percentRemaining, resetAt })
            : `${window}: ${percentRemaining}%`
        )
        .join("; "),
  };
}

const logsSchema = [
  { key: "timestamp", header: "Time", width: 20, formatter: fmtTs },
  { key: "apiKey", header: "API Key", width: 16, formatter: maskKey },
  { key: "method", header: "Method", width: 8 },
  { key: "provider", header: "Provider", width: 14 },
  { key: "model", header: "Model", width: 25 },
  { key: "tokens", header: "Tokens", formatter: fmtTokens },
  { key: "costUsd", header: "Cost", formatter: fmtCost },
  { key: "latencyMs", header: "Latency", formatter: (v) => (v ? `${v}ms` : "-") },
  { key: "status", header: "Status" },
];

async function runNativeAgyUsage(opts, cmd, operatorAgyEnv) {
  const { output, timeout } = cmd.optsWithGlobals();
  if (!["table", "json"].includes(output)) {
    process.stderr.write(`${t("usage.agy.error.output")}\n`);
    process.exitCode = EXIT_CODES.INVALID_ARG;
    return;
  }

  const timeoutMs = Number(timeout);
  if (!Number.isInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 2_147_483_647) {
    process.stderr.write(`${t("usage.agy.error.timeout_value")}\n`);
    process.exitCode = EXIT_CODES.INVALID_ARG;
    return;
  }

  const { findOnPath } = await import("../launch/core/resolve-bin.mjs");
  const env = { ...buildSafeCliLaunchEnv(), ...operatorAgyEnv };
  const executableName = process.platform === "win32" ? "agy.exe" : "agy";
  const binary = findOnPath(executableName, env.PATH ?? env.Path);
  if (!binary) {
    process.stderr.write(`${t("usage.agy.error.not_found")}\n`);
    process.exitCode = 1;
    return;
  }

  const args = opts.json || output === "json" ? ["usage", "--json"] : ["usage"];
  const { status, signal, error } = spawnSync(resolve(binary), args, {
    env,
    shell: false,
    stdio: ["ignore", "inherit", "inherit"],
    windowsHide: true,
    timeout: timeoutMs,
    killSignal: "SIGKILL",
  });
  if (error?.code === "ETIMEDOUT") {
    process.stderr.write(`${t("usage.agy.error.timeout")}\n`);
    process.exitCode = EXIT_CODES.TIMEOUT;
    return;
  } else if (error) {
    process.stderr.write(`${t("usage.agy.error.execution", { message: error.message })}\n`);
  } else if (signal) {
    process.stderr.write(`${t("usage.agy.error.signal", { signal })}\n`);
  }
  process.exitCode = status ?? 1;
}

export function registerUsage(program, { operatorAgyEnv } = {}) {
  const usage = program.command("usage").description(t("usage.description"));

  // analytics
  usage
    .command("analytics")
    .description(t("usage.analytics.description"))
    .option("--period <range>", t("usage.analytics.period"), "30d")
    .option("--provider <id>", t("usage.analytics.provider"))
    .action(runUsageAnalytics);

  // budget
  const budget = usage.command("budget").description(t("usage.budget.description"));
  budget.command("list").action(runBudgetList);
  budget.command("get [key]").action(runBudgetGet);
  budget
    .command("set <amount>")
    .requiredOption("--scope <key>", t("usage.budget.set.key"))
    .addOption(
      new Option("--period <p>", t("usage.budget.set.period"))
        .choices(Object.keys(BUDGET_LIMIT_FIELDS))
        .default("monthly")
    )
    .action(runBudgetSet);
  budget.command("reset <key>").option("--yes", t("common.yesOpt")).action(runBudgetReset);

  // quota
  usage
    .command("quota")
    .description(t("usage.quota.description"))
    .option("--provider <id>", t("usage.quota.provider"))
    .option("--check", t("usage.quota.check"))
    .action(runUsageQuota);

  usage
    .command("agy")
    .description(t("usage.agy.description"))
    .option("--json", t("usage.agy.json"))
    .action((opts, cmd) => runNativeAgyUsage(opts, cmd, operatorAgyEnv));

  // logs
  usage
    .command("logs")
    .description(t("usage.logs.description"))
    .option("--limit <n>", t("usage.logs.limit"), parsePositiveInt, 100)
    .option("--search <q>", t("usage.logs.search"))
    .option("--since <ts>", t("usage.logs.since"))
    .option("--follow", t("usage.logs.follow"))
    .option("--api-key <k>", t("usage.logs.api_key"))
    .action(runUsageLogs);

  // utilization
  usage
    .command("utilization")
    .description(t("usage.utilization.description"))
    .action(runUsageUtilization);

  // history
  usage
    .command("history")
    .description(t("usage.history.description"))
    .option("--limit <n>", t("usage.history.limit"), parsePositiveInt, 100)
    .action(runUsageHistory);

  // proxy-logs
  usage
    .command("proxy-logs")
    .description(t("usage.proxy_logs.description"))
    .option("--limit <n>", t("usage.proxy_logs.limit"), parsePositiveInt, 100)
    .action(runUsageProxyLogs);
}

/** Fetches provider usage analytics and maps current API token totals, retaining legacy aliases. */
export async function runUsageAnalytics(opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  const p = new URLSearchParams({ range: opts.period ?? "30d" });
  if (opts.provider) p.set("provider", opts.provider);
  const res = await fetchOrExit(`/api/usage/analytics?${p}`, globalOpts);
  const data = await res.json();
  const rows = toArray(data.byProvider ?? data.providers ?? []).map((r) => ({
    provider: r.provider ?? r.providerId ?? "",
    requests: r.totalRequests ?? r.requests ?? 0,
    tokensIn: r.promptTokens ?? r.totalTokensIn ?? r.tokensIn ?? 0,
    tokensOut: r.completionTokens ?? r.totalTokensOut ?? r.tokensOut ?? 0,
    costUsd: r.totalCost ?? r.cost ?? r.costUsd ?? 0,
  }));
  emit(rows, globalOpts, analyticsSchema);
}

/** Lists every enforced limit of every API key. */
export async function runBudgetList(opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  const keys = await fetchApiKeys(globalOpts);
  const res = await fetchOrExit("/api/usage/budget/bulk", globalOpts);
  const { budgets } = await res.json();
  const rows = keys.flatMap((key) => toBudgetRows(key, budgets[key.id]));
  emit(rows, globalOpts, budgetSchema);
}

export async function runBudgetGet(scope, opts, cmd) {
  if (!scope) return runBudgetList(opts, cmd);
  const globalOpts = cmd.optsWithGlobals();
  const key = await findBudgetKey(scope, globalOpts);
  if (!key) return;
  emit(toBudgetRows(key, await fetchBudget(key.id, globalOpts)), globalOpts, budgetSchema);
}

export async function runBudgetSet(amount, opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  const limitUsd = Number(amount);
  // The server reads 0 as "no limit", which is what `reset` is for.
  if (!Number.isFinite(limitUsd) || limitUsd <= 0) {
    failInvalidArg(t("usage.budget.set.invalidAmount", { amount }));
    return;
  }
  const key = await findBudgetKey(opts.scope, globalOpts);
  if (!key) return;

  // A save replaces the whole budget, so send back the settings this command does not change.
  const summary = await fetchBudget(key.id, globalOpts);
  const { budget } = summary;
  await saveBudget(
    {
      apiKeyId: key.id,
      dailyLimitUsd: budget?.dailyLimitUsd,
      weeklyLimitUsd: budget?.weeklyLimitUsd,
      monthlyLimitUsd: budget?.monthlyLimitUsd,
      warningThreshold: budget?.warningThreshold,
      resetTime: budget?.resetTime,
      resetInterval: opts.period,
      [BUDGET_LIMIT_FIELDS[opts.period]]: limitUsd,
    },
    globalOpts
  );
  if (!globalOpts.quiet)
    process.stdout.write(`Budget set: $${limitUsd.toFixed(2)} / ${key.name} / ${opts.period}\n`);
  for (const { period, limitUsd: limit } of findEndedLimits(summary, opts.period)) {
    const vars = { period, limit, name: key.name, id: key.id };
    process.stderr.write(`${t("usage.budget.set.limitEnded", vars)}\n`);
  }
}

/**
 * The limits that end when `period` becomes the main one. The main period borrows the daily
 * limit while it has none of its own, and loses it when another period takes its place.
 */
function findEndedLimits({ budget, budgetCheck }, period) {
  return toArray(budgetCheck?.limits).filter(
    (limit) => limit.period !== period && !(budget?.[BUDGET_LIMIT_FIELDS[limit.period]] > 0)
  );
}

/**
 * Sets every limit of an API key to 0 (no limit). Its recorded spend stays. Its warning
 * threshold and reset time go back to the defaults.
 */
export async function runBudgetReset(scope, opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  const key = await findBudgetKey(scope, globalOpts);
  if (!key) return;
  if (!opts.yes && !(await confirm(t("usage.budget.reset.confirm", { name: key.name })))) return;
  await saveBudget(
    { apiKeyId: key.id, dailyLimitUsd: 0, weeklyLimitUsd: 0, monthlyLimitUsd: 0 },
    globalOpts
  );
  if (!globalOpts.quiet) process.stdout.write(`Budget reset: ${key.name}\n`);
}

function isOpenCodeGoQuotaRow(row) {
  return (row.provider ?? row.providerId) === "opencode-go" && typeof row.connectionId === "string";
}

function readOpenCodeGoWindow(window, quota, now) {
  if (quota?.unlimited !== false || quota.fractionReported === false) return [];
  const { remainingPercentage, resetAt } = quota;
  if (
    typeof remainingPercentage !== "number" ||
    !Number.isFinite(remainingPercentage) ||
    remainingPercentage < 0 ||
    remainingPercentage > 100
  )
    return [];

  const resetTime = typeof resetAt === "string" ? Date.parse(resetAt) : NaN;
  // A recorded observation no longer describes this window after its reset.
  if (Number.isFinite(resetTime) && resetTime <= now) return [];
  return [
    {
      window,
      percentRemaining: Math.round(remainingPercentage * 10) / 10,
      resetAt: Number.isFinite(resetTime) ? new Date(resetTime).toISOString() : null,
    },
  ];
}

async function readSubscriptionWindowsByConnection(rows, globalOpts) {
  const eligible = rows.filter(isOpenCodeGoQuotaRow);
  if (eligible.length === 0) return new Map();

  try {
    // An older/unreachable server may not serve this cache endpoint. Keep the
    // original rate-limit report in that case and never trigger a live refresh.
    const timeout = Math.max(1, Math.trunc(Math.min(Number(globalOpts.timeout) || 2_000, 2_000)));
    const response = await apiFetch("/api/usage/provider-limits", {
      // Unlike apiFetch's header timeout, this signal also covers response.json().
      signal: AbortSignal.timeout(timeout),
      timeout: 0, // Disable only the redundant header timer; apiFetch keeps the caller signal.
      retry: false,
      redirect: "error",
      acceptNotOk: true,
    });
    if (!response.ok) return new Map();
    const caches = (await response.json())?.caches;
    if (!caches || typeof caches !== "object" || Array.isArray(caches)) return new Map();
    const now = Date.now();
    return new Map(
      eligible.flatMap(({ connectionId }) => {
        if (!Object.hasOwn(caches, connectionId)) return [];
        const quotas = caches[connectionId]?.quotas;
        const windows = OPENCODE_GO_WINDOWS.flatMap((window) =>
          readOpenCodeGoWindow(window, quotas?.[window], now)
        );
        return windows.length > 0 ? [[connectionId, windows]] : [];
      })
    );
  } catch {
    return new Map();
  }
}

export async function runUsageQuota(opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  const p = new URLSearchParams();
  if (opts.provider) p.set("provider", opts.provider);
  if (opts.check) p.set("check", "true");
  const res = await fetchOrExit(`/api/usage/quota?${p}`, globalOpts);
  const data = await res.json();
  const quotaRows = toArray(data.providers ?? data.data ?? (Array.isArray(data) ? data : []));
  const subscriptionWindows = await readSubscriptionWindowsByConnection(quotaRows, globalOpts);
  const rows = quotaRows.map((r) => ({
    provider: r.provider ?? r.providerId ?? "",
    limit: r.limit ?? r.quota ?? r.maxTokens ?? null,
    used: r.used ?? r.tokensUsed ?? null,
    remaining: r.remaining ?? r.percentRemaining ?? null,
    resetAt: r.resetAt ?? r.nextReset ?? null,
    state:
      r.state ??
      (r.percentRemaining == null ? "unknown" : r.percentRemaining > 0 ? "available" : "exhausted"),
    ...(subscriptionWindows.has(r.connectionId)
      ? { subscriptionWindows: subscriptionWindows.get(r.connectionId) }
      : {}),
  }));
  const columns =
    subscriptionWindows.size > 0 ? [...quotaSchema, subscriptionQuotaColumn()] : quotaSchema;
  emit(rows, globalOpts, columns);
}

export async function runUsageLogs(opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();

  if (opts.follow) {
    await followLogs(opts, globalOpts);
    return;
  }

  const p = buildLogParams(opts);
  const res = await fetchOrExit(`/api/usage/call-logs?${p}`, globalOpts);
  const data = await res.json();
  const rows = toLogRows(toArray(data.logs ?? data.items ?? data));
  emit(rows, globalOpts, logsSchema);
}

export async function runUsageUtilization(opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  const res = await fetchOrExit("/api/usage/utilization", globalOpts);
  const data = await res.json();
  const rows = Array.isArray(data) ? data : toArray(data.data ?? data.items ?? [data]);
  emit(rows, globalOpts, null);
}

/** The server sends totals per model, not requests: the model used last comes first. */
export async function runUsageHistory(opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  const res = await fetchOrExit("/api/usage/history", globalOpts);
  const data = await res.json();
  const usedAt = (row) => Date.parse(row.lastUsed) || 0;
  const rows = Object.values(data.byModel ?? {})
    .map((r) => ({
      model: r.rawModel,
      provider: r.provider,
      requests: r.requests,
      tokensIn: r.promptTokens,
      tokensOut: r.completionTokens,
      costUsd: r.cost,
      lastUsed: r.lastUsed,
    }))
    .sort((a, b) => usedAt(b) - usedAt(a));
  emit(rows.slice(0, opts.limit ?? 100), globalOpts, historySchema);
}

export async function runUsageProxyLogs(opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  const p = new URLSearchParams({ limit: String(opts?.limit ?? 100) });
  const res = await fetchOrExit(`/api/usage/proxy-logs?${p}`, globalOpts);
  const data = await res.json();
  const rows = toArray(data.logs ?? data.items ?? (Array.isArray(data) ? data : []));
  emit(rows, globalOpts, null);
}

async function followLogs(opts, globalOpts) {
  let lastId = null;
  process.stderr.write("[following logs — press Ctrl+C to stop]\n");
  const sigint = () => process.exit(0);
  process.on("SIGINT", sigint);
  try {
    while (true) {
      const p = buildLogParams({ ...opts, limit: opts.limit ?? 20 });
      if (lastId) p.append("afterId", String(lastId));
      const res = await apiFetch(`/api/usage/call-logs?${p}`, {
        timeout: globalOpts.timeout,
        acceptNotOk: true,
      });
      if (res.ok) {
        const data = await res.json();
        const rows = toLogRows(toArray(data.logs ?? data.items ?? data));
        if (rows.length > 0) {
          emit(rows, { ...globalOpts, quiet: true }, logsSchema);
          lastId = rows[rows.length - 1]?.id ?? lastId;
        }
      }
      await sleep(2000);
    }
  } finally {
    process.off("SIGINT", sigint);
  }
}

function buildLogParams(opts) {
  const p = new URLSearchParams({ limit: String(opts.limit ?? 100) });
  if (opts.search) p.set("search", opts.search);
  if (opts.since) p.set("since", opts.since);
  if (opts.apiKey) p.set("apiKey", opts.apiKey);
  return p;
}

function toLogRows(items) {
  return items.map((r) => ({
    id: r.id,
    timestamp: r.createdAt ?? r.timestamp ?? r.ts,
    apiKey: r.apiKey ?? r.keyId ?? r.apiKeyId,
    method: r.method ?? "POST",
    provider: r.provider ?? r.providerId,
    model: r.model ?? r.modelId,
    tokens: (r.tokensIn ?? r.promptTokens ?? 0) + (r.tokensOut ?? r.completionTokens ?? 0),
    costUsd: r.cost ?? r.costUsd ?? r.totalCost,
    latencyMs: r.latencyMs ?? r.durationMs,
    status: r.status ?? r.statusCode,
  }));
}

function toBudgetRows(key, summary) {
  return toArray(summary?.budgetCheck?.limits).map(({ period, limitUsd, usedUsd }) => ({
    scope: key.name,
    apiKeyId: key.id,
    period,
    limit: limitUsd,
    used: usedUsd,
    remaining: Math.max(0, limitUsd - usedUsd),
    pct: usedUsd / limitUsd,
  }));
}

function failInvalidArg(message) {
  process.stderr.write(`${message}\n`);
  process.exitCode = EXIT_CODES.INVALID_ARG;
}

async function fetchApiKeys(globalOpts) {
  const res = await fetchOrExit("/api/keys", globalOpts);
  return (await res.json()).keys;
}

/**
 * Finds the API key a budget command names, by ID or by name. The server saves a budget
 * for any ID, so an unknown one has to be refused here: its limit would never apply.
 */
async function findBudgetKey(scope, globalOpts) {
  const keys = await fetchApiKeys(globalOpts);
  const byId = keys.find((key) => key.id === scope);
  if (byId) return byId;
  const byName = keys.filter((key) => key.name === scope);
  if (byName.length === 1) return byName[0];
  failInvalidArg(
    byName.length === 0
      ? t("usage.budget.unknownKey", { scope })
      : t("usage.budget.ambiguousKey", { scope, ids: byName.map((key) => key.id).join(", ") })
  );
  return null;
}

async function fetchBudget(apiKeyId, globalOpts) {
  const params = new URLSearchParams({ apiKeyId });
  const res = await fetchOrExit(`/api/usage/budget?${params}`, globalOpts);
  return res.json();
}

async function saveBudget(body, globalOpts) {
  const res = await apiFetch("/api/usage/budget", {
    method: "POST",
    body,
    timeout: globalOpts.timeout,
    acceptNotOk: true,
  });
  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    process.stderr.write(`[error] HTTP ${res.status}: ${txt.slice(0, 200)}\n`);
    process.exit(res.exitCode ?? 1);
  }
}

async function fetchOrExit(path, globalOpts) {
  const res = await apiFetch(path, { timeout: globalOpts.timeout, acceptNotOk: true });
  if (!res.ok) {
    if (res.status === 401 || res.status === 403) {
      process.stderr.write(t("common.authRequired") + "\n");
    } else {
      process.stderr.write(t("common.serverOffline") + "\n");
    }
    process.exit(res.exitCode ?? 1);
  }
  return res;
}

function toArray(val) {
  return Array.isArray(val) ? val : [];
}
