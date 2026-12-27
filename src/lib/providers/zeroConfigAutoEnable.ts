/**
 * Zero-Config Auto-Enable — non-blocking boot-time seeding of the four
 * zero-config LLM providers (`kilo-gateway`, `kilocode`, `aihorde`,
 * `bilibili-index-translate`) as provider connections.
 *
 * Design:
 *  - Opt-out persisted in `key_value` namespace `"zero_config_auto_enable"`,
 *    key `"optedOut"` (value `"true"` means the user disabled auto-enable).
 *  - Idempotent seeding: key `"seeded"` stores a JSON array of provider IDs
 *    already seeded, so re-seeding is a no-op.
 *  - Honors `settings.blockedProviders` and `settings.noAuthFallbackDisabledProviders`
 *    — a blocked or fallback-disabled provider is never seeded.
 *  - Hooks `updateProviderConnection` / `deleteProviderConnection` so a user
 *    disabling or deleting a seeded connection is recorded as an opt-out.
 *  - Non-blocking boot: fires and forgets, logs but never throws.
 *  - Disabled automatically under `NODE_ENV=test` or
 *    `OMNIROUTE_AUTO_ENABLE_ZERO_CONFIG=false`.
 *
 * Priority ordering (higher number = lower priority, per
 * db/providers.ts convention where 0 = move-to-top):
 *  - kilo-gateway: 1000
 *  - kilocode: 1000
 *  - aihorde: 1100 (slightly lower than kilo-gateway/kilocode)
 *  - bilibili-index-translate: 1100 (requiresProviderPrefix: true)
 */

import { isBuildPhase, isCloud } from "@/lib/db/core";
import { getCachedSettings } from "@/lib/db/readCache";
import {
  getZeroConfigOptedOut,
  getZeroConfigSeededProviderIds,
  hasProviderConnection,
  setZeroConfigOptedOut,
  setZeroConfigSeededProviderIds,
  ZeroConfigSeedSkippedError,
} from "@/lib/db/zeroConfigState";
import {
  isProviderBlockedByIdOrAlias,
  normalizeBlockedProviderSet,
} from "@/shared/utils/noAuthProviders";

const ZERO_CONFIG_PROVIDERS = [
  {
    id: "kilo-gateway",
    authType: "optional",
    priority: 1000,
    anonymousApiKey: undefined,
    requiresProviderPrefix: false,
  },
  {
    id: "kilocode",
    authType: "oauth",
    priority: 1000,
    anonymousApiKey: "anonymous",
    requiresProviderPrefix: false,
  },
  {
    id: "aihorde",
    authType: "optional",
    priority: 1100,
    anonymousApiKey: "0000000000",
    requiresProviderPrefix: false,
  },
  {
    id: "bilibili-index-translate",
    authType: "none",
    priority: 1100,
    anonymousApiKey: undefined,
    requiresProviderPrefix: true,
  },
] as const;

export function isDisabled(env: NodeJS.ProcessEnv = process.env): boolean {
  if (env.NODE_ENV === "test") return true;
  if (env.OMNIROUTE_AUTO_ENABLE_ZERO_CONFIG === "false") return true;
  return false;
}

export function isZeroConfigProviderId(providerId: string): boolean {
  return ZERO_CONFIG_PROVIDERS.some((p) => p.id === providerId);
}

export function isZeroConfigOptOutActive(env: NodeJS.ProcessEnv = process.env): boolean {
  if (isBuildPhase || isCloud) return false;
  if (isDisabled(env)) return false;
  return true;
}

/** Read the persisted opt-out flag. */
export function isOptedOut(): boolean {
  if (isBuildPhase || isCloud) return true;
  if (isDisabled()) return true;
  return getZeroConfigOptedOut();
}

/** Persist the opt-out flag. */
export function setOptedOut(optedOut: boolean): void {
  if (!isZeroConfigOptOutActive()) return;
  setZeroConfigOptedOut(optedOut);
}

/** Read the set of already-seeded provider IDs. */
function getSeededProviderIds(): Set<string> {
  if (isBuildPhase || isCloud) return new Set();
  return getZeroConfigSeededProviderIds();
}

/** Persist the set of seeded provider IDs. */
function setSeededProviderIds(ids: Set<string>): void {
  if (isBuildPhase || isCloud) return;
  setZeroConfigSeededProviderIds(ids);
}

