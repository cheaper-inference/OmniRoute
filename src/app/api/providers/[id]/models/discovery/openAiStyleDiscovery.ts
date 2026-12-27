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

function splitHttpOriginAndPathname(rawUrl: string): { origin: string; pathname: string } | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    const userInfo = parsed.username
      ? `${parsed.username}${parsed.password ? `:${parsed.password}` : ""}@`
      : "";
    const origin = `${parsed.protocol}//${userInfo}${parsed.host}`;
    const pathname = parsed.pathname.replace(/\/+$/, "");
    return { origin, pathname };
  } catch {
    return null;
  }
}

/**
 * Build ordered, deduplicated `/models` probe URLs for OpenAI-compatible, local
 * OpenAI-style, and named OpenAI-style providers.
 *
 * Fixes three URL-normalization bugs:
 * 1. Honors `RegistryEntry.modelsUrl` first when no custom baseUrl override is set
 *    (e.g. providers whose model endpoint is `/v1/api/models` rather than `/v1/api/v1/models`).
 * 2. Strips multiple trailing slashes (`/\/+$/`) instead of only a single trailing slash.
 * 3. Strips `/chat/completions`, `/completions`, `/models`, and `/v1` strictly from the
 *    parsed URL pathname so hostnames like `http://models`, `http://completions`, or
 *    `http://v1` keep their authority intact while `.../v1/models` paths never double `/models`.
 */
export function buildOpenAiStyleModelsCandidates({
  baseUrl,
  byteplusBaseUrl,
  modelsPath,
  registryModelsUrl,
}: BuildOpenAiStyleModelsCandidatesOptions): string[] {
  const trimmedBaseUrl = baseUrl.trim().replace(/\/+$/, "");
  const parsed = splitHttpOriginAndPathname(trimmedBaseUrl);
  const normalizedBaseUrl = parsed ? `${parsed.origin}${parsed.pathname}` : trimmedBaseUrl;

  if (modelsPath) {
    return [`${normalizedBaseUrl}${modelsPath}`];
  }

  if (byteplusBaseUrl) {
    return [`${byteplusBaseUrl.trim().replace(/\/+$/, "")}/models`];
  }

  const candidates: string[] = [];
  if (typeof registryModelsUrl === "string" && registryModelsUrl.trim().length > 0) {
    candidates.push(registryModelsUrl.trim().replace(/\/+$/, ""));
  }

  if (parsed) {
    let basePathname = parsed.pathname;
    const hadInferenceOrModelsSuffix =
      basePathname.endsWith("/chat/completions") ||
      basePathname.endsWith("/completions") ||
      basePathname.endsWith("/models");

    if (basePathname.endsWith("/chat/completions")) {
      basePathname = basePathname.slice(0, -"/chat/completions".length);
    } else if (basePathname.endsWith("/completions")) {
      basePathname = basePathname.slice(0, -"/completions".length);
    } else if (basePathname.endsWith("/models")) {
      basePathname = basePathname.slice(0, -"/models".length);
    }
    basePathname = basePathname.replace(/\/+$/, "");

    if (basePathname.endsWith("/v1")) {
      basePathname = basePathname.slice(0, -"/v1".length);
    }

    const base = `${parsed.origin}${basePathname}`;
    candidates.push(`${base}/v1/models`, `${base}/models`);

    if (parsed.pathname.endsWith("/models")) {
      candidates.push(normalizedBaseUrl);
    } else if (!hadInferenceOrModelsSuffix) {
      candidates.push(`${normalizedBaseUrl}/models`);
    }

    return [...new Set(candidates)];
  }

  let base = trimmedBaseUrl;
  const hadInferenceOrModelsSuffix =
    (base.endsWith("/chat/completions") && !base.endsWith("://chat/completions")) ||
    (base.endsWith("/completions") && !base.endsWith("://completions")) ||
    (base.endsWith("/models") && !base.endsWith("://models"));

  if (base.endsWith("/chat/completions") && !base.endsWith("://chat/completions")) {
    base = base.slice(0, -"/chat/completions".length);
  } else if (base.endsWith("/completions") && !base.endsWith("://completions")) {
    base = base.slice(0, -"/completions".length);
  } else if (base.endsWith("/models") && !base.endsWith("://models")) {
    base = base.slice(0, -"/models".length);
  }
  base = base.replace(/\/+$/, "");

  // Strip trailing /v1 unconditionally so the next step re-adds it exactly once (#5899),
  // while guarding against a literal "scheme://v1" authority so the host is preserved.
  if (base.endsWith("/v1") && !base.endsWith("://v1")) {
    base = base.slice(0, -3);
  }

  candidates.push(`${base}/v1/models`, `${base}/models`);

  if (trimmedBaseUrl.endsWith("/models") && !trimmedBaseUrl.endsWith("://models")) {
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
