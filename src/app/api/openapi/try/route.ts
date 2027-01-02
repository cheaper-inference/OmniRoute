/**
 * API: OpenAPI "Try It" Proxy
 * POST — forwards a request to a local endpoint and returns the result
 */

import { z } from "zod";
import { NextRequest, NextResponse } from "next/server";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import {
  INTERNAL_CALL_HEADER,
  INTERNAL_TEST_HEADER,
  effectivePort,
  internalCallHeaders,
  listenPort,
} from "@omniroute/open-sse/utils/selfHop";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import {
  AUTHZ_HEADER_TRUSTED_CLIENT_IP,
  AUTHZ_HEADER_TRUSTED_PEER_IP,
} from "@/server/authz/headers";
import { hopNamesPrivateClient } from "@/server/authz/peerContext";
import { isPrivateLanHost } from "@/server/authz/routeGuard";
import { getRequestPeerLocality } from "@/shared/utils/apiAuth";
import { validateBody, isValidationFailure } from "@/shared/validation/helpers";

const ALLOWED_TRY_PATH_PREFIXES = ["/api/", "/v1/", "/v1beta/", "/a2a", "/.well-known/agent.json"];
const BLOCKED_FORWARD_HEADERS = new Set([
  "connection",
  "content-length",
  "cookie",
  "host",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
  // Who is calling is stated by callerAddressHeaders(), never by the form.
  "cf-connecting-ip",
  "forwarded",
  "via",
  "x-real-ip",
  // Mark the server's own calls.
  INTERNAL_TEST_HEADER,
  INTERNAL_CALL_HEADER,
]);

function isAllowedTryPath(path: string): boolean {
  return ALLOWED_TRY_PATH_PREFIXES.some((prefix) => path.startsWith(prefix));
}

const tryRequestSchema = z.object({
  method: z
    .enum(["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"])
    .optional()
    .default("GET"),
  path: z
    .string()
    .min(1, "Path is required")
    .startsWith("/", "Path must start with /")
    .refine((value) => !value.startsWith("//"), "Path must be a same-origin path")
    .refine(isAllowedTryPath, "Path must target an OmniRoute API endpoint"),
  headers: z.record(z.string(), z.string()).optional().default({}),
  body: z.any().optional(),
});

function getRequestOrigin(request: NextRequest) {
  return request.nextUrl?.origin || new URL(request.url).origin;
}

function isBlockedForwardHeader(name: string): boolean {
  return BLOCKED_FORWARD_HEADERS.has(name) || name.startsWith("x-forwarded-");
}

function buildForwardHeaders(headers: Record<string, string>) {
  const forwardHeaders: Record<string, string> = {};

  for (const [key, value] of Object.entries(headers)) {
    const normalizedKey = key.trim().toLowerCase();
    if (!normalizedKey || isBlockedForwardHeader(normalizedKey)) continue;
    forwardHeaders[key] = value;
  }

  return forwardHeaders;
}

/** Reports the caller's address to the target, as the WebSocket relays do. */
function callerAddressHeaders(request: Request): Record<string, string> {
  const locality = getRequestPeerLocality(request);
  if (locality === "loopback") return {};
  const peer = request.headers.get(AUTHZ_HEADER_TRUSTED_PEER_IP) || "";
  const address = request.headers.get(AUTHZ_HEADER_TRUSTED_CLIENT_IP) || peer || "unknown";
  const named =
    locality === "lan" ||
    !isPrivateLanHost(address) ||
    hopNamesPrivateClient(peer, address, request.headers.get("cf-connecting-ip"));
  return named
    ? { "x-forwarded-for": address }
    : { "x-forwarded-for": address, "cf-connecting-ip": address };
}

export async function POST(request: NextRequest) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const rawBody = await request.json();
    const validation = validateBody(tryRequestSchema, rawBody);
    if (isValidationFailure(validation)) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const { method, path, headers, body: reqBody } = validation.data;

    const origin = getRequestOrigin(request);
    const targetUrl = new URL(path, origin);
    if (targetUrl.origin !== origin) {
      return NextResponse.json({ error: "Path must be same-origin" }, { status: 400 });
    }
    // Checked again here: building the URL resolves the dot segments.
    if (!isAllowedTryPath(targetUrl.pathname)) {
      return NextResponse.json(
        { error: "Path must target an OmniRoute API endpoint" },
        { status: 400 }
      );
    }

    const start = performance.now();

    // Forward cookies/auth from the original request
    const forwardHeaders = {
      ...buildForwardHeaders(headers as Record<string, string>),
      ...callerAddressHeaders(request),
      // The address above says who is calling, so the server's own hop is not judged.
      ...(effectivePort(targetUrl) === listenPort() ? internalCallHeaders(targetUrl) : {}),
    };

    // Forward auth from the dashboard session
    const cookie = request.headers.get("cookie");
    if (cookie && !forwardHeaders["Cookie"]) {
      forwardHeaders["Cookie"] = cookie;
    }

    if (reqBody && !forwardHeaders["Content-Type"]) {
      forwardHeaders["Content-Type"] = "application/json";
    }

    const fetchOptions: RequestInit = {
      method: method.toUpperCase(),
      headers: forwardHeaders,
      // The explorer shows the target's own answer, a redirect included.
      redirect: "manual",
    };

    if (reqBody && method.toUpperCase() !== "GET") {
      fetchOptions.body = typeof reqBody === "string" ? reqBody : JSON.stringify(reqBody);
    }

    const res = await fetch(targetUrl, fetchOptions);
    const latencyMs = Math.round(performance.now() - start);

    // Read response
    const contentType = res.headers.get("content-type") || "";
    let responseBody: unknown;

    if (contentType.includes("application/json")) {
      responseBody = await res.json();
    } else {
      const text = await res.text();
      // Truncate very large responses
      responseBody = text.length > 10000 ? text.slice(0, 10000) + "\n... (truncated)" : text;
    }

    // Collect response headers
    const responseHeaders: Record<string, string> = {};
    res.headers.forEach((value, key) => {
      responseHeaders[key] = value;
    });

    return NextResponse.json({
      status: res.status,
      statusText: res.statusText,
      headers: responseHeaders,
      body: responseBody,
      latencyMs,
      contentType,
    });
  } catch (error: unknown) {
    return NextResponse.json(
      {
        status: 0,
        statusText: "Network Error",
        headers: {},
        body: { error: sanitizeErrorMessage(error) || "Request failed" },
        latencyMs: 0,
        contentType: "application/json",
      },
      { status: 200 } // Return 200 so the frontend can display the error
    );
  }
}
