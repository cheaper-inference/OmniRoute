// CodeBuddy CN answers a frequency limit with code 6004 and a message that carries a naive China
// Standard Time stamp, on a status that is not always 429 (a 403, or a 200 error envelope that the
// executor relays as an error). The status-keyed rules never saw it, so the connection came back
// after the short transient cooldown and was hit again. Code 6004 on codebuddy-cn now cools the
// connection down until the stated time, on any status except 429. A 429 keeps following the
// profile's retry-hint setting (codebuddy-cn-retry-at.test.ts pins that the oauth default stays off).
import test from "node:test";
import assert from "node:assert/strict";
import { checkFallbackError, getProviderProfile } from "../../open-sse/services/accountFallback.ts";

const HOUR = 3_600_000;

// Wall-clock text for `ms` in UTC+8, the zone the gateway writes in.
const cst = (ms: number) => new Date(ms + 8 * HOUR).toISOString().slice(0, 19).replace("T", " ");
const body = (atMs: number) =>
  JSON.stringify({ code: 6004, msg: `超出频率限制，请于 ${cst(atMs)} 后重试` });
const cooldownFor = (status: number, text: string, provider = "codebuddy-cn") =>
  checkFallbackError(status, text, 0, null, provider, null, getProviderProfile(provider), {
    code: "6004",
  });

for (const status of [400, 403, 200, 500]) {
  test(`codebuddy-cn code 6004 on HTTP ${status} cools the connection down until the stated time`, () => {
    const result = cooldownFor(status, body(Date.now() + 2 * HOUR));
    assert.equal(result.shouldFallback, true);
    assert.ok(
      result.cooldownMs > HOUR && result.cooldownMs <= 2 * HOUR,
      `cooldownMs ${result.cooldownMs}`
    );
    assert.equal(result.reason, "rate_limit_exceeded");
  });
}

test("codebuddy-cn code 6004 reads a stamp longer than the default cooldown cap in full", () => {
  const result = cooldownFor(403, body(Date.now() + 20 * HOUR));
  assert.ok(
    result.cooldownMs > 19 * HOUR && result.cooldownMs <= 20 * HOUR,
    `${result.cooldownMs}`
  );
});

test("codebuddy-cn code 6004 without a usable time keeps a normal rate-limit backoff", () => {
  const result = cooldownFor(403, JSON.stringify({ code: 6004, msg: "超出频率限制" }));
  assert.equal(result.shouldFallback, true);
  assert.equal(result.reason, "rate_limit_exceeded");
  assert.ok(result.cooldownMs > 0);
});

test("codebuddy-cn code 6004 with a stamp already in the past keeps a normal rate-limit backoff", () => {
  const result = cooldownFor(403, body(Date.now() - HOUR));
  assert.equal(result.shouldFallback, true);
  assert.ok(result.cooldownMs > 0 && result.cooldownMs < HOUR, `${result.cooldownMs}`);
});

test("the alias cbcn is covered", () => {
  const result = cooldownFor(403, body(Date.now() + 2 * HOUR), "cbcn");
  assert.ok(result.cooldownMs > HOUR, `${result.cooldownMs}`);
});

test("other providers and other codes are unchanged", () => {
  const dated = body(Date.now() + 2 * HOUR);
  const intl = checkFallbackError(403, dated, 0, null, "codebuddy-intl", null, null, {
    code: "6004",
  });
  assert.ok(intl.cooldownMs < HOUR, `intl ${intl.cooldownMs}`);
  const otherBody = JSON.stringify({
    code: 7000,
    msg: `超出频率限制，请于 ${cst(Date.now() + 2 * HOUR)} 后重试`,
  });
  const other = checkFallbackError(403, otherBody, 0, null, "codebuddy-cn", null, null, {
    code: "7000",
  });
  assert.ok(other.cooldownMs < HOUR, `other code ${other.cooldownMs}`);
});

test("the stamp is read from an English message too", () => {
  const text = JSON.stringify({
    code: 6004,
    message: `model exceeded the frequency limit, limit will reset at ${cst(Date.now() + 2 * HOUR)}`,
  });
  const result = cooldownFor(403, text);
  assert.ok(result.cooldownMs > HOUR && result.cooldownMs <= 2 * HOUR, `${result.cooldownMs}`);
});

test("the code is read from the body when the caller passes no structured error", () => {
  const result = checkFallbackError(
    403,
    body(Date.now() + 2 * HOUR),
    0,
    null,
    "codebuddy-cn",
    null,
    getProviderProfile("codebuddy-cn")
  );
  assert.ok(result.cooldownMs > HOUR && result.cooldownMs <= 2 * HOUR, `${result.cooldownMs}`);
});

test("a 429 with the default profile is unchanged (retry hints stay off)", () => {
  const result = cooldownFor(429, body(Date.now() + 2 * HOUR));
  assert.notEqual(result.usedUpstreamRetryHint, true);
  assert.ok(result.cooldownMs < HOUR, `${result.cooldownMs}`);
});

test("the dated 429 path is unchanged", () => {
  const profile = { ...getProviderProfile("codebuddy-cn"), useUpstreamRetryHints: true };
  const result = checkFallbackError(
    429,
    JSON.stringify({
      code: 6004,
      message: `超出频率限制，请于 ${cst(Date.now() + 2 * HOUR)} 后重试`,
    }),
    0,
    null,
    "codebuddy-cn",
    null,
    profile
  );
  assert.equal(result.usedUpstreamRetryHint, true);
  assert.ok(result.cooldownMs > HOUR && result.cooldownMs <= 2 * HOUR);
});
