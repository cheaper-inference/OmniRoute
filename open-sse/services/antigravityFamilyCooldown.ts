/**
 * Persist Antigravity/agy quota cooldowns per model family (gemini, claude, argon)
 * on the connection row, without cooling the whole account.
 */
import { lockModel } from "./accountFallback.ts";
import {
  type AntigravityQuotaFamily,
  isAntigravityQuotaProvider,
} from "./antigravityQuotaFamily.ts";
import {
  getAntigravityFamilyCooldownUntil,
  persistAntigravityFamilyCooldown,
  persistAntigravityFamilyCooldownIfQuota,
} from "./antigravityFamilyPsd.ts";

// PSD deadline persistence lives in ./antigravityFamilyPsd.ts so
// accountFallback can persist without importing this lock-installing module.
// Re-exported here so existing importers keep working.
export {
  clearAntigravityFamilyCooldown,
  getAntigravityFamilyCooldownUntil,
  persistAntigravityFamilyCooldown,
  persistAntigravityFamilyCooldownIfQuota,
} from "./antigravityFamilyPsd.ts";

type JsonRecord = Record<string, unknown>;

/**
 * Every provider spelling one Antigravity family lock is installed under. A connection
 * answers to one of them, but the family lock has to exist for both: a request routed
 * through the other spelling must see the same parked family. Any reader that clears or
 * refreshes a family lock has to touch the whole list, or half the lock survives.
 */
export const ANTIGRAVITY_LOCK_PROVIDERS = ["agy", "antigravity"] as const;

function dummyModelForFamily(family: Exclude<AntigravityQuotaFamily, "other">): string {
  return `${family}-family-lock`;
}

function lockAntigravityFamilyModel(
  connectionId: string,
  model: string,
  reason: string,
  cooldownMs: number
): void {
  for (const provider of ANTIGRAVITY_LOCK_PROVIDERS) {
    lockModel(provider, connectionId, model, reason, cooldownMs);
  }
}

export async function persistAntigravityPreflightFamilyLock(params: {
  provider: string;
  connectionId: string;
  model: string;
  unavailableUntil: string;
}): Promise<void> {
  const cooldownMs = Math.max(0, Date.parse(params.unavailableUntil) - Date.now());
  lockAntigravityFamilyModel(params.connectionId, params.model, "quota_exhausted", cooldownMs);
  await persistAntigravityFamilyCooldown({
    connectionId: params.connectionId,
    model: params.model,
    rateLimitedUntil: params.unavailableUntil,
    source: "quota_preflight",
  });
}

export function rehydrateAntigravityFamilyLocks(
  provider: string,
  connectionId: string,
  providerSpecificData: JsonRecord | null | undefined
): void {
  if (!isAntigravityQuotaProvider(provider)) return;
  const now = Date.now();
  for (const family of ["gemini", "claude", "argon"] as const) {
    const untilMs = getAntigravityFamilyCooldownUntil(providerSpecificData, family, now);
    if (untilMs === null) continue;
    const model = dummyModelForFamily(family);
    const remainingMs = untilMs - now;
    lockAntigravityFamilyModel(connectionId, model, "quota_exhausted", remainingMs);
  }
}

export function rehydrateAntigravityFamilyLocksForConnections(
  provider: string,
  connections: Array<{ id: string; providerSpecificData?: unknown }>
): void {
  if (!isAntigravityQuotaProvider(provider)) return;
  for (const conn of connections) {
    rehydrateAntigravityFamilyLocks(
      provider,
      conn.id,
      conn.providerSpecificData as JsonRecord | null | undefined
    );
  }
}

/** Family lock for executor quota exhaustion. Returns false when model is absent. */
export function markAntigravityModelQuotaExhausted(
  connectionId: string,
  retryAfterMs: number,
  model?: string | null
): boolean {
  if (!model) return false;
  lockAntigravityFamilyModel(connectionId, model, "quota_exhausted", retryAfterMs);
  persistAntigravityFamilyCooldownIfQuota({
    provider: "agy",
    connectionId,
    model,
    cooldownMs: retryAfterMs,
    reason: "quota_exhausted",
  });
  return true;
}
