import { isDashboardSessionAuthenticated } from "@/shared/utils/apiAuth.ts";
import { isSystemApiKeySecret } from "@/lib/db/apiKeys/systemKey";
import { recordApiKeyAuthTouch } from "@/lib/compliance/index";
import { classifyIpScope, getClientIpFromRequest } from "@/lib/ipUtils";
import { isFeatureFlagEnabled, isRequireApiKeyEnabled } from "@/shared/utils/featureFlags";
import { extractApiKeyCandidates } from "@/sse/services/clientApiKeyResolver.ts";
import { redactPathKey } from "@/lib/vscode/pathKey.ts";
import { decodeJwt } from "jose";
import { getEntraConfig, isEntraSsoEnabled, entraIssuer } from "../entra/config";
import { evaluateSsoAuth, looksLikeEntraJwt } from "../entra/evaluate";
import { evaluateOidcInferenceAuth, looksLikeOidcJwt } from "../oidcInference/evaluate";
import { getOidcInferenceConfig } from "../oidcInference/config";
import type { AuthOutcome, PolicyContext, RoutePolicy } from "../context";
import { allow, reject } from "../context";
import { isLoopbackRequest, isViaProxyRequest, requestPeerAddress } from "../peerContext";

const HANDSHAKE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

const AUTH_REQUIRED_MUTATION_PREFIXES = [
  "/api/v1/files",
  "/api/v1/batches",
  "/api/v1/fal",
] as const;

const AUTH_REQUIRED_MUTATION_PATTERNS = [/^\/api\/v1\/providers\/[^/]+\/voices(?:\/|$)/] as const;

/**
 * State-mutating `/v1/*` resource paths that require authentication (valid API
 * key, SSO user, or authenticated dashboard session) even while
 * `REQUIRE_API_KEY=false` (#21012), unless the caller is a direct loopback peer
 * (#22363, see `canFallbackToAnonymous`). Local-first keyless inference routes
 * (`/v1/chat/completions`, `/v1/messages`, `/v1/responses`, `/v1/embeddings`,
 * etc.) remain unaffected.
 */
export function isAuthRequiredClientMutation(normalizedPath: string, method: string): boolean {
  if (HANDSHAKE_METHODS.has(method.toUpperCase())) return false;
  const lowerPath = normalizedPath.toLowerCase();
  for (const prefix of AUTH_REQUIRED_MUTATION_PREFIXES) {
    if (lowerPath === prefix || lowerPath.startsWith(`${prefix}/`)) return true;
  }
  return AUTH_REQUIRED_MUTATION_PATTERNS.some((pattern) => pattern.test(lowerPath));
}

function canFallbackToAnonymous(ctx: PolicyContext): boolean {
  if (isRequireApiKeyEnabled()) return false;
  // #22363: a direct loopback caller (no reverse-proxy hop) keeps keyless resource mutations;
  // LAN, tunnel and proxied callers need a key or a dashboard session.
  return (
    !isAuthRequiredClientMutation(ctx.classification.normalizedPath, ctx.request.method) ||
    isLoopbackRequest(ctx)
  );
}

/** The decoded issuer is a routing hint only; each evaluator verifies signature and claims. */
function claimedJwtIssuer(token: string): string | null {
  try {
    const issuer = decodeJwt(token).iss;
    return typeof issuer === "string" ? issuer : null;
  } catch {
    return null;
  }
}

// With OIDC inference off, Entra routing stays as it was before issuer routing: every
// Entra-shaped JWT (RS* + kid) goes to the Entra verifier and fails closed there, so a JWT
// from another issuer never falls back to a static x-api-key.
async function selectEntraWithoutIssuerRouting(token: string): Promise<"entra" | null> {
  return looksLikeEntraJwt(token) && (await isEntraSsoEnabled()) ? "entra" : null;
}

async function selectSsoEvaluator(token: string): Promise<"entra" | "oidc" | null> {
  if (!looksLikeOidcJwt(token)) return null;
  const oidc = await getOidcInferenceConfig();
  if (!oidc.enabled) return selectEntraWithoutIssuerRouting(token);
  const claimedIssuer = claimedJwtIssuer(token);
  if (!claimedIssuer) return null;

  if (await isEntraSsoEnabled()) {
    const config = await getEntraConfig();
    if (claimedIssuer === entraIssuer(config.tenantId, config.authorityHost)) return "entra";
  }

  if (oidc.issuer && oidc.audience && claimedIssuer === oidc.issuer) return "oidc";
  return null;
}

