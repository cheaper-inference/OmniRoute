import { getCachedProviderConnections } from "@/lib/db/readCache";
import {
  isAccountUnavailable,
  isModelLocked,
} from "@omniroute/open-sse/services/accountFallback.ts";
import { getActiveAntigravityVerificationCooldown } from "@omniroute/open-sse/services/antigravityVerification.ts";
import { isModelExcludedByConnection } from "@/domain/connectionModelRules";
import { isQuotaExhaustedForRequest } from "@/domain/quotaCache";
import { isTerminalConnectionStatus } from "@/lib/providerAvailability";
import { evaluateQuotaLimitPolicy } from "@/sse/services/quotaLimitPolicy";
import { isAntigravityCapacityAccountFailoverEnabled } from "@/shared/utils/featureFlags";

type ConnectionRow = {
  id?: unknown;
  rateLimitedUntil?: string | null;
  testStatus?: string | null;
  providerSpecificData?: unknown;
};

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

/**
 * The checks credential selection (getProviderCredentials in src/sse/services/auth.ts) applies
 * to an Antigravity account for this model: an account it would skip is no failover target.
 */
function isSelectableSibling(id: string, row: ConnectionRow, model: string): boolean {
  // Credential selection never picks an expired/banned/credits-exhausted account.
  if (isTerminalConnectionStatus({ testStatus: row.testStatus ?? null })) return false;
  if (isAccountUnavailable(row.rateLimitedUntil)) return false;
  if (isModelLocked("antigravity", id, model)) return false;
  const providerSpecificData = asRecord(row.providerSpecificData);
  if (isModelExcludedByConnection(model, providerSpecificData)) return false;
  if (getActiveAntigravityVerificationCooldown({ provider: "antigravity", providerSpecificData }))
    return false;
  if (evaluateQuotaLimitPolicy("antigravity", { id, providerSpecificData }, model).blocked)
    return false;
  return !isQuotaExhaustedForRequest(id, "antigravity", model, providerSpecificData);
}

export type AntigravityFailoverInput = {
  provider: string;
  model: string;
  /** The account this attempt is about to use. */
  connectionId: string | null | undefined;
  /** Accounts this request already tried. */
  excludedConnectionIds: Iterable<string>;
  /** API-key scope: only these accounts may serve the request (empty/null = all). */
  allowedConnections?: string[] | null;
  /** The request is held to one account (forced connection, session owner or managed lease). */
  pinned: boolean;
};

/**
 * Called by chat.ts before each Antigravity attempt: when another account could take this
 * request, a 503 (no Google capacity for the model on this account) goes straight to that
 * account instead of waiting.
 *
 * True when another Antigravity account could take this request right now. The executor
 * then returns a 503 (Google has no capacity for the model on this account) immediately,
 * so chat.ts moves to that account instead of waiting out Google's retry delay. False
 * keeps today's wait-and-retry, so the last usable account still rides out a Google-wide
 * capacity shortage. Always false while ANTIGRAVITY_CAPACITY_ACCOUNT_FAILOVER_ENABLED is off.
 */
export async function hasAlternateAntigravityAccount(
  input: AntigravityFailoverInput
): Promise<boolean> {
  if (input.provider !== "antigravity" || input.pinned || !input.connectionId) return false;
  // Off by default (ANTIGRAVITY_CAPACITY_ACCOUNT_FAILOVER_ENABLED): no account lookup at all.
  if (!isAntigravityCapacityAccountFailoverEnabled()) return false;
  const excluded = new Set(input.excludedConnectionIds);
  const allowed =
    input.allowedConnections && input.allowedConnections.length > 0
      ? new Set(input.allowedConnections)
      : null;
  let rows: unknown[];
  try {
    rows = await getCachedProviderConnections({ provider: "antigravity", isActive: true });
  } catch {
    return false;
  }
  return rows.some((raw) => {
    const row = raw as ConnectionRow;
    const id = typeof row.id === "string" ? row.id : "";
    if (!id || id === input.connectionId || excluded.has(id)) return false;
    if (allowed && !allowed.has(id)) return false;
    return isSelectableSibling(id, row, input.model);
  });
}

/** True when an upstream error body (parsed JSON or text) names MODEL_CAPACITY_EXHAUSTED. */
function namesCapacityExhausted(body: unknown): boolean {
  if (typeof body === "string") return body.includes("MODEL_CAPACITY_EXHAUSTED");
  if (!body || typeof body !== "object") return false;
  try {
    return JSON.stringify(body).includes('"MODEL_CAPACITY_EXHAUSTED"');
  } catch {
    return false;
  }
}

/**
 * True when the executor handed this 503 back so another account takes it: a failover was
 * available and the upstream body names MODEL_CAPACITY_EXHAUSTED. chat.ts then skips its
 * same-account transport retry; any other 503 keeps it, as without a failover.
 */
export function isCapacityFailover503(
  accountFailoverAvailable: boolean,
  result: { status?: unknown; upstreamErrorBody?: unknown }
): boolean {
  if (!accountFailoverAvailable || Number(result.status) !== 503) return false;
  return namesCapacityExhausted(result.upstreamErrorBody);
}
