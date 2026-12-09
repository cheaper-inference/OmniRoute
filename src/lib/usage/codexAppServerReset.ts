import { getProviderConnectionById, clearConnectionErrorIfUnchanged } from "@/lib/db/providers";
import {
  clearCodexAccountCooldown,
  releaseRecoveredAccountGate,
} from "@/lib/db/providers/codexAccountRecovery";
import {
  APP_SERVER_RESET_CACHE_SOURCE,
  markAppServerResetCreditPending,
  setProviderLimitsCache,
  type ProviderLimitsCacheEntry,
} from "@/lib/db/providerLimits";
import {
  captureCodexConnectionFence,
  runWithCodexConnectionFence,
  type CodexConnectionFence,
} from "@/lib/db/codexConnectionFences";
import { RateLimitReason } from "@omniroute/open-sse/config/constants.ts";
import {
  clearObservedQuotaFamilyLock,
  getAllModelLockouts,
  type ModelLockoutInfo,
} from "@omniroute/open-sse/services/accountFallback.ts";
import { codexAppServerQuotaBinding } from "@omniroute/open-sse/executors/codex/appServerTransport.ts";
import { PROVIDER_ERROR_TYPES } from "@omniroute/open-sse/services/errorClassifier.ts";
import {
  CodexAppServerQuotaError,
  consumeCodexAppServerResetCredit,
  getCodexAppServerUsageAccountKey,
} from "@omniroute/open-sse/services/usage/codexAppServer.ts";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";
import { toProviderLimitsCacheEntry } from "./providerLimitsCache";

type Connection = NonNullable<Awaited<ReturnType<typeof getProviderConnectionById>>>;
type Usage = NonNullable<CodexAppServerQuotaError["usage"]>;
type ResetEvidence = {
  connection: Connection;
  connectionId: string;
  binding?: string;
  fence: CodexConnectionFence | null;
  ordinaryLock: ModelLockoutInfo | undefined;
};

