import { isOpenAIResponsesStoreEnabled } from "@/lib/providers/requestDefaults";
import { CHATGPT_WEB_CODEX_PROVIDER_ID } from "@/shared/constants/chatgptWebCodex";

type JsonRecord = Record<string, unknown>;

function toRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

/** Provider-owned state takes precedence over the connection's storage setting. */
export function requiresStatelessResponses(
  provider: unknown,
  credentials: unknown,
  usesResponsesFormat: () => boolean
): boolean {
  if (provider === CHATGPT_WEB_CODEX_PROVIDER_ID) return false;
  if (!usesResponsesFormat()) return false;

  // `previous_response_id` is only safe when the upstream actually keeps
  // Responses state. OmniRoute defaults to stateless upstream calls, so auto
  // strips unless the connection explicitly opts into OpenAI Responses storage.
  const providerSpecificData = toRecord(toRecord(credentials).providerSpecificData);
  return !isOpenAIResponsesStoreEnabled(providerSpecificData);
}
