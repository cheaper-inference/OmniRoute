import { t } from "./i18n.mjs";
import { askServer } from "./runtime.mjs";

// This selects the management route, not the ID validator. The server owns
// compatible-node validation and hydrates the connection from that exact node.
export function usesProviderNodeNamespace(provider) {
  return provider.startsWith("openai-compatible-") || provider.startsWith("anthropic-compatible-");
}

export async function addProviderNodeKey(provider, apiKey, opts = {}) {
  const request = { method: "POST", body: { provider, apiKey, name: provider } };
  try {
    if (await askServer("/api/providers", request, opts)) {
      console.log(t("keys.added", { provider }));
      return 0;
    }
    console.error(t("common.serverOffline"));
  } catch (err) {
    console.error(t("common.error", { message: err.message }));
  }
  return 1;
}
