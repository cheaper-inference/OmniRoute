import assert from "node:assert/strict";
import test from "node:test";

import {
  clearFreeWindowState,
  correctFromRateLimitHeaders,
  getFreeWindowStatus,
  isFreeVariantModel,
} from "../../open-sse/services/openrouterFreeWindow.ts";

const now = Date.UTC(2026, 0, 1, 12);
const account = "reset-fixture";

test("only a terminal :free suffix selects the OpenRouter free window", () => {
  assert.equal(isFreeVariantModel("provider/model:free"), true);
  assert.equal(isFreeVariantModel("provider/model:free:extended"), false);
  assert.equal(isFreeVariantModel("provider/model:freemium"), false);
  assert.equal(isFreeVariantModel(undefined), false);
});

test("millisecond resets in plain header records take precedence over a shorter retry delay", (t) => {
  t.after(clearFreeWindowState);
  correctFromRateLimitHeaders(
    account,
    {
      "x-ratelimit-reset": String(now + 90_125),
      "retry-after": "30",
    },
    now
  );
  assert.equal(getFreeWindowStatus(account, now).dailyResetAt, "2026-01-01T12:01:30.125Z");
});

test("a valid retry delay supplies the reset when the absolute timestamp is malformed", (t) => {
  t.after(clearFreeWindowState);
  correctFromRateLimitHeaders(
    account,
    new Headers({
      "X-RateLimit-Reset": "unknown",
      "Retry-After": "45",
    }),
    now
  );
  assert.equal(getFreeWindowStatus(account, now).dailyResetAt, "2026-01-01T12:00:45.000Z");
});

test("missing and invalid corrections preserve the last valid window", (t) => {
  t.after(clearFreeWindowState);
  correctFromRateLimitHeaders(
    account,
    {
      "x-ratelimit-limit": "100",
      "x-ratelimit-remaining": "73",
      "x-ratelimit-reset": String(now / 1000 + 300),
    },
    now
  );
  const expected = getFreeWindowStatus(account, now);
  assert.equal(expected.dailyUsed, 27);
  assert.equal(expected.dailyResetAt, "2026-01-01T12:05:00.000Z");
  correctFromRateLimitHeaders(account, {}, now);
  assert.deepEqual(getFreeWindowStatus(account, now), expected);
  for (const delay of ["0", "-1", "unknown"]) {
    correctFromRateLimitHeaders(
      account,
      {
        "x-ratelimit-limit": "unknown",
        "x-ratelimit-remaining": "NaN",
        "retry-after": delay,
      },
      now
    );
    assert.deepEqual(getFreeWindowStatus(account, now), expected);
  }
});
