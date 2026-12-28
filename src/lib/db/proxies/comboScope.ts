import { canonicalKimiProvider } from "@omniroute/open-sse/config/kimiProvider.ts";
import { PROVIDER_ID_TO_ALIAS } from "@omniroute/open-sse/config/providerModels.ts";
import { getComboModelProvider as getComboEntryProvider } from "@/lib/combos/steps";

const ALIAS_TO_PROVIDER_ID = Object.entries(PROVIDER_ID_TO_ALIAS).reduce(
  (acc, [providerId, alias]) => {
    if (alias) acc[alias] = providerId;
    acc[providerId] = providerId;
    return acc;
  },
  {} as Record<string, string>
);

function getComboModelProvider(modelEntry: unknown): string | null {
  const providerOrAlias = getComboEntryProvider(modelEntry);
  if (!providerOrAlias) return null;
  return canonicalKimiProvider(ALIAS_TO_PROVIDER_ID[providerOrAlias] || providerOrAlias);
}

/**
 * Whether the proxy of a combo covers the connections of `provider`: it does when one of the
 * combo's models uses that provider. `resolveProxyForConnection` picks the proxy with this rule
 * and `hasBlockingProxyAssignment` blocks with it, so both always speak of the same combos.
 * @param data - the `data` column of the combo row (JSON)
 * @param provider - canonical provider id
 */
export function comboCoversProvider(data: unknown, provider: string): boolean {
  if (typeof data !== "string") return false;
  try {
    const models = (JSON.parse(data) as { models?: unknown } | null)?.models;
    return Array.isArray(models) && models.some((m) => getComboModelProvider(m) === provider);
  } catch {
    // A malformed combo record covers nothing.
    return false;
  }
}
