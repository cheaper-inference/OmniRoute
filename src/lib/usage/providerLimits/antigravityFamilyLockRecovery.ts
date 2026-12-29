import { getProviderConnectionById, mergeConnectionProviderSpecificData } from "@/lib/db/providers";
import { releaseRecoveredAccountGate } from "@/lib/db/providers/codexAccountRecovery";
import { readQuotaPreflightPolicySync } from "@/lib/db/settings/quotaPreflightPolicyRead";
import {
  resolveMinRemainingPercent,
  shouldApplyQuotaCutoff,
  type QuotaPreflightPolicy,
} from "@/sse/services/quotaPreflightPolicy";
import {
  clearModelLock,
  cooldownUntilMs,
  getAllModelLockouts,
} from "@omniroute/open-sse/services/accountFallback.ts";
import { getAntigravityQuotaFamily } from "@omniroute/open-sse/services/antigravityQuotaFamily.ts";
import { RateLimitReason } from "@omniroute/open-sse/config/constants.ts";
import { isRecord } from "./quotaNormalize";
import { invalidatePreflightQuotaCacheOnRecovery } from "./quotaPreflightRecovery";
import type { ProviderConnectionLike } from "./credentialRefresh";

type JsonRecord = Record<string, unknown>;
type AntigravityLockFamily = "gemini" | "claude" | "argon";
type FamilyReadings = {
  windows: Record<
    AntigravityLockFamily,
    Array<{ key: string; remaining: number; unlimited: boolean }>
  >;
  hasUnreported: Record<AntigravityLockFamily, boolean>;
};

const ANTIGRAVITY_LOCK_FAMILIES: readonly AntigravityLockFamily[] = ["gemini", "claude", "argon"];
const FAMILY_SOURCE_PSD_KEY = "antigravityFamilyRateLimitSource";

function quotaGroupFamily(groupId: unknown): AntigravityLockFamily | "other" {
  if (groupId === "gemini") return "gemini";
  if (groupId === "claude_gpt") return "claude";
  if (groupId === "gemini_4_argon") return "argon";
  return "other";
}

function recordAntigravityFamilyQuota(
  collected: FamilyReadings,
  family: AntigravityLockFamily | "other",
  windowKey: string,
  entry: unknown
): void {
  if (family === "other" || !isRecord(entry)) return;
  if (entry.unlimited === true) {
    collected.windows[family].push({ key: windowKey, remaining: 100, unlimited: true });
    return;
  }
  if (entry.fractionReported === false) {
    collected.hasUnreported[family] = true;
    return;
  }
  const pct =
    typeof entry.remainingPercentage === "number"
      ? entry.remainingPercentage
      : typeof entry.remaining === "number"
        ? entry.remaining
        : null;
  if (pct !== null && Number.isFinite(pct)) {
    collected.windows[family].push({ key: windowKey, remaining: pct, unlimited: false });
  } else {
    collected.hasUnreported[family] = true;
  }
}

function recordQuotasMap(collected: FamilyReadings, quotas: unknown): void {
  if (!isRecord(quotas)) return;
  for (const [key, entry] of Object.entries(quotas)) {
    if (key === "credits" || key === "models") continue;
    recordAntigravityFamilyQuota(collected, getAntigravityQuotaFamily(key), key, entry);
  }
}

function recordQuotaGroupWindows(collected: FamilyReadings, group: unknown): void {
  if (!isRecord(group) || !isRecord(group.windows)) return;
  const family = quotaGroupFamily(group.id);
  if (family === "other") return;
  const prefix = typeof group.id === "string" && group.id.trim() ? `${group.id.trim()}_` : "";
  for (const [windowName, win] of Object.entries(group.windows)) {
    const key = prefix && !windowName.startsWith(prefix) ? `${prefix}${windowName}` : windowName;
    recordAntigravityFamilyQuota(collected, family, key, win);
  }
}

function isFamilyRecovered(
  connection: ProviderConnectionLike,
  readings: readonly { key: string; remaining: number; unlimited: boolean }[],
  hasUnreported: boolean,
  isPreflightLock: boolean,
  policy: QuotaPreflightPolicy | null
): boolean {
  if (readings.length === 0 || (isPreflightLock && (hasUnreported || !policy))) return false;
  const cutoffEnabled =
    policy !== null && shouldApplyQuotaCutoff(connection.provider, connection, policy);
  return readings.every((r) => {
    if (r.unlimited) return true;
    const resolved =
      cutoffEnabled && policy
        ? resolveMinRemainingPercent(connection.provider, connection, policy, r.key)
        : isPreflightLock
          ? 0
          : 2;
    return r.remaining > (isPreflightLock ? resolved : Math.max(2, resolved)) + 1e-9;
  });
}

