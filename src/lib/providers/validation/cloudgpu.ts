import { buildBearerHeaders } from "./headers";
import { validationRead } from "./transport";

export async function validateCloudgpuProvider({
  apiKey,
  providerSpecificData,
}: {
  apiKey: string;
  providerSpecificData?: Record<string, unknown> | null;
}) {
  // The model catalog is public. The account endpoint authenticates the key without running chat.
  const response = await validationRead("https://cloudgpu.app/v1/gpu/account", {
    method: "GET",
    headers: buildBearerHeaders(apiKey, providerSpecificData),
  });

  if (response.ok) return { valid: true, error: null };
  if (response.status === 401 || response.status === 403) {
    return { valid: false, error: "Invalid API key" };
  }
  return { valid: false, error: `Validation failed: ${response.status}` };
}
