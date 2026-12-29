import test from "node:test";
import assert from "node:assert/strict";

// A provider circuit-breaker-open refusal (providerCircuitOpenResponse: 503 +
// `provider_circuit_open` code + X-OmniRoute-Provider-Breaker: open header) is
// OmniRoute's own resilience signal, not upstream evidence: the refusal fires
// before any upstream dial. The BREAKER feed already exempts it —
// shouldTripProviderBreakerForResult (chat lane) and
// shouldRecordProviderBreakerFailure (combo lane, providerCircuitOpen arg),
// plus the executeTargetAttempt / roundRobinCombo intercepts — but the
// MODEL-LOCK gate did not: shouldSkipConnDisable let the 503 reach
// markAccountUnavailable, which locked the exact model for up to
// maxCooldownMs (~30min) while the breaker itself self-heals in 30-60s. The
// model stayed pinned far past the breaker's recovery point.
//
// The fix makes the lock gate symmetric: shouldSkipConnDisable also exempts
// breaker-open refusals, recognized by the header OmniRoute sets, so no account
// cooldown and no model lock is recorded from the breaker's own voice. The error
// text does not count here, because a provider can write anything in it. A REAL
// upstream 503 (no breaker header) keeps cooling and locking exactly as before —
// the sensitivity control below pins that.

import { providerCircuitOpenResponse, errorResponse } from "../../open-sse/utils/error.ts";
import { HTTP_STATUS } from "../../open-sse/config/constants.ts";
import { shouldSkipConnDisable } from "../../open-sse/services/combo/comboPredicates.ts";

async function textOf(response: Response): Promise<string> {
  return await response.clone().text();
}

test("a breaker-open 503 refusal skips the account cooldown / model lock (symmetric with the breaker feed)", async () => {
  const response = providerCircuitOpenResponse("glm", 30);
  // The synthesized refusal carries the marker on BOTH channels.
  assert.equal(response.headers.get("x-omniroute-provider-breaker"), "open");
  const errorText = await textOf(response);
  assert.match(errorText, /provider_circuit_open/);
  assert.equal(
    shouldSkipConnDisable(
      { status: HTTP_STATUS.SERVICE_UNAVAILABLE, response, rawMessage: errorText },
      false,
      false,
      "glm"
    ),
    true,
    "breaker-open must not reach markAccountUnavailable (no lock, no cooldown)"
  );
});

test("a provider error that quotes the breaker code still counts against the account", () => {
  for (const status of [401, 403, 429, 503]) {
    const rawMessage = "account refused: provider_circuit_open";
    assert.equal(
      shouldSkipConnDisable(
        { status, response: errorResponse(status, rawMessage), rawMessage },
        false,
        false,
        "glm"
      ),
      false,
      `status ${status}: only OmniRoute's own header marks a breaker refusal`
    );
  }
});

test("a real upstream 503 keeps its existing classification — sensitivity stays", async () => {
  const real = errorResponse(HTTP_STATUS.SERVICE_UNAVAILABLE, "upstream hard down");
  const errorText = await textOf(real);
  assert.equal(
    shouldSkipConnDisable(
      { status: HTTP_STATUS.SERVICE_UNAVAILABLE, response: real, rawMessage: errorText },
      false,
      false,
      "glm"
    ),
    false,
    "a genuine upstream 503 must keep feeding the account cooldown / model lock"
  );
});
