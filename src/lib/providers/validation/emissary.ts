/**
 * Emissary API-key validation: reads the router-model list (GET /v1/router-models), which
 * costs nothing. The key goes to the operator's configured base URL only, and a failure
 * reports a reason code, never upstream text.
 */

import {
  fetchRouterModels,
  resolveEmissaryBaseUrl,
  type EmissaryTransport,
} from "@omniroute/open-sse/services/emissary/client.ts";

export async function validateEmissaryProvider({
  apiKey,
  transport,
}: {
  apiKey?: string | null;
  transport?: EmissaryTransport;
}): Promise<{ valid: boolean; error: string | null; method?: string; warning?: string }> {
  const key = apiKey?.trim();
  if (!key) return { valid: false, error: "API key is required" };

  const baseUrl = resolveEmissaryBaseUrl();
  if (!baseUrl) return { valid: false, error: "Emissary unreachable (invalid_base_url)" };

  const result = await fetchRouterModels(
    { baseUrl, apiKey: key },
    { timeoutMs: 10_000, transport }
  );
  const valid = { valid: true, error: null, method: "emissary_router_models" };
  if (result.ok) return valid;

  // `strict: false` does not narrow the union by the boolean `ok`.
  const { reason, status } = result as { reason: string; status?: number };
  if (status === 429) return { ...valid, warning: "Rate limited, but credentials appear valid" };
  if (reason === "unauthorized") return { valid: false, error: "Invalid API key" };
  return { valid: false, error: `Emissary unreachable (${reason})` };
}
