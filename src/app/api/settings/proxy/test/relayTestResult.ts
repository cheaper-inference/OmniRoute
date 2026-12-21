// #5716 — shape the relay proxy-test response. Pure (no DB / network / Next
// imports) so it is unit-testable in isolation. When the relay *responds* with a
// non-200 (e.g. 401 from an auth-token mismatch), the old inline response set
// `success: false` but carried no `error` field, so the dashboard rendered a bare
// "failed" with no diagnostic and nothing was logged server-side.

// Free-plan edge relays (Vercel / Deno / Cloudflare) cold-start slowly: the first
// request after idle routinely takes 10-25s, so a 10s budget reported healthy
// relays as dead. Covers the abort timer and undici's headers/body timeouts.
export const RELAY_TEST_TIMEOUT_MS = 30_000;

export interface RelayTestResult {
  success: boolean;
  publicIp: string | null;
  latencyMs: number;
  proxyUrl: string;
  error?: string;
  relay?: RelayAwareness;
  authStatus?: "missing" | "undecryptable" | "rejected" | "unknown" | "accepted";
}

// Echoed from the relay response headers so the dashboard can show which
// backend actually answered, how many hops it tried, and whether it fell back.
export interface RelayAwareness {
  url: string | null;
  mode: string | null;
  attempts: number | null;
  fallback: boolean | null;
}

// Minimal header accessor so both the DOM `Headers` type and undici's
// `IncomingHttpHeaders` (which only exposes `.get(name)`) can be passed in.
type HeaderAccessor = { get(name: string): string | null };

export function buildRelayTestResult(input: {
  statusCode: number;
  publicIp: string | null;
  latencyMs: number;
  relayUrl: string;
  relayAuthPresent: boolean;
  authCheck?: "accepted" | "rejected";
  relayResponseHeaders?: HeaderAccessor;
}): RelayTestResult {
  const { statusCode, publicIp, latencyMs, relayUrl, relayAuthPresent } = input;
  const success = statusCode === 200;
  const result: RelayTestResult = {
    success,
    publicIp: success ? publicIp : null,
    latencyMs,
    proxyUrl: relayUrl,
  };
  if (!success) {
    let error = `Relay returned HTTP ${statusCode}`;
    if (statusCode === 401 || statusCode === 403) {
      result.authStatus = !relayAuthPresent ? "missing" : (input.authCheck ?? "unknown");
      const messages = {
        missing: "No usable local relay auth credential. Recover the selected relay.",
        rejected: "The relay rejected its credential. Recover the selected relay.",
        accepted:
          "The relay accepted its credential. Check the upstream service or hosting policy.",
        unknown: "Rejection source unknown. Check the relay, hosting access and upstream service.",
      };
      error += " — " + messages[result.authStatus];
    }
    result.error = error;
  } else if (input.relayResponseHeaders) {
    result.relay = parseRelayAwareness(input.relayResponseHeaders);
  }
  return result;
}

function parseRelayAwareness(headers: HeaderAccessor): RelayAwareness {
  const read = (name: string): string | null => {
    const value = headers.get(name);
    return value === null ? null : value;
  };
  const attemptsRaw = read("x-relay-attempts");
  const fallbackRaw = read("x-relay-fallback");
  return {
    url: read("x-relay-url"),
    mode: read("x-relay-mode"),
    attempts: attemptsRaw === null ? null : Number(attemptsRaw) || null,
    fallback: fallbackRaw === null ? null : fallbackRaw === "true",
  };
}
