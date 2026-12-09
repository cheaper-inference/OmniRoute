import test from "node:test";
import assert from "node:assert/strict";

import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

const CREDENTIALS = { apiKey: "k" } as Record<string, unknown>;

test.after(resetDbInstance);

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

test("mistral: an explicit null `random_seed` wins over `seed`", () => {
  const out = transform("mistral", { seed: 7, random_seed: null });
  assert.equal(out.random_seed, null);
  assert.equal(Object.prototype.hasOwnProperty.call(out, "seed"), false);
});

for (const { reason, model, credentials } of [
  { reason: "model registry", model: "labs-leanstral-1-5-1", credentials: CREDENTIALS },
  {
    reason: "explicit marker",
    model: "mistral-small-latest",
    credentials: {
      ...CREDENTIALS,
      providerSpecificData: { _omnirouteForceResponsesUpstream: true },
    },
  },
  {
    reason: "custom URL",
    model: "mistral-small-latest",
    credentials: {
      ...CREDENTIALS,
      providerSpecificData: { baseUrl: "https://gw.example/v1/responses" },
    },
  },
]) {
  test(`mistral: Responses selected by ${reason} keeps the original seed`, () => {
    const executor = new DefaultExecutor("mistral");
    const body = { model, input: "hi", seed: 7 };
    assert.match(executor.buildUrlForBody(model, body, false, 0, credentials), /\/responses$/);
    const out = executor.transformRequest(model, body, false, credentials);
    assert.equal(out.seed, 7);
    assert.equal(Object.prototype.hasOwnProperty.call(out, "random_seed"), false);
  });
}

test("other OpenAI-compatible providers keep `seed` as it is", () => {
  const out = transform("openai", { seed: 7 });
  assert.equal(out.seed, 7);
  assert.equal(Object.prototype.hasOwnProperty.call(out, "random_seed"), false);
});
