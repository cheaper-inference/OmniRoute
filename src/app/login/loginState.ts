/** What /api/settings/require-login tells the login page. */
export interface LoginState {
  authenticated?: boolean;
  requireLogin?: boolean;
  hasPassword?: boolean;
  setupComplete?: boolean;
  oidcEnabled?: boolean;
  oidcDisablePasswordLogin?: boolean;
  passwordLoginAllowed?: boolean;
  passkeyAvailable?: boolean;
  nodeVersion?: string;
  nodeCompatible?: boolean;
  /** The server could not read its settings, so the values above are fail-safe, not a real reading. */
  settingsUnavailable?: boolean;
}

/** `state` is null without a usable answer; `gaveUp` tells silence and 5xx from a refusal (4xx). */
export interface LoginStateAnswer {
  state: LoginState | null;
  gaveUp: boolean;
}

// Together they wait about 70 seconds for a silent server and about 20 for one that answers 5xx.
const MAX_ATTEMPTS = 10;
const ATTEMPT_TIMEOUT_MS = 5_000;
const PAUSE_MS = 2_000;

/** One request. Null means that the server did not answer in time or answered 5xx. */
async function askOnce(leaving: AbortSignal): Promise<LoginStateAnswer | null> {
  const request = new AbortController();
  const abort = () => request.abort();
  const timeoutId = setTimeout(abort, ATTEMPT_TIMEOUT_MS);
  leaving.addEventListener("abort", abort);
  try {
    const res = await fetch("/api/settings/require-login", { signal: request.signal });
    if (res.ok) return { state: await res.json(), gaveUp: false };
    return res.status >= 500 ? null : { state: null, gaveUp: false };
  } catch {
    return null;
  } finally {
    clearTimeout(timeoutId);
    leaving.removeEventListener("abort", abort);
  }
}

function pause(leaving: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    const done = () => {
      clearTimeout(timeoutId);
      leaving.removeEventListener("abort", done);
      resolve();
    };
    const timeoutId = setTimeout(done, PAUSE_MS);
    leaving.addEventListener("abort", done);
  });
}

/**
 * Asks the server how to sign in. A server that has just started can stay silent for longer than
 * one request, so silence and 5xx are asked again up to a limit.
 *
 * @param leaving aborts when the user leaves the page; the caller must then ignore the answer
 * @param onWaiting called after each request without an answer, before the next one
 */
export async function fetchLoginState(
  leaving: AbortSignal,
  onWaiting: () => void
): Promise<LoginStateAnswer> {
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    const answer = await askOnce(leaving);
    if (answer) return answer;
    if (leaving.aborted || attempt === MAX_ATTEMPTS) break;
    onWaiting();
    await pause(leaving);
    if (leaving.aborted) break;
  }
  return { state: null, gaveUp: true };
}
