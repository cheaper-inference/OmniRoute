/**
 * The ban check reads the provider's own words (#24934). These cases are still a verdict: a ban
 * message deep inside a long body, one inside a JSON list, and the operator's own banned keywords.
 */
import test from "node:test";
import assert from "node:assert/strict";
import {
  isAccountDeactivated,
  setCustomBannedSignals,
} from "../../open-sse/services/accountFallback.ts";
import { saysUnquoted } from "../../open-sse/services/accountFallback/ownVerdictText.ts";
import {
  classifyProviderError,
  PROVIDER_ERROR_TYPES,
} from "../../open-sse/services/errorClassifier.ts";

const BAN =
  "Your OpenAI account has been deactivated, please check your email for more information.";
const PHRASE = "account has been deactivated";

test("a ban message in the middle of a long error body is still recognized", () => {
  const longText = "detail ".repeat(400) + BAN + " trace".repeat(400);
  const longJson = JSON.stringify({
    request: "x".repeat(20_000),
    error: { message: BAN, code: "account_deactivated" },
    trace: "y".repeat(20_000),
  });
  for (const body of [longText, longJson]) {
    assert.equal(isAccountDeactivated(body), true);
    assert.equal(
      classifyProviderError(403, body, "openai"),
      PROVIDER_ERROR_TYPES.ACCOUNT_DEACTIVATED
    );
  }
});

test("a ban message in a JSON list counts wherever it stands in the list", () => {
  const body = { errors: ["Request refused.", BAN, "Contact support."] };
  assert.equal(isAccountDeactivated(JSON.stringify(body)), true);
  assert.equal(isAccountDeactivated(JSON.stringify(body, null, 2)), true);
  assert.equal(isAccountDeactivated(JSON.stringify({ errors: ["Request refused.", BAN] })), true);
  for (const message of [
    `Unsupported values: "a", "${PHRASE}", "b"`,
    `Unsupported values: 'a', '${PHRASE}', 'b'`,
  ]) {
    assert.equal(isAccountDeactivated(message), false, message);
    assert.equal(isAccountDeactivated(JSON.stringify({ error: { message } })), false, message);
  }
});

test("an operator's banned keyword matches anywhere in the body, a page included", (t) => {
  t.after(() => setCustomBannedSignals([]));
  const page = "<html><body>Access terminated by administrator</body></html>";
  const quoted = 'Refused: "Access terminated by administrator"';
  assert.equal(isAccountDeactivated(page), false);
  setCustomBannedSignals(["access terminated by administrator"]);
  assert.equal(isAccountDeactivated(page), true);
  assert.equal(isAccountDeactivated(quoted), true);
  assert.equal(isAccountDeactivated(`<html><body>${PHRASE}</body></html>`), false);
});

test("a large body full of escaped quotes is read in linear time", () => {
  const body = '{"a":1,' + '[\\"\\"'.repeat(40_000) + PHRASE;
  const started = performance.now();
  assert.equal(saysUnquoted(body, body, [PHRASE]), true);
  const elapsed = performance.now() - started;
  assert.ok(elapsed < 5_000, `took ${Math.round(elapsed)} ms`);
});
