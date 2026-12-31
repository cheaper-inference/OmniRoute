import assert from "node:assert/strict";
import test from "node:test";

import type { ExecuteInput } from "../../open-sse/executors/base.ts";
import {
  applyMuseSparkResponsesEffort,
  dispatchWithMuseSparkMaxFallback,
  parseDynamicMuseSparkEffort,
} from "../../open-sse/executors/opencodeMuseSparkEffort.ts";

const model = "muse-spark-1.4-contributor";
const rejection = () => ({
  response: Response.json({ error: { param: "reasoning.effort" } }, { status: 400 }),
});

test("max fallback rewrites only the retry and returns a second rejection without another attempt", async () => {
  for (const [body, expected] of [
    [
      { reasoning_effort: "MAX", input: "hello" },
      { reasoning_effort: "xhigh", input: "hello" },
    ],
    [
      { reasoning: { effort: "max", summary: "auto" } },
      { reasoning: { effort: "xhigh", summary: "auto" } },
    ],
  ]) {
    const input = { model, body, stream: false, credentials: {} };
    const original = structuredClone(input);
    const calls: ExecuteInput[] = [];
    const first = rejection();
    const second = rejection();
    const result = await dispatchWithMuseSparkMaxFallback(
      input,
      async (request) => {
        calls.push(request);
        return calls.length === 1 ? first : second;
      },
      parseDynamicMuseSparkEffort
    );
    assert.equal(result, second);
    assert.deepEqual(input, original);
    assert.deepEqual(calls, [original, { ...original, body: expected }]);
    assert.equal(first.response.bodyUsed, false);
  }
});

test("a consumed upstream error cannot trigger a speculative retry", async (t) => {
  const first = rejection();
  await first.response.text();
  const dispatch = t.mock.fn(async () => first);
  const input = { model: model + "-max", body: {}, stream: true, credentials: {} };
  assert.equal(
    await dispatchWithMuseSparkMaxFallback(input, dispatch, parseDynamicMuseSparkEffort),
    first
  );
  assert.equal(dispatch.mock.callCount(), 1);
});

test("unsupported effort errors pass through without max intent or a matching model", async (t) => {
  for (const request of [
    { model: "other-model", body: { reasoning_effort: "max" } },
    { model, body: [] },
    { model, body: { reasoning: { effort: "high" } } },
    { model: "muse-spark-1.2-contributor-max", body: {} },
  ]) {
    const first = rejection();
    const dispatch = t.mock.fn(async () => first);
    const input = { ...request, stream: false, credentials: {} };
    assert.equal(
      await dispatchWithMuseSparkMaxFallback(input, dispatch, parseDynamicMuseSparkEffort),
      first
    );
    assert.equal(dispatch.mock.callCount(), 1);
    assert.equal(first.response.bodyUsed, false);
  }
});

test("Responses maps ultra to max while retaining reasoning options and explicit nulls", () => {
  const parsed = { baseModel: model, effort: "ultra" };
  const body = { model: model + "-ultra", reasoning: { summary: "auto", effort: "low" } };
  applyMuseSparkResponsesEffort(body, parsed);
  assert.deepEqual(body, { model, reasoning: { summary: "auto", effort: "max" } });
  const disabled = { reasoning: null };
  applyMuseSparkResponsesEffort(disabled, parsed);
  assert.deepEqual(disabled, { model, reasoning: null });
});
