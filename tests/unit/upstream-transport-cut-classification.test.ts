import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const { isUpstreamTransportCutMessage } =
  await import("../../open-sse/utils/streamFailureFinalization.ts");
const { shouldTripProviderBreakerForResult } =
  await import("../../src/sse/handlers/chatPredicates.ts");

// A long Codex reasoning turn dies when the ChatGPT backend closes the socket at its ~900s
// ceiling. undici surfaces it as a bare `TypeError: terminated`, other stacks as a socket
// error. The account-cooldown guard in chatHelpers must recognise every form: the upstream
// demonstrably worked (200 + readiness + streaming), so cooling the connection here
// eventually launders a duration cut into a whole-provider outage. The public error codes
// for these messages stay as upstream pins them (stream-failure-stall-vs-terminated.test.ts).
test("socket-level transport cuts are recognised for the cooldown guard", () => {
  for (const message of [
    "terminated",
    "TypeError: terminated",
    "terminated (cause: UND_ERR_SOCKET: other side closed)",
    "socket hang up",
    "read ECONNRESET",
    "read ETIMEDOUT (transport: ETIMEDOUT)",
    "write EPIPE (transport: EPIPE)",
  ]) {
    assert.equal(isUpstreamTransportCutMessage(message), true, message);
  }
});

// The regression guard the anchoring exists for: a plain substring match on "terminated"
// also matches provider prose, which is a genuine provider fault and must keep cooling
// the connection.
test("provider prose containing 'terminated' is NOT treated as a transport cut", () => {
  assert.equal(isUpstreamTransportCutMessage("Agent execution terminated due to error"), false);
  assert.equal(isUpstreamTransportCutMessage("Session was terminated by the provider"), false);
  assert.equal(isUpstreamTransportCutMessage("Upstream stream error"), false);
  assert.equal(isUpstreamTransportCutMessage(undefined), false);
});

test("chatHelpers keys the post-commit cooldown skip on the transport-cut message", () => {
  const source = readFileSync(
    new URL("../../src/sse/handlers/chatHelpers.ts", import.meta.url),
    "utf8"
  );
  assert.match(
    source,
    /\(failure\?\.code === "stream_terminated" \|\|\s+failure\?\.code === "stream_pipeline_error"\) &&\s+Number\(failure\?\.status\) === HTTP_STATUS.BAD_GATEWAY &&\s+isUpstreamTransportCutMessage\(failure\?\.message\)/
  );
});

// The pre-commit path is untouched: a provider that dies before any stream exists still
// trips the provider breaker, so a genuinely dead provider does not become invisible.
test("an uncoded upstream 502 still trips the provider breaker", () => {
  assert.equal(
    shouldTripProviderBreakerForResult({ status: 502, errorCode: undefined }, false, false),
    true
  );
});
