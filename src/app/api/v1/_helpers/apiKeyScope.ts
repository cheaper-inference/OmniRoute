import { decodeJwt } from "jose";
import { NextResponse } from "next/server";
import { buildErrorBody } from "@omniroute/open-sse/utils/error";
import { getApiKeyMetadata, validateApiKey } from "@/lib/db/apiKeys";
import { getSsoShadowSecret } from "@/lib/db/ssoIdentities";
import { classifyRoute } from "@/server/authz/classify";
import { AUTHZ_HEADER_AUTH_ID, AUTHZ_HEADER_AUTH_KIND } from "@/server/authz/headers";
import { getOidcInferenceConfig } from "@/server/authz/oidcInference/config";
import { looksLikeOidcJwt } from "@/server/authz/oidcInference/evaluate";
import { clientApiPolicy } from "@/server/authz/policies/clientApi";
import type { AuthRejection } from "@/server/authz/context";
import { ANONYMOUS_OWNER_ID } from "@/shared/constants/anonymousOwner";
import { hasManageScope } from "@/shared/constants/managementScopes";
import { isDashboardSessionAuthenticated } from "@/shared/utils/apiAuth";
import { enforceClientApiRouteAuth } from "@/shared/utils/clientApiRouteAuth";
import { CORS_HEADERS, credentialRejectionHeaders } from "@/shared/utils/cors";
import { isKeylessLoopbackCaller } from "@/shared/utils/keylessLoopback";
import { extractApiKey } from "@/sse/services/auth";
import { resolveClientApiKey } from "@/sse/services/clientApiKeyResolver";

/**
 * Why `apiKeyId` is null — the lifecycle outcome `getApiKeyRequestScope` already
 * computed, surfaced so a route can name it in an audit line WITHOUT re-running
 * the gate (omni-code-review LEDGER-3/9):
 *
 *   - `none`       — no key presented (anonymous or session-only caller);
 *   - `unresolved` — a key was presented but no row matches (deleted, rotated, mistyped);
 *   - `invalid`    — the row exists but failed `validateApiKey`
 *                    (is_active / revoked_at / is_banned / expires_at);
 *   - `valid`      — passed the gate; `apiKeyId` and `apiKeyMetadata` are set.
 *
 * `apiKeyId !== null` ⟺ `keyState === "valid"`. Additive field: every consumer
 * that only reads `apiKeyId` keeps working unchanged.
 */
export type ApiKeyState = "none" | "unresolved" | "invalid" | "valid";

export interface ApiKeyRequestScope {
  apiKey: string | null;
  apiKeyId: string | null;
  apiKeyMetadata: Awaited<ReturnType<typeof getApiKeyMetadata>>;
  keyState: ApiKeyState;
  rejection: Response | null;
  isSessionAuth: boolean;
}

function rejectedSsoScope(
  presentedKey: string | null,
  isSessionAuth: boolean,
  status: number,
  message: string,
  request: Request
): ApiKeyRequestScope {
  return {
    apiKey: presentedKey,
    apiKeyId: null,
    apiKeyMetadata: null,
    keyState: "invalid",
    rejection: NextResponse.json(buildErrorBody(status, message), {
      status,
      headers: credentialRejectionHeaders(request),
    }),
    isSessionAuth,
  };
}

type ScopedCredential = { apiKey: string | null; rejection: ApiKeyRequestScope | null };

