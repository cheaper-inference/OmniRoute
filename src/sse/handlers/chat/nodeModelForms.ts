import { getProviderSearchPool } from "@omniroute/open-sse/services/providerConnectionPool.ts";
import { getCachedProviderNodes } from "@/lib/db/readCache";
import { getProviderById, resolveProviderId } from "@/shared/constants/providers";

/**
 * A combo target and a blockedModels entry or group rule can name the same provider-node
 * model in two forms: node prefix (`mock/x`, how an alias target reaches the
 * gate) and node id (`${node.id}/x`). Check both. The prefix expands to the
 * provider ids dispatch searches for it (built-in providers never pick up a
 * node that reuses their name); a node id maps back to its own prefix unless
 * that prefix names a built-in provider.
 */
export async function nodeModelForms(resolvedModel: string): Promise<string[]> {
  const forms = new Set([resolvedModel]);
  const slash = resolvedModel.indexOf("/");
  if (slash <= 0 || slash === resolvedModel.length - 1) return [...forms];
  const provider = resolvedModel.slice(0, slash);
  const model = resolvedModel.slice(slash + 1);
  for (const id of await getProviderSearchPool(provider)) {
    if (id) forms.add(`${id}/${model}`);
  }
  for (const node of await getCachedProviderNodes()) {
    const prefix = typeof node?.prefix === "string" ? node.prefix.trim() : "";
    if (node?.id === provider && prefix && !getProviderById(resolveProviderId(prefix))) {
      forms.add(`${prefix}/${model}`);
    }
  }
  return [...forms];
}
