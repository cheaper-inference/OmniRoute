import { asRecord } from "./helpers";
import { normalizeOpenAiLikeModelsResponse } from "./normalizers";

export interface BuildOpenAiStyleModelsCandidatesOptions {
  baseUrl: string;
  byteplusBaseUrl?: string | null;
  modelsPath?: string | null;
  /**
   * Optional `RegistryEntry.modelsUrl` used when no connection-level custom baseUrl,
   * BytePlus override, or custom `modelsPath` is configured.
   */
  registryModelsUrl?: string | null;
}

/**
 * Build ordered, deduplicated `/models` probe URLs for OpenAI-compatible, local
 * OpenAI-style, and named OpenAI-style providers.
 *
 * Fixes three URL-normalization bugs:
 * 1. Honors `RegistryEntry.modelsUrl` first when no custom baseUrl override is set
 *    (e.g. providers whose model endpoint is `/v1/api/models` rather than `/v1/api/v1/models`).
 * 2. Strips multiple trailing slashes (`/\/+$/`) instead of only a single trailing slash.
 * 3. Strips a trailing `/models` suffix before appending `/v1/models` or `/models` so an
 *    operator-supplied `.../v1/models` base URL never produces `.../v1/models/v1/models`
 *    or `.../v1/models/models`.
 */
export function buildOpenAiStyleModelsCandidates({
  baseUrl,
  byteplusBaseUrl,
  modelsPath,
  registryModelsUrl,
}: BuildOpenAiStyleModelsCandidatesOptions): string[] {
  const trimmedBaseUrl = baseUrl.trim().replace(/\/+$/, "");

  if (modelsPath) {
    return [`${trimmedBaseUrl}${modelsPath}`];
  }

  if (byteplusBaseUrl) {
    return [`${byteplusBaseUrl.trim().replace(/\/+$/, "")}/models`];
  }

  let base = trimmedBaseUrl;
  const hadInferenceOrModelsSuffix =
    base.endsWith("/chat/completions") || base.endsWith("/completions") || base.endsWith("/models");

  if (base.endsWith("/chat/completions")) {
    base = base.slice(0, -"/chat/completions".length);
  } else if (base.endsWith("/completions")) {
    base = base.slice(0, -"/completions".length);
  } else if (base.endsWith("/models")) {
    base = base.slice(0, -"/models".length);
  }
  base = base.replace(/\/+$/, "");

  // Strip trailing /v1 unconditionally so the next step re-adds it exactly once (#5899),
  // while guarding against a literal "scheme://v1" authority so the host is preserved.
  if (base.endsWith("/v1") && !base.endsWith("://v1")) {
    base = base.slice(0, -3);
  }

  const candidates: string[] = [];
  if (typeof registryModelsUrl === "string" && registryModelsUrl.trim().length > 0) {
    candidates.push(registryModelsUrl.trim().replace(/\/+$/, ""));
  }

  candidates.push(`${base}/v1/models`, `${base}/models`);

  if (trimmedBaseUrl.endsWith("/models")) {
    candidates.push(trimmedBaseUrl);
  } else if (!hadInferenceOrModelsSuffix) {
    candidates.push(`${trimmedBaseUrl}/models`);
  }

  return [...new Set(candidates)];
}

export type OpenAiStyleModelsPayloadInspection =
  { kind: "ok"; models: unknown[] } | { kind: "invalid"; authStatus?: 401 | 403 };

function extractHttpAuthStatus(value: unknown): 401 | 403 | undefined {
  if (value === 401 || value === "401") return 401;
  if (value === 403 || value === "403") return 403;
  return undefined;
}

/**
 * Validate and extract the model list from an HTTP-200 JSON payload returned by an
 * OpenAI-style `/models` endpoint.
 *
 * Some OpenAI-compatible gateways return HTTP 200 with a JSON error envelope
 * (`{ error: { message, code: 401 } }`, `{ success: false, ... }`) or a non-catalog
 * status payload (`{ status: "ok" }`) on an unimplemented `/v1/models` path. Treating
 * those payloads as `[]` prematurely aborts multi-endpoint probing and masks the
 * `local_catalog` fallback.
 */
export function inspectOpenAiStyleModelsPayload(
  data: unknown,
  options: { isNamedProvider: boolean; provider: string }
): OpenAiStyleModelsPayloadInspection {
  if (Array.isArray(data)) {
    return {
      kind: "ok",
      models: options.isNamedProvider
        ? normalizeOpenAiLikeModelsResponse(data, options.provider)
        : data,
    };
  }

  if (!data || typeof data !== "object") {
    return { kind: "invalid" };
  }

  const payload = asRecord(data);
  const errorObj = asRecord(payload.error);
  const hasErrorField =
    payload.error !== undefined && payload.error !== null && payload.error !== false;
  const hasNumericHttpError =
    (typeof payload.status === "number" && payload.status >= 400) ||
    (typeof payload.code === "number" && payload.code >= 400);

  if (hasErrorField || payload.success === false || hasNumericHttpError) {
    const authStatus =
      extractHttpAuthStatus(payload.status) ??
      extractHttpAuthStatus(payload.code) ??
      extractHttpAuthStatus(errorObj.status) ??
      extractHttpAuthStatus(errorObj.code);
    return authStatus ? { kind: "invalid", authStatus } : { kind: "invalid" };
  }

  const rawList = Array.isArray(payload.data)
    ? payload.data
    : Array.isArray(payload.models)
      ? payload.models
      : null;

  if (!rawList) {
    return { kind: "invalid" };
  }

  return {
    kind: "ok",
    models: options.isNamedProvider
      ? normalizeOpenAiLikeModelsResponse(data, options.provider)
      : rawList,
  };
}
