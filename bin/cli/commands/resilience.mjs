import { createInterface } from "node:readline";
import { Argument } from "commander";
import { z } from "zod";
import { apiFetch } from "../api.mjs";
import { mcpCallTool } from "../mcpClient.mjs";
import { emit } from "../output.mjs";
import { t } from "../i18n.mjs";

function fmtTs(v) {
  return v ? new Date(v).toLocaleString() : "-";
}

function fmtWait(ms) {
  return ms ? `${Math.ceil(ms / 1000)}s` : "-";
}

const BREAKER_STATES = {
  CLOSED: "● closed",
  DEGRADED: "◐ degraded",
  HALF_OPEN: "○ half-open",
  OPEN: "✗ open",
};

const p2cLatencyWeightSchema = z
  .string()
  .trim()
  .regex(/^[+-]?\d+$/)
  .transform(Number)
  .pipe(z.number().int().min(0).max(20));

function parseP2cLatencyWeight(value) {
  const result = p2cLatencyWeightSchema.safeParse(value);
  if (!result.success) {
    process.stderr.write("Error: --p2c-latency-weight must be an integer from 0 to 20\n");
    process.exit(1);
  }
  return result.data;
}

async function confirm(q) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(`${q} [y/N] `, (a) => {
      rl.close();
      resolve(a.trim().toLowerCase() === "y");
    });
  });
}

const breakerSchema = [
  { key: "provider", header: "Provider", width: 20 },
  { key: "connectionId", header: "Connection", width: 28 },
  { key: "state", header: "State", formatter: (v) => BREAKER_STATES[v] },
  { key: "failureCount", header: "Failures" },
  { key: "lastFailureKind", header: "Last Failure" },
  { key: "retryAfterMs", header: "Retry In", formatter: fmtWait },
];

const cooldownSchema = [
  { key: "provider", header: "Provider", width: 20 },
  { key: "connectionId", header: "Connection", width: 28 },
  { key: "testStatus", header: "Status" },
  { key: "rateLimitedUntil", header: "Until", formatter: fmtTs },
  { key: "backoffLevel", header: "Backoff" },
  { key: "lastErrorType", header: "Error Type" },
];

const lockoutSchema = [
  { key: "provider", header: "Provider", width: 16 },
  { key: "connectionId", header: "Connection", width: 24 },
  { key: "model", header: "Model", width: 30 },
  { key: "reason", header: "Reason" },
  { key: "remainingMs", header: "Expires In", formatter: fmtWait },
];

/** Breakers and connections as they are now. Exits when the server could not read `source`. */
async function fetchLiveState(source) {
  const res = await apiFetch("/api/resilience/connections");
  if (!res.ok) {
    process.stderr.write(`Error: ${res.status}\n`);
    process.exit(1);
  }
  const state = await res.json();
  if (state.meta.degraded.includes(source)) {
    process.stderr.write(`Error: the server could not read its ${source} state\n`);
    process.exit(1);
  }
  return state;
}