async function resolveSsoShadowCredential(
  request: Request,
  presentedKey: string | null,
  isSessionAuth: boolean,
  oid: string,
  stampedSso: boolean
): Promise<ScopedCredential> {
  const stampedOid = request.headers.get(AUTHZ_HEADER_AUTH_ID)?.trim();
  if (stampedSso && stampedOid !== oid) {
    return {
      apiKey: null,
      rejection: rejectedSsoScope(presentedKey, isSessionAuth, 401, "Invalid API key", request),
    };
  }
  // Re-stamp only after verifying the bearer; client headers are not proof.
  if (!stampedSso) {
    request.headers.set(AUTHZ_HEADER_AUTH_KIND, "sso_user");
    request.headers.set(AUTHZ_HEADER_AUTH_ID, oid);
  }
  const rejection = await enforceClientApiRouteAuth(request);
  if (rejection) {
    return {
      apiKey: null,
      rejection: {
        apiKey: presentedKey,
        apiKeyId: null,
        apiKeyMetadata: null,
        keyState: "invalid",
        rejection,
        isSessionAuth,
      },
    };
  }
  const apiKey = getSsoShadowSecret(oid);
  return apiKey
    ? { apiKey, rejection: null }
    : {
        apiKey: null,
        rejection: rejectedSsoScope(presentedKey, isSessionAuth, 401, "Invalid API key", request),
      };
}

async function bearerClaimsConfiguredIssuer(token: string): Promise<boolean> {
  let claimedIssuer: string | undefined;
  try {
    claimedIssuer = decodeJwt(token).iss;
  } catch {
    return false;
  }
  const config = await getOidcInferenceConfig();
  return Boolean(config.enabled && config.issuer && claimedIssuer === config.issuer);
}

async function resolveNonSsoCredential(
  request: Request,
  presentedKey: string | null,
  isSessionAuth: boolean,
  subjectKind: string
): Promise<ScopedCredential> {
  if (subjectKind === "client_api_key") {
    // Bind ownership to the validated x-api-key, not an unrelated Bearer.
    const resolved = await resolveClientApiKey(request);
    return { apiKey: resolved.valid ? resolved.apiKey : presentedKey, rejection: null };
  }
  if (presentedKey && (await bearerClaimsConfiguredIssuer(presentedKey))) {
    return {
      apiKey: null,
      rejection: rejectedSsoScope(presentedKey, isSessionAuth, 401, "Invalid API key", request),
    };
  }
  return { apiKey: presentedKey, rejection: null };
}

async function resolveScopedCredential(
  request: Request,
  presentedKey: string | null,
  isSessionAuth: boolean
): Promise<ScopedCredential> {
  // Re-evaluate the bearer at the handler boundary: proxy headers can be forged.
  const stampedSso = request.headers.get(AUTHZ_HEADER_AUTH_KIND) === "sso_user";
  if (!stampedSso && (!presentedKey || !looksLikeOidcJwt(presentedKey))) {
    return { apiKey: presentedKey, rejection: null };
  }
  const outcome = await clientApiPolicy.evaluate({
    request,
    classification: classifyRoute(new URL(request.url).pathname, request.method),
    requestId: request.headers.get("x-request-id") ?? "route-owned-scope",
  });
  if (outcome.allow && outcome.subject.kind === "sso_user") {
    return resolveSsoShadowCredential(
      request,
      presentedKey,
      isSessionAuth,
      outcome.subject.id,
      stampedSso
    );
  }
  if (stampedSso || !outcome.allow) {
    // A claimed SSO token must not degrade to anonymous or another identity.
    const denied = outcome.allow ? null : (outcome as AuthRejection);
    return {
      apiKey: null,
      rejection: rejectedSsoScope(
        presentedKey,
        isSessionAuth,
        denied?.status ?? 401,
        denied?.message ?? "Invalid API key",
        request
      ),
    };
  }
  return resolveNonSsoCredential(request, presentedKey, isSessionAuth, outcome.subject.kind);
}

