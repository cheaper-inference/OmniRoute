import { apiFetch, isServerUp } from "../api.mjs";
import { t } from "../i18n.mjs";

export function registerQuota(program) {
  const quota = program
    .command("quota")
    .description(t("quota.description"))
    .option("--provider <id>", "Filter by provider")
    .option("--json", "Output as JSON")
    .action(async (opts, cmd) => {
      const globalOpts = cmd.optsWithGlobals();
      const exitCode = await runQuotaCommand({ ...opts, output: globalOpts.output });
      if (exitCode !== 0) process.exit(exitCode);
    });

  quota
    .command("status")
    .description("Show truthful OmniRoute gateway, quota, pool, and circuit state")
    .action(async (opts, cmd) => runBoundedJson("/api/omniroute/status", cmd.optsWithGlobals()));

  quota
    .command("preview")
    .description("Preview allocation enforcement without an upstream request")
    .requiredOption("--api-key-id <id>", "API key id")
    .requiredOption("--pool-id <id>", "quota pool id")
    .option("--tokens <n>", "estimated token usage")
    .action(async (opts, cmd) => {
      const params = new URLSearchParams({ apiKeyId: opts.apiKeyId, poolId: opts.poolId });
      if (opts.tokens != null) params.set("estimatedTokens", opts.tokens);
      await runBoundedJson(`/api/quota/preview?${params}`, cmd.optsWithGlobals());
    });

  quota
    .command("ensure <json>")
    .description("Idempotently create or update a quota pool from a JSON object")
    .action(async (json, opts, cmd) => {
      let body;
      try {
        body = JSON.parse(json);
      } catch {
        console.error("Invalid pool JSON");
        process.exit(2);
      }
      await runBoundedJson("/api/quota/pools?ensure=true", cmd.optsWithGlobals(), {
        method: "POST",
        body,
      });
    });
}

async function runBoundedJson(path, opts, request = {}) {
  const started = performance.now();
  const res = await apiFetch(path, {
    ...request,
    retry: false,
    timeout: Math.min(opts.timeout ?? 5000, 5000),
    acceptNotOk: true,
  });
  const elapsed = Math.round(performance.now() - started);
  if (process.env.OMNIROUTE_DEBUG === "1") {
    console.error(`[omniroute] ${request.method ?? "GET"} ${path} completed in ${elapsed}ms`);
  }
  const payload = await res.json().catch(() => ({ error: `HTTP ${res.status}` }));
  if (!res.ok) {
    console.error(JSON.stringify(payload));
    process.exit(res.exitCode ?? 1);
  }
  console.log(JSON.stringify(payload, null, 2));
}

export async function runQuotaCommand(opts = {}) {
  const serverUp = await isServerUp();
  if (!serverUp) {
    console.error(t("quota.noServer"));
    return 1;
  }

  let quotaData;
  try {
    const res = await apiFetch("/api/usage/quota", {
      retry: false,
      timeout: 5000,
      acceptNotOk: true,
    });
    if (!res.ok) {
      console.error(t("common.error", { message: `HTTP ${res.status}` }));
      return 1;
    }
    quotaData = await res.json();
  } catch (err) {
    console.error(t("common.error", { message: err instanceof Error ? err.message : String(err) }));
    return 1;
  }

  const filter = (opts.provider ?? "").toLowerCase();
  const providers = (quotaData.providers ?? []).filter((p) =>
    p.provider.toLowerCase().includes(filter)
  );

  if (opts.json || opts.output === "json") {
    const meta = {
      ...quotaData.meta,
      totalProviders: providers.length,
      filters: { ...quotaData.meta?.filters, provider: opts.provider ?? null },
    };
    console.log(JSON.stringify({ ...quotaData, providers, meta }, null, 2));
    return 0;
  }

  if (providers.length === 0) {
    console.log(t("quota.noData"));
    return 0;
  }

  const labels = providers.map((p) =>
    p.name === p.provider ? p.provider : `${p.provider} (${p.name})`
  );
  const width = Math.max(36, ...labels.map((label) => label.length + 2));

  console.log(`\n\x1b[1m\x1b[36mProvider Quota Usage\x1b[0m\n`);
  console.log(
    "\x1b[36m" +
      "  Provider".padEnd(width + 2) +
      "Used".padEnd(15) +
      "Remaining".padEnd(12) +
      "Reset\x1b[0m"
  );
  console.log(
    "\x1b[2m  " +
      "─".repeat(width - 1) +
      " " +
      "─".repeat(14) +
      " " +
      "─".repeat(11) +
      " " +
      "─".repeat(15) +
      "\x1b[0m"
  );

  for (const [i, p] of providers.entries()) {
    const used = p.quotaTotal === null ? p.quotaUsed : `${p.quotaUsed}/${p.quotaTotal}`;
    const remaining =
      p.percentRemaining === null ? "unknown" : `${Math.round(p.percentRemaining)}%`;
    console.log(
      `  ${labels[i].padEnd(width)}${String(used).padEnd(15)}${remaining.padEnd(12)}${p.resetAt ?? "N/A"}`
    );
  }

  console.log(`\n  \x1b[32mTotal: ${providers.length} accounts\x1b[0m`);
  return 0;
}