const TERMINAL_STATUSES = new Set(["banned", "expired", "deactivated", "credits_exhausted"]);
// Default off (#22278): a confirmed reset only clears the local cooldown when the operator opts in.
const RESET_RELEASES_COOLDOWN_FLAG = "CODEX_APP_SERVER_RESET_RELEASES_COOLDOWN";

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function text(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

function captureResetEvidence(connection: Connection, connectionId: string): ResetEvidence {
  const legacy = connection.provider === "codex";
  return {
    connection,
    connectionId,
    binding: codexAppServerQuotaBinding(connection),
    fence: legacy ? captureCodexConnectionFence(connection, connectionId) : null,
    ordinaryLock: legacy
      ? getAllModelLockouts().find(
          (lock) =>
            lock.provider === "codex" &&
            lock.connectionId === connectionId &&
            lock.scope === "quota_family" &&
            lock.model === "codex" &&
            lock.reason === RateLimitReason.QUOTA_EXHAUSTED
        )
      : undefined,
  };
}

function ordinaryCooldown(connection: Connection) {
  const data = record(connection.providerSpecificData);
  return {
    until: text(record(data.codexScopeRateLimitedUntil).codex),
    source: record(data.codexScopeRateLimitSource).codex,
  };
}

async function recoverLegacyScope(current: Connection, evidence: ResetEvidence) {
  const before = ordinaryCooldown(evidence.connection);
  const now = ordinaryCooldown(current);
  const knownQuota = before.source === "quota_reset" || evidence.ordinaryLock !== undefined;
  if (!knownQuota || before.until !== now.until || before.source !== now.source) return;
  if (!evidence.fence || (!before.until && !evidence.ordinaryLock)) return;

  await runWithCodexConnectionFence(
    evidence.fence,
    async () => {
      const cleared = await clearCodexAccountCooldown(evidence.connectionId, "codex", {
        testStatus: evidence.connection.testStatus,
        until: before.until,
        source: before.source,
      });
      if (cleared && evidence.ordinaryLock) clearObservedQuotaFamilyLock(evidence.ordinaryLock);
    },
    true
  );
}

async function recoverParentCooldown(current: Connection, evidence: ResetEvidence) {
  const before = evidence.connection;
  if (
    Number(before.errorCode) !== 429 ||
    before.lastErrorType !== PROVIDER_ERROR_TYPES.QUOTA_EXHAUSTED
  )
    return;
  if (!before.rateLimitedUntil || current.lastErrorType !== before.lastErrorType) return;

  const cleared = await runWithCodexConnectionFence(
    evidence.fence,
    () =>
      clearConnectionErrorIfUnchanged(
        evidence.connectionId,
        {
          testStatus: text(before.testStatus),
          lastErrorAt: text(before.lastErrorAt),
          rateLimitedUntil: text(before.rateLimitedUntil),
        },
        { preserveCodexScopes: true }
      ),
    true
  );
  if (cleared) {
    releaseRecoveredAccountGate({
      id: evidence.connectionId,
      provider: String(current.provider),
      providerSpecificData: record(current.providerSpecificData),
    });
  }
}

async function readMatchingConnection(evidence: ResetEvidence) {
  if (!evidence.binding) return null;
  const connection = await getProviderConnectionById(evidence.connectionId);
  return codexAppServerQuotaBinding(connection) === evidence.binding ? connection : null;
}

async function recoverObservedCooldown(current: Connection, evidence: ResetEvidence) {
  if (current.isActive === false || TERMINAL_STATUSES.has(String(current.testStatus).toLowerCase()))
    return;
  if (current.provider === "codex") await recoverLegacyScope(current, evidence);
  await recoverParentCooldown(current, evidence);
}

type ResetResult = Awaited<ReturnType<typeof consumeCodexAppServerResetCredit>>;

function persistPendingReset(
  evidence: ResetEvidence,
  result: ResetResult,
  partialReading?: ProviderLimitsCacheEntry
) {
  if (!evidence.binding) return null;
  const identity = { daemonBinding: evidence.binding, accountKey: result.accountKey };
  return runWithCodexConnectionFence(evidence.fence, () =>
    markAppServerResetCreditPending(
      evidence.connectionId,
      identity,
      result.selectionObservedAt,
      result.confirmedAt,
      partialReading
    )
  );
}

function storeMatchedUsage(evidence: ResetEvidence, usage: Usage, reset?: ResetResult) {
  const entry = toProviderLimitsCacheEntry(usage, APP_SERVER_RESET_CACHE_SOURCE, usage.fetchedAt);
  if (reset && entry.bankedResetCredits === undefined) {
    return persistPendingReset(evidence, reset, entry);
  }
  return runWithCodexConnectionFence(evidence.fence, () =>
    setProviderLimitsCache(
      evidence.connectionId,
      entry,
      evidence.binding,
      getCodexAppServerUsageAccountKey(usage)
    )
  );
}

async function applyMatchedUsage(evidence: ResetEvidence, usage: Usage, reset?: ResetResult) {
  let published: ProviderLimitsCacheEntry | null = null;
  try {
    const current = await readMatchingConnection(evidence);
    if (!current) return null;
    published = storeMatchedUsage(evidence, usage, reset);
    if (
      reset?.outcome === "reset" &&
      usage.ordinaryUsageAllowed === true &&
      published?.fetchedAt === usage.fetchedAt &&
      isFeatureFlagEnabled(RESET_RELEASES_COOLDOWN_FLAG)
    ) {
      await recoverObservedCooldown(current, evidence);
    }
  } catch {
    // Keep the provider's committed outcome even if local updates could not complete.
    console.warn("[Codex App Server] Could not update local state after checking the reset.");
  }
  return published;
}

async function handleAppServerResetError(evidence: ResetEvidence, error: unknown): Promise<never> {
  if (!(error instanceof CodexAppServerQuotaError) || !error.usage) throw error;
  const sameConnection =
    error.code === "codex_app_server_reset_unconfirmed"
      ? await applyMatchedUsage(evidence, error.usage)
      : await readMatchingConnection(evidence);
  throw sameConnection
    ? error
    : new CodexAppServerQuotaError(error.status, error.code, error.message);
}

function publishPendingReset(evidence: ResetEvidence, result: ResetResult) {
  const fallback = {
    outcome: result.outcome,
    refreshPending: true,
    appServerCacheFloorAt: result.confirmedAt,
  };
  try {
    const usage = persistPendingReset(evidence, result);
    return usage ? { ...fallback, usage, appServerCacheFloorAt: usage.fetchedAt } : fallback;
  } catch {
    console.warn("[Codex App Server] Could not update local state after checking the reset.");
    return fallback;
  }
}

export async function redeemCodexAppServerResetCredit(
  connection: Connection,
  connectionId: string,
  idempotencyKey: string,
  creditId?: string
) {
  const evidence = captureResetEvidence(connection, connectionId);
  try {
    const result = await consumeCodexAppServerResetCredit(
      connectionId,
      connection.providerSpecificData,
      idempotencyKey,
      creditId
    );
    const { outcome, usage } = result;
    if (!usage) return publishPendingReset(evidence, result);
    const stored = await applyMatchedUsage(evidence, usage, result);
    if (!stored) return publishPendingReset(evidence, result);
    return {
      outcome,
      usage:
        stored.fetchedAt === usage.fetchedAt && !stored.resetCreditRedemptionPending
          ? usage
          : stored,
      appServerCacheFloorAt: stored.fetchedAt,
      ...(stored.resetCreditRedemptionPending ? { refreshPending: true } : {}),
    };
  } catch (error) {
    return handleAppServerResetError(evidence, error);
  }
}
