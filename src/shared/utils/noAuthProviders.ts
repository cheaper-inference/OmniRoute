import {
  NOAUTH_PROVIDERS,
  WEB_COOKIE_PROVIDERS,
  getProviderById,
  resolveProviderId,
  getProviderAlias,
} from "@/shared/constants/providers";

type ProviderWithAlias = { alias?: string };
type NoAuthProviderEntry = { id: string; alias?: string };

const noAuthProviderEntries = Object.values(NOAUTH_PROVIDERS) as NoAuthProviderEntry[];

// Entries dispatch resolves through the synthetic no-auth credential path —
// the same map-keyed, flag-based test auth.ts uses to decide whether
// `blockedProviders` refusal applies (providerMaps.some((map) => map[id]?.noAuth)).
// Keyed off the maps themselves (not entry scanning) so bridge-side checks and
// dispatch cannot drift apart if an entry moves between the maps.
const syntheticNoAuthReferralMaps = [
  NOAUTH_PROVIDERS as Record<string, { noAuth?: boolean } | undefined>,
  WEB_COOKIE_PROVIDERS as Record<string, { noAuth?: boolean } | undefined>,
];

/**
 * True when dispatch would resolve `keys` through the synthetic no-auth
 * credential path, i.e. when a `blockedProviders` entry makes dispatch refuse
 * the provider outright. Callers pass canonical ids, mirroring dispatch's
 * `map[resolvedId]` lookup.
 */
export function isSyntheticNoAuthPathKey(...keys: Array<string | null | undefined>): boolean {
  return keys.some(
    (key) => key != null && syntheticNoAuthReferralMaps.some((map) => Boolean(map[key]?.noAuth))
  );
}

export function normalizeBlockedProviderSet(blockedProviders: unknown): Set<string> {
  const entries = blockedProviders instanceof Set ? Array.from(blockedProviders) : blockedProviders;
  return new Set(
    Array.isArray(entries)
      ? entries.filter(
          (provider): provider is string => typeof provider === "string" && provider.length > 0
        )
      : []
  );
}

export function isProviderBlockedByIdOrAlias(
  providerId: string,
  blockedProviders: unknown
): boolean {
  const blockedProviderSet = normalizeBlockedProviderSet(blockedProviders);
  const provider = getProviderById(providerId) as ProviderWithAlias | undefined;
  const baseId = providerId.replace(/-search$/, "");
  return (
    blockedProviderSet.has(providerId) ||
    blockedProviderSet.has(baseId) ||
    (typeof provider?.alias === "string" && blockedProviderSet.has(provider.alias))
  );
}

export function isNoAuthProviderKey(...keys: Array<string | null | undefined>): boolean {
  return noAuthProviderEntries.some((provider) =>
    keys.some((key) => key === provider.id || key === provider.alias)
  );
}

/**
 * A provider that takes no sign-in and documents free use: no account exists that could be billed.
 * A local CLI that signs in by itself is listed without sign-in too, but its account has a plan, so
 * `hasFree` is required as well.
 */
export function isFreeNoSignInProvider(providerId: string | null | undefined): boolean {
  if (!providerId) return false;
  const entry = (
    NOAUTH_PROVIDERS as Record<string, { noAuth?: boolean; hasFree?: boolean } | undefined>
  )[providerId];
  return entry?.noAuth === true && entry.hasFree === true;
}

export function isNoAuthProviderBlocked(
  blockedProviders: unknown,
  ...keys: Array<string | null | undefined>
): boolean {
  const blockedProviderSet = normalizeBlockedProviderSet(blockedProviders);
  return noAuthProviderEntries.some(
    (provider) =>
      keys.some((key) => key === provider.id || key === provider.alias) &&
      (blockedProviderSet.has(provider.id) ||
        (typeof provider.alias === "string" && blockedProviderSet.has(provider.alias)))
  );
}

/**
 * Partition a list of no-auth provider entries into the ones that are visible
 * (not blocked) and the ones currently in `blockedProviders`, matched by either
 * the provider id or its alias. Blocked entries are RETURNED (in `blocked`),
 * never discarded — the dashboard surfaces them with a "Disabled" badge + an
 * Enable button instead of silently hiding them (#5166/#5183: a disabled no-auth
 * provider used to vanish from the All Providers page with no in-place restore).
 * Order within each bucket is preserved.
 */
export function partitionNoAuthEntriesByBlocked<
  T extends { providerId: string; provider: { alias?: string } },
>(entries: T[], blockedProviders: unknown): { visible: T[]; blocked: T[] } {
  const blockedProviderSet = normalizeBlockedProviderSet(blockedProviders);
  const visible: T[] = [];
  const blocked: T[] = [];
  for (const entry of entries) {
    const alias = typeof entry.provider.alias === "string" ? entry.provider.alias : null;
    const isBlocked =
      blockedProviderSet.has(entry.providerId) || (alias !== null && blockedProviderSet.has(alias));
    (isBlocked ? blocked : visible).push(entry);
  }
  return { visible, blocked };
}

export function isNoAuthRawProviderPrefix(providerId: string, prefix: string): boolean {
  const provider = noAuthProviderEntries.find((entry) => entry.id === providerId);
  return (
    typeof provider?.alias === "string" && provider.alias !== providerId && prefix === providerId
  );
}

/**
 * Compute the next `blockedProviders` list when enabling or disabling one or more providers.
 * - When `enable` is true (unblock): removes target provider IDs and their aliases.
 * - When `enable` is false (block): cleans any existing alias and adds canonical provider IDs.
 */
export function computeNextBlockedProviders(
  currentBlocked: unknown,
  targetIds: string | string[],
  enable: boolean
): string[] {
  const current = normalizeBlockedProviderSet(currentBlocked);
  const targets = (Array.isArray(targetIds) ? targetIds : [targetIds]).filter(
    (rawId): rawId is string => typeof rawId === "string" && rawId.length > 0
  );

  for (const rawId of targets) {
    for (const key of blockedKeysFor(rawId)) current.delete(key);
  }

  if (!enable) {
    for (const rawId of targets) current.add(resolveProviderId(rawId));
  }

  return Array.from(current);
}

/** Every `blockedProviders` key that can refer to `rawId`: itself, canonical id, alias, base id. */
function blockedKeysFor(rawId: string): string[] {
  const canonicalId = resolveProviderId(rawId);
  const alias = getProviderAlias(canonicalId);
  const baseId = canonicalId.replace(/-search$/, "");
  return [rawId, canonicalId, alias, baseId].filter((key): key is string => Boolean(key));
}