function collectRecoveredAntigravityFamilies(
  connection: ProviderConnectionLike,
  usage: JsonRecord,
  observedSources: JsonRecord | null,
  policy: QuotaPreflightPolicy | null
): AntigravityLockFamily[] {
  const collected: FamilyReadings = {
    windows: { gemini: [], claude: [], argon: [] },
    hasUnreported: { gemini: false, claude: false, argon: false },
  };
  recordQuotasMap(collected, usage.quotas);
  if (Array.isArray(usage.quotaGroups)) {
    for (const group of usage.quotaGroups) recordQuotaGroupWindows(collected, group);
  }
  return ANTIGRAVITY_LOCK_FAMILIES.filter((fam) =>
    isFamilyRecovered(
      connection,
      collected.windows[fam],
      collected.hasUnreported[fam],
      observedSources?.[fam] === "quota_preflight",
      policy
    )
  );
}

type ObservedInMemoryLockVersion = {
  lockedAt: string;
  until: number;
  failureCount: number;
};

export type ObservedAntigravityLocks = {
  persisted: JsonRecord | null;
  persistedSources: JsonRecord | null;
  inMemory: Map<string, ObservedInMemoryLockVersion>;
};

function isAntigravityProvider(provider: string | null | undefined): boolean {
  return provider === "antigravity" || provider === "agy";
}

function lockIdentityKey(lockout: { provider: string; scope: string; model: string }): string {
  return `${lockout.provider}\0${lockout.scope}\0${lockout.model}`;
}

function capturePersistedFamilyMap(
  connection: ProviderConnectionLike,
  key: string
): JsonRecord | null {
  const psd = isRecord(connection.providerSpecificData) ? connection.providerSpecificData : null;
  return psd && isRecord(psd[key]) ? { ...psd[key] } : null;
}

function captureObservedInMemoryAntigravityLocks(
  connectionId: string
): Map<string, ObservedInMemoryLockVersion> {
  const observed = new Map<string, ObservedInMemoryLockVersion>();
  for (const lockout of getAllModelLockouts()) {
    if (
      lockout.connectionId !== connectionId ||
      !isAntigravityProvider(lockout.provider) ||
      lockout.reason !== RateLimitReason.QUOTA_EXHAUSTED
    ) {
      continue;
    }
    observed.set(lockIdentityKey(lockout), {
      lockedAt: lockout.lockedAt,
      until: lockout.until,
      failureCount: lockout.failureCount,
    });
  }
  return observed;
}

export function captureObservedAntigravityLocks(
  connection: ProviderConnectionLike
): ObservedAntigravityLocks | null {
  if (!isAntigravityProvider(connection.provider)) return null;
  return {
    persisted: capturePersistedFamilyMap(connection, "antigravityFamilyRateLimitedUntil"),
    persistedSources: capturePersistedFamilyMap(connection, FAMILY_SOURCE_PSD_KEY),
    inMemory: captureObservedInMemoryAntigravityLocks(connection.id),
  };
}

function computeNextAntigravityFamilyLocks(
  currentLocks: JsonRecord,
  currentSources: JsonRecord | null,
  recoveredFamilies: AntigravityLockFamily[],
  observedLocks: JsonRecord,
  observedSources: JsonRecord | null
): {
  nextLocks: JsonRecord;
  nextSources: JsonRecord | null;
  changed: boolean;
  clearedPreflight: boolean;
} {
  const nextLocks: JsonRecord = { ...currentLocks };
  const nextSources: JsonRecord | null = currentSources ? { ...currentSources } : null;
  let changed = false;
  let clearedPreflight = false;
  for (const fam of recoveredFamilies) {
    if (!Object.hasOwn(observedLocks, fam) || !Object.hasOwn(nextLocks, fam)) continue;
    if (nextLocks[fam] !== observedLocks[fam]) continue;
    if (currentSources?.[fam] !== observedSources?.[fam]) continue;
    delete nextLocks[fam];
    if (nextSources && Object.hasOwn(nextSources, fam)) {
      if (nextSources[fam] === "quota_preflight") clearedPreflight = true;
      delete nextSources[fam];
    }
    changed = true;
  }
  return { nextLocks, nextSources, changed, clearedPreflight };
}

