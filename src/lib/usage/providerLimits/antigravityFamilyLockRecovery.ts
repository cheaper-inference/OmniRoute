import { getProviderConnectionById, mergeConnectionProviderSpecificData } from "@/lib/db/providers";
import {
  clearModelLock,
  getAllModelLockouts,
} from "@omniroute/open-sse/services/accountFallback.ts";
import { getAntigravityQuotaFamily } from "@omniroute/open-sse/services/antigravityQuotaFamily.ts";
import { RateLimitReason } from "@omniroute/open-sse/config/constants.ts";
import { isRecord } from "./quotaNormalize";
import type { ProviderConnectionLike } from "./credentialRefresh";

type JsonRecord = Record<string, unknown>;
type AntigravityLockFamily = "gemini" | "claude" | "argon";

const ANTIGRAVITY_LOCK_FAMILIES: readonly AntigravityLockFamily[] = ["gemini", "claude", "argon"];

function quotaGroupFamily(groupId: unknown): AntigravityLockFamily | "other" {
  if (groupId === "gemini") return "gemini";
  if (groupId === "claude_gpt") return "claude";
  if (groupId === "gemini_4_argon") return "argon";
  return "other";
}

function recordAntigravityFamilyQuota(
  familyMinRemaining: Record<AntigravityLockFamily, number | null>,
  family: AntigravityLockFamily | "other",
  entry: unknown
): void {
  if (family === "other" || !isRecord(entry)) return;
  if (entry.unlimited === true) {
    const prev = familyMinRemaining[family];
    familyMinRemaining[family] = prev === null ? 100 : Math.min(prev, 100);
    return;
  }
  if (entry.fractionReported === false) return;
  const pct =
    typeof entry.remainingPercentage === "number"
      ? entry.remainingPercentage
      : typeof entry.remaining === "number"
        ? entry.remaining
        : null;
  if (pct !== null && Number.isFinite(pct)) {
    const prev = familyMinRemaining[family];
    familyMinRemaining[family] = prev === null ? pct : Math.min(prev, pct);
  }
}

function recordQuotasMap(
  familyMinRemaining: Record<AntigravityLockFamily, number | null>,
  quotas: unknown
): void {
  if (!isRecord(quotas)) return;
  for (const [key, entry] of Object.entries(quotas)) {
    if (key === "credits" || key === "models") continue;
    recordAntigravityFamilyQuota(familyMinRemaining, getAntigravityQuotaFamily(key), entry);
  }
}

function recordQuotaGroupWindows(
  familyMinRemaining: Record<AntigravityLockFamily, number | null>,
  group: unknown
): void {
  if (!isRecord(group) || !isRecord(group.windows)) return;
  const family = quotaGroupFamily(group.id);
  if (family === "other") return;
  for (const win of Object.values(group.windows)) {
    recordAntigravityFamilyQuota(familyMinRemaining, family, win);
  }
}

function collectRecoveredAntigravityFamilies(usage: JsonRecord): AntigravityLockFamily[] {
  const familyMinRemaining: Record<AntigravityLockFamily, number | null> = {
    gemini: null,
    claude: null,
    argon: null,
  };
  recordQuotasMap(familyMinRemaining, usage.quotas);
  if (Array.isArray(usage.quotaGroups)) {
    for (const group of usage.quotaGroups) {
      recordQuotaGroupWindows(familyMinRemaining, group);
    }
  }
  return ANTIGRAVITY_LOCK_FAMILIES.filter((fam) => {
    const min = familyMinRemaining[fam];
    return min !== null && min > 2;
  });
}

type ObservedInMemoryLockVersion = {
  lockedAt: string;
  until: number;
  failureCount: number;
};

export type ObservedAntigravityLocks = {
  persisted: JsonRecord | null;
  inMemory: Map<string, ObservedInMemoryLockVersion>;
};

function isAntigravityProvider(provider: string | null | undefined): boolean {
  return provider === "antigravity" || provider === "agy";
}

function lockIdentityKey(lockout: { provider: string; scope: string; model: string }): string {
  return `${lockout.provider}\0${lockout.scope}\0${lockout.model}`;
}

function captureObservedPersistedAntigravityLocks(
  connection: ProviderConnectionLike
): JsonRecord | null {
  const psd = isRecord(connection.providerSpecificData) ? connection.providerSpecificData : null;
  const familyLocks =
    psd && isRecord(psd.antigravityFamilyRateLimitedUntil)
      ? psd.antigravityFamilyRateLimitedUntil
      : null;
  return familyLocks ? { ...familyLocks } : null;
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
    persisted: captureObservedPersistedAntigravityLocks(connection),
    inMemory: captureObservedInMemoryAntigravityLocks(connection.id),
  };
}

function computeNextAntigravityFamilyLocks(
  currentLocks: JsonRecord,
  recoveredFamilies: AntigravityLockFamily[],
  observedLocks: JsonRecord
): { nextLocks: JsonRecord; changed: boolean } {
  const nextLocks: JsonRecord = { ...currentLocks };
  let changed = false;
  for (const fam of recoveredFamilies) {
    if (!Object.hasOwn(observedLocks, fam) || !Object.hasOwn(nextLocks, fam)) continue;
    if (nextLocks[fam] !== observedLocks[fam]) continue;
    delete nextLocks[fam];
    changed = true;
  }
  return { nextLocks, changed };
}

async function clearPersistedAntigravityFamilyLocks(
  connection: ProviderConnectionLike,
  recoveredFamilies: AntigravityLockFamily[],
  observedLocks: JsonRecord | null
): Promise<ProviderConnectionLike> {
  if (!observedLocks) return connection;
  const hasCandidate = recoveredFamilies.some((fam) => Object.hasOwn(observedLocks, fam));
  if (!hasCandidate) return connection;

  let didMutate = false;
  try {
    await mergeConnectionProviderSpecificData(connection.id, (currentPsd) => {
      const currentLocks = isRecord(currentPsd.antigravityFamilyRateLimitedUntil)
        ? currentPsd.antigravityFamilyRateLimitedUntil
        : null;
      if (!currentLocks) return null;
      const { nextLocks, changed } = computeNextAntigravityFamilyLocks(
        currentLocks,
        recoveredFamilies,
        observedLocks
      );
      if (!changed) return null;
      didMutate = true;
      return {
        antigravityFamilyRateLimitedUntil:
          Object.keys(nextLocks).length > 0 ? nextLocks : undefined,
      };
    });
    if (!didMutate) return connection;
    const refreshed = (await getProviderConnectionById(
      connection.id
    )) as unknown as ProviderConnectionLike | null;
    return refreshed ?? connection;
  } catch (err) {
    console.warn("[ProviderLimits] Failed to clear recovered Antigravity family lock:", err);
    return connection;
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

  const recoveredFamilies = collectRecoveredAntigravityFamilies(usage);
  if (recoveredFamilies.length === 0) return connection;

  const updatedConnection = await clearPersistedAntigravityFamilyLocks(
    connection,
    recoveredFamilies,
    snapshot.persisted
  );
  clearInMemoryAntigravityFamilyLocks(connection.id, recoveredFamilies, snapshot.inMemory);
  return updatedConnection;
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
  const familyLocks = (connection.providerSpecificData as JsonRecord | undefined)
    ?.antigravityFamilyRateLimitedUntil;
  if (!isRecord(familyLocks)) return false;
  return Object.values(familyLocks).some((until) => {
    const ts = Date.parse(String(until || ""));
    return Number.isFinite(ts) && ts > Date.now();
  });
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
