import { request as undiciRequest } from "undici";
import {
  createProxyDispatcher,
  isRelayType,
  isSocks5ProxyEnabled,
  proxyConfigToUrl,
  proxyUrlForLogs,
} from "@omniroute/open-sse/utils/proxyDispatcher.ts";
import { probeEchoTargets } from "@/lib/proxyEchoTarget";
import { testProxySchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { createErrorResponse, createErrorResponseFromUnknown } from "@/lib/api/errorResponse";

import { extractRelayAuth, getProxyById } from "@/lib/db/proxies";
import { looksEncrypted } from "@/lib/db/encryption";
import { checkCloudflareRelay } from "@/lib/proxyRelay/cloudflareCheck";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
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
 * Returns: { success, publicIp?, latencyMs?, error? }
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
      const start = Date.now();
      const controller2 = new AbortController();
      const timeout2 = setTimeout(() => controller2.abort(), RELAY_TEST_TIMEOUT_MS);
      try {
        // Send request to the relay URL with relay headers; relay forwards to ipify
        const res = await undiciRequest(`${relayUrl}/`, {
          method: "GET",
          signal: controller2.signal,
          headersTimeout: RELAY_TEST_TIMEOUT_MS,
          bodyTimeout: RELAY_TEST_TIMEOUT_MS,
          headers: {
            "x-relay-target": "https://api64.ipify.org",
            "x-relay-path": "/?format=json",
            "x-relay-auth": relayAuth,
          },
        });
        const text = await res.body.text();
        let parsedIp: { ip?: string } = {};
        try {
          parsedIp = JSON.parse(text) as { ip?: string };
        } catch {}
        const relayResult = buildRelayTestResult({
          statusCode: res.statusCode,
          publicIp: parsedIp.ip || null,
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
        return Response.json(relayResult);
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
      } finally {
        clearTimeout(timeout2);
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

    const publicProxyUrl = proxyUrlForLogs(proxyUrl);

    const startTime = Date.now();
    const dispatcher = createProxyDispatcher(proxyUrl);

    try {
      // #9694: an IPv4-only SOCKS5/SSH tunnel has no route to the IPv6-first
      // echo target and used to hang here until the deadline, reporting a
      // healthy proxy as dead. Each target gets its own slice of the budget.
      const { result: responseText } = await probeEchoTargets(async (url, timeoutMs) => {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), timeoutMs);
        try {
          const result = await undiciRequest(url, {
            method: "GET",
            dispatcher,
            signal: controller.signal,
            headersTimeout: timeoutMs,
            bodyTimeout: timeoutMs,
          });
          return await result.body.text();
        } finally {
          clearTimeout(timeout);
        }
      }, 10000);
      let parsed: { ip?: string };
      try {
        const parsedJson = JSON.parse(responseText);
        if (parsedJson && typeof parsedJson === "object") {
          parsed = parsedJson as { ip?: string };
        } else {
          parsed = { ip: String(parsedJson) };
        }
      } catch {
        parsed = { ip: responseText.trim() };
      }

      return Response.json({
        success: true,
        publicIp: parsed.ip || null,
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
