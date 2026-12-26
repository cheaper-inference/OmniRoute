// src/shared/network/safeOutboundFetch.ts registers its guarded fetch here, so open-sse code
// can make SSRF-guarded outbound calls without importing src/ (boundary ratchet,
// scripts/quality/measure-boundary.mjs). Same process-wide symbol pattern as
// registeredCredentialRefresher.ts; startup (src/instrumentation-node.ts) loads the module
// before any request is served.
const SAFE_OUTBOUND_FETCH_KEY = Symbol.for("omniroute.safeOutboundFetch");

export type RegisteredSafeOutboundFetch = (
  url: string | URL,
  options: Record<string, unknown>
) => Promise<Response>;

export function registerSafeOutboundFetch(fetchImpl: RegisteredSafeOutboundFetch | null): void {
  const store = globalThis as Record<symbol, unknown>;
  if (fetchImpl) store[SAFE_OUTBOUND_FETCH_KEY] = fetchImpl;
  else delete store[SAFE_OUTBOUND_FETCH_KEY];
}

/** The registered guarded fetch, or null when src/shared/network/safeOutboundFetch.ts has not loaded. */
export function getRegisteredSafeOutboundFetch(): RegisteredSafeOutboundFetch | null {
  const fetchImpl = (globalThis as Record<symbol, unknown>)[SAFE_OUTBOUND_FETCH_KEY];
  return typeof fetchImpl === "function" ? (fetchImpl as RegisteredSafeOutboundFetch) : null;
}
