import test from "node:test";
import assert from "node:assert/strict";

import { DefaultExecutor } from "../../open-sse/executors/default.ts";

const CREDENTIALS = { apiKey: "k" } as Record<string, unknown>;

function transform(provider: string, extra: Record<string, unknown>) {
  return new DefaultExecutor(provider).transformRequest(
    "any",
    { model: "any", messages: [{ role: "user", content: "hi" }], ...extra },
    false,
    CREDENTIALS
  ) as Record<string, unknown>;
}

test("mistral: the OpenAI `seed` field is sent as Mistral's `random_seed`", () => {
  const out = transform("mistral", { seed: 7 });
  assert.equal(out.random_seed, 7);
  assert.equal(Object.prototype.hasOwnProperty.call(out, "seed"), false);
});

test("mistral: an explicit `random_seed` wins over `seed`", () => {
  const out = transform("mistral", { seed: 7, random_seed: 9 });
  assert.equal(out.random_seed, 9);
  assert.equal(Object.prototype.hasOwnProperty.call(out, "seed"), false);
});

test("other OpenAI-compatible providers keep `seed` as it is", () => {
  const out = transform("openai", { seed: 7 });
  assert.equal(out.seed, 7);
  assert.equal(Object.prototype.hasOwnProperty.call(out, "random_seed"), false);
});
