import { isAnsweredByBuiltin } from "@/lib/providers/providerPrefixCollision";
import { isReservedProviderPrefix } from "@/shared/constants/reservedProviderPrefixes";
import { getProviderNodeIdsByPrefixSync, getProviderNodePrefixSync } from "../providers/nodePrefix";

/**
 * The public prefix of a custom provider node, or null when the id is not a node or when a
 * built-in provider has the same name: an allow rule on that name is the built-in provider's
 * (cf. blockedModelForms, #12899).
 */
export function getPublicNodePrefix(providerId: string): string | null {
  const prefix = getProviderNodePrefixSync(providerId);
  return prefix && !isReservedProviderPrefix(prefix) ? prefix : null;
}

/**
 * The names of a custom provider's model, the given one included: `<node-id>/<model>` goes with
 * the node's `<prefix>/<model>`, and a prefix goes with every node that routing searches for it.
 * A built-in provider's name counts until that provider is connected and answers to it (#17278).
 * Empty for any other model. For block and deny rules only.
 */
export function customProviderModelForms(modelId: string): string[] {
  const slash = modelId.indexOf("/");
  const provider = modelId.slice(0, Math.max(slash, 0)).trim();
  if (!provider) return [];
  const prefix = getProviderNodePrefixSync(provider);
  const others = prefix ? [prefix] : getProviderNodeIdsByPrefixSync(provider);
  if (others.length === 0 || isAnsweredByBuiltin(prefix ?? provider)) return [];
  return [provider, ...others].map((name) => `${name}${modelId.slice(slash)}`);
}
