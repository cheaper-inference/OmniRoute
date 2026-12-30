/** Decides when a credential rejection means the whole account pool is out of quota (#23157). */
import type { ProviderConnectionView } from "@/lib/db/providers/lazyConnectionView";
import { isQuotaExhaustedForRequest } from "@/domain/quotaCache";
import { isCodexTextQuotaPreflightCooldown } from "@omniroute/open-sse/services/codexAccount/index.ts";
import { isTransportCooldownErrorCode } from "./sameAccountTransportRetry";

/** Filter statuses that keep a usable account waiting; the others exclude it or make it ineligible. */
const HELD_ACCOUNT_STATUSES = new Set([
  "rateLimited",
  "codexScopeLimited",
  "modelLocked",
  "verificationRequired",
  "peakHourProtected",
]);

/** A cooldown is a quota one when the quota preflight set it or the cached quota is used up. */
function isQuotaCooldown(
  connection: ProviderConnectionView,
  status: string,
  provider: string,
  requestedModel?: string | null
): boolean {
  if (status === "codexScopeLimited") {
    if (isCodexTextQuotaPreflightCooldown(connection, requestedModel)) return true;
  } else if (status !== "rateLimited" || isTransportCooldownErrorCode(connection.errorCode)) {
    return false;
  } else if (
    connection.lastErrorSource === "quota_preflight" &&
    connection.lastErrorType === "quota_exhausted"
  ) {
    return true;
  }
  return isQuotaExhaustedForRequest(
    connection.id,
    provider,
    requestedModel,
    connection.providerSpecificData
  );
}

export function hasNonQuotaCooldownSibling(
  connections: ProviderConnectionView[],
  connectionFilterStatus: Map<string, string>,
  provider: string,
  requestedModel?: string | null
): boolean {
  return connections.some((c) => {
    const status = connectionFilterStatus.get(c.id) ?? "";
    return (
      HELD_ACCOUNT_STATUSES.has(status) && !isQuotaCooldown(c, status, provider, requestedModel)
    );
  });
}

/** Non-enumerable so direct selection's enumerable rejection shape stays unchanged (#20407). */
export function withQuotaExhaustedMark<T extends object>(result: T): T {
  return Object.defineProperty(result, "quotaExhausted", { value: true });
}

/** Mark an all-accounts-waiting rejection when quota cooldowns are the only thing they wait for. */
export function markPoolWaitingOnQuota<T extends { rejectReasons: Record<string, number> }>(
  result: T,
  ...pool: Parameters<typeof hasNonQuotaCooldownSibling>
): T {
  return hasHeldAccounts(result) && !hasNonQuotaCooldownSibling(...pool)
    ? withQuotaExhaustedMark(result)
    : result;
}

function hasHeldAccounts(result: { rejectReasons: Record<string, number> }): boolean {
  return Object.keys(result.rejectReasons).some((status) => HELD_ACCOUNT_STATUSES.has(status));
}

/**
 * After the live preflight refused accounts, is the rest of the pool out of quota too? Either the
 * selection marked it, or nothing but excluded and ineligible accounts is left. A plain 429 proves
 * nothing: an ordinary cooldown answers with it as well.
 */
export function isRestOfPoolOutOfQuota(rejection: object): boolean {
  if ("quotaExhausted" in rejection) return rejection.quotaExhausted === true;
  return (
    "rejectReasons" in rejection &&
    !hasHeldAccounts(rejection as { rejectReasons: Record<string, number> })
  );
}
