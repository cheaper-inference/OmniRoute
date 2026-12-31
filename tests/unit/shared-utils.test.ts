import assert from "node:assert/strict";
import { test } from "node:test";

import { getErrorCode, getRelativeTime } from "../../src/shared/utils/index.ts";

test("provider errors use the first standalone 4xx or 5xx code", () => {
  assert.equal(getErrorCode("request 1429 failed (503), retry 401"), "503");
  assert.equal(getErrorCode("HTTP 429"), "429");
  assert.equal(getErrorCode("HTTP 302"), "ERR");
  assert.equal(getErrorCode(null), null);
  assert.equal(getErrorCode(undefined), null);
});

test("relative time changes units at minute, hour and day boundaries", (t) => {
  const now = Date.parse("2026-01-02T00:00:00Z");
  t.mock.method(Date, "now", () => now);
  const ago = (seconds: number) => getRelativeTime(new Date(now - seconds * 1000).toISOString());
  assert.equal(getRelativeTime(null), "");
  assert.equal(ago(59), "just now");
  assert.equal(ago(60), "1m ago");
  assert.equal(ago(3599), "59m ago");
  assert.equal(ago(3600), "1h ago");
  assert.equal(ago(86399), "23h ago");
  assert.equal(ago(86400), "1d ago");
});
