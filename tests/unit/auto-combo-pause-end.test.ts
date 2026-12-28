/**
 * A pause ends when its date passes. The `unavailable` label stays on the account until the next
 * recovery pass, and a request by model name ignores it by then, so an `auto` route must too.
 */
import test from "node:test";
import assert from "node:assert/strict";
import {
  buildConnectionResilienceMap,
  filterResilienceBlockedCandidates,
} from "../../open-sse/services/autoCombo/resilienceCandidateFilter.ts";

const [PAST, FUTURE] = [-1, 60].map((s) => new Date(Date.now() + s * 1_000).toISOString());
const VERIFICATION = { verificationUrl: "https://accounts.google.com/signin/continue?sarp=1" };
const unavailable = { id: "account", testStatus: "unavailable" };

for (const [name, account, serves] of [
  ["the date passed", { ...unavailable, rateLimitedUntil: PAST }, true],
  ["the date is ahead", { ...unavailable, rateLimitedUntil: FUTURE }, false],
  ["no date is known", unavailable, false],
  [
    "Google still wants the account verified",
    { ...unavailable, rateLimitedUntil: PAST, providerSpecificData: VERIFICATION },
    false,
  ],
  ["the account is out of credit", { id: "account", testStatus: "credits_exhausted" }, false],
] as const) {
  test(`an unavailable account ${serves ? "serves" : "stays out"} when ${name}`, () => {
    const pool = [{ provider: "antigravity", connectionId: "account", model: "model" }];
    const left = filterResilienceBlockedCandidates(pool, buildConnectionResilienceMap([account]));
    assert.equal(left.length === 1, serves);
  });
}
