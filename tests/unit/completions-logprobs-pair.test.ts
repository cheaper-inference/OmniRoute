import test from "node:test";
import assert from "node:assert/strict";

import { stripUnsupportedParams as stripRegistryParams } from "../../open-sse/handlers/chatCore/unsupportedParamsStrip.ts";
import { getUnsupportedParams } from "../../open-sse/config/providerRegistry.ts";
import { stripUnsupportedParams as stripFilteredParams } from "../../open-sse/translator/paramSupport.ts";
import { toTextCompletionObject } from "../../src/app/api/v1/completions/textCompletionTransform.ts";
import { setParamFilterConfig } from "../../src/lib/db/paramFilters.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

// `/v1/completions` sends `logprobs: 5` as `logprobs: true` plus `top_logprobs: 5`.
// Providers accept `top_logprobs` only next to `logprobs`, so both go or both stay.

test.after(() => resetDbInstance());

const chatBody = () => ({ model: "m", messages: [], logprobs: true, top_logprobs: 5 });

test("a model that does not take logprobs does not get top_logprobs either", () => {
  for (const [provider, model] of [
    ["grokified", "grok-4.6"],
    ["openrouter", "meta/muse-spark-1.3"],
  ]) {
    const body: Record<string, unknown> = chatBody();
    const { strippedParams } = stripRegistryParams(body, getUnsupportedParams(provider, model));
    assert.deepEqual(body, { model: "m", messages: [] }, `${provider}/${model}`);
    assert.deepEqual(strippedParams, ["logprobs", "top_logprobs"]);
  }
});

test("a model that takes logprobs keeps both parameters", () => {
  const body: Record<string, unknown> = chatBody();
  stripRegistryParams(body, ["temperature"]);
  assert.deepEqual(body, chatBody());
});

test("an operator filter on logprobs removes top_logprobs too", () => {
  setParamFilterConfig("deepinfra", { block: ["logprobs"], allow: [], autoLearn: false });
  assert.deepEqual(stripFilteredParams("deepinfra", "m", chatBody()), { model: "m", messages: [] });
  assert.deepEqual(stripFilteredParams("fireworks", "m", chatBody()), chatBody());
});

test("logprobs that are not chat tokens leave the answer as it came", () => {
  for (const content of [
    [{ logprob: -1 }],
    [null],
    [{ token: "a", logprob: -1, top_logprobs: { a: -1 } }],
    [{ token: "a", logprob: -1, top_logprobs: [null] }],
    [{ token: "a", logprob: -1, bytes: { length: 3 } }],
  ]) {
    const out = toTextCompletionObject({
      object: "chat.completion",
      choices: [{ index: 0, message: { content: "a" }, logprobs: { content } }],
    });
    const [choice] = out.choices as Record<string, unknown>[];
    assert.equal(choice.text, "a");
    assert.deepEqual(choice.logprobs, { content });
  }
});