export async function getApiKeyRequestScope(request: Request): Promise<ApiKeyRequestScope> {
  const isSessionAuth = await isDashboardSessionAuthenticated(request);
  const credential = await resolveScopedCredential(request, extractApiKey(request), isSessionAuth);
  if (credential.rejection) return credential.rejection;
  const apiKey = credential.apiKey;
  if (!apiKey) {
    return {
      apiKey: null,
      apiKeyId: null,
      apiKeyMetadata: null,
      keyState: "none",
      rejection: null,
      isSessionAuth,
    };
  }

  const apiKeyMetadata = await getApiKeyMetadata(apiKey);

  // Fail closed: `getApiKeyMetadata` resolves the key by row EXISTENCE only —
  // it applies no lifecycle filter. `validateApiKey` is the one gate that
  // checks is_active/revoked_at/is_banned/expires_at (CWE-613). A key that
  // fails that gate is folded into the same `{ apiKeyId: null }` shape as an
  // unresolved/anonymous caller, so every consumer of this scope (list reads,
  // per-record ownership checks, the delete-completed sweep) treats a
  // revoked/expired/banned key as invalid without each route re-implementing
  // the check — this is the single lifecycle gate; routes must not re-run it.
  let keyState: ApiKeyState = "unresolved";
  if (apiKeyMetadata) keyState = (await validateApiKey(apiKey)) ? "valid" : "invalid";
  if (keyState !== "valid") {
    return {
      apiKey,
      apiKeyId: null,
      apiKeyMetadata: null,
      keyState,
      rejection: null,
      isSessionAuth,
    };
  }
  return {
    apiKey,
    apiKeyId: apiKeyMetadata.id,
    apiKeyMetadata,
    keyState,
    rejection: null,
    isSessionAuth,
  };
}

/**
 * Canonical per-record ownership check for API-key-scoped resources (files,
 * batches, …). Four answers, in precedence order — the same model as the
 * sweep scoping in `deleteCompletedBatches()` (GHSA-wvxc-jp3v-5mg5):
 *
 *   - a `manage`/`admin`-scope key (the deployment-time env key, or any user
 *     key explicitly granted that scope) may act on ANY record, instance-wide
 *     — #14481 item 2/LEDGER-5: it has full management-API access everywhere
 *     else, so demoting it to an ordinary single-tenant key here (its own
 *     `apiKeyId` bucket only) was inconsistent, not a security boundary;
 *   - a caller carrying an `apiKeyId` override (an ordinary key, OR a
 *     dashboard session that ALSO presents a key) may act on records owned by
 *     that key only — #14481 item 4/LEDGER-19: `isSessionAuth` used to
 *     short-circuit to `true` BEFORE this check, so a request carrying both a
 *     session cookie and a foreign tenant's key was authorized against that
 *     tenant's records even though the operation is attributed to the key,
 *     not the session. Checking the override FIRST closes that bypass while
 *     leaving a session with NO key override (the ordinary dashboard case)
 *     unrestricted, exactly as before;
 *   - a pure session caller (session auth, no `apiKeyId` override) may act on
 *     ANY record — the operator's own dashboard;
 *   - a record with no owner (null/undefined `api_key_id`) is unattributable
 *     and is denied to every remaining caller — an anonymous request and a
 *     foreign key alike. "No owner" is NOT "no restriction": every file/batch
 *     row has carried `api_key_id` since the table was created, so a null
 *     owner is an anonymous or dashboard-session write (or a batch artifact
 *     inheriting one), and letting any principal read, download or delete it
 *     was GHSA-2jm2-mpx8-6523.
 *
 * `getApiKeyRequestScope` never sets `rejection` — with `REQUIRE_API_KEY=false`
 * the central policy admits both a missing and an invalid bearer as anonymous —
 * so `{ apiKeyId: null, isSessionAuth: false }` is exactly the anonymous shape
 * and must never match a record. A revoked, expired or banned key (fails
 * `validateApiKey`) is folded into that same shape by `getApiKeyRequestScope`
 * itself (#13881) — do not reintroduce a path that trusts `apiKeyId` without
 * that lifecycle gate.
 */
interface KeyLifecycleMetadata {
  isActive?: boolean;
  isBanned?: boolean;
  revokedAt?: string | null;
  expiresAt?: string | null;
}

type PolicyFallbackMetadata = KeyLifecycleMetadata & {
  id: string;
  scopes?: string[];
};

type PolicyFallbackArg = {
  apiKey: string | null;
  apiKeyInfo: PolicyFallbackMetadata | null;
};

