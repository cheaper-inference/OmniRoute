import { CodexAppServerClient } from "../../executors/codex/appServerClient.ts";
import {
  resolveAppServerConfig,
  type CodexAppServerConfig,
} from "../../executors/codex/appServerConfig.ts";
export { isCodexAppServerQuotaConnection } from "../../executors/codex/appServerTransport.ts";
import { opaqueTokenFingerprint } from "../../utils/opaqueTokenFingerprint.ts";
import { buildCodexUsageQuotas } from "../codexUsageQuotas.ts";

const READ_LIMITS = "account/rateLimits/read";
const CONSUME_CREDIT = "account/rateLimitResetCredit/consume";
const TIMEOUT_MS = 8_000;
// The daemon's upstream redemption request can take up to 10 seconds.
const CONSUME_TIMEOUT_MS = 12_000;
type JsonRecord = Record<string, unknown>;
const quotaAccountKeys = new WeakMap<object, string>();

// Keep account evidence off objects serialized to the dashboard or public API.
export function getCodexAppServerUsageAccountKey(usage: unknown): string | undefined {
  return usage && typeof usage === "object" ? quotaAccountKeys.get(usage) : undefined;
}

function quotaAccountKey(config: CodexAppServerConfig, accountId: unknown): string | undefined {
  if (typeof accountId !== "string" || !accountId) return undefined;
  return opaqueTokenFingerprint(
    JSON.stringify(["app-server-quota-account", config.url, accountId]),
    {
      key: config.token,
    }
  );
}

export class CodexAppServerQuotaError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    public usage?: ReturnType<typeof normalizeUsage>
  ) {
    super(message);
    this.name = "CodexAppServerQuotaError";
  }
}

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

function unavailable() {
  return new CodexAppServerQuotaError(
    502,
    "codex_app_server_quota_unavailable",
    "Codex App Server could not complete the quota request. Check that the server is running and signed in."
  );
}

async function quotaRpc(
  client: CodexAppServerClient,
  method: string,
  params: JsonRecord,
  timeoutMs?: number
) {
  try {
    return asRecord(await client.request(method, params, timeoutMs));
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("-32601:")) {
      throw new CodexAppServerQuotaError(
        501,
        "codex_app_server_method_unavailable",
        "This Codex App Server version does not support the requested account operation."
      );
    }
    throw unavailable();
  }
}

async function readQuotaSnapshot(client: CodexAppServerClient) {
  const fetchedAt = new Date().toISOString();
  const snapshot = await quotaRpc(client, READ_LIMITS, {});
  if (Object.keys(asRecord(snapshot.rateLimits)).length === 0) throw unavailable();
  return { snapshot, fetchedAt };
}

async function withQuotaClient<T>(
  providerSpecificData: unknown,
  operation: (client: CodexAppServerClient, config: CodexAppServerConfig) => Promise<T>
): Promise<T> {
  const config = resolveAppServerConfig(asRecord(providerSpecificData));
  if (!config) {
    throw new CodexAppServerQuotaError(
      400,
      "codex_app_server_config_required",
      "Configure the Codex App Server URL and capability token to check quota."
    );
  }
  const { getCodexAppServerWebsocketTransport } = await import("../../executors/codex.ts");
  const client = new CodexAppServerClient({
    websocketFn: getCodexAppServerWebsocketTransport(),
    defaultTimeoutMs: TIMEOUT_MS,
  });
  let timer: ReturnType<typeof setTimeout> | undefined;
  let timedOut = false;
  const deadline = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      timedOut = true;
      reject(unavailable());
    }, TIMEOUT_MS);
  });
  const connect = client.connect(config.url, config.token).then(() => {
    if (timedOut) client.close();
  });
  try {
    await Promise.race([connect, deadline]);
    clearTimeout(timer);
    await client.request("initialize", {
      clientInfo: { name: "omniroute-codex-app-server", title: null, version: "1.0" },
      capabilities: null,
    });
    client.notify("initialized", undefined);
    return await operation(client, config);
  } catch (error) {
    throw error instanceof CodexAppServerQuotaError ? error : unavailable();
  } finally {
    clearTimeout(timer);
    if (!timedOut) client.close();
  }
}

