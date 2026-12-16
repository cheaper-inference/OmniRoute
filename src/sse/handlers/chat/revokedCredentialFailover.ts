import { ACCOUNT_DEACTIVATED_SIGNALS } from "@omniroute/open-sse/services/accountFallback.ts";
import { codexAccountId } from "@omniroute/open-sse/services/codexAccountHeaders.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { getProviderConnections } from "@/lib/db/providers";
import type { RevokedCredentialFailoverMode } from "@/shared/constants/revokedCredentialFailover";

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
