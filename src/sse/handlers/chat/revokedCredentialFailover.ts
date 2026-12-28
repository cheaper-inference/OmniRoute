import { ACCOUNT_DEACTIVATED_SIGNALS } from "@omniroute/open-sse/services/accountFallback.ts";
import { codexAccountId } from "@omniroute/open-sse/services/codexAccountHeaders.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { getProviderConnections } from "@/lib/db/providers";
import {
  resolveRevokedCredentialFailoverMode,
  type RevokedCredentialFailoverMode,
} from "@/shared/constants/revokedCredentialFailover";

/**
 * Request-scoped enforcement of the `revokedCredentialFailover` setting
 * (src/shared/constants/revokedCredentialFailover.ts).
 *
 * When an account answers with a revocation-class 401, the default router moves the request
 * to the next account of the provider. For OAuth seats that share one upstream workspace
 * (for example several ChatGPT Business/Team seats), that move replays a conversation that
 * started on the revoked seat (previous response ids, encrypted reasoning, session ids) on
 * a sibling seat of the same workspace. Operators who would rather surface the 401 than
 * risk the sibling seat can opt out of that failover per provider.
 *
 * The guard lives for one client request. chat.ts creates one per combo request (next to
 * comboStalledConnections) so a later combo target cannot reach a blocked account either;
 * a plain request uses a local one. Nothing here changes account health state: the revoked
 * account is still marked by markAccountUnavailable / the refresh path as before.
 */

/** Local refusal code for a combo target the guard blocked before any dispatch. */
export const REVOKED_CREDENTIAL_FAILOVER_BLOCKED_CODE = "revoked_credential_failover_blocked";

/**
 * Upstream codes that mean the credential itself was revoked or the account was disabled.
 * `token_expired` is deliberately absent: an expired access token is routine and is fixed
 * by a refresh, so it must keep the default failover behaviour.
 */
const REVOKED_CREDENTIAL_CODES = new Set([
  "token_invalidated",
  "token_revoked",
  "refresh_token_invalidated",
  "refresh_token_reused",
  "account_deactivated",
]);

// Fixed phrases, no nested quantifiers: safe to run on untrusted upstream text.
const REVOKED_CREDENTIAL_TEXT = [
  /\btoken has been (?:invalidated|revoked)\b/i,
  /\brefresh token has already been used\b/i,
];

// Upstream messages can be long; the phrases above always sit in the first sentence.
const MAX_CLASSIFIED_TEXT_LENGTH = 4_000;

type FailedResult = {
  status?: unknown;
  credentialRefreshRejected?: unknown;
  errorCode?: unknown;
  errorType?: unknown;
  error?: unknown;
  rawMessage?: unknown;
  upstreamErrorBody?: unknown;
};

function lower(value: unknown): string {
  return typeof value === "string" ? value.slice(0, MAX_CLASSIFIED_TEXT_LENGTH).toLowerCase() : "";
}

function upstreamError(body: unknown): { code: string; type: string; message: string } {
  const root = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const nested =
    root.error && typeof root.error === "object" ? (root.error as Record<string, unknown>) : root;
  return { code: lower(nested.code), type: lower(nested.type), message: lower(nested.message) };
}

/** True for a 401 whose code or message says the credential was revoked or the account disabled. */
export function isRevokedCredentialFailure(result: FailedResult | null | undefined): boolean {
  if (!result || result.status !== 401) return false;
  // A plain 401 whose in-request refresh the token endpoint then rejected (see below).
  if (result.credentialRefreshRejected === true) return true;
  const upstream = upstreamError(result.upstreamErrorBody);
  const codes = [lower(result.errorCode), lower(result.errorType), upstream.code, upstream.type];
  if (codes.some((code) => REVOKED_CREDENTIAL_CODES.has(code))) return true;
  const texts = [lower(result.rawMessage), lower(result.error), upstream.message].filter(Boolean);
  return texts.some(
    (text) =>
      REVOKED_CREDENTIAL_TEXT.some((pattern) => pattern.test(text)) ||
      ACCOUNT_DEACTIVATED_SIGNALS.some((signal) => text.includes(signal))
  );
}

/**
 * The upstream workspace an account belongs to: `workspaceId`, else the account id Codex
 * sends as `chatgpt-account-id` (codexAccountId keeps both in one place). Null when unknown.
 */
export function revokedCredentialWorkspaceOf(providerSpecificData: unknown): string | null {
  return codexAccountId(providerSpecificData);
}

type GuardEntry = {
  mode: Exclude<RevokedCredentialFailoverMode, "any-account">;
  failedConnectionIds: Set<string>;
  workspaceIds: Set<string>;
};

