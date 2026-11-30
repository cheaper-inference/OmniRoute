import { NextResponse } from "next/server";

import { getAuditRequestContext, logAuditEvent } from "@/lib/compliance";
import { hasSelfUsageScope } from "@/shared/constants/selfServiceScopes";
import {
  CLAUDE_SETUP_TOKEN_AUTH_METHOD,
  linkClaudeSetupTokenConnection,
} from "@/lib/oauth/utils/claudeSetupToken";
import {
  ClaudeSetupTokenExchangeError,
  exchangeClaudeSetupTokenCode,
  readBodyTextCapped,
  splitClaudePastedCode,
} from "@/lib/oauth/utils/claudeSetupTokenOAuth";

const LINK_SOURCE = "oauth_setup_token";

function extractBearerToken(request: Request): string | null {
  const authorization = request.headers.get("Authorization") ?? "";
  const match = authorization.match(/^Bearer\s+(.+)$/i);
  const token = match?.[1]?.trim();
  return token ? token : null;
}

function authError(status = 401) {
  return NextResponse.json({ error: status === 401 ? "Unauthorized" : "Forbidden" }, { status });
}

/** The body is `{ code, codeVerifier, state }` (~700 chars); anything above this is abuse. */
const MAX_BODY_BYTES = 8 * 1024;
const MAX_STATE_LENGTH = 256;
const VERIFIER_REGEX = /^[A-Za-z0-9._~-]{43,128}$/;

/**
 * Abuse guard for the upstream call (the portal also rate-limits, but a caller can hit
 * this API directly): per-key budget plus a global cap on exchanges in flight, so one
 * key cannot get the egress IP throttled for every other user. In-process, like the
 * writer lock (single-instance deployment).
 */
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_PER_KEY = 10;
const MAX_IN_FLIGHT = 8;
const attemptsByKey = new Map<string, number[]>();
let inFlight = 0;

function takeAttempt(keyId: string, now = Date.now()): boolean {
  for (const [id, times] of attemptsByKey) {
    const fresh = times.filter((t) => now - t < RATE_WINDOW_MS);
    if (fresh.length) attemptsByKey.set(id, fresh);
    else attemptsByKey.delete(id);
  }
  const times = attemptsByKey.get(keyId) ?? [];
  if (times.length >= RATE_MAX_PER_KEY || inFlight >= MAX_IN_FLIGHT) return false;
  times.push(now);
  attemptsByKey.set(keyId, times);
  return true;
}

type ExchangeFailureClass =
  | "invalid_grant"
  | "upstream_unavailable"
  | "upstream_invalid_token"
  | "state_mismatch"
  | "rate_limited";

/**
 * Trace of a failed exchange (IAF-2818 R2P2-02): structured log + the same audit
 * mechanism as the success path. ONLY the class, the upstream HTTP status (number) or
 * failure type, and the API key id: never the code, verifier, state, token, response
 * body or any URL.
 */
function recordExchangeFailure(
  request: Request,
  keyId: string,
  errorClass: ExchangeFailureClass,
  detail: { status?: number; failure?: string } = {}
) {
  const fields = {
    errorClass,
    ...(typeof detail.status === "number" ? { upstreamStatus: detail.status } : {}),
    ...(detail.failure ? { failure: detail.failure } : {}),
    apiKeyId: keyId,
  };
  try {
    console.warn("claude setup-token exchange failed", JSON.stringify(fields));
    const auditContext = getAuditRequestContext(request);
    logAuditEvent({
      action: "apiKey.connections.link",
      actor: keyId,
      target: keyId,
      resourceType: "api_key",
      status: "failure",
      details: {
        provider: "claude",
        authMethod: CLAUDE_SETUP_TOKEN_AUTH_METHOD,
        linkSource: LINK_SOURCE,
        ...fields,
      },
      ipAddress: auditContext.ipAddress || undefined,
      requestId: auditContext.requestId,
    });
  } catch {
    // Observability must never change the response.
  }
}

function tooManyRequests() {
  return NextResponse.json(
    { error: "rate_limited" },
    { status: 429, headers: { "Retry-After": String(RATE_WINDOW_MS / 1000) } }
  );
}

function payloadTooLarge() {
  return NextResponse.json({ error: "payload_too_large" }, { status: 413 });
}

function invalidRequest(reason: "invalid_body" | "invalid_code" | "state_mismatch") {
  return NextResponse.json({ error: "invalid_request", reason }, { status: 400 });
}

/**
 * POST /api/v1/me/connections/claude/setup-token — self-service link of a
 * long-lived Claude token obtained by the SERVER through the OAuth of
 * `claude setup-token` (IAF-2818 R2). The user authorizes in the browser, pastes
 * the code the Anthropic page shows (`code#state` or `code`), and the portal sends
 * `{ code, codeVerifier, state }` here. Sibling of `.../claude/token` (pasted
 * token): same Bearer API-key auth, `self:usage` scope, writer and audit.
 *
 * SECURITY: owner and display name come ONLY from the authenticated key. The
 * code, verifier, state, upstream response and token are never logged, audited or
 * echoed; the `refresh_token` of the response is discarded. The token endpoint is
 * the default or the operator env `CLAUDE_OAUTH_TOKEN_URL`, never request input.
 * Bodies above 8 KB are refused with 413.
 */
