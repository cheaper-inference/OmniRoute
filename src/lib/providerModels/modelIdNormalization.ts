import { getCachedProviderNodes } from "@/lib/db/readCache";
import {
  isProviderNodePrefixReserved,
  selectCompatibleNodeForPrefix,
  type CompatibleNodeLike,
} from "@/lib/providerNodePrefixes";
import { getProviderAlias, resolveProviderId } from "@/shared/constants/providers";
import {
  collapseProviderPrefix,
  isForeignProviderNodePrefix,
  resolveProviderNodePrefix,
} from "@/shared/utils/modelIdPrefix";
import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry";

/**
 * Return a built-in provider's distinct public alias prefix when stripping it
 * from a submitted or stored model id is safe, or null otherwise.
 *
 * Only distinct public aliases (`alias !== canonicalProviderId`, e.g.
 * `tokenrouter` → `trk`) qualify:
 * - Self-aliased/canonical providers (`nvidia` → `nvidia`) are excluded because
 *   upstream model ids legitimately begin with the provider's own canonical
 *   name (`nvidia/nemotron-…`).
 * - Built-in providers whose registered upstream ids legitimately begin with
 *   `<alias>/` (e.g. `freetheai` with alias `fta` and upstream id
 *   `fta/zai/glm-5.3`) are excluded so stripping never alters a real upstream id.
 */
export function resolveBuiltInAliasPrefix(
  provider: string,
  resolvedAlias?: string | null
): string | null {
  if (!provider) return null;
  const canonicalProviderId = resolveProviderId(provider);
  const alias = resolvedAlias ?? getProviderAlias(canonicalProviderId);
  if (!alias || alias === canonicalProviderId) return null;

  const aliasPrefix = `${alias}/`;
  const registryModels = REGISTRY[canonicalProviderId]?.models;
  if (
    Array.isArray(registryModels) &&
    registryModels.some((m) => typeof m?.id === "string" && m.id.startsWith(aliasPrefix))
  ) {
    return null;
  }
  return alias;
}

/**
 * Strip a leading node prefix (for compatible-provider nodes) or distinct
 * built-in public alias prefix (for built-in providers) so catalog emission
 * and custom overlay matching use the bare upstream model id.
 */
export function stripStoredModelPrefix(
  modelId: string,
  {
    nodePrefix,
    alias,
    providerId,
    canonicalProviderId,
  }: {
    nodePrefix?: string | null;
    alias: string;
    providerId: string;
    canonicalProviderId: string;
  }
): string {
  if (nodePrefix) {
    return collapseProviderPrefix(`${alias}/${modelId}`, [alias, providerId, canonicalProviderId]);
  }
  const builtInAlias = resolveBuiltInAliasPrefix(canonicalProviderId, alias);
  return builtInAlias ? collapseProviderPrefix(modelId, [builtInAlias]) : modelId;
}

/**
 * Build a reusable normalizer for `provider` that strips any stacked copy of a
 * compatible node's own prefix (`strata/strata/qwen-…` → `qwen-…`) or a
 * built-in provider's distinct public alias prefix (`trk/deepseek/…` →
 * `deepseek/…`).
 *
 * Self-aliased canonical providers' slashed ids (`nvidia/nemotron-…`) and
 * providers whose upstream ids start with their own alias (`freetheai`'s
 * `fta/…`) pass through verbatim. Fail-open by design: if the node lookup is
 * unavailable, built-in alias normalization still runs and unknown ids pass
 * through rather than failing the write.
 */
export async function resolveNormalizedIdMatcher(
  provider: string
): Promise<(modelId: string) => string> {
  let nodePrefix: string | null = null;
  try {
    const nodes = await getCachedProviderNodes();
    const node = nodes.find((n) => n && n.id === provider);
    nodePrefix = resolveProviderNodePrefix(node);
  } catch {
    // Fail-open on DB/node lookup errors; built-in alias lookup below is static.
  }
  if (nodePrefix) {
    return (modelId: string) => collapseProviderPrefix(`${nodePrefix}/${modelId}`, [nodePrefix]);
  }
  const builtInAlias = resolveBuiltInAliasPrefix(provider);
  if (!builtInAlias) return (modelId: string) => modelId;
  return (modelId: string) => collapseProviderPrefix(modelId, [builtInAlias]);
}

/** Normalize a single model id for storage using `resolveNormalizedIdMatcher`. */
export async function normalizeNodeModelId(provider: string, modelId: string): Promise<string> {
  const normalize = await resolveNormalizedIdMatcher(provider);
  return normalize(modelId);
}

/**
 * Drop rows that carry another compatible provider node's prefix from this
 * provider's discovered catalog. One misconfigured chain-proxy node pointing at
 * this gateway must not republish the whole prefixed catalog under a built-in
 * provider (see #24104).
 */
export async function filterForeignProviderNodePrefixModels<T extends { id: string }>(
  providerId: string,
  models: readonly T[]
): Promise<T[]> {
  const providerNodeIdByPrefix: Record<string, string> = {};
  const providerIdToPrefix: Record<string, string> = {};
  let ownPrefix: string | null = null;
  try {
    const nodes = await getCachedProviderNodes();
    for (const node of nodes) {
      const prefix = resolveProviderNodePrefix(node);
      if (!prefix || !node?.id) continue;
      providerIdToPrefix[String(node.id)] = prefix;
      if (String(node.id) === providerId) ownPrefix = prefix;
    }
    const compatibleNodes: CompatibleNodeLike[] = nodes.flatMap((node) => {
      if (!node || typeof node.id !== "string" || typeof node.type !== "string") return [];
      return [
        {
          id: node.id,
          type: node.type,
          prefix: typeof node.prefix === "string" ? node.prefix : null,
        },
      ];
    });
    for (const prefix of new Set(Object.values(providerIdToPrefix))) {
      if (isProviderNodePrefixReserved(prefix)) continue;
      const winner = selectCompatibleNodeForPrefix(compatibleNodes, prefix);
      if (winner?.id) providerNodeIdByPrefix[prefix] = String(winner.id);
    }
  } catch {
    // Fail-open on DB/node lookup errors; keep every discovered model.
    return [...models];
  }
  if (Object.keys(providerNodeIdByPrefix).length === 0) return [...models];
  return models.filter(
    (model) => !isForeignProviderNodePrefix(model.id, providerId, providerNodeIdByPrefix, ownPrefix)
  );
}
