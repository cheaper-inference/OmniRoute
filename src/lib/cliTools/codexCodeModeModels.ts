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
  const saved = new Map(
    listModelCapabilityOverrides()
      .filter((override) => override.key === "code_mode")
      .map((override) => [override.target, override.value === true])
  );
  if (![...saved.values()].includes(true)) return () => false;

  const prefixToNode = await getProviderPrefixIndex().then(
    (index) => index.prefixToNode,
    () => new Map<string, string>()
  );
  return (id, isCombo) => {
    const slash = id.indexOf("/");
    if (isCombo || slash < 0) {
      // `auto/cheap` is a combo row too, and already has the form of a target.
      return (
        saved.get(`${COMBO_TARGET}/${id}`) === true ||
        (id.startsWith("auto/") && saved.get(id) === true)
      );
    }
    const prefix = id.slice(0, slash);
    const model = id.slice(slash);
    // A node that kept a built-in's name can have a value saved under the built-in before.
    const nodeId = prefixToNode.get(prefix);
    const own = nodeId ? saved.get(`${nodeId}${model}`) : undefined;
    return own ?? saved.get(`${resolveProviderAlias(prefix) || prefix}${model}`) ?? false;
  };
}