/** provider → what a revocation-class 401 earlier in this request blocked. */
export type RevokedCredentialFailoverGuard = Map<string, GuardEntry>;

export function createRevokedCredentialFailoverGuard(): RevokedCredentialFailoverGuard {
  return new Map();
}

/**
 * Marks a failed attempt whose in-request token refresh the token endpoint rejected
 * (handleChatCore's onCredentialRefreshRejected). The request path still returns the original
 * upstream failure, often a plain 401 that says nothing about revocation, so
 * isRevokedCredentialFailure reads this mark. A success is returned as it is.
 */
export function markCredentialRefreshRejected<T>(result: T, rejected: boolean): T {
  if (rejected && (result as { success?: unknown } | null)?.success === false) {
    (result as { credentialRefreshRejected?: boolean }).credentialRefreshRejected = true;
  }
  return result;
}

/** Remember a revoked account. `any-account` records nothing (default behaviour). */
export function recordRevokedCredential(
  guard: RevokedCredentialFailoverGuard,
  args: {
    provider: string;
    mode: RevokedCredentialFailoverMode;
    connectionId: string;
    providerSpecificData: unknown;
  }
): void {
  if (args.mode === "any-account") return;
  const entry = guard.get(args.provider) ?? {
    mode: args.mode,
    failedConnectionIds: new Set<string>(),
    workspaceIds: new Set<string>(),
  };
  // The stricter mode wins if the setting changed between two targets of one request.
  if (args.mode === "none") entry.mode = "none";
  entry.failedConnectionIds.add(args.connectionId);
  const workspaceId = revokedCredentialWorkspaceOf(args.providerSpecificData);
  if (workspaceId) entry.workspaceIds.add(workspaceId);
  guard.set(args.provider, entry);
}

/** `none` recorded for this provider: no other account of it may serve this request. */
export function isProviderFailoverBlocked(
  guard: RevokedCredentialFailoverGuard | null | undefined,
  provider: string
): boolean {
  return guard?.get(provider)?.mode === "none";
}

/**
 * Whether `connection` may not serve the rest of this request: a revoked account itself, or
 * (under `other-workspace`) an account of the same workspace. Accounts without a workspace
 * id are never treated as sharing one; use `none` when that is too permissive.
 */
export function isConnectionFailoverBlocked(
  guard: RevokedCredentialFailoverGuard | null | undefined,
  provider: string,
  connection: { id?: unknown; providerSpecificData?: unknown }
): boolean {
  const entry = guard?.get(provider);
  if (!entry) return false;
  if (entry.mode === "none") return true;
  if (typeof connection.id === "string" && entry.failedConnectionIds.has(connection.id)) {
    return true;
  }
  const workspaceId = revokedCredentialWorkspaceOf(connection.providerSpecificData);
  return workspaceId !== null && entry.workspaceIds.has(workspaceId);
}

/** Ids of `connections` the guard blocks for `provider`, to add to the selection exclusions. */
export function blockedConnectionIds(
  guard: RevokedCredentialFailoverGuard | null | undefined,
  provider: string,
  connections: ReadonlyArray<{ id?: unknown; providerSpecificData?: unknown }>
): string[] {
  if (!guard?.has(provider)) return [];
  return connections.flatMap((connection) =>
    typeof connection.id === "string" && isConnectionFailoverBlocked(guard, provider, connection)
      ? [connection.id]
      : []
  );
}

/** Same as blockedConnectionIds, over the provider's stored connections (cached read). */
export async function listBlockedConnectionIds(
  guard: RevokedCredentialFailoverGuard | null | undefined,
  provider: string
): Promise<Set<string>> {
  const entry = guard?.get(provider);
  if (!entry) return new Set();
  const connections = (await getProviderConnections({ provider })) as Array<{
    id?: unknown;
    providerSpecificData?: unknown;
  }>;
  return new Set([
    ...entry.failedConnectionIds,
    ...blockedConnectionIds(guard, provider, connections),
  ]);
}

type RevokedFailoverLog = { warn: (tag: string, message: string) => void };

/** One provider dispatch's view of the setting: the provider, its mode and the request's guard. */
export type RevokedCredentialFailoverScope = {
  provider: string;
  mode: RevokedCredentialFailoverMode;
  guard: RevokedCredentialFailoverGuard;
};

/**
 * Starts the setting for one provider dispatch (handleSingleModelChat). A combo shares one
 * guard across its targets; a plain request starts with an empty one. An absent setting or
 * "any-account" changes nothing.
 */
export function startRevokedCredentialFailover(
  settings: unknown,
  provider: string,
  guard: RevokedCredentialFailoverGuard | null | undefined
): RevokedCredentialFailoverScope {
  return {
    provider,
    mode: resolveRevokedCredentialFailoverMode(settings, provider),
    guard: guard ?? createRevokedCredentialFailoverGuard(),
  };
}

