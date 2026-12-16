/**
 * HouMinXi: one connection's failures must not open the breaker for every
 * account on that provider. A dead proxy still uses the provider key, because
 * it fails every account the same way.
 */
import { resolveProviderId } from "../../src/shared/constants/providers";

// Encode JS code units, not UTF-8: UTF-8 replaces isolated surrogates and
// could collapse distinct opaque account IDs into one breaker.
const CONNECTION_BREAKER_TAG = "v2:conn:u16:";
const CONNECTION_BREAKER_MAX_NAME = 2200;
const CONNECTION_BREAKER_MAX_FIELD = 200;
const BASE64URL = /^[A-Za-z0-9_-]+$/;

export function encodeConnectionCircuitBreakerName(provider: string, connectionId: string): string {
  return `${CONNECTION_BREAKER_TAG}${Buffer.from(provider, "utf16le").toString("base64url")}:${Buffer.from(connectionId, "utf16le").toString("base64url")}`;
}

export function decodeConnectionCircuitBreakerName(
  name: string
): { provider: string; connectionId: string } | null {
  if (!name.startsWith(CONNECTION_BREAKER_TAG) || name.length > CONNECTION_BREAKER_MAX_NAME)
    return null;
  const parts = name.slice(CONNECTION_BREAKER_TAG.length).split(":");
  if (parts.length !== 2 || !BASE64URL.test(parts[0]) || !BASE64URL.test(parts[1])) return null;
  const provider = Buffer.from(parts[0], "base64url").toString("utf16le");
  const connectionId = Buffer.from(parts[1], "base64url").toString("utf16le");
  if (!provider || !connectionId) return null;
  if (
    provider.length > CONNECTION_BREAKER_MAX_FIELD ||
    connectionId.length > CONNECTION_BREAKER_MAX_FIELD
  )
    return null;
  if (encodeConnectionCircuitBreakerName(provider, connectionId) !== name) return null;
  return { provider, connectionId };
}

export function connectionCircuitBreakerName(provider: string, connectionId: string): string {
  return encodeConnectionCircuitBreakerName(resolveProviderId(provider), connectionId);
}

export function failureCircuitBreakerName(
  provider: string,
  connectionId?: string | null,
  isNetworkError?: boolean
): string {
  if (connectionId && !isNetworkError) return connectionCircuitBreakerName(provider, connectionId);
  return resolveProviderId(provider);
}