async function clearPersistedAntigravityFamilyLocks(
  connection: ProviderConnectionLike,
  recoveredFamilies: AntigravityLockFamily[],
  observedLocks: JsonRecord | null,
  observedSources: JsonRecord | null
): Promise<{ connection: ProviderConnectionLike; mutated: boolean; clearedPreflight: boolean }> {
  if (!observedLocks || !recoveredFamilies.some((fam) => Object.hasOwn(observedLocks, fam))) {
    return { connection, mutated: false, clearedPreflight: false };
  }

  let didMutate = false;
  let clearedPreflight = false;
  try {
    await mergeConnectionProviderSpecificData(connection.id, (currentPsd) => {
      const currentLocks = isRecord(currentPsd.antigravityFamilyRateLimitedUntil)
        ? currentPsd.antigravityFamilyRateLimitedUntil
        : null;
      if (!currentLocks) return null;
      const currentSources = isRecord(currentPsd[FAMILY_SOURCE_PSD_KEY])
        ? currentPsd[FAMILY_SOURCE_PSD_KEY]
        : null;
      const next = computeNextAntigravityFamilyLocks(
        currentLocks,
        currentSources,
        recoveredFamilies,
        observedLocks,
        observedSources
      );
      if (!next.changed) return null;
      didMutate = true;
      clearedPreflight = next.clearedPreflight;
      return {
        antigravityFamilyRateLimitedUntil:
          Object.keys(next.nextLocks).length > 0 ? next.nextLocks : undefined,
        ...(currentSources !== null
          ? {
              [FAMILY_SOURCE_PSD_KEY]:
                next.nextSources && Object.keys(next.nextSources).length > 0
                  ? next.nextSources
                  : undefined,
            }
          : {}),
      };
    });
    if (!didMutate) return { connection, mutated: false, clearedPreflight: false };
    const refreshed = (await getProviderConnectionById(
      connection.id
    )) as unknown as ProviderConnectionLike | null;
    return { connection: refreshed ?? connection, mutated: true, clearedPreflight };
  } catch (err) {
    console.warn("[ProviderLimits] Failed to clear recovered Antigravity family lock:", err);
    return { connection, mutated: false, clearedPreflight: false };
  }
}

function lockoutFamily(model: string): AntigravityLockFamily | null {
  const fam = model.startsWith("family:")
    ? model.slice("family:".length)
    : getAntigravityQuotaFamily(model);
  return fam === "gemini" || fam === "claude" || fam === "argon" ? fam : null;
}

function matchesObservedInMemoryLock(
  observed: Map<string, ObservedInMemoryLockVersion>,
  lockout: {
    provider: string;
    scope: string;
    model: string;
    lockedAt: string;
    until: number;
    failureCount: number;
  }
): boolean {
  const prev = observed.get(lockIdentityKey(lockout));
  return (
    prev !== undefined &&
    prev.lockedAt === lockout.lockedAt &&
    prev.until === lockout.until &&
    prev.failureCount === lockout.failureCount
  );
}

function collectPreservedAntigravityLockTargets(
  lockouts: ReturnType<typeof getAllModelLockouts>,
  observed: Map<string, ObservedInMemoryLockVersion>
): { preservedFamilies: Set<string>; preservedModels: Set<string> } {
  const preservedFamilies = new Set<string>();
  const preservedModels = new Set<string>();
  for (const lockout of lockouts) {
    const fam = lockoutFamily(lockout.model);
    const isQuota = lockout.reason === RateLimitReason.QUOTA_EXHAUSTED;
    if (isQuota && matchesObservedInMemoryLock(observed, lockout)) continue;
    if (lockout.scope === "quota_family" && fam && lockout.model === `family:${fam}`) {
      preservedFamilies.add(`${lockout.provider}:${fam}`);
    } else {
      preservedModels.add(`${lockout.provider}:${lockout.model}`);
    }
  }
  return { preservedFamilies, preservedModels };
}