function isExpiredTimestamp(expiresAt: string | null | undefined): boolean {
  if (typeof expiresAt !== "string" || expiresAt.trim() === "") return false;
  const expiresMs = Date.parse(expiresAt);
  return Number.isFinite(expiresMs) && expiresMs <= Date.now();
}

function isLifecycleValidMetadata(
  metadata: KeyLifecycleMetadata | null | undefined
): metadata is KeyLifecycleMetadata {
  if (!metadata) return false;
  if (metadata.isActive === false || metadata.isBanned === true) return false;
  if (typeof metadata.revokedAt === "string" && metadata.revokedAt.trim() !== "") return false;
  return !isExpiredTimestamp(metadata.expiresAt);
}

function resolveValidPolicyFallback(policy?: PolicyFallbackArg): PolicyFallbackMetadata | null {
  const info = policy?.apiKeyInfo;
  return info && isLifecycleValidMetadata(info) ? info : null;
}

export function canAccessOwnedRecord(
  scope: Pick<ApiKeyRequestScope, "isSessionAuth" | "apiKeyId"> & {
    apiKeyMetadata?: (KeyLifecycleMetadata & { scopes?: string[] }) | null;
  },
  recordApiKeyId: string | null | undefined
): boolean {
  if (
    isLifecycleValidMetadata(scope.apiKeyMetadata) &&
    hasManageScope(scope.apiKeyMetadata.scopes ?? [])
  ) {
    return true;
  }
  if (scope.apiKeyId) return recordApiKeyId === scope.apiKeyId;
  if (scope.isSessionAuth) return true;
  return false;
}

/**
 * The id of the key that should own a record created (or looked up) in this
 * request — LEDGER-27, omni-code-sec round 3. A valid key resolved ONLY via
 * the ungated `x-api-key`/`x-goog-api-key` transport (no anthropic-version,
 * non-Claude UA) is invisible to `extractApiKey()`/`getApiKeyRequestScope()`
 * (`scope.apiKeyId` stays null for it, #13881/round-2), but
 * `enforceApiKeyPolicy()` resolves and validates that same key independently
 * via `extractUngatedClientApiKey()` and hands back a non-null `apiKeyInfo`
 * once the key clears every lifecycle/policy gate (`policy.rejection ===
 * null`). Without this fallback, a write handler persisted `apiKeyId: null`
 * for that transport — an unreadable, undeletable, unaccounted-for row — and
 * an ownership check on that same transport denied the key its own record.
 * `scope.apiKeyId` always wins when set (the ordinary Authorization/anthropic
 * transports already resolved it).
 *
 * A genuinely anonymous, non-session caller (no key resolved by either path,
 * no dashboard session either — `REQUIRE_API_KEY=false`) resolves to the
 * shared {@link ANONYMOUS_OWNER_ID} sentinel instead of `null`. State-mutating
 * `/v1/files` and `/v1/batches` routes no longer call this helper (#21012 —
 * they fail closed via {@link resolveAuthenticatedMutationScope}); this helper
 * remains for ephemeral keyless video-generation output caching (`mediaSink.ts`
 * and `GET /v1/media/[id]`). A dashboard-session caller with no key still
 * resolves to `null` unchanged, since `canAccessOwnedRecord()` already grants a
 * session every record unconditionally.
 */
export function resolveEffectiveApiKeyId(
  scope: Pick<ApiKeyRequestScope, "apiKeyId" | "isSessionAuth">,
  policyApiKeyInfo: (KeyLifecycleMetadata & { id: string }) | null
): string | null {
  if (scope.apiKeyId) return scope.apiKeyId;
  if (policyApiKeyInfo?.id && isLifecycleValidMetadata(policyApiKeyInfo)) {
    return policyApiKeyInfo.id;
  }
  if (scope.isSessionAuth) return null;
  return ANONYMOUS_OWNER_ID;
}

