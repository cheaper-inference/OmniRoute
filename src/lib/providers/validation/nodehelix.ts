/**
 * NodeHelix key check. `GET https://nodehelix.io/api/v1/models` is public (returns HTTP 200
 * with no Authorization header or a bogus key), so the generic OpenAI-like probe would accept
 * any key string. Probe `POST /api/v1/chat/completions`, which authenticates the Bearer token
 * and returns 401 for invalid credentials.
 */
import {
  NODEHELIX_CHAT_URL,
  NODEHELIX_VALIDATION_MODEL,
} from "@omniroute/open-sse/config/providers/registry/nodehelix/index.ts";
import { validateDirectChatProvider } from "./directChatProbe";
import { buildBearerHeaders } from "./headers";
import { normalizeBaseUrl } from "./urlHelpers";

/**
 * Shape a NodeHelix base URL override into its `/api/v1/chat/completions` route.
 * Accepts the root origin (`https://nodehelix.io`), `/api`, `/api/v1`, `/api/v1/models`,
 * or a full `/chat/completions` URL.
 */
export function resolveNodeHelixChatUrl(baseUrl: string): string {
  const normalized = normalizeBaseUrl(baseUrl);
  if (!normalized) return NODEHELIX_CHAT_URL;
  if (normalized.endsWith("/chat/completions")) return normalized;
  const withoutModels = normalized.replace(/\/models$/, "");
  if (withoutModels.endsWith("/v1")) return `${withoutModels}/chat/completions`;
  if (withoutModels.endsWith("/api")) return `${withoutModels}/v1/chat/completions`;
  return `${withoutModels}/api/v1/chat/completions`;
}

export function validateNodeHelixProvider({
  apiKey,
  providerSpecificData,
}: {
  apiKey: string;
  providerSpecificData?: { baseUrl?: string; validationModelId?: string } | null;
}) {
  const metadata = providerSpecificData ?? {};
  const url = resolveNodeHelixChatUrl(metadata.baseUrl || NODEHELIX_CHAT_URL);
  return validateDirectChatProvider({
    url,
    headers: buildBearerHeaders(apiKey, metadata),
    body: {
      model: metadata.validationModelId || NODEHELIX_VALIDATION_MODEL,
      messages: [{ role: "user", content: "test" }],
      max_tokens: 1,
    },
    providerSpecificData: metadata,
  });
}
