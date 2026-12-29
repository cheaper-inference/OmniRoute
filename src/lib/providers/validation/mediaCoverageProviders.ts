import { buildPineconeHeaders } from "@omniroute/open-sse/config/pinecone.ts";
import { applyCustomUserAgent } from "./headers";
import { validationRead } from "./transport";

// Follow the unsupported-validation path for APIs whose only probe would submit work.
export function validateOcrWithoutKeyProbe() {
  return { valid: false, error: "Provider validation not supported", unsupported: true };
}

interface MediaValidationInput {
  apiKey: string;
  providerSpecificData?: Record<string, unknown>;
}

/** Checks a key with a read that submits no work. */
export async function validateMediaRead(
  url: string,
  headers: Record<string, string>,
  providerSpecificData: MediaValidationInput["providerSpecificData"]
) {
  const response = await validationRead(url, {
    method: "GET",
    headers: applyCustomUserAgent(headers, providerSpecificData),
  });
  await response.body?.cancel().catch(() => {});
  if (response.ok) return { valid: true, error: null };
  if (response.status === 401 || response.status === 403) {
    return { valid: false, error: "Invalid API key" };
  }
  return { valid: false, error: `Validation failed: ${response.status}` };
}

export function validateLlamaParseProvider({ apiKey, providerSpecificData }: MediaValidationInput) {
  return validateMediaRead(
    "https://api.cloud.llamaindex.ai/api/v2/parse",
    { Authorization: `Bearer ${apiKey}` },
    providerSpecificData
  );
}

export function validateDatalabProvider({ apiKey, providerSpecificData }: MediaValidationInput) {
  return validateMediaRead(
    "https://www.datalab.to/api/v1/user_health",
    { "X-API-Key": apiKey },
    providerSpecificData
  );
}

export function validateUnstructuredProvider({
  apiKey,
  providerSpecificData,
}: MediaValidationInput) {
  return validateMediaRead(
    "https://transform.unstructured.io/api/v2/jobs?limit=1",
    { "unstructured-api-key": apiKey },
    providerSpecificData
  );
}

export function validatePineconeProvider({ apiKey, providerSpecificData }: MediaValidationInput) {
  return validateMediaRead(
    "https://api.pinecone.io/models",
    buildPineconeHeaders(apiKey),
    providerSpecificData
  );
}

const bearerRead =
  (url: string) =>
  ({ apiKey, providerSpecificData }: MediaValidationInput) =>
    validateMediaRead(url, { Authorization: `Bearer ${apiKey}` }, providerSpecificData);

export const validateLumenfallProvider = bearerRead("https://api.lumenfall.ai/v1/balance");
export const validateMoondreamProvider = bearerRead("https://api.moondream.ai/v1/models");
export const validateVarosityProvider = bearerRead("https://varosity.ai/api/v1/models?kind=video");

export function validateViduProvider({ apiKey, providerSpecificData }: MediaValidationInput) {
  return validateMediaRead(
    "https://api.vidu.com/ent/v2/credits",
    { Authorization: `Token ${apiKey}` },
    providerSpecificData
  );
}