async function evaluateSelectedSso(token: string): Promise<AuthOutcome | null> {
  const evaluator = await selectSsoEvaluator(token);
  if (evaluator === "entra") {
    const verdict = await evaluateSsoAuth(token);
    if (!verdict.ok) {
      const failure = verdict as { status: number; code: string; message: string };
      return reject(failure.status, failure.code, failure.message);
    }
    return allow({ kind: "sso_user", id: verdict.oid, label: verdict.upn || undefined });
  }
  if (evaluator === "oidc") {
    const verdict = await evaluateOidcInferenceAuth(token);
    if (!verdict.ok) {
      const failure = verdict as { status: number; code: string; message: string };
      return reject(failure.status, failure.code, failure.message);
    }
    // The subject id is the stable identity. Unicode display names cannot be
    // represented as a ByteString HTTP header; omit the optional label instead.
    return allow({ kind: "sso_user", id: verdict.oid });
  }
  return null;
}

function isWsHandshake(ctx: PolicyContext): boolean {
  if (ctx.classification.normalizedPath !== "/api/v1/ws") return false;
  if (!HANDSHAKE_METHODS.has(ctx.request.method.toUpperCase())) return false;

  try {
    return new URL(ctx.request.url, "http://localhost").searchParams.get("handshake") === "1";
  } catch {
    return false;
  }
}

/** `/a2a` accepts header credentials only (#19832): never a URL-borne token. */
function isA2aPath(normalizedPath: string): boolean {
  return normalizedPath === "/a2a" || normalizedPath.startsWith("/a2a/");
}

function maskKeyId(apiKey: string): string {
  const tail = apiKey.slice(-4);
  return `key_${tail}`;
}

function redactCredentials(
  value: string | null,
  credentials: Array<string | null | undefined>
): string | null {
  if (!value) return null;
  let sanitized = value;
  for (const credential of credentials) {
    if (credential) sanitized = sanitized.split(credential).join("[redacted]");
  }
  return sanitized;
}

/**
 * The request path as warnings and audit rows show it: without the key of a path-token endpoint,
 * found by its position, and without any credential the client sent.
 */
function printablePath(ctx: PolicyContext, credentials: string[]): string {
  return redactCredentials(redactPathKey(ctx.classification.normalizedPath), credentials) || "/";
}

function getAuthTouchClientIp(ctx: PolicyContext): string {
  const peerAddress = requestPeerAddress(ctx);
  const peerScope = classifyIpScope(peerAddress);
  const trustedProxyHop =
    isViaProxyRequest(ctx) && (peerScope === "loopback" || peerScope === "private");

  return getClientIpFromRequest({
    headers: ctx.request.headers,
    // A token-validated proxy stamp plus a local/private socket peer is the
    // app's trusted-proxy boundary. Withhold that hop so ipUtils resolves the
    // forwarded client. Public/direct peers remain authoritative even if they
    // spoof forwarding headers.
    ip: trustedProxyHop ? undefined : (peerAddress ?? undefined),
  });
}

/**
 * Opt-in (default off): record the caller's IP and user-agent on auth-touch rows.
 * Off, the row still records which key was used, when, and on which path.
 */
export const API_KEY_AUDIT_CLIENT_DETAILS_FLAG = "API_KEY_AUDIT_CLIENT_DETAILS_ENABLED";

/**
 * Best-effort audit of a successful GET/HEAD API-key authentication (metadata and
 * discovery reads that never reach the inference call log). Honours noLog keys and
 * the env key, and redacts every presented credential from the recorded path/UA.
 * Client IP and user-agent are recorded only with API_KEY_AUDIT_CLIENT_DETAILS_FLAG on.
 */
async function recordClientApiAuthTouch(
  ctx: PolicyContext,
  credential: string,
  credentials: string[]
): Promise<void> {
  const method = ctx.request.method.toUpperCase();
  if (method !== "GET" && method !== "HEAD") return;
  // Best effort end to end: the key already validated, so a failure in the metadata
  // lookup, IP resolution or redaction must never change the auth outcome.
  try {
    const { getApiKeyMetadata } = await import("../../../lib/db/apiKeys");
    const metadata = await getApiKeyMetadata(credential);
    if (!metadata || metadata.id === "env-key" || metadata.noLog === true) return;
    const withClientDetails = isFeatureFlagEnabled(API_KEY_AUDIT_CLIENT_DETAILS_FLAG);
    recordApiKeyAuthTouch({
      apiKeyId: metadata.id,
      method,
      normalizedPath: printablePath(ctx, credentials),
      ipAddress: withClientDetails ? getAuthTouchClientIp(ctx) : null,
      userAgent: withClientDetails
        ? redactCredentials(ctx.request.headers.get("user-agent"), [
            ...credentials,
            metadata.keyHash,
          ])
        : null,
      requestId: ctx.requestId,
    });
  } catch {
    // Observability only; never block or reject an authenticated request.
  }
}

