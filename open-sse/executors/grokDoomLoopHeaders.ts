import { getHeader } from "../utils/headers.ts";
import { isRegisteredFeatureFlagEnabled } from "../utils/registeredFeatureFlag.ts";

// Opt-in request headers of the server-side doom-loop check. The upstream reports a loop only
// for requests that carry them, so they must reach it exactly as the client sent them.
const DOOM_LOOP_REQUEST_HEADERS = ["x-grok-doom-loop-check", "x-grok-exact-repetition-check"];

// The value is a token count; anything else is not forwarded.
const TOKEN_COUNT = /^[0-9]{1,9}$/;

/**
 * Copy the doom-loop request headers the client sent onto the upstream headers. Invents none.
 * Only while GROK_FORWARD_DOOM_LOOP_CHECK_HEADERS_ENABLED is on; off (the default) returns
 * `headers` untouched.
 */
export function forwardGrokDoomLoopHeaders(
  headers: Record<string, string>,
  clientHeaders: unknown
): Record<string, string> {
  if (!isRegisteredFeatureFlagEnabled("GROK_FORWARD_DOOM_LOOP_CHECK_HEADERS_ENABLED")) {
    return headers;
  }
  for (const name of DOOM_LOOP_REQUEST_HEADERS) {
    const value = getHeader(clientHeaders, name)?.trim();
    if (value && TOKEN_COUNT.test(value)) headers[name] = value;
  }
  return headers;
}
