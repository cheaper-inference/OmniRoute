import { buildBearerHeaders } from "./headers";
import { validationRead } from "./transport";

export async function validateGenmagicProvider({
  apiKey,
  providerSpecificData,
}: {
  apiKey: string;
  providerSpecificData?: Record<string, unknown> | null;
}) {
  // The model catalog is public. GET /api/v1/usage authenticates the key without spending credits.
  const response = await validationRead("https://genmagic.co/api/v1/usage", {
    method: "GET",
    headers: buildBearerHeaders(apiKey, providerSpecificData),
  });

  if (response.ok) return { valid: true, error: null };
  if (response.status === 429) {
    return {
      valid: true,
      error: null,
      warning: "Provider accepted the key but is rate limited (429)",
    };
  }
  if (response.status === 401 || response.status === 403) {
    return { valid: false, error: "Invalid API key" };
  }
  return { valid: false, error: `Validation failed: ${response.status}` };
}
