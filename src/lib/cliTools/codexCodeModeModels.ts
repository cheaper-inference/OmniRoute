import { resolveProviderAlias } from "@omniroute/open-sse/services/model.ts";
import { listModelCapabilityOverrides } from "@/lib/db/modelCapabilityOverrides";
import { getProviderPrefixIndex } from "@/lib/providerNodePrefixes";

/** The provider part of a `code_mode` override for a combo or an auto route. */
const COMBO_TARGET = "combo";

/**
 * Which catalog ids the operator opted in to Code Mode with a `code_mode` override (#24227).
 * Overrides are stored under the canonical provider, catalog ids carry its alias or node prefix.
 * Never throws: without the overrides every model keeps the plain shell tools.
 */
export async function loadCodeModeModels(): Promise<(id: string, isCombo: boolean) => boolean> {
  const targets = new Set(
    listModelCapabilityOverrides()
      .filter((override) => override.key === "code_mode" && override.value === true)
      .map((override) => override.target)
  );
  if (targets.size === 0) return () => false;

  const prefixToNode = await getProviderPrefixIndex().then(
    (index) => index.prefixToNode,
    () => new Map<string, string>()
  );
  return (id, isCombo) => {
    const slash = id.indexOf("/");
    if (isCombo || slash < 0) {
      // `auto/cheap` is a combo row too, and already has the form of a target.
      return targets.has(`${COMBO_TARGET}/${id}`) || (id.startsWith("auto/") && targets.has(id));
    }
    const prefix = id.slice(0, slash);
    const provider = prefixToNode.get(prefix) || resolveProviderAlias(prefix) || prefix;
    return targets.has(`${provider}${id.slice(slash)}`);
  };
}