function quotaWindow(value: unknown) {
  if (!value) return null;
  const { usedPercent, windowDurationMins, resetsAt } = asRecord(value);
  return {
    usedPercent,
    limitWindowSeconds: typeof windowDurationMins === "number" ? windowDurationMins * 60 : null,
    resetAt: resetsAt,
  };
}

function normalizedLimit(value: JsonRecord) {
  return {
    primaryWindow: quotaWindow(value.primary),
    secondaryWindow: quotaWindow(value.secondary),
  };
}

function resetCreditCount(summary: JsonRecord): number | undefined {
  const count = summary.availableCount;
  return typeof count === "number" && Number.isSafeInteger(count) && count >= 0 ? count : undefined;
}

function normalizeUsage(
  { snapshot, fetchedAt }: Awaited<ReturnType<typeof readQuotaSnapshot>>,
  config: CodexAppServerConfig
) {
  const buckets = asRecord(snapshot.rateLimitsByLimitId);
  const mainLimit = asRecord(buckets.codex ?? snapshot.rateLimits);
  const additionalRateLimits = Object.entries(buckets)
    .filter(([id]) => id !== "codex")
    .map(([id, value]) => {
      const limit = asRecord(value);
      return { limitId: id, limitName: limit.limitName, rateLimit: normalizedLimit(limit) };
    });
  const usage = {
    plan: typeof mainLimit.planType === "string" ? mainLimit.planType : null,
    fetchedAt,
    ordinaryUsageAllowed:
      typeof snapshot.ordinaryUsageAllowed === "boolean" ? snapshot.ordinaryUsageAllowed : null,
    resetCreditRedemptionAvailable: eligibleCredits(snapshot).length > 0,
    ...buildCodexUsageQuotas({
      rateLimit: normalizedLimit(mainLimit),
      additionalRateLimits,
      credits: mainLimit.credits,
      rateLimitResetCredits: {
        availableCount: resetCreditCount(asRecord(snapshot.rateLimitResetCredits)),
      },
      rateLimitReachedType: mainLimit.rateLimitReachedType,
    }),
  };
  const key = quotaAccountKey(config, snapshot.accountId);
  if (key) quotaAccountKeys.set(usage, key);
  return usage;
}

