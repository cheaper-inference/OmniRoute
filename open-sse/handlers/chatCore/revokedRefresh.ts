/**
 * chatCore revoked-refresh deactivation, extracted from handleChatCore.
 *
 * The pipeline path drops a non-token refresh result, so a revoked refresh token
 * (refresh_token_invalidated / _reused / invalid_grant) never reached the legacy
 * "park as expired" branch: the connection stayed active and every short cooldown
 * re-selected it for another guaranteed 401. Park it here, unless a concurrent
 * refresh or a re-login already replaced the token we presented.
 * Codex only: for every other provider an unrecoverable refresh result (invalid_request,
 * invalid_grant and the other config sentinels) keeps the connection active, as before.
 */

import { wasRefreshTokenRotated } from "../../services/refreshSerializer.ts";
import { isUnrecoverableRefreshError } from "../../services/tokenRefresh.ts";
import { isPassiveCodex } from "../../services/tokenRefresh/passiveCodex.ts";

export type RevokedRefreshDeps = {
  provider: string | null | undefined;
  log?: { warn?: (...args: unknown[]) => void } | null;
  readLatestRefreshToken: (connectionId: string) => Promise<string | null>;
  shouldIsolateProbeFailures: () => Promise<boolean>;
  writeTerminalStatus: (
    connectionId: string,
    patch: {
      testStatus: string;
      isActive: boolean;
      lastError: string;
      lastErrorType: string;
      errorCode: string;
    },
    origin: "production",
    authFailure: { stage: "request"; status: number; code: string }
  ) => Promise<void>;
  /** Tells the caller (chat.ts revokedCredentialFailover) that this account's refresh token was rejected. */
  onCredentialRefreshRejected?: ((code: string) => void) | null;
};

// Its own function so the deactivation below keeps its complexity.
function reportRefreshRejected(deps: RevokedRefreshDeps, code: string): void {
  if (typeof deps.onCredentialRefreshRejected === "function")
    deps.onCredentialRefreshRejected(code);
}

export function createRevokedRefreshDeactivator(deps: RevokedRefreshDeps) {
  const { provider, log } = deps;
  return async (
    result: unknown,
    targetConnectionId: string,
    attemptedRefreshToken: string | null
  ): Promise<void> => {
    if (provider !== "codex") return;
    if (!targetConnectionId || !isUnrecoverableRefreshError(result)) return;
    if ((result as { error?: string }).error === "no_refresh_needed") return;
    if (isPassiveCodex(provider)) return;
    if (await deps.shouldIsolateProbeFailures()) return;
    try {
      const latest = await deps.readLatestRefreshToken(targetConnectionId);
      if (wasRefreshTokenRotated(attemptedRefreshToken, latest)) return;
      const code = String((result as { code?: unknown }).code ?? "unrecoverable_refresh_error");
      // The pipeline returns the original upstream failure (often a plain 401), which says
      // nothing about revocation: let the caller know this account's credential is dead.
      reportRefreshRejected(deps, code);
      await deps.writeTerminalStatus(
        targetConnectionId,
        {
          testStatus: "expired",
          isActive: false,
          lastError: `Refresh token rejected (${code}); re-authentication required`,
          lastErrorType: "unauthorized",
          errorCode: "401",
        },
        "production",
        // A live request parked the account: its connection.auth_failed event is a request-stage one.
        { stage: "request", status: 401, code }
      );
      log?.warn?.(
        "TOKEN",
        `${provider?.toUpperCase()} | refresh token rejected (${code}) — connection ${targetConnectionId.slice(0, 8)} deactivated, re-authentication required`
      );
    } catch (error) {
      log?.warn?.("TOKEN", `Revoked-refresh deactivation failed (non-fatal): ${error}`);
    }
  };
}
