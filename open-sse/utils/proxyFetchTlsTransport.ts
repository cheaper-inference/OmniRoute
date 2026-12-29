import { type TlsFetchOptions, TlsCircuitOpenError, guardTlsFirstByte } from "./tlsClient.ts";
import {
  markNoReplayResponse,
  markNoSameConnectionReplayResponse,
  markTransportReplayPolicy,
} from "./noReplayResponse.ts";
import { meterTrafficSend } from "./proxyTrafficTransport.ts";
import { isRegisteredFeatureFlagEnabled } from "./registeredFeatureFlag.ts";
import { tlsFingerprintProviderAllowed } from "./tlsFingerprintExclusions.ts";
import { sanitizeTransportError } from "./proxyTransportError.ts";
import {
  activeTlsClient,
  isTlsFingerprintEnabled,
  isTlsRequestEligible,
  isWreqProxySupported,
  getEffectiveSignal,
  getResponseTimeoutOverrideMs,
  isAmbiguousFailureReplaySafe,
  isPreSendConnectionError,
} from "./proxyFetchTransportSupport.ts";
import type { ProxyFetchDeps, TlsFingerprintStore } from "./proxyFetchTransport.ts";

export function isTlsSendEligible(
  input: RequestInfo | URL,
  options: RequestInit,
  target: string,
  store: TlsFingerprintStore | undefined,
  proxyUrl: string | null
): boolean {
  if (
    !isTlsFingerprintEnabled() ||
    !activeTlsClient.available ||
    !isTlsRequestEligible(input, options)
  )
    return false;
  if (!tlsFingerprintProviderAllowed(store?.provider, proxyUrl !== null, target)) return false;
  if (proxyUrl === null) return true;
  return (
    typeof store?.sessionScope === "string" &&
    store.sessionScope.trim().length > 0 &&
    isWreqProxySupported(proxyUrl)
  );
}

function hasTlsSessionCookies(error: unknown): boolean {
  return (
    !!error &&
    typeof error === "object" &&
    "sessionHadCookies" in error &&
    error.sessionHadCookies === true
  );
}

function throwTlsSendFailure(error: unknown, sessionHadCookies: boolean): never {
  if (error instanceof TlsCircuitOpenError) {
    throw markTransportReplayPolicy(error, markNoSameConnectionReplayResponse);
  }
  const failure = sanitizeTransportError(
    error,
    sessionHadCookies
      ? "TLS fingerprint request failed; stateful session cannot be replayed"
      : "TLS fingerprint request failed; request is not safe to replay",
    "TLS_FINGERPRINT_FAILED"
  );
  if (
    !isPreSendConnectionError(error) &&
    isRegisteredFeatureFlagEnabled("PROXY_STRICT_POST_REPLAY_ENABLED")
  ) {
    throw markTransportReplayPolicy(failure, markNoReplayResponse);
  }
  throw failure;
}

/** Existing TLS fallback contract: never replay caller aborts, unsafe bodies or cookie sessions. */
export async function tryTlsSend(
  input: RequestInfo | URL,
  options: RequestInit,
  target: string,
  store: TlsFingerprintStore | undefined,
  proxyUrl: string | null,
  trafficProxy: unknown,
  deps: ProxyFetchDeps
): Promise<Response | null> {
  try {
    const response = await meterTrafficSend(
      trafficProxy,
      input,
      options,
      () =>
        activeTlsClient.fetch(target, {
          method: options.method,
          headers: options.headers,
          body: options.body as TlsFetchOptions["body"],
          redirect: options.redirect,
          signal: getEffectiveSignal(input, options),
          timeoutMs: getResponseTimeoutOverrideMs(options) || undefined,
          proxy: proxyUrl,
          sessionScope: store?.sessionScope,
        }),
      deps.recordTraffic,
      async (raw) => {
        if (store) store.used = true;
        return guardTlsFirstByte(raw);
      }
    );
    return response;
  } catch (error) {
    if (getEffectiveSignal(input, options)?.aborted) throw error;
    const sessionHadCookies = hasTlsSessionCookies(error);
    if (!isAmbiguousFailureReplaySafe(input, options) || sessionHadCookies) {
      throwTlsSendFailure(error, sessionHadCookies);
    }
    console.warn(
      `[ProxyFetch] TLS fingerprint transport failed; using ${proxyUrl === null ? "direct" : "proxy"} dispatcher`
    );
    if (store) store.used = false;
    return null;
  }
}
