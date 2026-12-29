import { AsyncLocalStorage } from "node:async_hooks";

type McpHttpAuthContext = {
  peerLocality?: string;
  authorization?: string;
  cookie?: string;
  xApiKey?: string;
  anthropicVersion?: string;
  authSource?: "dashboard-session";
  xGoogleApiKey?: string;
};

/**
 * Minimal shape of the MCP SDK's `AuthInfo` (server/auth/types.ts) that
 * `httpTransport.ts` passes into `transport.handleRequest(req, { authInfo })`
 * so per-tool-call `extra.authInfo` — and therefore
 * `scopeEnforcement.ts::resolveCallerScopeContext` — sees the caller's real
 * per-key scopes instead of falling back to the `OMNIROUTE_MCP_SCOPES` env var.
 */
export type McpCallerAuthInfo = {
  token: string;
  clientId: string;
  scopes: string[];
};

const mcpHttpAuthContext = new AsyncLocalStorage<McpHttpAuthContext>();
const mcpPeerLocalities = new WeakMap<Request, string>();

/**
 * Record the trusted peer verdict for one MCP request. The route computes it because the engine
 * must not import the app's peer classifier; an unmarked request has no locality, so
 * locality-gated tools refuse it.
 */
export function markMcpPeerLocality(request: Request, peerLocality: string): void {
  mcpPeerLocalities.set(request, peerLocality);
}

function headerValue(request: Request, name: string): string | undefined {
  const value = request.headers.get(name);
  return value && value.trim().length > 0 ? value : undefined;
}

export function getMcpHttpAuthHeadersForInternalFetch(): Record<string, string> {
  const context = mcpHttpAuthContext.getStore();
  const headers: Record<string, string> = {};
  if (context?.authorization) headers.Authorization = context.authorization;
  if (context?.cookie) headers.Cookie = context.cookie;
  if (context?.xApiKey && context?.anthropicVersion) {
    headers["x-api-key"] = context.xApiKey;
    headers["anthropic-version"] = context.anthropicVersion;
  }
  if (context?.xGoogleApiKey) headers["x-goog-api-key"] = context.xGoogleApiKey;
  return headers;
}

export function getMcpHttpPeerLocality(): string | undefined {
  return mcpHttpAuthContext.getStore()?.peerLocality;
}

/**
 * Whether the current async scope is an HTTP/SSE MCP request.
 *
 * S-03 (#15159): `getMcpHttpAuthHeadersForInternalFetch()` returns `{}` both when
 * there is no HTTP caller (stdio) and when an HTTP caller forwarded nothing. The
 * hop cannot tell those apart by looking at the headers alone, so it has to ask
 * which scope it is in — that is the only way to make the env key a *stdio-only*
 * fallback instead of a silent substitute for a missing HTTP caller identity.
 */
export function hasMcpHttpAuthContext(): boolean {
  return mcpHttpAuthContext.getStore() !== undefined;
}

/**
 * The session source captured from a cookie-only HTTP request whose dashboard
 * `auth_token` cookie passed `verifyDashboardSessionToken` and that carried no
 * Authorization / x-api-key / x-goog-api-key header. This is an audit-only
 * label; tool ownership never resolves to it.
 */
export function getMcpHttpAuthSource(): "dashboard-session" | undefined {
  return mcpHttpAuthContext.getStore()?.authSource;
}

/**
 * Checks a request's dashboard `auth_token` cookie. The MCP routes inject
 * `isDashboardSessionAuthenticated` from src/shared/utils/apiAuth.ts, so the engine never
 * imports src/ for it (open-sse → src boundary ratchet). With nothing injected, no
 * request is labelled `dashboard-session`.
 */
type DashboardSessionVerifier = (request: Request) => Promise<boolean>;

let dashboardSessionVerifier: DashboardSessionVerifier | undefined;

export function setMcpDashboardSessionVerifier(
  verifier: DashboardSessionVerifier | undefined
): void {
  dashboardSessionVerifier = verifier;
}

async function hasVerifiedDashboardSession(request: Request): Promise<boolean> {
  if (!dashboardSessionVerifier) return false;
  try {
    return await dashboardSessionVerifier(request);
  } catch {
    return false;
  }
}

/**
 * Resolve the caller's real per-key `api_keys.scopes` for one HTTP/SSE MCP
 * request, for #7895's per-key scope binding. Returns `undefined` when the
 * request carries no resolvable API key (no header, invalid key, or the
 * DB/auth backend throws) — callers MUST treat `undefined` as "no per-key
 * authInfo available", NOT as "zero scopes", so `scopeEnforcement.ts` falls
 * through to its `meta` → env fallback chain — where `_meta` is honored only
 * inside an HTTP auth context. Only the HTTP/SSE transports call this; stdio
 * has no per-caller identity, ignores client `_meta` scopes (#15159) and
 * resolves from the env key alone (see `docs/frameworks/MCP-SERVER.md`).
 */
export async function resolveMcpCallerAuthInfo(
  request: Request
): Promise<McpCallerAuthInfo | undefined> {
  // Avoid importing the full auth/database stack for requests that carry no
  // explicit API-key header. This function is called on every HTTP transport
  // request, while only authenticated requests need the expensive lookup.
  const hasExplicitKeyHeader =
    request.headers.has("authorization") ||
    request.headers.has("x-api-key") ||
    request.headers.has("x-goog-api-key");
  if (!hasExplicitKeyHeader) return undefined;

  const [{ extractApiKey, isValidApiKey }, { getApiKeyMetadata }] = await Promise.all([
    import("../../src/sse/services/auth.ts"),
    import("../../src/lib/db/apiKeys.ts"),
  ]);
  const rawKey = extractApiKey(request, { allowUrl: false });
  if (!rawKey) return undefined;

  try {
    if (!(await isValidApiKey(rawKey))) return undefined;
    const meta = await getApiKeyMetadata(rawKey);
    if (!meta || !meta.id) return undefined;
    return { token: rawKey, clientId: String(meta.id), scopes: meta.scopes ?? [] };
  } catch {
    // Fail closed: an unresolved caller falls through to the meta/env scope
    // chain rather than ever synthesizing a false per-key scope grant.
    return undefined;
  }
}

export async function withMcpHttpAuthContext<T>(
  request: Request,
  callback: () => Promise<T>
): Promise<T> {
  const authorization = headerValue(request, "authorization");
  const xApiKey = headerValue(request, "x-api-key");
  const xGoogleApiKey = headerValue(request, "x-goog-api-key");
  const cookie = headerValue(request, "cookie");
  const context: McpHttpAuthContext = {
    peerLocality: mcpPeerLocalities.get(request),
    authorization,
    cookie,
    xApiKey,
    anthropicVersion: headerValue(request, "anthropic-version"),
    xGoogleApiKey,
  };
  // Any API-key header owns the caller identity, even when its lookup fails, so
  // it never falls back to the session label. Only a cookie-only request with a
  // verified dashboard session is attributed to `dashboard-session`.
  if (
    !authorization &&
    !xApiKey &&
    !xGoogleApiKey &&
    cookie &&
    (await hasVerifiedDashboardSession(request))
  ) {
    context.authSource = "dashboard-session";
  }
  return mcpHttpAuthContext.run(context, callback);
}
