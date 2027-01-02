import { VOIGHT_API_BASE_URL } from "@omniroute/open-sse/config/providers/registry/voight/index.ts";
import { buildBearerHeaders } from "./headers";
import { validationRead } from "./transport";

export async function validateVoightProvider({
  apiKey,
  providerSpecificData,
}: {
  apiKey: string;
  providerSpecificData?: Record<string, unknown> | null;
}) {
  // The model catalog is public. The key endpoint authenticates the key without running chat.
  const response = await validationRead(`${VOIGHT_API_BASE_URL}/key`, {
    method: "GET",
    headers: buildBearerHeaders(apiKey, providerSpecificData),
  });

  if (response.ok) return { valid: true, error: null };
  if (response.status === 401 || response.status === 403) {
    return { valid: false, error: "Invalid API key" };
  }
  return { valid: false, error: `Validation failed: ${response.status}` };
}
