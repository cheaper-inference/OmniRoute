/**
 * A 401/403 with the exact `invalid_model` code or model-access message scopes
 * the denial to the requested model across providers. Explicit credential
 * failures take precedence. Kilo also uses `PAID_MODEL_AUTH_REQUIRED` for paid
 * models unavailable to the account, leaving its free models accessible.
 * Kimi Coding names the model, or its context size, that the plan does not include.
 * Hetzner answers 401 to a model the token cannot use, with a text of its own.
 */
import { resolveProviderId } from "../../../src/shared/constants/providers";
import { kimiRefusalScope } from "../kimiRefusal.ts";
import { getM365FailureScope } from "../m365ErrorPolicy.ts";

const MODEL_ACCESS_DENIAL_MESSAGE =
  /the model does not exist or you do not have access to it(?:[.!?\s]|$)/i;
const INVALID_MODEL_JSON_CODE = /["']code["']\s*:\s*["']invalid_model["']/i;
const INVALID_CREDENTIAL_MESSAGE =
  /\b(?:invalid|expired|revoked|missing)\s+(?:api[ -]?key|access[ -]?token|bearer[ -]?token)\b|\bauthentication expired\b/i;

/** Kilo's refusal of a paid model for a caller without an entitled account. */
export const KILO_PAID_MODEL_AUTH_REQUIRED = "PAID_MODEL_AUTH_REQUIRED";

/**
 * Hetzner's text for a missing, unknown or not allowed model. A bad token gets only "unauthorized".
 * https://docs.hetzner.com/ai/inference-api/troubleshooting/error-codes/ says the wording can change:
 * a text that does not match stays a credential failure.
 */
const HETZNER_MODEL_DENIAL_MESSAGE = /\binference error: unauthorized - unauthorized\b/i;

type StructuredUpstreamError = { code?: unknown; type?: unknown; message?: unknown } | null;

const KILO_PROVIDERS = new Set(["kilo-gateway", "kilocode"]);

const CLOUD_CODE_PROVIDERS = new Set(["antigravity", "agy"]);
const CLOUD_CODE_MODEL_DENIAL_REASON =
  /"reason"\s*:\s*"MODEL_NOT_AVAILABLE_FOR_(?:ACCOUNT|LICENSE)"/;

/** Cloud Code says this account may not use this model. A retry or a new token cannot change it. */
export function isCloudCodeModelNotAvailable(
  provider: string | null | undefined,
  status: number,
  ...bodies: unknown[]
): boolean {
  if (status !== 403 || !CLOUD_CODE_PROVIDERS.has(provider || "")) return false;
  return bodies.some((body) =>
    CLOUD_CODE_MODEL_DENIAL_REASON.test(
      typeof body === "string" ? body : (JSON.stringify(body) ?? "")
    )
  );
}

const ANTHROPIC_PROVIDERS = new Set(["claude", "anthropic"]);
const ANTHROPIC_MODEL_REFUSAL_MESSAGE =
  /^(?:model: \S|Access to this model requires an access grant)/i;

/**
 * Anthropic refuses one model with a 403 `permission_error`: the message starts with
 * `model: <id>`, or it asks for an access grant. The credential still serves the other models.
 */
function isAnthropicModelRefusal(
  provider: string | null | undefined,
  status: number,
  bodies: unknown[]
): boolean {
  if (status !== 403 || !provider || !ANTHROPIC_PROVIDERS.has(resolveProviderId(provider)))
    return false;
  return bodies.some((body) => {
    const error = asRecord(asRecord(body)?.error);
    return (
      error?.type === "permission_error" &&
      ANTHROPIC_MODEL_REFUSAL_MESSAGE.test(String(error.message ?? "").trim())
    );
  });
}

export function isModelScopedAccessDenial(
  provider: string | null | undefined,
  status: number,
  errorText: unknown,
  structuredError?: StructuredUpstreamError,
  upstreamErrorBody?: unknown
): boolean {
  if (getM365FailureScope(provider, status, errorText, structuredError) === "model") return true;
  if (isCloudCodeModelNotAvailable(provider, status, errorText, upstreamErrorBody)) return true;
  if (isKiloPaidModelAuthRequired(provider, status, errorText, structuredError, upstreamErrorBody))
    return true;
  const kimiScope = kimiRefusalScope(provider, status, errorText);
  if (kimiScope === "model" || kimiScope === "context") return true;
  if (isHetznerModelDenial(provider, status, errorText)) return true;
  if (isAnthropicModelRefusal(provider, status, [errorText, upstreamErrorBody])) return true;
  return isInvalidModelAccessDenial(status, errorText, structuredError);
}

export function isHetznerModelDenial(
  provider: string | null | undefined,
  status: number,
  errorText: unknown
): boolean {
  if (status !== 401 || typeof errorText !== "string") return false;
  if (!provider || resolveProviderId(provider) !== "hetzner") return false;
  return HETZNER_MODEL_DENIAL_MESSAGE.test(errorText);
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (value && typeof value === "object") return value as Record<string, unknown>;
  if (typeof value !== "string" || !value.trim().startsWith("{")) return null;
  try {
    const parsed: unknown = JSON.parse(value);
    return parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

/** `error_type`, `code`, `type`, `error.code` and `error.type` of a body (object or JSON text). */
function bodyCodes(body: unknown): unknown[] {
  const root = asRecord(body);
  if (!root) return [];
  const inner = asRecord(root.error);
  return [root.error_type, root.code, root.type, inner?.code, inner?.type];
}

function bodyMessages(body: unknown): string[] {
  const root = asRecord(body);
  if (!root) return typeof body === "string" ? [body] : [];
  const inner = asRecord(root.error);
  return [root.message, inner?.message, typeof root.error === "string" ? root.error : null].filter(
    (value): value is string => typeof value === "string"
  );
}

/** Only the exact code decides; the free-text message never does on its own. */
function isKiloPaidModelAuthRequired(
  provider: string | null | undefined,
  status: number,
  errorText: unknown,
  structuredError: StructuredUpstreamError | undefined,
  upstreamErrorBody: unknown
): boolean {
  if (!provider || !KILO_PROVIDERS.has(resolveProviderId(provider))) return false;
  if (status < 400 || status >= 500 || status === 429) return false;
  const messages = [
    ...bodyMessages(errorText),
    ...bodyMessages(upstreamErrorBody),
    structuredError?.message,
  ].filter((value): value is string => typeof value === "string");
  if (INVALID_CREDENTIAL_MESSAGE.test(messages.join(" "))) return false;
  const expected = KILO_PAID_MODEL_AUTH_REQUIRED.toLowerCase();
  return [
    structuredError?.code,
    structuredError?.type,
    ...bodyCodes(upstreamErrorBody),
    ...bodyCodes(errorText),
  ].some((value) => typeof value === "string" && value.trim().toLowerCase() === expected);
}

function isInvalidModelAccessDenial(
  status: number,
  errorText: unknown,
  structuredError?: StructuredUpstreamError
): boolean {
  if (status !== 401 && status !== 403) return false;
  let text = "";
  if (typeof errorText === "string") text = errorText;
  else {
    try {
      text = JSON.stringify(errorText ?? "");
    } catch {
      return false;
    }
  }
  const structuredMessage =
    typeof structuredError?.message === "string" ? structuredError.message : "";
  if (INVALID_CREDENTIAL_MESSAGE.test([text, structuredMessage].join(" "))) return false;
  return (
    (typeof structuredError?.code === "string" &&
      structuredError.code.toLowerCase() === "invalid_model") ||
    INVALID_MODEL_JSON_CODE.test(text) ||
    MODEL_ACCESS_DENIAL_MESSAGE.test(text)
  );
}
