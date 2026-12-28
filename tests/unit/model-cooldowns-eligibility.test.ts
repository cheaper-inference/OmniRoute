import assert from "node:assert/strict";
import test from "node:test";

import { clearModelLock, lockModel } from "@omniroute/open-sse/services/accountFallback";
import {
  clearModelUnavailability,
  foldModelHealth,
  isRetryableHealthLockoutReason,
} from "@/domain/modelAvailability";

const model = { provider: "health-demo", rawModel: "studio-large" };
const now = Date.UTC(2026, 8, 21);
const excluded = { id: "excluded", providerSpecificData: { excludedModels: ["studio-*"] } };

test("a model with no eligible connections has no retry hint", () => {
  assert.deepEqual(foldModelHealth({ model, connections: [excluded, { id: "" }], now }), {
    provider: model.provider,
    model: model.rawModel,
    observedAt: new Date(now).toISOString(),
    state: "ok",
    retryAfterMs: null,
  });
});

test("only eligible connections determine cooling and the earliest retry", (t) => {
  t.mock.method(Date, "now", () => now);
  const connections = [{ id: "slow" }, excluded, { id: "fast" }, { id: "" }];
  for (const [id, delay] of [
    ["slow", 60000],
    ["fast", 2100],
  ] as const) {
    t.after(() => {
      clearModelLock(model.provider, id, model.rawModel);
    });
    lockModel(model.provider, id, model.rawModel, "quota_exhausted", delay);
  }
  const health = foldModelHealth({ model, connections, now });
  assert.equal(health.state, "cooling");
  assert.equal(health.retryAfterMs, 3);

  const available = foldModelHealth({ model, connections: [...connections, { id: "ready" }], now });
  assert.equal(available.state, "ok");
  assert.equal(available.retryAfterMs, null);
});

test("missing and local not-found reasons cannot establish a retryable cooldown", () => {
  for (const reason of [undefined, null, "", false, "not_found", "not_found_local"]) {
    assert.equal(isRetryableHealthLockoutReason(reason), false);
  }
  assert.equal(isRetryableHealthLockoutReason("quota_exhausted"), true);
});

test("clearing one model leaves its sibling cooling on the same connection", (t) => {
  t.mock.method(Date, "now", () => now);
  const connections = [{ id: "shared" }];
  const sibling = { ...model, rawModel: "studio-small" };
  for (const { provider, rawModel } of [model, sibling]) {
    t.after(() => {
      clearModelLock(provider, "shared", rawModel);
    });
    lockModel(provider, "shared", rawModel, "quota_exhausted", 60000);
  }
  assert.equal(clearModelUnavailability(model.provider, model.rawModel), true);
  assert.equal(foldModelHealth({ model, connections, now }).state, "ok");
  assert.equal(foldModelHealth({ model: sibling, connections, now }).state, "cooling");
});
