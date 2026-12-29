import assert from "node:assert/strict";
import test from "node:test";

import {
  CODEX_SPARK_QUOTA_SESSION,
  CODEX_SPARK_QUOTA_WEEKLY,
  getCodexModelLockScope,
  getCodexModelScope,
  isCodexReserveQuotaKey,
  isCodexSparkQuotaKey,
  omitCodexDisplayOnlyQuotas,
  getCodexQuotaWindowFilterForModel,
  getCodexRateLimitKey,
  isCodexImagesApiModel,
  isCodexReserveLimitDescriptor,
  toCodexBaseQuotaWindowName,
  toCodexScopedQuotaWindowName,
} from "@omniroute/open-sse/config/codexQuotaScopes.ts";

const spark = "codex/gpt-5.3-codex-spark";

test("Spark window names round-trip and legacy aliases map back to their base windows", () => {
  for (const [base, scoped, legacy] of [
    ["session", CODEX_SPARK_QUOTA_SESSION, "codex-spark"],
    ["weekly", CODEX_SPARK_QUOTA_WEEKLY, "codex-spark-weekly"],
  ]) {
    assert.equal(toCodexScopedQuotaWindowName(` ${base.toUpperCase()} `, spark), scoped);
    assert.equal(toCodexBaseQuotaWindowName(scoped), base);
    assert.equal(toCodexBaseQuotaWindowName(legacy), base);
    assert.equal(toCodexScopedQuotaWindowName(base, "gpt-5"), base);
    assert.equal(toCodexScopedQuotaWindowName(base, null), base);
  }
  assert.equal(toCodexScopedQuotaWindowName("review", spark), "review");
  assert.equal(toCodexBaseQuotaWindowName("review"), "review");
  assert.equal(toCodexBaseQuotaWindowName(null), null);
});

test("model filters separate ordinary windows from Spark aliases and metered keys", () => {
  const keys = ["session", CODEX_SPARK_QUOTA_WEEKLY, "codex-spark", "weekly"];
  const ordinary = getCodexQuotaWindowFilterForModel("gpt-5");
  const alternate = getCodexQuotaWindowFilterForModel("BengalFox");
  assert.ok(ordinary && alternate);
  assert.deepEqual(keys.filter(ordinary), ["session", "weekly"]);
  assert.deepEqual(keys.filter(alternate), [CODEX_SPARK_QUOTA_WEEKLY, "codex-spark"]);
  assert.equal(getCodexQuotaWindowFilterForModel(undefined), undefined);
  assert.equal(getCodexRateLimitKey("demo", spark), "demo:spark");
  assert.equal(getCodexRateLimitKey("demo", "other"), "demo:codex");
});

test("image lock scope recognizes bare and provider-prefixed image models", () => {
  for (const model of ["images", "codex/images", "gpt-image-1", "codex/ GPT-IMAGE-1 "]) {
    assert.equal(getCodexModelLockScope(model), "images");
  }
  assert.equal(isCodexImagesApiModel(null), false);
  assert.equal(getCodexModelLockScope("codex/chat-image-1"), "codex");
  assert.equal(getCodexModelLockScope(spark), "spark");
});

test("a Spark descriptor takes precedence over a reserve label in either order", () => {
  assert.equal(isCodexReserveLimitDescriptor(null, "Luna Reserve"), true);
  assert.equal(isCodexReserveLimitDescriptor("reserve", "BengalFox"), false);
  assert.equal(isCodexReserveLimitDescriptor(spark, "reserve"), false);
  assert.equal(isCodexReserveLimitDescriptor(42, "weekly"), false);
});

test("missing identifiers cannot select a special quota and ordinary windows remain intact", () => {
  assert.equal(getCodexModelScope(null), "codex");
  for (const key of [null, undefined, "   "]) {
    assert.equal(isCodexSparkQuotaKey(key), false);
    assert.equal(isCodexReserveQuotaKey(key), false);
  }
  const ordinary = { session: 1, weekly: 2 };
  assert.deepEqual(omitCodexDisplayOnlyQuotas(ordinary), ordinary);
  const mixed = { ...ordinary, " RESERVE_SESSION ": 3 };
  assert.deepEqual(omitCodexDisplayOnlyQuotas(mixed), ordinary);
  assert.equal(mixed[" RESERVE_SESSION "], 3);
});