export async function POST(request: Request) {
  const apiKey = extractBearerToken(request);
  if (!apiKey) return authError(401);

  const { validateApiKey, getApiKeyMetadata } = await import("@/lib/db/apiKeys");

  const valid = await validateApiKey(apiKey);
  if (!valid) return authError(401);

  const metadata = await getApiKeyMetadata(apiKey);
  if (!metadata || metadata.id === "env-key") return authError(401);

  if (!hasSelfUsageScope(metadata.scopes)) return authError(403);

  const declaredLength = Number(request.headers.get("Content-Length"));
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) return payloadTooLarge();

  let rawBody: unknown;
  try {
    // Streamed read with a hard cap: a chunked body without Content-Length is cut at 8 KB.
    const text = await readBodyTextCapped(request.body, MAX_BODY_BYTES);
    if (text === null) return payloadTooLarge();
    rawBody = JSON.parse(text);
  } catch {
    return invalidRequest("invalid_body");
  }
  const body = rawBody && typeof rawBody === "object" && !Array.isArray(rawBody) ? rawBody : null;
  const { code, codeVerifier, state } = (body ?? {}) as Record<string, unknown>;
  if (
    typeof code !== "string" ||
    typeof codeVerifier !== "string" ||
    typeof state !== "string" ||
    !state ||
    state.length > MAX_STATE_LENGTH ||
    !VERIFIER_REGEX.test(codeVerifier)
  ) {
    return invalidRequest("invalid_body");
  }

  const split = splitClaudePastedCode(code, state);
  if ("error" in split) {
    if (split.error === "state_mismatch") {
      recordExchangeFailure(request, metadata.id, "state_mismatch");
    }
    return invalidRequest(split.error);
  }

  if (!takeAttempt(metadata.id)) {
    recordExchangeFailure(request, metadata.id, "rate_limited");
    return tooManyRequests();
  }

  let exchanged: { accessToken: string; expiresAt: string };
  inFlight++;
  try {
    exchanged = await exchangeClaudeSetupTokenCode({ code: split.code, codeVerifier, state });
  } catch (error) {
    if (error instanceof ClaudeSetupTokenExchangeError) {
      recordExchangeFailure(request, metadata.id, error.kind, {
        status: error.status,
        failure: error.failure,
      });
      if (error.kind === "invalid_grant") {
        return NextResponse.json({ error: "invalid_grant" }, { status: 400 });
      }
      return NextResponse.json({ error: error.kind }, { status: 502 });
    }
    // Generic message only: never log the body, Bearer key, code or token.
    console.error("POST /api/v1/me/connections/claude/setup-token exchange error");
    return NextResponse.json({ error: "upstream_unavailable" }, { status: 502 });
  } finally {
    inFlight--;
  }

  try {
    const keyLabel =
      typeof metadata.name === "string" && metadata.name.trim()
        ? metadata.name.trim()
        : metadata.id;
    // Same writer as the pasted-token route: encrypted token, refreshToken null,
    // link to the caller's key, compensation if the link fails.
    const { connection, created, linkStatus } = await linkClaudeSetupTokenConnection({
      token: exchanged.accessToken,
      name: `Claude (setup-token) - ${keyLabel}`,
      ownerKeyId: metadata.id,
      ownerConnectionIds: Array.isArray(metadata.allowedConnections)
        ? metadata.allowedConnections
        : [],
      expiresAt: exchanged.expiresAt,
      linkSource: LINK_SOURCE,
    });

    if (linkStatus === "not_found") return authError(401);

    if (linkStatus === "linked") {
      const auditContext = getAuditRequestContext(request);
      logAuditEvent({
        action: "apiKey.connections.link",
        actor: metadata.id,
        target: metadata.id,
        resourceType: "api_key",
        status: "success",
        details: {
          connectionId: connection.id,
          provider: "claude",
          authMethod: CLAUDE_SETUP_TOKEN_AUTH_METHOD,
          linkSource: LINK_SOURCE,
        },
        ipAddress: auditContext.ipAddress || undefined,
        requestId: auditContext.requestId,
      });
    }

    return NextResponse.json(
      {
        status: created ? "created" : "updated",
        connectionId: connection.id,
        name: connection.name,
        provider: "claude",
        authMethod: CLAUDE_SETUP_TOKEN_AUTH_METHOD,
      },
      { status: created ? 201 : 200 }
    );
  } catch (error) {
    console.error(
      "POST /api/v1/me/connections/claude/setup-token error:",
      error instanceof Error ? error.name : "unknown"
    );
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