function clearInMemoryAntigravityFamilyLocks(
  connectionId: string,
  recoveredFamilies: AntigravityLockFamily[],
  observed: Map<string, ObservedInMemoryLockVersion>
): void {
  const accountLockouts = getAllModelLockouts().filter(
    (lockout) => lockout.connectionId === connectionId && isAntigravityProvider(lockout.provider)
  );
  const { preservedFamilies, preservedModels } = collectPreservedAntigravityLockTargets(
    accountLockouts,
    observed
  );
  for (const lockout of accountLockouts) {
    if (lockout.reason !== RateLimitReason.QUOTA_EXHAUSTED) continue;
    const fam = lockoutFamily(lockout.model);
    if (!fam || !recoveredFamilies.includes(fam)) continue;
    if (preservedFamilies.has(`${lockout.provider}:${fam}`)) continue;
    if (preservedModels.has(`${lockout.provider}:${lockout.model}`)) continue;
    if (!matchesObservedInMemoryLock(observed, lockout)) continue;
    clearModelLock(lockout.provider, lockout.connectionId, lockout.model);
  }
}

export async function clearRecoveredAntigravityFamilyLocks(
  connection: ProviderConnectionLike,
  usage: JsonRecord,
  observedLocks?: ObservedAntigravityLocks | null
): Promise<ProviderConnectionLike> {
  if (
    !isAntigravityProvider(connection.provider) ||
    !usage ||
    usage.message ||
    usage._stale ||
    !isRecord(usage.quotas)
  ) {
    return connection;
  }
  const snapshot =
    observedLocks === undefined ? captureObservedAntigravityLocks(connection) : observedLocks;
  if (!snapshot) return connection;

  const recoveredFamilies = collectRecoveredAntigravityFamilies(
    connection,
    usage,
    snapshot.persistedSources,
    readQuotaPreflightPolicySync()
  );
  if (recoveredFamilies.length === 0) return connection;

  const {
    connection: updatedConnection,
    mutated,
    clearedPreflight,
  } = await clearPersistedAntigravityFamilyLocks(
    connection,
    recoveredFamilies,
    snapshot.persisted,
    snapshot.persistedSources
  );
  clearInMemoryAntigravityFamilyLocks(connection.id, recoveredFamilies, snapshot.inMemory);
  if (clearedPreflight) {
    invalidatePreflightQuotaCacheOnRecovery(updatedConnection.provider, updatedConnection.id);
  }
  const connUntil = updatedConnection.rateLimitedUntil
    ? cooldownUntilMs(updatedConnection.rateLimitedUntil)
    : NaN;
  if (
    mutated &&
    !hasActiveAntigravityFamilyLock(updatedConnection.providerSpecificData) &&
    !(Number.isFinite(connUntil) && connUntil > Date.now())
  ) {
    releaseRecoveredAccountGate(updatedConnection);
  }
  return updatedConnection;
}

function hasActiveAntigravityFamilyLock(providerSpecificData: unknown): boolean {
  const familyLocks = isRecord(providerSpecificData)
    ? providerSpecificData.antigravityFamilyRateLimitedUntil
    : null;
  if (!isRecord(familyLocks)) return false;
  return Object.values(familyLocks).some((until) => {
    const ts = cooldownUntilMs(until as string | number | null | undefined);
    return Number.isFinite(ts) && ts > Date.now();
  });
}

export function shouldBypassQuotaCacheForActiveAntigravityFamilyLock(
  connection: ProviderConnectionLike,
  options: { forceRefresh?: boolean; bypassQuotaCache?: boolean }
): boolean {
  if (
    !isAntigravityProvider(connection.provider) ||
    options.forceRefresh ||
    options.bypassQuotaCache
  ) {
    return false;
  }
  return hasActiveAntigravityFamilyLock(connection.providerSpecificData);
}

/**
 * Pre-fetch half of the family-lock recovery: bypass the quota cache while a family lock is
 * active, then snapshot the locks before the fetch, so clearRecovered only clears locks seen here.
 */
export function prepareAntigravityLockRecovery<
  T extends { forceRefresh?: boolean; bypassQuotaCache?: boolean },
>(
  connection: ProviderConnectionLike,
  options: T
): {
  options: T;
  clearRecovered: (
    next: ProviderConnectionLike,
    usage: JsonRecord
  ) => Promise<ProviderConnectionLike>;
} {
  const nextOptions = shouldBypassQuotaCacheForActiveAntigravityFamilyLock(connection, options)
    ? { ...options, bypassQuotaCache: true }
    : options;
  const observedLocks = captureObservedAntigravityLocks(connection);
  return {
    options: nextOptions,
    clearRecovered: (next, usage) =>
      clearRecoveredAntigravityFamilyLocks(next, usage, observedLocks),
  };
}
