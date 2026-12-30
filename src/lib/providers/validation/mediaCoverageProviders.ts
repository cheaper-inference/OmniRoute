import { buildPineconeHeaders } from "@omniroute/open-sse/config/pinecone.ts";
import { resolveLocalProviderBaseUrl } from "@/shared/utils/localProviderBaseUrl";
import { applyCustomUserAgent } from "./headers";
import { validationRead, validationReadJson } from "./transport";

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
export const validateAkashmlProvider = bearerRead("https://api.akashml.com/v1/models");
export const validateIaskProvider = bearerRead("https://api.iask.ai/v1/modes");

/**
 * Laya's /health answers 200 to anyone. It adds the server's details only when the key is right,
 * or when the server asks for none (https://nandhakishorm.github.io/laya/http-api/).
 */
export async function validateLayaProvider({ apiKey, providerSpecificData }: MediaValidationInput) {
  const base = new URL(resolveLocalProviderBaseUrl("laya", providerSpecificData?.baseUrl) ?? "");
  const root = base.pathname.replace(/\/+$/, "").replace(/\/v1(?:\/systemone)?$/, "");
  const headers = apiKey ? { Authorization: `Bearer ${apiKey}` } : {};
  const { status, data } = await validationReadJson(
    `${base.origin}${root}/health`,
    { method: "GET", headers: applyCustomUserAgent(headers, providerSpecificData) },
    true
  );
  if (status !== 200) return { valid: false, error: `Validation failed: ${status}` };
  const hasDetails = data?.loaded !== undefined;
  return hasDetails ? { valid: true, error: null } : { valid: false, error: "Invalid API key" };
}

export function validateViduProvider({ apiKey, providerSpecificData }: MediaValidationInput) {
  return validateMediaRead(
    "https://api.vidu.com/ent/v2/credits",
    { Authorization: `Token ${apiKey}` },
    providerSpecificData
  );
}

export function validateAimodelrouterProvider({
  apiKey,
  providerSpecificData,
}: MediaValidationInput) {
  const rawBase =
    typeof providerSpecificData?.baseUrl === "string" && providerSpecificData.baseUrl.trim()
      ? providerSpecificData.baseUrl.trim().replace(/\/+$/, "").replace(/\/v1$/, "")
      : "https://api.aimodelrouter.ai";
  return validateMediaRead(
    `${rawBase}/v1/account/me`,
    { Authorization: `Bearer ${apiKey}` },
    providerSpecificData
  );
}
