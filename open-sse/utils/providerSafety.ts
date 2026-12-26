import { isRegisteredFeatureFlagEnabled } from "./registeredFeatureFlag.ts";

/**
 * Default-off feature flag (#17049): keep explicit provider safety stops as terminal,
 * request-scoped refusals through error projection and combo routing.
 */
export const PROVIDER_SAFETY_STOPS_TERMINAL_FLAG = "PROVIDER_SAFETY_STOPS_TERMINAL";
export const OPENROUTER_GUARDRAIL_CODE = "openrouter_prompt_injection_block";
const OPENROUTER_GUARDRAIL_MESSAGE = "Request blocked: prompt injection patterns detected";

/** Explicit protocol safety-stop codes (plus the bounded local label for the legacy shape). */
export const PROVIDER_SAFETY_ERROR_CODES: ReadonlySet<string> = new Set([
  "misalignment_policy_violation",
  "content_policy_violation",
  "provider_safety_rejection",
  "cyber_policy",
]);

export function isProviderSafetyStopsEnabled(): boolean {
  return isRegisteredFeatureFlagEnabled(PROVIDER_SAFETY_STOPS_TERMINAL_FLAG);
}

/** True when `value` is a safety-stop code and the flag lets it through the public allowlists. */
export function isPublicProviderSafetyCode(value: string): boolean {
  const code = value.toLowerCase();
  return (
    (PROVIDER_SAFETY_ERROR_CODES.has(code) || code === OPENROUTER_GUARDRAIL_CODE) &&
    isProviderSafetyStopsEnabled()
  );
}

export interface ProviderSafetyInput {
  status?: unknown;
  code?: unknown;
  type?: unknown;
  message?: unknown;
}

/** Account-health handling must not depend on the public error-projection flag. */
export function isRequestScopedMisalignmentRefusal(input: ProviderSafetyInput): boolean {
  return (input.status === 400 || input.status === 403) && matchProviderSafetyStop(input) !== null;
}

export function isOpenRouterGuardrailCode(status: unknown, code: unknown): boolean {
  return status === 403 && code === OPENROUTER_GUARDRAIL_CODE;
}

/** Match the documented OpenRouter error envelope, not generic 403s or message fragments. */
export function isOpenRouterGuardrailRefusalBody(status: number, body: unknown): boolean {
  if (status !== 403) return false;
  const error = parseErrorBody(body, true);
  if (error?.code !== 403 || error.message !== OPENROUTER_GUARDRAIL_MESSAGE) return false;
  const patterns = (error.metadata as { patterns?: unknown } | null)?.patterns;
  return Array.isArray(patterns) && patterns.length > 0 && typeof patterns[0] === "string";
}

/**
 * Match an explicit protocol safety stop by its structured fields, without inferring a
 * private detector from prose. Independent of PROVIDER_SAFETY_STOPS_TERMINAL: account
 * health decisions use it regardless of how the stop is routed.
 */
export function matchProviderSafetyStop(
  input: ProviderSafetyInput
): { status: number; code: string } | null {
  if (isOpenRouterGuardrailCode(input.status, input.code)) {
    return { status: 403, code: OPENROUTER_GUARDRAIL_CODE };
  }
  let code = typeof input.code === "string" ? input.code : "";
  if (!PROVIDER_SAFETY_ERROR_CODES.has(code)) {
    if (!isLegacySafetyRejection(input)) return null;
    // A bounded local label preserves a legacy stop without inventing its upstream code.
    code = "provider_safety_rejection";
  }
  const status =
    input.status ??
    (code === "misalignment_policy_violation" || code === "cyber_policy" ? 403 : 400);
  if (status !== 400 && status !== 403) return null;
  return { status, code };
}

/** The legacy shape: no protocol code, only the exact invalid_request_error safety message. */
function isLegacySafetyRejection(input: ProviderSafetyInput): boolean {
  return (
    (input.code === undefined ||
      input.code === null ||
      input.code === "" ||
      input.code === "invalid_request_error" ||
      input.code === "bad_request") &&
    input.type === "invalid_request_error" &&
    input.message ===
      "This request was blocked by our safety systems. Reason: Potentially unintended activity."
  );
}

/**
 * Classify explicit protocol safety stops for routing. Returns null unless
 * PROVIDER_SAFETY_STOPS_TERMINAL is on, so every caller keeps its existing handling by default.
 */
export function classifyProviderSafetyError(
  input: ProviderSafetyInput
): { status: number; code: string } | null {
  if (!isProviderSafetyStopsEnabled()) return null;
  return matchProviderSafetyStop(input);
}

function parseErrorBody(body: unknown, requireEnvelope = false): Record<string, unknown> | null {
  let value = body;
  if (typeof value === "string") {
    try {
      value = JSON.parse(value);
    } catch {
      return null; // a non-JSON body cannot carry a structured safety code
    }
  }
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const record = value as Record<string, unknown>;
  return envelopeError(record) ?? (requireEnvelope ? null : record);
}

/** The `error` object of an envelope, top-level or under `response`. */
function envelopeError(record: Record<string, unknown>): Record<string, unknown> | null {
  const error = record.error;
  if (error && typeof error === "object" && !Array.isArray(error)) {
    return error as Record<string, unknown>;
  }
  const nested =
    record.response && typeof record.response === "object" && !Array.isArray(record.response)
      ? (record.response as Record<string, unknown>).error
      : undefined;
  return nested && typeof nested === "object" && !Array.isArray(nested)
    ? (nested as Record<string, unknown>)
    : null;
}

/**
 * True when an upstream error body (string or parsed) is an explicit provider safety stop
 * for the given HTTP status. Flag-independent; used to keep request-scoped refusals out of
 * account health state.
 */
export function isProviderSafetyRefusalBody(status: number, body: unknown): boolean {
  if (isOpenRouterGuardrailRefusalBody(status, body)) return true;
  const error = parseErrorBody(body);
  if (!error) return false;
  return (
    matchProviderSafetyStop({
      status,
      code: error.code,
      type: error.type,
      message: error.message,
    }) !== null
  );
}
