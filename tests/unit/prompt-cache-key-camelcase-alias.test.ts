// @ts-nocheck
/**
 * Kilo (AI SDK) sends its prompt cache key as `promptCacheKey`. OmniRoute reads only
 * `prompt_cache_key`, so the client's key was ignored: OmniRoute derived its own key (providers that
 * take one) or forwarded the camelCase field untouched. The route entry now folds the alias into
 * `prompt_cache_key` before anything reads the body.
 *
 * Two-call tests: call N and call N+1 (N plus one appended turn) go through handleChat and the
 * upstream must receive the client's key, unchanged, on both calls.
 */
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const previousDataDir = process.env.DATA_DIR;
const h = await createChatPipelineHarness("prompt-cache-key-alias");
// Loaded per call so the two-call tests show their own failure on a base without the helper.
const normalizeAlias = async (body) => {
  const { normalizePromptCacheKeyAlias } =
    await import("../../src/sse/handlers/chat/promptCacheKeyAlias.ts");
  return normalizePromptCacheKeyAlias(body);
};

const KEY = "ses_synthetic0000000000000001";

test.beforeEach(async () => {
  await h.resetStorage();
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
});
test.after(async () => {
  await h.cleanup();
  if (previousDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previousDataDir;
});

// A Kilo-shaped Chat Completions body: AI SDK provider option `promptCacheKey` beside the usual fields.
const kiloBody = (model: string) => ({
  model,
  stream: false,
  max_tokens: 64,
  promptCacheKey: KEY,
  messages: [
    { role: "system", content: "You are a terse build assistant." },
    { role: "user", content: "list files" },
  ],
});
const withNextTurn = (body) => ({
  ...body,
  messages: [
    ...body.messages,
    { role: "assistant", content: "a.ts" },
    { role: "user", content: "and now?" },
  ],
});

async function sendTwoCalls(provider: string, alias: string, model: string) {
  await h.seedConnection(provider);
  const upstream: Record<string, unknown>[] = [];
  globalThis.fetch = async (_url, init = {}) => {
    upstream.push(JSON.parse(String(init.body)));
    return h.buildOpenAIResponse("ok", model);
  };
  const first = kiloBody(`${alias}/${model}`);
  for (const body of [first, withNextTurn(first)]) {
    const response = await h.handleChat(h.buildRequest({ body }));
    assert.equal(response.status, 200);
  }
  assert.equal(upstream.length, 2, "one upstream request per client call");
  return upstream;
}

test("two calls: a provider that takes a cache key gets the client's key, not a derived one", async () => {
  const [a, b] = await sendTwoCalls("deepseek", "ds", "deepseek-v4-pro");
  for (const body of [a, b]) {
    assert.equal(body.prompt_cache_key, KEY);
    assert.equal("promptCacheKey" in body, false, "the alias is not forwarded next to the key");
  }
});

test("two calls: a provider that derives no key still receives the client's key as prompt_cache_key", async () => {
  const [a, b] = await sendTwoCalls("openai", "openai", "gpt-4o-mini");
  for (const body of [a, b]) {
    assert.equal(body.prompt_cache_key, KEY);
    assert.equal("promptCacheKey" in body, false);
  }
});

test("a client that sends prompt_cache_key is unchanged", async () => {
  const body = { model: "m", prompt_cache_key: KEY, messages: [] };
  assert.equal(await normalizeAlias(body), body);
});

test("a body with neither field is returned as is", async () => {
  const body = { model: "m", messages: [] };
  assert.equal(await normalizeAlias(body), body);
});

test("when both are sent, prompt_cache_key wins and the alias is dropped", async () => {
  const out = await normalizeAlias({
    model: "m",
    prompt_cache_key: "snake-key",
    promptCacheKey: "camel-key",
  });
  assert.deepEqual(out, { model: "m", prompt_cache_key: "snake-key" });
});

test("an empty or non-string alias is left alone", async () => {
  for (const alias of ["", "   ", 7, null, { id: "x" }]) {
    const body = { model: "m", promptCacheKey: alias };
    assert.equal(await normalizeAlias(body), body);
  }
});

test("the alias value is forwarded byte for byte and the input body is not mutated", async () => {
  const body = { model: "m", promptCacheKey: ` ${KEY} ` };
  const out = await normalizeAlias(body);
  assert.equal(out.prompt_cache_key, ` ${KEY} `);
  assert.equal("promptCacheKey" in out, false);
  assert.equal(body.promptCacheKey, ` ${KEY} `, "the caller's object keeps its field");
});

test("non-object bodies pass through", async () => {
  assert.equal(await normalizeAlias(null), null);
  assert.equal(await normalizeAlias("text"), "text");
  const list = [1];
  assert.equal(await normalizeAlias(list), list);
});
