import { resolveProviderAlias } from "@omniroute/open-sse/services/model.ts";
import { listModelCapabilityOverrides } from "@/lib/db/modelCapabilityOverrides";
import { getProviderPrefixIndex } from "@/lib/providerNodePrefixes";

/** The provider part of a `code_mode` override for a combo, or for `auto` itself. */
const COMBO_TARGET = "combo";

/**
 * Which catalog ids the operator opted in to Code Mode with a `code_mode` override (#24227).
 * Overrides are stored under the canonical provider, catalog ids carry its alias or node prefix.
 * Never throws: without the overrides every model keeps the plain shell tools.
 */
export async function loadCodeModeModels(): Promise<(id: string) => boolean> {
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
  return (id) => {
    const slash = id.indexOf("/");
    if (slash < 0) return targets.has(`${COMBO_TARGET}/${id}`);
    const prefix = id.slice(0, slash);
    const provider = prefixToNode.get(prefix) || resolveProviderAlias(prefix) || prefix;
    return targets.has(`${provider}${id.slice(slash)}`);
  };
}
