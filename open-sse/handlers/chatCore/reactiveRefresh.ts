import {
  isRejectedRefreshToken,
  refreshWithRetry,
  runWithCasGuard,
  runWithOnPersist,
} from "../../services/tokenRefresh.ts";
import type { TokenRefreshBreakerOptions } from "../../services/tokenRefresh/circuitBreaker.ts";
import type { RefreshLogger } from "../../services/tokenRefresh/shared.ts";
import { raceClientAbort, throwIfClientAborted } from "../../utils/clientAbort.ts";

/**
 * Renew an account's token after the provider answered 401 or 403. Throws a local refusal when a
 * VACUUM kept the refresh from starting (`refreshNotStartedError`).
 */
export function runReactiveRefresh({
  executor,
  credentials,
  persist,
  connectionId,
  attemptedRefreshToken,
  readLatestRefreshToken,
  log,
  provider,
  breaker,
  signal,
}: {
  executor: { refreshCredentials: (credentials: unknown, log: unknown) => Promise<unknown> };
  credentials: { apiKey?: unknown; providerSpecificData?: Record<string, unknown> } | null;
  persist: Parameters<typeof runWithOnPersist>[0];
  connectionId: string;
  attemptedRefreshToken: string | null;
  readLatestRefreshToken: (connectionId: string) => Promise<string | null>;
  log: RefreshLogger | undefined;
  provider: string;
  breaker: TokenRefreshBreakerOptions;
  signal: AbortSignal;
}): Promise<Record<string, unknown> | null> {
  throwIfClientAborted(signal);
  // #4038: skip the save when another writer (a sibling request, the health check, a replica) has
  // already rotated this refresh token. Overwriting it would revoke the token family.
  const casGuard = connectionId
    ? {
        expectedRefreshToken: attemptedRefreshToken,
        reread: () => readLatestRefreshToken(connectionId),
      }
    : null;
  return raceClientAbort(
    refreshWithRetry(
      () =>
        runWithCasGuard(casGuard, () =>
          runWithOnPersist(persist, () => executor.refreshCredentials(credentials, log))
        ),
      3,
      log,
      provider,
      {
        ...(connectionId ? { connectionId } : {}),
        scope: breaker.scope,
        failureThreshold: breaker.failureThreshold,
        cooldownMs: breaker.cooldownMs,
        signal,
        throwIfNotStarted: attemptedRefreshToken
          ? !isRejectedRefreshToken(provider, attemptedRefreshToken, credentials ?? {})
          : !credentials?.apiKey,
      }
    ),
    signal
  ) as Promise<Record<string, unknown> | null>;
}