export type AuthenticatedMutationScope =
  | {
      ok: true;
      apiKeyId: string | null;
      apiKeyMetadata: (KeyLifecycleMetadata & { id?: string; scopes?: string[] }) | null;
      isSessionAuth: boolean;
    }
  | { ok: false; response: Response };

/**
 * Resolve the authenticated caller scope for state-mutating `/v1/*` resource
 * routes (`POST/DELETE /v1/files`, `POST/DELETE /v1/batches`,
 * `POST /v1/batches/[id]/cancel`, `DELETE /v1/batches/delete-completed`, etc.).
 *
 * State mutations fail closed with 401 for unauthenticated callers even when
 * `REQUIRE_API_KEY=false` (#21012), and never fall back to `ANONYMOUS_OWNER_ID`:
 *   - a presented key (Bearer, `x-api-key`, `x-goog-api-key`) that did not
 *     resolve to a lifecycle-valid key → 401 "Invalid API key" (even
 *     alongside a dashboard session cookie);
 *   - a valid API key → `{ ok: true, apiKeyId, apiKeyMetadata, isSessionAuth }`;
 *   - an authenticated dashboard session without a key →
 *     `{ ok: true, apiKeyId: null, apiKeyMetadata: null, isSessionAuth: true }`;
 *   - anything else (anonymous under `REQUIRE_API_KEY=false`) →
 *     401 "Authentication required".
 */
export function resolveAuthenticatedMutationScope(
  scope: ApiKeyRequestScope,
  policy?: PolicyFallbackArg,
  request?: Request
): AuthenticatedMutationScope {
  const validPolicyInfo = resolveValidPolicyFallback(policy);
  const apiKey = scope.apiKey ?? policy?.apiKey;
  const apiKeyId = scope.apiKeyId ?? validPolicyInfo?.id ?? null;
  const apiKeyMetadata = scope.apiKeyMetadata ?? validPolicyInfo ?? null;
  if (apiKey && !apiKeyId) {
    return { ok: false, response: unauthorized("Invalid API key", request) };
  }
  if (apiKeyId) {
    return {
      ok: true,
      apiKeyId,
      apiKeyMetadata,
      isSessionAuth: scope.isSessionAuth,
    };
  }
  if (scope.isSessionAuth) {
    return {
      ok: true,
      apiKeyId: null,
      apiKeyMetadata: null,
      isSessionAuth: true,
    };
  }
  // #22363: a keyless direct-loopback caller keeps the shared anonymous owner it had before.
  if (isKeylessLoopbackCaller(request)) {
    return { ok: true, apiKeyId: ANONYMOUS_OWNER_ID, apiKeyMetadata: null, isSessionAuth: false };
  }
  return { ok: false, response: unauthorized("Authentication required") };
}

export type AuthenticatedItemScope =
  | {
      ok: true;
      apiKeyId: string | null;
      apiKeyMetadata: (KeyLifecycleMetadata & { id?: string; scopes?: string[] }) | null;
      isSessionAuth: boolean;
    }
  | { ok: false; response: Response };

/**
 * Resolve the caller scope for single-item `/v1/files/[id]` and
 * `/v1/batches/[id]` reads without falling back to `ANONYMOUS_OWNER_ID`
 * (#21012). An unresolvable or lifecycle-invalid presented key (including bare
 * `x-api-key`) fails closed with 401; an anonymous caller resolves to
 * `{ apiKeyId: null, isSessionAuth: false }` so `canAccessOwnedRecord()` denies
 * every record (including legacy `ANONYMOUS_OWNER_ID` rows) with the uniform
 * 404 anti-probing response (GHSA-2jm2-mpx8-6523).
 */
