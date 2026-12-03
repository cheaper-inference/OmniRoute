import {
  adaptiveConnectionKey,
  resolveConnectionConcurrencyCap,
} from "./adaptiveConnectionConcurrency.ts";
import { getProviderDefaultConnectionConcurrency } from "./providerDefaultRateLimit.ts";
import { readResponseTextWithinCap } from "../utils/responseBodyCap.ts";

export function isKimiCoding(provider: unknown): provider is "kimi-coding" | "kimi-coding-apikey" {
  return provider === "kimi-coding" || provider === "kimi-coding-apikey";
}

export function kimiWireSlotKey(connectionId: string): string {
  return "kimi-wire:" + connectionId;
}

export function kimiConfiguredAccountCap(
  provider: string,
  configured: number | null | undefined,
  providerDefault: number | null | undefined = getProviderDefaultConnectionConcurrency(provider)
): number {
  return configured ?? providerDefault ?? 1;
}

export function resolveKimiAccountCap(
  provider: string,
  connectionId: string,
  configured: number | null | undefined,
  providerDefault: number | null | undefined = getProviderDefaultConnectionConcurrency(provider)
): number | null {
  // Preserve adaptive (-1), explicit caps and existing unlimited/default (0) semantics.
  return resolveConnectionConcurrencyCap(
    kimiConfiguredAccountCap(provider, configured, providerDefault),
    providerDefault,
    adaptiveConnectionKey(provider, connectionId)
  );
}

const providerMessage =
  "You've reached your concurrent request limit. Please wait for your ongoing requests to finish and try again.";
const busyMessage =
  /^(?:too many concurrent requests\.?|you(?:'ve| have) reached your concurrent request limit\.(?: please wait for your ongoing requests to finish and try again\.)?)$/i;
const envelopeTypes = new Set<unknown>([
  null,
  undefined,
  "rate_limit_error",
  "access_terminated_error",
]);

export function isTypedKimiConcurrency(
  provider: unknown,
  status: number,
  message: unknown,
  code: unknown,
  type: unknown
): boolean {
  if (!isKimiCoding(provider) || status !== 403 || typeof message !== "string") return false;
  const trimmed = message.trim();
  if (trimmed === providerMessage && code == null && type === "access_terminated_error") {
    return true;
  }
  const identifiers = [code, type];
  return (
    busyMessage.test(trimmed) &&
    identifiers.includes("concurrency_limit_exceeded") &&
    identifiers.every(
      (value) =>
        value == null || value === "concurrency_limit_exceeded" || value === "rate_limit_error"
    )
  );
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === "object" && !Array.isArray(value);

export function isKimiConcurrencyEnvelope(provider: unknown, body: unknown): boolean {
  if (!isKimiCoding(provider) || !isRecord(body) || !isRecord(body.error)) return false;
  if (
    Object.keys(body).some((key) => {
      if (key === "error" || (key === "type" && body.type === "error")) return false;
      return !(
        key === "request_id" &&
        typeof body.request_id === "string" &&
        /^[a-zA-Z0-9_.-]{1,128}$/.test(body.request_id)
      );
    })
  )
    return false;
  const err = body.error;
  if (Object.keys(err).some((key) => !["code", "type", "message"].includes(key))) return false;
  if (err.message === providerMessage && err.code == null && envelopeTypes.has(err.type))
    return true;
  return isTypedKimiConcurrency(provider, 403, err.message, err.code, err.type);
}

// Only locally constructed responses are marked. A matching header value supplied by a peer
// cannot suppress partitioned quota or credential bookkeeping.
const markerKey = Symbol.for("omniroute.kimiCapacityHeaders.v1");
const registry = globalThis as typeof globalThis & { [markerKey]?: WeakSet<Headers> };
const capacityHeaders = (registry[markerKey] ??= new WeakSet<Headers>());
export function isKimiCapacityObservation(headers?: Headers | null): boolean {
  return !!headers && capacityHeaders.has(headers);
}

export function hasKimiAuthDenial(headers: Headers | Record<string, string> | null): boolean {
  if (!headers) return false;
  const challenge =
    headers instanceof Headers
      ? headers.get("www-authenticate")
      : Object.entries(headers).find(([name]) => name.toLowerCase() === "www-authenticate")?.[1];
  if (!challenge?.trim()) return false;
  // A bare Bearer realm advertises authentication. A permission error or another
  // challenge must retain its original response even with concurrency wording.
  return !/^Bearer(?:\s+realm\s*=\s*(?:"[^"\\\r\n]*"|[A-Za-z0-9._-]+))?$/i.test(challenge.trim());
}

/** A provider's busy 403 may be reported as retryable to callers without feeding a synthetic 429 into the limiter. */
export async function normalizeKimiConcurrency(
  provider: string,
  response: Response
): Promise<Response> {
  if (
    !isKimiCoding(provider) ||
    response.status !== 403 ||
    !response.body ||
    response.bodyUsed ||
    hasKimiAuthDenial(response.headers)
  )
    return response;
  try {
    const text = await readResponseTextWithinCap(response.clone(), 8192);
    if (!isKimiConcurrencyEnvelope(provider, JSON.parse(text))) return response;
  } catch {
    // Unparseable or oversized errors retain their original status and body.
    return response;
  }
  const headers = new Headers(response.headers);
  if (!headers.has("retry-after")) headers.set("retry-after", "1");
  const normalized = new Response(response.body, { status: 429, headers });
  capacityHeaders.add(normalized.headers);
  return normalized;
}
