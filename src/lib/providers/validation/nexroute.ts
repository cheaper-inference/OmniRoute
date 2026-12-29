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
import { normalizeOpenAIChatUrl } from "@omniroute/open-sse/executors/default/urlNormalizers.ts";
import { normalizeBaseUrl } from "./urlHelpers";
import { buildBearerHeaders } from "./headers";
import { validateDirectChatProvider } from "./directChatProbe";

/** Cheapest chat model with tool calling; overridable via `validationModelId`. */
export const NEXROUTE_DEFAULT_VALIDATION_MODEL_ID = "glm-4.7-flash";

export const NEXROUTE_HTTPS_REQUIRED_MESSAGE =
  "NexRoute requires an https:// base URL: the API key is sent as a Bearer token. Plain http is accepted for localhost only.";

const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

/**
 * A base URL override that would carry the Bearer key over plain http to a remote host.
 * Loopback is allowed: a local reverse proxy in front of NexRoute is a supported setup.
 */
export function isPlainHttpRemoteBaseUrl(baseUrl: string): boolean {
  try {
    const url = new URL(baseUrl);
    return url.protocol === "http:" && !LOOPBACK_HOSTS.has(url.hostname);
  } catch {
    return false;
  }
}

/**
 * The probe must hit exactly the route the executor would hit. `DefaultExecutor` resolves an
 * OpenAI-format provider's custom base URL through `normalizeOpenAIChatUrl()`, which keeps an
 * explicit `/chat/completions` endpoint and adds `/v1/chat/completions` to an API root.
 */
export function resolveNexrouteChatUrl(baseUrl: string): string {
  const normalized = normalizeBaseUrl(baseUrl);
  if (!normalized) return "";
  return normalizeOpenAIChatUrl(normalized);
}

export async function validateNexrouteProvider({ apiKey, providerSpecificData = {} }: any) {
  const override =
    typeof providerSpecificData.baseUrl === "string" ? providerSpecificData.baseUrl.trim() : "";
  if (override && isPlainHttpRemoteBaseUrl(override)) {
    return { valid: false, error: NEXROUTE_HTTPS_REQUIRED_MESSAGE };
  }

  const configuredBaseUrl =
    normalizeBaseUrl(override) ||
    getRegistryEntry("nexroute")?.baseUrl ||
    "https://nexroute.run/v1/chat/completions";

  return validateDirectChatProvider({
    url: resolveNexrouteChatUrl(configuredBaseUrl),
    headers: buildBearerHeaders(apiKey, providerSpecificData),
    body: {
      model: providerSpecificData.validationModelId || NEXROUTE_DEFAULT_VALIDATION_MODEL_ID,
      messages: [{ role: "user", content: "test" }],
      max_tokens: 1,
    },
    providerSpecificData,
  });
}
