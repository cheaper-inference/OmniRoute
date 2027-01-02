import assert from "node:assert/strict";
import test from "node:test";
import { z } from "zod";
import {
  pickFastestModelInput as input,
  pickFastestModelOutput as output,
} from "../../open-sse/mcp-server/schemas/pickFastestModel.ts";

const keys = ["ttft", "tps", "e2e", "p95", "health", "reliability", "stability"] as const;
const factors = output.shape.ranked.element.shape.factors;
const weights = output.shape.weights;

test("ranking outputs have independent schemas with the same ordered required numbers", () => {
  assert.notEqual(factors, weights);
  const fields = [...Object.values(factors.shape), ...Object.values(weights.shape)];
  assert.equal(new Set(fields).size, 2 * keys.length);
  for (const schema of [factors, weights]) {
    const json = z.toJSONSchema(schema);
    assert.deepEqual(Object.keys(schema.shape), keys);
    assert.deepEqual(json.required, keys);
    assert.deepEqual(
      json.properties,
      Object.fromEntries(keys.map((key) => [key, { type: "number" }]))
    );
  }
});

test("invalid outputs report the ranked index and weight field separately", () => {
  const values = Object.fromEntries(keys.map((key) => [key, -1]));
  const result = output.safeParse({
    fastest: null,
    comboScope: null,
    appliedToCombo: null,
    ranked: [
      {
        provider: "provider",
        model: "model",
        score: 1,
        reason: "fast",
        factors: { ...values, tps: "bad" },
        metrics: {
          avgTtftMs: null,
          avgTokensPerSecond: null,
          avgE2ELatencyMs: null,
          p95LatencyMs: null,
          latencyStdDev: null,
          failureRate: 0,
          circuitBreakerState: "CLOSED",
        },
      },
    ],
    weights: { ...values, health: undefined },
  });
  assert.equal(result.success, false);
  assert.deepEqual(
    result.error.issues.map((issue) => issue.path),
    [
      ["ranked", 0, "factors", "tps"],
      ["weights", "health"],
    ]
  );
});

test("input overrides stay optional, partial and nonnegative", () => {
  assert.deepEqual(input.parse({}), {});
  for (const key of keys) {
    const partial = { weights: { [key]: 0 } };
    assert.deepEqual(input.parse(partial), partial);
    const invalid = input.safeParse({ weights: { [key]: -1 } });
    assert.equal(invalid.success, false);
    assert.deepEqual(invalid.error.issues[0].path, ["weights", key]);
  }
});