function timestamp(value: unknown): string | null {
  if (typeof value !== "number") return null;
  const date = new Date(value * 1_000);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function eligibleCredits(snapshot: JsonRecord) {
  const { accountId } = snapshot;
  const summary = asRecord(snapshot.rateLimitResetCredits);
  if (typeof accountId !== "string" || !accountId || !Array.isArray(summary.credits)) return [];
  return summary.credits.flatMap((item) => {
    const credit = asRecord(item);
    if (
      typeof credit.id !== "string" ||
      !credit.id ||
      credit.status !== "available" ||
      credit.resetType !== "codexRateLimits"
    )
      return [];
    const expiresAt = timestamp(credit.expiresAt);
    if (credit.expiresAt !== null && (!expiresAt || Date.parse(expiresAt) <= Date.now())) return [];
    return [
      {
        id: credit.id,
        expiresAt,
        grantedAt: timestamp(credit.grantedAt),
        title: typeof credit.title === "string" ? credit.title : undefined,
        description: typeof credit.description === "string" ? credit.description : undefined,
      },
    ];
  });
}

function selectionToken(
  config: CodexAppServerConfig,
  connectionId: string,
  accountId: unknown,
  creditId: string
) {
  return opaqueTokenFingerprint(JSON.stringify([connectionId, config.url, accountId, creditId]), {
    key: config.token,
  });
}

export async function getCodexAppServerUsage(providerSpecificData: unknown) {
  try {
    return await withQuotaClient(providerSpecificData, async (client, config) =>
      normalizeUsage(await readQuotaSnapshot(client), config)
    );
  } catch (error) {
    return {
      message: error instanceof CodexAppServerQuotaError ? error.message : unavailable().message,
    };
  }
}

export async function listCodexAppServerResetCredits(
  connectionId: string,
  providerSpecificData: unknown
) {
  return withQuotaClient(providerSpecificData, async (client, config) => {
    const { snapshot } = await readQuotaSnapshot(client);
    if (snapshot.rateLimitResetCredits === undefined) {
      throw new CodexAppServerQuotaError(
        501,
        "codex_app_server_method_unavailable",
        "This Codex App Server version does not report reset-credit details."
      );
    }
    const credits = eligibleCredits(snapshot);
    return {
      availableCount: resetCreditCount(asRecord(snapshot.rateLimitResetCredits)) ?? credits.length,
      credits: credits.map(({ id, ...credit }) => ({
        ...credit,
        selectionToken: selectionToken(config, connectionId, snapshot.accountId, id),
      })),
    };
  });
}

function consumeOutcome(result: JsonRecord) {
  const { outcome } = result;
  if (outcome === "reset" || outcome === "alreadyRedeemed") return outcome;
  if (outcome === "noCredit") {
    throw new CodexAppServerQuotaError(409, "no_credit", "No Codex reset credits are available.");
  }
  if (outcome === "nothingToReset") {
    throw new CodexAppServerQuotaError(
      409,
      "nothing_to_reset",
      "Codex has no usage limit to reset."
    );
  }
  throw unavailable();
}

async function refreshMatchingUsage(
  client: CodexAppServerClient,
  config: CodexAppServerConfig,
  accountId: unknown
) {
  try {
    const refreshed = await readQuotaSnapshot(client);
    if (refreshed.snapshot.accountId === accountId) return normalizeUsage(refreshed, config);
  } catch (error) {
    if (!(error instanceof CodexAppServerQuotaError)) throw error;
  }
  return undefined;
}

async function redeemSelectedCredit(
  client: CodexAppServerClient,
  config: CodexAppServerConfig,
  accountId: unknown,
  creditId: string,
  idempotencyKey: string
) {
  try {
    return consumeOutcome(
      await quotaRpc(client, CONSUME_CREDIT, { creditId, idempotencyKey }, CONSUME_TIMEOUT_MS)
    );
  } catch (error) {
    if (
      !(error instanceof CodexAppServerQuotaError) ||
      error.code !== "codex_app_server_quota_unavailable"
    ) {
      throw error;
    }
    // The daemon may already have committed the reset. Refresh without sending another consume.
    const usage = await refreshMatchingUsage(client, config, accountId);
    throw new CodexAppServerQuotaError(
      502,
      "codex_app_server_reset_unconfirmed",
      "Codex App Server did not confirm the reset. Check current usage before trying again.",
      usage
    );
  }
}

export async function consumeCodexAppServerResetCredit(
  connectionId: string,
  providerSpecificData: unknown,
  idempotencyKey: string,
  creditId?: string
) {
  return withQuotaClient(providerSpecificData, async (client, config) => {
    const observation = await readQuotaSnapshot(client);
    const { snapshot } = observation;
    const selected = eligibleCredits(snapshot).find(
      (credit) => selectionToken(config, connectionId, snapshot.accountId, credit.id) === creditId
    );
    const accountKey = quotaAccountKey(config, snapshot.accountId);
    if (!selected || !accountKey) {
      throw new CodexAppServerQuotaError(
        409,
        "selected_credit_unavailable",
        "The selected Codex reset credit is no longer available for this account.",
        normalizeUsage(observation, config)
      );
    }
    const outcome = await redeemSelectedCredit(
      client,
      config,
      snapshot.accountId,
      selected.id,
      idempotencyKey
    );
    const confirmedAt = new Date().toISOString();
    const usage = await refreshMatchingUsage(client, config, snapshot.accountId);
    return { outcome, usage, confirmedAt, accountKey, selectionObservedAt: observation.fetchedAt };
  });
}
