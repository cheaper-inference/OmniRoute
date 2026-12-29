/**
 * NexRoute serves GET /v1/models WITHOUT authentication: a bogus or missing key gets 200 with
 * the full catalog, while POST /v1/chat/completions answers 401 for the same key. The generic
 * OpenAI-like probe returns `{valid:true}` on the first 2xx from /models, so the setup dialog
 * and the connection Test accepted any string as a NexRoute key.
 *
 * `POST /v1/chat/completions` is the authenticated route, so a single 1-token probe there is
 * the correct auth check — the same remedy applied to Zylo (#13828) and Inception Labs.
 */
import { getRegistryEntry } from "@omniroute/open-sse/config/providerRegistry.ts";
import { normalizeBaseUrl, resolveV1ChatCompletionsUrl } from "./urlHelpers";
import { buildBearerHeaders } from "./headers";
import { validateDirectChatProvider } from "./directChatProbe";

/** Cheapest chat model with tool calling; overridable via `validationModelId`. */
export const NEXROUTE_DEFAULT_VALIDATION_MODEL_ID = "glm-4.7-flash";

export async function validateNexrouteProvider({ apiKey, providerSpecificData = {} }: any) {
  const configuredBaseUrl =
    normalizeBaseUrl(providerSpecificData.baseUrl) ||
    getRegistryEntry("nexroute")?.baseUrl ||
    "https://nexroute.run/v1/chat/completions";

  return validateDirectChatProvider({
    url: resolveV1ChatCompletionsUrl(configuredBaseUrl),
    headers: buildBearerHeaders(apiKey, providerSpecificData),
    body: {
      model: providerSpecificData.validationModelId || NEXROUTE_DEFAULT_VALIDATION_MODEL_ID,
      messages: [{ role: "user", content: "test" }],
      max_tokens: 1,
    },
    providerSpecificData,
  });
}
