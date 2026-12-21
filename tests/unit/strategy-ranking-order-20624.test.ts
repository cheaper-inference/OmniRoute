/**
 * #20624: orderByStrategyRanking re-sorts the auto-combo fallback tail by a router
 * strategy's full ranking. Accounts of one model keep their order, models the ranking
 * does not list stay after the ranked ones, and no ranking keeps the input order.
 */
import { test } from "node:test";
import assert from "node:assert/strict";

import { orderByStrategyRanking } from "../../open-sse/services/combo/strategyRankingOrder.ts";

const target = (provider: string, modelStr: string, connectionId: string) => ({
  provider,
  modelStr,
  connectionId,
});

const keys = (targets: Array<{ provider: string; modelStr: string; connectionId: string }>) =>
  targets.map((entry) => `${entry.provider}/${entry.modelStr}@${entry.connectionId}`);

test("ranked models come first, in ranking order, keeping account order within a model", () => {
  const targets = [
    target("openai", "a-model", "acc-1"),
    target("gemini", "unranked-model", "acc-9"),
    target("anthropic", "b-model", "acc-3"),
    target("openai", "a-model", "acc-2"),
  ];
  const ordered = orderByStrategyRanking(targets, [
    { provider: "anthropic", model: "b-model" },
    { provider: "openai", model: "a-model" },
  ]);
  assert.deepEqual(keys(ordered), [
    "anthropic/b-model@acc-3",
    "openai/a-model@acc-1",
    "openai/a-model@acc-2",
    "gemini/unranked-model@acc-9",
  ]);
});

test("a model ranked at several positions takes its best one", () => {
  const targets = [target("openai", "a-model", "acc-1"), target("anthropic", "b-model", "acc-2")];
  const ordered = orderByStrategyRanking(targets, [
    { provider: "openai", model: "a-model" },
    { provider: "anthropic", model: "b-model" },
    { provider: "openai", model: "a-model" },
  ]);
  assert.deepEqual(keys(ordered), ["openai/a-model@acc-1", "anthropic/b-model@acc-2"]);
});

test("without a ranking the input order is kept", () => {
  const targets = [target("gemini", "z-model", "acc-1"), target("openai", "a-model", "acc-2")];
  assert.deepEqual(keys(orderByStrategyRanking(targets, undefined)), keys(targets));
  assert.deepEqual(keys(orderByStrategyRanking(targets, [])), keys(targets));
});