/**
 * The local refusal for a dispatch a revocation earlier in this request already closed: "none"
 * was recorded for the provider, or the pinned account is one the guard blocks. Null otherwise.
 */
export async function revokedCredentialFailoverRefusal(
  scope: RevokedCredentialFailoverScope,
  args: { model: string; forcedConnectionId: string | null; log: RevokedFailoverLog }
): Promise<Response | null> {
  const { guard, provider } = scope;
  if (!guard.has(provider)) return null;
  const blocked = await listBlockedConnectionIds(guard, provider);
  const pinnedBlocked = args.forcedConnectionId !== null && blocked.has(args.forcedConnectionId);
  if (!isProviderFailoverBlocked(guard, provider) && !pinnedBlocked) return null;
  args.log.warn(
    "AUTH",
    `${provider}/${args.model} not dispatched: an account was revoked earlier in this request and revokedCredentialFailover blocks this one`
  );
  return revokedCredentialFailoverBlockedResponse(provider);
}

/**
 * Adds every account the guard closed for this provider to `excluded` and returns them (empty
 * unless a revocation earlier in this request closed accounts).
 */
export async function excludeRevokedConnections(
  scope: RevokedCredentialFailoverScope,
  excluded: Set<string>
): Promise<Set<string>> {
  const blocked = await listBlockedConnectionIds(scope.guard, scope.provider);
  for (const id of blocked) excluded.add(id);
  return blocked;
}

/**
 * After a failed attempt: under a mode other than "any-account", a revocation-class 401
 * closes `account` (the one that received it) for the rest of this request, pinned or not, so
 * later combo targets respect it too. Returns the mode applied; null records nothing and
 * leaves the default failover exactly as it was.
 */
export function recordRevokedCredentialFailure(
  scope: RevokedCredentialFailoverScope,
  result: FailedResult | null | undefined,
  args: {
    connectionId: string;
    providerSpecificData: unknown;
    model: string;
    log: RevokedFailoverLog;
  }
): GuardEntry["mode"] | null {
  const { mode, provider } = scope;
  if (mode === "any-account" || !isRevokedCredentialFailure(result)) return null;
  recordRevokedCredential(scope.guard, {
    provider,
    mode,
    connectionId: args.connectionId,
    providerSpecificData: args.providerSpecificData,
  });
  args.log.warn(
    "AUTH",
    `${provider}/${args.model} account revoked (401); revokedCredentialFailover=${mode}`
  );
  return mode;
}

type AccountCredentials = { connectionId?: unknown; providerSpecificData?: unknown };

/**
 * The account that received a failed attempt. An in-pipeline rotation (the codex 429 rotation)
 * rewrites refreshedCredentials, not credentials, so the account selected first may not be it.
 */
export function servedRevokedAccount(
  credentials: AccountCredentials,
  refreshedCredentials: AccountCredentials | null | undefined
): { connectionId: string; providerSpecificData: unknown } {
  const served = refreshedCredentials?.connectionId ? refreshedCredentials : credentials;
  return {
    connectionId: String(served.connectionId),
    providerSpecificData: served.providerSpecificData,
  };
}

/**
 * Codex's stale-response reselect in chat.ts: a refresh the token endpoint rejected parks the
 * account, so its plain 401 comes back stale and never reaches the failover path. Records the
 * revocation there too and closes the accounts it blocks in `excluded`. True when the mode is
 * "none": the request ends with this 401 instead of reselecting.
 */
export async function recordRevokedBeforeReselect(
  scope: RevokedCredentialFailoverScope,
  result: FailedResult | null | undefined,
  args: Parameters<typeof recordRevokedCredentialFailure>[2] & { excluded: Set<string> }
): Promise<boolean> {
  const block = recordRevokedCredentialFailure(scope, result, args);
  if (block) await excludeRevokedConnections(scope, args.excluded);
  return block === "none";
}

/**
 * Local answer for a combo target the guard blocked before dispatch. 401 keeps the combo's
 * terminal status an auth failure; the request-scoped code (comboPredicates.ts) keeps the
 * blocked account and the provider out of cooldown, breaker and lockout bookkeeping.
 */
export function revokedCredentialFailoverBlockedResponse(provider: string): Response {
  return errorResponse(
    401,
    `Not retried on another ${provider} account: an earlier account in this request was revoked and revokedCredentialFailover blocks the failover`,
    { code: REVOKED_CREDENTIAL_FAILOVER_BLOCKED_CODE, type: "authentication_error" }
  );
}