async function evaluatePresentedKeys(
  ctx: PolicyContext,
  credentials: string[]
): Promise<AuthOutcome | null> {
  const { getPresentedApiKeyStatus } = await import("../../../lib/db/apiKeys");
  for (const credential of credentials) {
    // Bind identity and usage to the credential that actually validated.
    const status = await getPresentedApiKeyStatus(credential);
    if (status === "system") return reject(401, "AUTH_002", "Invalid API key");
    if (status === "valid") {
      await recordClientApiAuthTouch(ctx, credential, credentials);
      return allow({ kind: "client_api_key", id: maskKeyId(credential) });
    }
  }
  return null;
}

export const clientApiPolicy: RoutePolicy = {
  routeClass: "CLIENT_API",
  async evaluate(ctx: PolicyContext): Promise<AuthOutcome> {
    // Every credential the client presented, in precedence order (Bearer,
    // x-api-key, x-goog-api-key #7034, path-scoped `/vscode/<key>/…` token).
    // A non-"Bearer <token>" Authorization header (an empty "Bearer ", or a
    // client's own non-OmniRoute token — VS Code Copilot sends one even when the
    // OmniRoute key lives in the URL path of a /vscode tokenized endpoint) must
    // NOT short-circuit auth, and neither may an unrelated Bearer sent ALONGSIDE
    // a valid x-api-key (Claude Code with a claude.ai session or
    // ANTHROPIC_AUTH_TOKEN): the request is accepted when ANY credential validates.
    const allowUrl = !isA2aPath(ctx.classification.normalizedPath);
    const credentials = extractApiKeyCandidates(ctx.request as Request, { allowUrl });
    if (credentials.some(isSystemApiKeySecret)) return reject(401, "AUTH_002", "Invalid API key");
    if (credentials.length === 0) {
      // The WS descriptor handshake is a metadata read; the route handler
      // performs the actual wsAuth/dashboard/API-key decision and returns the
      // protocol details the browser needs before opening the socket.
      if (isWsHandshake(ctx)) {
        return allow({ kind: "anonymous", id: "ws-handshake" });
      }

      if (await isDashboardSessionAuthenticated(ctx.request)) {
        return allow({ kind: "dashboard_session", id: "dashboard" });
      }

      if (canFallbackToAnonymous(ctx)) {
        return allow({ kind: "anonymous", id: "local" });
      }

      return reject(401, "AUTH_002", "Authentication required");
    }

    // Runs before validateApiKey, but only while SSO is actually configured —
    // otherwise a client's own unrelated JWT would stop degrading to anonymous
    // under REQUIRE_API_KEY=false. Once SSO does claim a bearer, its outcome is
    // FINAL: falling through would let that same branch turn an Entra outage
    // into open access. The highest-precedence credential is the one SSO
    // inspects (Claude Code's apiKeyHelper sends the JWT as both Bearer and
    // x-api-key, so it is always first).
    // With OIDC inference on, a matching issuer claims the bearer: a bad
    // signature/audience or IdP outage is final, never allowed to fall back to a
    // secondary static key, and unrelated JWTs may coexist with x-api-key. With it
    // off, Entra claims every Entra-shaped JWT, as before issuer routing.
    const ssoOutcome = await evaluateSelectedSso(credentials[0]);
    if (ssoOutcome) return ssoOutcome;

    const keyOutcome = await evaluatePresentedKeys(ctx, credentials);
    if (keyOutcome) return keyOutcome;

    // Issue #2257: when REQUIRE_API_KEY is off, a stale CLI config (Codex
    // Desktop auto-config, Hermes, etc.) carrying an invalid Bearer
    // shouldn't 401 the whole request — REQUIRE_API_KEY=false means
    // "anonymous traffic is allowed", so an invalid key should degrade to
    // anonymous instead of rejecting. We log a warning so the bad key is
    // still observable in the request log.
    if (canFallbackToAnonymous(ctx)) {
      console.warn(
        `[clientApiPolicy] invalid bearer presented to ${printablePath(ctx, credentials)} ` +
          `but REQUIRE_API_KEY=false — falling through to anonymous (key_id=${maskKeyId(credentials[0])})`
      );
      return allow({ kind: "anonymous", id: "local" });
    }
    return reject(401, "AUTH_002", "Invalid API key");
  },
};
