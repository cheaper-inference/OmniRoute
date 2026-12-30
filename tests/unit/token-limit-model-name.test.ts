// A model token limit counts whether it was saved as `gpt-5.5` or as `openai/gpt-5.5`.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-limit-model-name-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const limits = await import("../../src/lib/db/tokenLimits.ts");
const counter = await import("../../open-sse/services/tokenLimitCounter.ts");

const flush = () => new Promise((resolve) => setImmediate(resolve));

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function limit(apiKeyId: string, scopeValue: string, metric?: "input") {
  return limits.upsertTokenLimit({
    apiKeyId,
    scopeType: "model",
    scopeValue,
    metric,
    tokenLimit: 500,
    resetInterval: "monthly",
  });
}

function history(apiKeyId: string, provider: string, model: string) {
  core
    .getDbInstance()
    .prepare(
      `INSERT INTO usage_history (provider, model, api_key_id, tokens_input, tokens_output, success, timestamp)
       VALUES (?, ?, ?, 505, 0, 1, ?)`
    )
    .run(provider, model, apiKeyId, new Date().toISOString());
}

async function record(apiKeyId: string, provider: string, model: string) {
  counter.recordTokenUsage(apiKeyId, provider, model, 505, Date.now());
  await flush();
}

test("a limit saved with the provider prefix counts and blocks", async () => {
  const row = limit("key-prefixed", "openai/gpt-5.5");
  await record("key-prefixed", "openai", "gpt-5.5");

  assert.equal(limits.getWindowUsage(row), 505);
  for (const [provider, model] of [
    ["openai", "gpt-5.5"],
    [undefined, "openai/gpt-5.5"],
  ]) {
    assert.equal(counter.checkTokenLimits("key-prefixed", provider, model)?.limitId, row.id);
  }
  assert.equal(limits.listTokenLimits("key-prefixed")[0].scopeValue, "openai/gpt-5.5");
});

test("a limit saved as the bare name still counts, also for a prefixed request", async () => {
  const row = limit("key-bare", "gpt-5.5");
  await record("key-bare", "openai", "gpt-5.5");

  assert.equal(counter.checkTokenLimits("key-bare", "openai", "gpt-5.5")?.limitId, row.id);
  assert.equal(counter.checkTokenLimits("key-bare", undefined, "openai/gpt-5.5")?.limitId, row.id);
});

test("the short provider prefix counts as well", async () => {
  const row = limit("key-alias", "cx/gpt-5.5");
  await record("key-alias", "codex", "gpt-5.5");

  assert.equal(counter.checkTokenLimits("key-alias", "codex", "gpt-5.5")?.limitId, row.id);
});

test("the prefix of a custom provider counts", async () => {
  const now = new Date().toISOString();
  core
    .getDbInstance()
    .prepare(
      `INSERT INTO provider_nodes (id, type, name, prefix, created_at, updated_at)
       VALUES ('openai-compatible-chat-n1', 'openai-compatible', 'n1', 'mine', ?, ?)`
    )
    .run(now, now);
  const row = limit("key-node", "mine/some-model");
  history("key-node", "openai-compatible-chat-n1", "some-model");

  assert.equal(
    counter.checkTokenLimits("key-node", "openai-compatible-chat-n1", "some-model")?.limitId,
    row.id
  );
});

test("earlier calls of the window count for a prefixed limit, in total and by direction", () => {
  const total = limit("key-history", "openai/gpt-5.5");
  const input = limit("key-history", "openai/gpt-5.5", "input");
  history("key-history", "openai", "gpt-5.5");

  assert.equal(counter.seedWindowUsageFromHistory(total), 505);
  assert.equal(limits.getWindowUsage(input), 505);
});

test("a model id with a slash and no provider prefix is not cut", async () => {
  const row = limit("key-slash", "some-model");
  await record("key-slash", "openai", "some-model");

  assert.equal(counter.checkTokenLimits("key-slash", undefined, "some-model")?.limitId, row.id);
  assert.equal(counter.checkTokenLimits("key-slash", undefined, "some-org/some-model"), null);
});

test("a prefixed limit on a model id with its own slash counts new calls", async () => {
  const row = limit("key-nested", "openrouter/some-org/some-model");
  await record("key-nested", "openrouter", "some-org/some-model");

  assert.equal(limits.getWindowUsage(row), 505);
});

test("earlier calls count for a prefixed limit on a model id with its own slash", () => {
  const total = limit("key-nested-total", "openrouter/some-org/some-model");
  const input = limit("key-nested-input", "openrouter/some-org/some-model", "input");
  for (const key of ["key-nested-total", "key-nested-input"]) {
    history(key, "openrouter", "some-org/some-model");
    history(key, "cline", "some-org/some-model");
  }

  assert.equal(counter.seedWindowUsageFromHistory(total), 505);
  assert.equal(limits.getWindowUsage(input), 505);
  assert.equal(
    counter.checkTokenLimits("key-nested-input", "openrouter", "some-org/some-model")?.limitId,
    input.id
  );
});

test("a limit name that two providers share counts the calls of both", async () => {
  const total = limit("key-shared", "openai/gpt-5.5");
  const input = limit("key-shared-input", "openai/gpt-5.5", "input");
  const calls = [
    ["openai", "gpt-5.5"],
    ["openrouter", "openai/gpt-5.5"],
  ];
  for (const [provider, model] of calls) {
    await record("key-shared", provider, model);
    history("key-shared-input", provider, model);
  }

  assert.equal(limits.getWindowUsage(total), 1010);
  assert.equal(limits.getWindowUsage(input), 1010);
  for (const [provider, model] of calls) {
    assert.equal(counter.checkTokenLimits("key-shared", provider, model)?.limitId, total.id);
    assert.equal(counter.checkTokenLimits("key-shared-input", provider, model)?.limitId, input.id);
  }
});

test("the same model of another provider does not count for a prefixed limit", async () => {
  const row = limit("key-other", "openai/gpt-5.5");
  history("key-other", "codex", "gpt-5.5");
  await record("key-other", "codex", "gpt-5.5");

  assert.equal(counter.seedWindowUsageFromHistory(row), 0);
  assert.equal(counter.checkTokenLimits("key-other", "codex", "gpt-5.5"), null);
});