/** Read blockedProviders + noAuthFallbackDisabledProviders from settings. */
async function getBlockedProviderLists(): Promise<{
  blocked: Set<string>;
  fallbackDisabled: Set<string>;
}> {
  const settings = await getCachedSettings();
  return {
    blocked: normalizeBlockedProviderSet((settings as Record<string, unknown>).blockedProviders),
    fallbackDisabled: normalizeBlockedProviderSet(
      (settings as Record<string, unknown>).noAuthFallbackDisabledProviders
    ),
  };
}

/** Seed all zero-config providers that are not blocked and not already seeded. */
export async function seedZeroConfigProviders(): Promise<{
  seeded: string[];
  skipped: string[];
  reason: Record<string, string>;
}> {
  if (isBuildPhase || isCloud) return { seeded: [], skipped: [], reason: {} };
  if (isDisabled()) return { seeded: [], skipped: [], reason: {} };
  if (isOptedOut()) return { seeded: [], skipped: [], reason: {} };

  const { blocked, fallbackDisabled } = await getBlockedProviderLists();
  const alreadySeeded = getSeededProviderIds();
  const seeded: string[] = [];
  const skipped: string[] = [];
  const reason: Record<string, string> = {};

  for (const provider of ZERO_CONFIG_PROVIDERS) {
    if (isOptedOut()) break;

    // Skip if blocked by settings or fallback-disabled (by canonical id or alias).
    if (
      isProviderBlockedByIdOrAlias(provider.id, blocked) ||
      isProviderBlockedByIdOrAlias(provider.id, fallbackDisabled)
    ) {
      skipped.push(provider.id);
      reason[provider.id] = "blocked_by_settings";
      continue;
    }

    // Skip if already seeded (idempotent).
    if (alreadySeeded.has(provider.id)) {
      skipped.push(provider.id);
      reason[provider.id] = "already_seeded";
      continue;
    }

    // Skip if a connection already exists for this provider (user may have
    // created it manually).
    if (hasProviderConnection(provider.id)) {
      skipped.push(provider.id);
      reason[provider.id] = "connection_exists";
      continue;
    }

    try {
      const { createProviderConnection } = await import("@/lib/db/providers");
      await createProviderConnection({
        provider: provider.id,
        authType: provider.authType,
        priority: provider.priority,
        apiKey: provider.anonymousApiKey ?? null,
        providerSpecificData: provider.requiresProviderPrefix
          ? JSON.stringify({ requiresProviderPrefix: true })
          : null,
        label: `Auto-enabled ${provider.id}`,
        source: "zero_config_auto_enable",
      });
      seeded.push(provider.id);
      alreadySeeded.add(provider.id);
    } catch (err) {
      if (err instanceof ZeroConfigSeedSkippedError) {
        skipped.push(provider.id);
        reason[provider.id] = err.reason;
        if (err.reason === "opted_out") break;
        continue;
      }
      skipped.push(provider.id);
      reason[provider.id] = err instanceof Error ? err.message : String(err);
    }
  }

  setSeededProviderIds(alreadySeeded);
  return { seeded, skipped, reason };
}

/**
 * Hook to call after `updateProviderConnection`. If a zero-config provider
 * connection is updated to disable it (e.g. priority set to 0 or apiKey
 * cleared), record the opt-out so it is not re-seeded on next boot.
 */
export async function onUpdateProviderConnection(
  providerId: string,
  data: Record<string, unknown>
): Promise<void> {
  if (!isZeroConfigOptOutActive()) return;
  if (!isZeroConfigProviderId(providerId)) return;

  const priority = data.priority;
  const apiKey = data.apiKey;

  // User disabling the connection: priority 0 means "move to top" but in the
  // context of zero-config seeding, an explicit priority change signals
  // user intent to manage this connection manually.
  if (priority === 0 || apiKey === null) {
    setOptedOut(true);
  }
}

/**
 * Hook to call after `deleteProviderConnection`. If a zero-config provider
 * connection is deleted, record the opt-out so it is not re-seeded.
 */
export async function onDeleteProviderConnection(providerId: string): Promise<void> {
  if (!isZeroConfigOptOutActive()) return;
  if (!isZeroConfigProviderId(providerId)) return;
  setOptedOut(true);
}

/**
 * Non-blocking boot entry point. Call from `registerNodejs()` without
 * awaiting — failures are logged but never fatal.
 */
export async function bootstrapZeroConfigAutoEnable(): Promise<void> {
  try {
    const result = await seedZeroConfigProviders();
    if (result.seeded.length > 0) {
      console.log(
        `[ZERO_CONFIG] Auto-enabled ${result.seeded.join(", ")} (skipped: ${result.skipped.join(", ") || "none"})`
      );
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn(`[ZERO_CONFIG] Auto-enable seeding failed (non-fatal): ${msg}`);
  }
}
