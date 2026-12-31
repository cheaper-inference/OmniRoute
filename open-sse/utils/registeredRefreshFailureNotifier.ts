// src/lib/webhookDispatcher.ts registers the token.refresh_failed alert here, so the open-sse
// refresh path can raise it without importing src/ (boundary ratchet,
// scripts/quality/measure-boundary.mjs). Same process-wide symbol pattern as
// registeredCredentialRefresher.ts; startup (src/instrumentation-node.ts) loads the dispatcher.
const REFRESH_FAILURE_NOTIFIER_KEY = Symbol.for("omniroute.refreshFailureNotifier");

export type RefreshFailureNotifier = (provider: string, connectionId: string) => void;

type RefreshFailureNotifierHost = typeof globalThis & {
  [REFRESH_FAILURE_NOTIFIER_KEY]?: RefreshFailureNotifier;
};

const store: RefreshFailureNotifierHost = globalThis;

export function registerRefreshFailureNotifier(notifier: RefreshFailureNotifier | null): void {
  if (notifier) store[REFRESH_FAILURE_NOTIFIER_KEY] = notifier;
  else delete store[REFRESH_FAILURE_NOTIFIER_KEY];
}

/** The registered notifier, or null when src/lib/webhookDispatcher.ts has not loaded. */
export function getRegisteredRefreshFailureNotifier(): RefreshFailureNotifier | null {
  const notifier = store[REFRESH_FAILURE_NOTIFIER_KEY];
  return typeof notifier === "function" ? notifier : null;
}