export function registerResilience(program) {
  const r = program.command("resilience").description(t("resilience.description"));

  r.command("status")
    .option("--provider <p>", t("resilience.status.provider"))
    .action(async (opts, cmd) => {
      const params = new URLSearchParams();
      if (opts.provider) params.set("provider", opts.provider);
      const res = await apiFetch(`/api/resilience?${params}`);
      if (!res.ok) {
        process.stderr.write(`Error: ${res.status}\n`);
        process.exit(1);
      }
      emit(await res.json(), cmd.optsWithGlobals());
    });

  r.command("breakers")
    .option("--provider <p>", t("resilience.breakers.provider"))
    .action(async (opts, cmd) => {
      const { breakers } = await fetchLiveState("circuitBreaker");
      let rows = breakers.map(({ name, state, failureCount, lastFailureKind, retryAfterMs }) => {
        // a breaker of one connection is named "<provider>::conn::<connection ID>"
        const [provider, connectionId] = name.split("::conn::");
        return { provider, connectionId, state, failureCount, lastFailureKind, retryAfterMs };
      });
      if (opts.provider) rows = rows.filter((x) => x.provider === opts.provider);
      emit(rows, cmd.optsWithGlobals(), breakerSchema);
    });

  r.command("cooldowns")
    .option("--provider <p>", t("resilience.cooldowns.provider"))
    .option("--connection-id <id>", t("resilience.cooldowns.connectionId"))
    .action(async (opts, cmd) => {
      const { connections, window } = await fetchLiveState("database");
      let rows = connections
        .filter((conn) => conn.isCoolingDown)
        .map((conn) => ({
          provider: conn.provider,
          connectionId: conn.id,
          testStatus: conn.testStatus,
          rateLimitedUntil: new Date(window.now + conn.cooldownRemainingMs).toISOString(),
          backoffLevel: conn.backoffLevel,
          lastErrorType: conn.lastErrorType,
        }));
      if (opts.provider) rows = rows.filter((x) => x.provider === opts.provider);
      if (opts.connectionId) rows = rows.filter((x) => x.connectionId === opts.connectionId);
      emit(rows, cmd.optsWithGlobals(), cooldownSchema);
    });

  r.command("lockouts")
    .option("--provider <p>", t("resilience.lockouts.provider"))
    .option("--model <m>", t("resilience.lockouts.model"))
    .action(async (opts, cmd) => {
      const res = await apiFetch("/api/resilience/model-cooldowns");
      if (!res.ok) {
        process.stderr.write(`Error: ${res.status}\n`);
        process.exit(1);
      }
      const data = await res.json();
      let rows = data.items ?? data ?? [];
      if (opts.provider) rows = rows.filter((x) => x.provider === opts.provider);
      if (opts.model) rows = rows.filter((x) => x.model === opts.model);
      emit(rows, cmd.optsWithGlobals(), lockoutSchema);
    });

  r.command("reset")
    .description(t("resilience.reset.description"))
    .requiredOption("--provider <p>", t("resilience.reset.provider"))
    .option("--connection-id <id>", t("resilience.reset.connectionId"))
    .option("--model <m>", t("resilience.reset.model"))
    .option("--all-cooldowns", t("resilience.reset.allCooldowns"))
    .option("--yes", t("resilience.reset.yes"))
    .action(async (opts, cmd) => {
      if (!opts.yes) {
        const what = opts.connectionId
          ? `connection ${opts.connectionId}`
          : opts.model
            ? `model ${opts.provider}/${opts.model}`
            : `provider ${opts.provider}`;
        const ok = await confirm(`Reset ${what}?`);
        if (!ok) return;
      }
      const body = {
        provider: opts.provider,
        connectionId: opts.connectionId,
        model: opts.model,
        allCooldowns: !!opts.allCooldowns,
      };
      const res = await apiFetch("/api/resilience/reset", { method: "POST", body });
      if (!res.ok) {
        process.stderr.write(`Error: ${res.status}\n`);
        process.exit(1);
      }
      emit(await res.json(), cmd.optsWithGlobals());
    });

  const profile = r.command("profile").description(t("resilience.profile.description"));

  profile.command("show").action(async (opts, cmd) => {
    const res = await apiFetch("/api/resilience?include=profile");
    if (!res.ok) {
      process.stderr.write(`Error: ${res.status}\n`);
      process.exit(1);
    }
    emit(await res.json(), cmd.optsWithGlobals());
  });

  profile
    .command("set")
    .addArgument(
      new Argument("<name>", t("resilience.profile.name")).choices([
        "aggressive",
        "balanced",
        "conservative",
        "custom",
      ])
    )
    .action(async (name, opts, cmd) => {
      await mcpCallTool("omniroute_set_resilience_profile", { profile: name });
      process.stdout.write(`Profile: ${name}\n`);
    });

  const config = r.command("config").description(t("resilience.config.description"));

  config.command("show").action(async (opts, cmd) => {
    const res = await apiFetch("/api/resilience?include=config");
    if (!res.ok) {
      process.stderr.write(`Error: ${res.status}\n`);
      process.exit(1);
    }
    emit(await res.json(), cmd.optsWithGlobals());
  });

  config
    .command("set")
    .option("--threshold <n>", t("resilience.config.threshold"), parseInt)
    .option("--reset-timeout <ms>", t("resilience.config.resetTimeout"), parseInt)
    .option("--base-cooldown <ms>", t("resilience.config.baseCooldown"), parseInt)
    .option(
      "--p2c-latency-weight <0-20>",
      t("resilience.config.p2cLatencyWeight"),
      parseP2cLatencyWeight
    )
    .action(async (opts, cmd) => {
      const body = {};
      if (opts.p2cLatencyWeight != null) {
        body.p2cLatency = { weight: opts.p2cLatencyWeight };
      }
      if (opts.threshold != null || opts.resetTimeout != null) {
        const breaker = { failureThreshold: opts.threshold, resetTimeoutMs: opts.resetTimeout };
        body.providerBreaker = { oauth: breaker, apikey: breaker };
      }
      if (opts.baseCooldown != null) {
        const cooldown = { baseCooldownMs: opts.baseCooldown };
        body.connectionCooldown = { oauth: cooldown, apikey: cooldown };
      }
      const res = await apiFetch("/api/resilience", { method: "PATCH", body });
      if (!res.ok) {
        process.stderr.write(`Error: ${res.status}\n`);
        process.exit(1);
      }
      emit(await res.json(), cmd.optsWithGlobals());
    });
}
