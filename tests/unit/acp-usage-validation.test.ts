import assert from "node:assert/strict";
import test from "node:test";
import { normalizeAcpUsage, normalizeAcpUsageUpdate } from "../../src/lib/acp/usage.ts";

test("ACP usage validation rejects non-observations without manufacturing zero counters", () => {
  for (const value of [undefined, null, [], "usage", 0, true]) {
    assert.equal(normalizeAcpUsage(value), undefined);
    assert.equal(normalizeAcpUsageUpdate(value), undefined);
  }
});

test("ACP usage accepts exact zero and safe counters but treats invalid values as unknown", () => {
  for (const value of [-1, 0.5, Number.MAX_SAFE_INTEGER + 1, NaN, Infinity, "700", null]) {
    assert.equal(normalizeAcpUsage({ cachedReadTokens: value })?.cachedReadTokens, null);
  }
  for (const value of [0, 700, Number.MAX_SAFE_INTEGER]) {
    assert.equal(normalizeAcpUsage({ cachedReadTokens: value })?.cachedReadTokens, value);
  }
});

test("ACP usage ignores opaque metadata and never infers cache or accounting semantics", () => {
  const observation = normalizeAcpUsage({
    totalTokens: 1100,
    inputTokens: 1000,
    outputTokens: 100,
    _meta: { cachedReadTokens: 9999, inputTokensIncludeCache: true, scope: "cumulative" },
  });
  assert.equal(observation?.cachedReadTokens, null);
  assert.equal(observation?.scope, "unknown");
  assert.equal(observation?.inputTokensIncludeCache, null);
  assert.equal(observation?.totalTokens, 1100);
  assert.ok(!Object.hasOwn(observation!, "_meta"));
});

test("ACP context occupancy never becomes cached input or token billing", () => {
  const update = normalizeAcpUsageUpdate({ used: 300, size: 200000 });
  assert.deepEqual(update, {
    source: "acp.usage_update",
    used: 300,
    size: 200000,
    cost: null,
    costScope: "session_cumulative",
  });
  assert.ok(!Object.hasOwn(update!, "cachedReadTokens"));
  assert.ok(!Object.hasOwn(update!, "inputTokens"));
});

test("ACP reported zero cost stays known while malformed amount or currency stays unknown", () => {
  assert.deepEqual(normalizeAcpUsageUpdate({ cost: { amount: 0, currency: "USD" } })?.cost, {
    amount: 0,
    currency: "USD",
  });
  for (const cost of [
    { amount: -1, currency: "USD" },
    { amount: Infinity, currency: "USD" },
    { amount: "0.01", currency: "USD" },
    { amount: 0.01, currency: "dollars" },
    { amount: 0.01 },
  ]) {
    assert.equal(normalizeAcpUsageUpdate({ cost })?.cost, null);
  }
});

test("ACP context observations copy reported cost and strip unrelated payloads", () => {
  const cost = { amount: 0.02, currency: "USD", note: "unrelated" };
  const observation = normalizeAcpUsageUpdate({ used: -1, size: 0.5, cost });
  cost.amount = 0.5;
  assert.equal(observation?.used, null);
  assert.equal(observation?.size, null);
  assert.deepEqual(observation?.cost, { amount: 0.02, currency: "USD" });
});
