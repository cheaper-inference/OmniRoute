import {
  LLMTR_CHAT_URL,
  LLMTR_VALIDATION_MODEL,
} from "@omniroute/open-sse/config/providers/registry/llmtr/index.ts";
import { validateDirectChatProvider } from "./directChatProbe";
import { buildBearerHeaders } from "./headers";
import { resolveV1ChatCompletionsUrl } from "./urlHelpers";

export function validateLlmtrProvider({
  apiKey,
  providerSpecificData,
}: {
  apiKey: string;
  providerSpecificData?: { baseUrl?: string; validationModelId?: string } | null;
}) {
  // The public /v1/models route also returns 200 for rejected keys.
  const metadata = providerSpecificData ?? {};
  const url = resolveV1ChatCompletionsUrl(metadata.baseUrl || LLMTR_CHAT_URL);
  return validateDirectChatProvider({
    url,
    headers: buildBearerHeaders(apiKey, metadata),
    body: {
      model: metadata.validationModelId || LLMTR_VALIDATION_MODEL,
      messages: [{ role: "user", content: "test" }],
      max_tokens: 1,
    },
    providerSpecificData: metadata,
  });
}
