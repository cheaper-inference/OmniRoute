import {
  createProxyDispatcher,
  isRelayType,
  isSocks5ProxyEnabled,
  proxyConfigToUrl,
  proxyUrlForLogs,
} from "@omniroute/open-sse/utils/proxyDispatcher.ts";
import { probeTestLocation } from "@/lib/proxyTestLocation";
import { testProxySchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { createErrorResponse, createErrorResponseFromUnknown } from "@/lib/api/errorResponse";

import { extractRelayAuth, getProxyById } from "@/lib/db/proxies";
import { looksEncrypted } from "@/lib/db/encryption";
import { checkCloudflareRelay } from "@/lib/proxyRelay/cloudflareCheck";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { CLOUD_METADATA_BLOCKED_MESSAGE } from "@/shared/network/outboundUrlGuard";
import { arePrivateProviderUrlsAllowed } from "@/shared/network/outboundUrlGuardPolicy";
import { isBlockedProxyHost } from "@/shared/network/proxyHostGuard";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { buildRelayTestResult, RELAY_TEST_TIMEOUT_MS } from "./relayTestResult";
import { recordRelayProbe } from "@/lib/db/relayProbeStats";

const BASE_SUPPORTED_PROXY_TYPES = new Set(["http", "https"]);

function usableRelayToken(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const trimmed = value.trim();
  if (!trimmed || trimmed === "***" || /^\*+$/.test(trimmed) || looksEncrypted(trimmed)) {
    return false;
  }
  for (let i = 0; i < trimmed.length; i++) {
    const code = trimmed.charCodeAt(i);
    if (code <= 0x20 || code === 0x7f || code > 0x7e) return false;
  }
  return true;
}

function isUndecryptableRelayNotes(notes: string | null | undefined): boolean {
  if (!notes || extractRelayAuth(notes) !== undefined) return false;
  try {
    const parsed = JSON.parse(notes) as { relayAuthEnc?: unknown };
    return typeof parsed?.relayAuthEnc === "string" && looksEncrypted(parsed.relayAuthEnc);
  } catch {
    return false;
  }
}

/**
 * A relay is a public edge deployment, so a relay host on a private address (by name or by what
 * the name resolves to) is refused unless the operator opted in to private addresses.
 */
async function isBlockedRelayUrl(relayUrl: string): Promise<boolean> {
  if (!URL.canParse(relayUrl)) return true;
  const guard = arePrivateProviderUrlsAllowed() ? "block-metadata" : "public-only";
  return isBlockedProxyHost(new URL(relayUrl).hostname, guard);
}

function getErrorMessage(error: unknown, fallbackMessage: string): string {
  return sanitizeErrorMessage(error) || fallbackMessage;
}

function getSupportedProxyTypes() {
  if (isSocks5ProxyEnabled()) {
    return new Set([...BASE_SUPPORTED_PROXY_TYPES, "socks5"]);
  }
  return BASE_SUPPORTED_PROXY_TYPES;
}

function supportedTypesMessage() {
  return isSocks5ProxyEnabled() ? "http, https, or socks5" : "http or https";
}

/**
 * POST /api/settings/proxy/test — test proxy connectivity
 * Body: { proxy: { type, host, port, username?, password? } }
 * Returns: { success, publicIp?, country?, observedAt?, latencyMs?, error? }
 */
export async function POST(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return createErrorResponse({
      status: 400,
      message: "Invalid JSON body",
      type: "invalid_request",
    });
  }

  try {
    const validation = validateBody(testProxySchema, rawBody);
    if (isValidationFailure(validation)) {
      return createErrorResponse({
        status: 400,
        message: validation.error.message,
        details: validation.error.details,
        type: "invalid_request",
      });
    }
    // Keep the saved destination, family and credentials together.
    const { proxyId } = validation.data;
    const saved = proxyId ? await getProxyById(proxyId, { includeSecrets: true }) : null;
    if (proxyId && !saved) {
      return createErrorResponse({ status: 404, message: "Proxy not found", type: "not_found" });
    }
    const proxy = saved ?? validation.data.proxy;

    const proxyType = String(proxy.type || "http").toLowerCase();

    if (isRelayType(proxyType)) {
      const relayHost = proxy.host;
      const relayAuth = (saved ? extractRelayAuth(saved.notes) : proxy.password) ?? "";
      const relayUrl = `https://${relayHost}`;
      if (!usableRelayToken(relayAuth)) {
        const undecryptable = saved ? isUndecryptableRelayNotes(saved.notes) : false;
        recordRelayProbe(false);
        return Response.json({
          success: false,
          publicIp: null,
          authStatus: undecryptable ? "undecryptable" : "missing",
          error: undecryptable
            ? "Cannot decrypt the local relay credential. Restore the original storage key."
            : "No usable local relay auth credential. Recover the selected relay.",
        });
      }
      if (await isBlockedRelayUrl(relayUrl)) {
        return createErrorResponse({
          status: 400,
          message: "Blocked private or local relay host",
          type: "invalid_request",
        });
      }
      const start = Date.now();
      try {
        const res = await probeTestLocation({ relayUrl, relayAuth }, RELAY_TEST_TIMEOUT_MS);
        const relayResult = buildRelayTestResult({
          statusCode: res.statusCode,
          publicIp: res.location.publicIp,
          latencyMs: Date.now() - start,
          relayUrl,
          relayAuthPresent: relayAuth.length > 0,
          authCheck:
            proxyType === "cloudflare" && (res.statusCode === 401 || res.statusCode === 403)
              ? await checkCloudflareRelay(relayUrl, relayAuth, request.signal)
              : undefined,
          relayResponseHeaders: {
            get: (name: string) => {
              const value = res.headers[name.toLowerCase()];
              return value === undefined ? null : String(value);
            },
          },
        });
        // #5890: track relay probe outcomes so the dashboard can surface a
        // relayTested / relayAlive pulse and flag an unhealthy sidecar backend.
        recordRelayProbe(relayResult.success);
        // #5716: a relay that *responds* non-200 (e.g. 401 auth mismatch) used to
        // return `success:false` with no reason and no log — a silent failure.
        if (!relayResult.success) {
          console.warn(`[ProxyTest] relay ${relayHost}: ${relayResult.error}`);
        }
        return Response.json({ ...relayResult, ...res.location });
      } catch (relayErr) {
        const message =
          relayErr instanceof Error && relayErr.name === "AbortError"
            ? `Connection timeout (${RELAY_TEST_TIMEOUT_MS / 1000}s)`
            : "Relay test failed";
        console.warn(`[ProxyTest] relay ${relayHost} request failed: ${message}`);
        return Response.json({
          success: false,
          error: message,
          latencyMs: Date.now() - start,
          proxyUrl: relayUrl,
        });
      }
    }

    if (proxyType === "socks5" && !isSocks5ProxyEnabled()) {
      return createErrorResponse({
        status: 400,
        message: "SOCKS5 proxy is disabled (set ENABLE_SOCKS5_PROXY=true to enable)",
        type: "invalid_request",
      });
    }
    if (proxyType.startsWith("socks") && proxyType !== "socks5") {
      return createErrorResponse({
        status: 400,
        message: `proxy.type must be ${supportedTypesMessage()}`,
        type: "invalid_request",
      });
    }
    if (!getSupportedProxyTypes().has(proxyType)) {
      return createErrorResponse({
        status: 400,
        message: `proxy.type must be ${supportedTypesMessage()}`,
        type: "invalid_request",
      });
    }

    let proxyUrl: string;
    try {
      const normalizedProxyUrl = proxyConfigToUrl(
        {
          type: proxyType,
          host: proxy.host,
          port: proxy.port,
          family: saved?.family,
          username: proxy.username || "",
          password: proxy.password || "",
        },
        { allowSocks5: isSocks5ProxyEnabled() }
      );
      if (!normalizedProxyUrl) {
        return createErrorResponse({
          status: 400,
          message: "Invalid proxy configuration",
          type: "invalid_request",
        });
      }
      proxyUrl = normalizedProxyUrl;
    } catch (proxyError) {
      return createErrorResponse({
        status: 400,
        message: getErrorMessage(proxyError, "Invalid proxy configuration"),
        type: "invalid_request",
      });
    }

    // A proxy on the local network is the point of this branch; a cloud-metadata host never is.
    // Judge the host of the finished URL: that is the one the dispatcher connects to.
    if (await isBlockedProxyHost(new URL(proxyUrl).hostname, "block-metadata")) {
      return createErrorResponse({
        status: 400,
        message: CLOUD_METADATA_BLOCKED_MESSAGE,
        type: "invalid_request",
      });
    }

    const publicProxyUrl = proxyUrlForLogs(proxyUrl);

    const startTime = Date.now();
    const dispatcher = createProxyDispatcher(proxyUrl);

    try {
      const { location } = await probeTestLocation({ dispatcher }, 10_000);
      return Response.json({
        success: true,
        ...location,
        latencyMs: Date.now() - startTime,
        proxyUrl: publicProxyUrl,
      });
    } catch (fetchError) {
      const message =
        fetchError instanceof Error && fetchError.name === "AbortError"
          ? "Connection timeout (10s)"
          : getErrorMessage(fetchError, "Connection failed");
      // #5716: surface the reason in server logs — a failing proxy test was silent.
      console.warn(`[ProxyTest] ${proxyType} proxy ${publicProxyUrl} failed: ${message}`);
      return Response.json({
        success: false,
        error: message,
        latencyMs: Date.now() - startTime,
        proxyUrl: publicProxyUrl,
      });
    }
  } catch (error) {
    return createErrorResponseFromUnknown(error, "Unexpected server error");
  }
}