export function resolveAuthenticatedItemScope(
  scope: ApiKeyRequestScope,
  policy?: PolicyFallbackArg,
  request?: Request
): AuthenticatedItemScope {
  const validPolicyInfo = resolveValidPolicyFallback(policy);
  const apiKey = scope.apiKey ?? policy?.apiKey;
  const apiKeyId = scope.apiKeyId ?? validPolicyInfo?.id ?? null;
  const apiKeyMetadata = scope.apiKeyMetadata ?? validPolicyInfo ?? null;
  if (apiKey && !apiKeyId) {
    return { ok: false, response: unauthorized("Invalid API key", request) };
  }
  // #22363: a keyless direct-loopback caller still reads the records it created anonymously.
  const anonymousLoopback = !apiKeyId && !scope.isSessionAuth && isKeylessLoopbackCaller(request);
  return {
    ok: true,
    apiKeyId: anonymousLoopback ? ANONYMOUS_OWNER_ID : apiKeyId,
    apiKeyMetadata,
    isSessionAuth: scope.isSessionAuth,
  };
}

/**
 * Owner scope of a CLIENT_API list/count read (`GET /v1/files`, `GET /v1/batches`).
 * The intent is explicit on purpose, exactly like the `delete-completed` sweep:
 * a caller is either scoped to the API key it presented, or it is the operator's
 * dashboard session reading the whole instance, or it is rejected — there is no
 * default that widens a read to every tenant (GHSA-m3hp-hq9g-fpmv).
 */
export type OwnedListScope =
  | { mode: "api_key"; apiKeyId: string }
  | { mode: "instance" }
  | { mode: "rejected"; response: Response };

function unauthorized(message: string, request?: Request): Response {
  // A refused key keeps the Origin echo (#5242); see credentialRejectionHeaders().
  const headers = request ? credentialRejectionHeaders(request) : CORS_HEADERS;
  return NextResponse.json(buildErrorBody(401, message), { status: 401, headers });
}

/**
 * Resolve the {@link OwnedListScope} of a list/count request, failing closed:
 *
 *   - a presented bearer that does not resolve to a key row (deleted, rotated,
 *     mistyped) → 401 "Invalid API key" — even when a session cookie is also
 *     present, so an unresolvable key never falls through to the session branch;
 *   - a resolved `manage`/`admin`-scope key (deployment-time env key, or any
 *     user key explicitly granted that scope) → instance-wide, same as a
 *     dashboard session — #14481 item 2/LEDGER-5: it has full management-API
 *     access everywhere else, so demoting it to its own single-tenant bucket
 *     here was inconsistent, not a security boundary;
 *   - any other resolved key → scoped to that key, even alongside a session
 *     cookie (the key wins, so a leaked or over-shared key can never widen a
 *     read);
 *   - a dashboard session WITHOUT a key → instance-wide (the operator's own
 *     dashboard is the one legitimate instance-wide reader);
 *   - anything else (anonymous under `REQUIRE_API_KEY=false`) → 401
 *     "Authentication required".
 *
 * The list handlers used to coerce `apiKeyId || undefined`, and the DB layer
 * reads `undefined` as "no owner filter" — so the anonymous caller landed in the
 * same unfiltered bucket as the operator.
 */
export function resolveListScope(
  scope: ApiKeyRequestScope,
  policy?: PolicyFallbackArg,
  request?: Request
): OwnedListScope {
  // Call only after policy.rejection has been handled. Bare x-api-key is
  // resolved by policy even when the legacy extractor cannot see it (#14481).
  // Preserve the presented key so an unknown or revoked key cannot fall back to a session.
  const validPolicyInfo = resolveValidPolicyFallback(policy);
  const apiKey = scope.apiKey ?? policy?.apiKey;
  const apiKeyId = scope.apiKeyId ?? validPolicyInfo?.id;
  const metadata = scope.apiKeyMetadata ?? validPolicyInfo;
  if (apiKey && !apiKeyId) {
    return { mode: "rejected", response: unauthorized("Invalid API key", request) };
  }
  if (apiKeyId && hasManageScope(metadata?.scopes ?? [])) {
    return { mode: "instance" };
  }
  if (apiKeyId) {
    return { mode: "api_key", apiKeyId };
  }
  if (scope.isSessionAuth) {
    return { mode: "instance" };
  }
  return { mode: "rejected", response: unauthorized("Authentication required") };
}
