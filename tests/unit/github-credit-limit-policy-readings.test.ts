import assert from "node:assert/strict";
import test from "node:test";

import {
  evaluateGitHubCreditLimit,
  GITHUB_CREDIT_SNAPSHOT_MAX_AGE_MS,
  parseGitHubCreditsUsed,
  readGitHubCreditLimit,
} from "@omniroute/open-sse/services/githubCreditLimit.ts";

const now = Date.UTC(2026, 8, 21);

test("reported credits accept numeric text without coercing missing or malformed values to zero", () => {
  assert.equal(parseGitHubCreditsUsed(" 12.75 "), 12.75);
  assert.equal(parseGitHubCreditsUsed(0), 0);
  assert.equal(parseGitHubCreditsUsed("0"), 0);
  for (const value of [undefined, null, false, " ", "3 credits", -1, "-0.5", Infinity, NaN, [2]]) {
    assert.equal(parseGitHubCreditsUsed(value), undefined);
  }
});

test("stored limits require numbers even when the usage parser accepts numeric text", () => {
  for (const data of [null, 0, "0", { githubCreditLimit: "0" }, { githubCreditLimit: -1 }]) {
    assert.equal(readGitHubCreditLimit(data), null);
  }
  assert.equal(readGitHubCreditLimit({ githubCreditLimit: 0 }), 0);
});

test("a reading at the limit is usable through its last fresh millisecond", () => {
  const reading = { creditsUsed: 12.5, fetchedAt: now - GITHUB_CREDIT_SNAPSHOT_MAX_AGE_MS };
  assert.equal(evaluateGitHubCreditLimit(12.5, reading, now).blocked, true);
  assert.equal(evaluateGitHubCreditLimit(12.5, reading, now + 1).blocked, false);
  assert.equal(evaluateGitHubCreditLimit(12.5, { creditsUsed: 12.5 }, now).blocked, false);
});

test("a completed billing period invalidates usage but a zero limit still blocks without a stale reset", () => {
  const reading = { creditsUsed: 20, fetchedAt: now, resetAt: new Date(now).toISOString() };
  assert.equal(evaluateGitHubCreditLimit(10, reading, now).blocked, false);
  const zero = evaluateGitHubCreditLimit(0, reading, now);
  assert.equal(zero.blocked, true);
  assert.equal(zero.resetAt, null);
  const future = new Date(now + 1).toISOString();
  assert.equal(evaluateGitHubCreditLimit(0, { ...reading, resetAt: future }, now).resetAt, future);
});

test("an absent or invalid limit cannot block a fresh reading", () => {
  const reading = { creditsUsed: 20, fetchedAt: now };
  for (const limit of [null, -1, NaN, Infinity]) {
    assert.deepEqual(evaluateGitHubCreditLimit(limit, reading, now), {
      blocked: false,
      reason: null,
      resetAt: null,
    });
  }
});
