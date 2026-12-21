// A chat body with no prompt prefix (no system turn before the first user turn) must not get the
// constant empty-prefix key: every such request to one provider would share one cache key.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const testDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omni-empty-prefix-key-"));
process.env.DATA_DIR = testDataDir;

const coreDb = await import("../../src/lib/db/core.ts");
const { prepareUpstreamBody } = await import("../../open-sse/handlers/chatCore/upstreamBody.ts");

before(async () => {
  await coreDb.ensureDbInitialized();
});

after(() => {
  coreDb.resetDbInstance();
  fs.rmSync(testDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// The key the analyzer derives from empty text (the constant every system-less body used to get).
const EMPTY_PREFIX_KEY = `omni-${crypto.createHash("sha256").update("").digest("hex").slice(0, 32)}`;

type Msg = { role: string; content: string };

function prepare(provider: string, model: string, messages: Msg[], extra: object = {}) {
  return prepareUpstreamBody({
    translatedBody: { model, messages, ...extra },
    modelToCall: model,
    provider,
    targetFormat: "openai",
    credentials: { apiKey: "test-key" },
  });
}

const CACHING_PROVIDERS: Array<[string, string]> = [
  ["codex", "gpt-5-codex"],
  ["mistral", "mistral-small-latest"],
  ["kimi-coding", "kimi-for-coding"],
];

test("a body with no system turn gets no prompt_cache_key", async () => {
  for (const [provider, model] of CACHING_PROVIDERS) {
    const out = await prepare(provider, model, [{ role: "user", content: "a" }]);
    assert.equal(out.prompt_cache_key, undefined, `${provider}: injected ${out.prompt_cache_key}`);
  }
});

test("a multi-turn body that starts with a user turn gets no prompt_cache_key", async () => {
  const out = await prepare("codex", "gpt-5-codex", [
    { role: "user", content: "a" },
    { role: "assistant", content: "b" },
    { role: "user", content: "c" },
  ]);
  assert.equal(out.prompt_cache_key, undefined);
});

test("two calls without a system turn: neither gets the constant key", async () => {
  const first = await prepare("codex", "gpt-5-codex", [{ role: "user", content: "a" }]);
  const second = await prepare("codex", "gpt-5-codex", [
    { role: "user", content: "a" },
    { role: "assistant", content: "b" },
    { role: "user", content: "c" },
  ]);
  assert.notEqual(first.prompt_cache_key, EMPTY_PREFIX_KEY);
  assert.notEqual(second.prompt_cache_key, EMPTY_PREFIX_KEY);
});

test("a body with a system turn still gets a stable key across an appended turn", async () => {
  const base: Msg[] = [
    { role: "system", content: "stable coding instructions" },
    { role: "user", content: "a" },
  ];
  const first = await prepare("codex", "gpt-5-codex", base);
  const second = await prepare("codex", "gpt-5-codex", [
    ...base,
    { role: "assistant", content: "b" },
    { role: "user", content: "c" },
  ]);
  assert.match(String(first.prompt_cache_key), /^omni-[0-9a-f]{32}$/);
  assert.notEqual(first.prompt_cache_key, EMPTY_PREFIX_KEY);
  assert.equal(second.prompt_cache_key, first.prompt_cache_key);
});

test("a client-sent prompt_cache_key on a body with no system turn is kept", async () => {
  const out = await prepare("codex", "gpt-5-codex", [{ role: "user", content: "a" }], {
    prompt_cache_key: "client-key",
  });
  assert.equal(out.prompt_cache_key, "client-key");
});

test("a Mistral Responses body with no instructions and no leading system item gets no key", async () => {
  const out = await prepareUpstreamBody({
    translatedBody: {
      model: "labs-leanstral-1-5-1",
      input: [{ role: "user", content: "fix this" }],
    },
    modelToCall: "labs-leanstral-1-5-1",
    provider: "mistral",
    targetFormat: "openai-responses",
    credentials: { apiKey: "test-key" },
  });
  assert.equal(out.prompt_cache_key, undefined);
});
