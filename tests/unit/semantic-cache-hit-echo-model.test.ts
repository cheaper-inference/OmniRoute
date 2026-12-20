// A semantic-cache hit is served from a private copy of the stored answer, so the model rewrites
// of the CURRENT request must run on the hit path as they do on a miss: the resolved model first
// (#6426, it matches the X-OmniRoute-Model header), then the alias the client asked for when the
// echo is on (#1311, Codex Responses and Claude Code clients). Two requests that share a cache key
// but name different aliases must each get their own alias back, in JSON and in SSE.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cache-hit-echo-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const core = await import("../../src/lib/db/core.ts");
const sem = await import("../../src/lib/semanticCache.ts");

const LEAF_MODEL = "gpt-4o-mini";
const UPSTREAM_MODEL = "gpt-4o-mini-snapshot-1";
const originalFetch = globalThis.fetch;
let upstreamCalls = 0;

test.before(() => {
  globalThis.fetch = async () => {
    upstreamCalls++;
    return new Response(
      JSON.stringify({
        id: "c1",
        object: "chat.completion",
        model: UPSTREAM_MODEL,
        choices: [
          { index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" },
        ],
        usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  };
});

test.after(() => {
  globalThis.fetch = originalFetch;
  try {
    core.getDbInstance().close();
  } catch {}
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// Same cache key every time (same leaf model, messages and temperature); only the alias the
// client sent changes.
async function ask(content: string, alias: string, stream: boolean) {
  const messages = [{ role: "user", content }];
  const result = await handleChatCore({
    body: { model: `openai/${LEAF_MODEL}`, stream, temperature: 0, messages },
    modelInfo: { provider: "openai", model: LEAF_MODEL, extendedContext: false },
    credentials: { apiKey: "sk-test", providerSpecificData: {} },
    log: { debug() {}, info() {}, warn() {}, error() {} },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      body: { model: alias, stream, temperature: 0, messages },
      headers: new Headers({ accept: stream ? "text/event-stream" : "application/json" }),
    },
    userAgent: "unit-test",
  } as never);
  assert.equal(result.success, true, JSON.stringify(result).slice(0, 300));
  const response = (result as { response: Response }).response;
  const text = await response.text();
  return {
    cache: response.headers.get("X-OmniRoute-Cache"),
    header: response.headers.get("X-OmniRoute-Model"),
    text,
    models: [...text.matchAll(/"model":\s*"([^"]+)"/g)].map((m) => m[1]),
  };
}

const settle = () => new Promise((resolve) => setTimeout(resolve, 150));

test("a JSON hit gives each request its own alias back, as a miss does", async () => {
  await settingsDb.updateSettings({ echoRequestedModelName: true });
  sem.clearCache();
  const before = upstreamCalls;
  const miss = await ask("alias json", "team/alias-a", false);
  assert.equal(miss.cache, "MISS");
  assert.deepEqual([...new Set(miss.models)], ["team/alias-a"]);
  await settle();
  const hitB = await ask("alias json", "team/alias-b", false);
  assert.equal(hitB.cache, "HIT");
  assert.deepEqual([...new Set(hitB.models)], ["team/alias-b"]);
  const hitC = await ask("alias json", "team/alias-c", false);
  assert.equal(hitC.cache, "HIT");
  assert.deepEqual([...new Set(hitC.models)], ["team/alias-c"]);
  assert.equal(upstreamCalls - before, 1, "only the first request reached the upstream");
});

test("an SSE hit gives each request its own alias back", async () => {
  await settingsDb.updateSettings({ echoRequestedModelName: true });
  sem.clearCache();
  const miss = await ask("alias sse", "team/alias-a", false);
  assert.equal(miss.cache, "MISS");
  await settle();
  const hitB = await ask("alias sse", "team/alias-b", true);
  assert.equal(hitB.cache, "HIT");
  assert.ok(hitB.models.length > 0, hitB.text);
  assert.deepEqual([...new Set(hitB.models)], ["team/alias-b"]);
  const hitC = await ask("alias sse", "team/alias-c", true);
  assert.deepEqual([...new Set(hitC.models)], ["team/alias-c"]);
});

test("a streamed answer stored by one alias gives the next stream its own alias", async () => {
  await settingsDb.updateSettings({ echoRequestedModelName: true });
  sem.clearCache();
  const miss = await ask("alias sse sse", "team/alias-a", true);
  assert.equal(miss.cache, "MISS");
  assert.deepEqual([...new Set(miss.models)], ["team/alias-a"]);
  await settle();
  const hit = await ask("alias sse sse", "team/alias-b", true);
  assert.equal(hit.cache, "HIT");
  assert.ok(hit.models.length > 0, hit.text);
  assert.deepEqual([...new Set(hit.models)], ["team/alias-b"]);
});

test("with the echo off a JSON hit carries the resolved model, the same as the header and a miss", async () => {
  await settingsDb.updateSettings({ echoRequestedModelName: false });
  sem.clearCache();
  const miss = await ask("alias off", "team/alias-a", false);
  assert.equal(miss.cache, "MISS");
  assert.deepEqual([...new Set(miss.models)], [LEAF_MODEL]);
  await settle();
  const hit = await ask("alias off", "team/alias-b", false);
  assert.equal(hit.cache, "HIT");
  assert.equal(hit.header, LEAF_MODEL);
  assert.deepEqual([...new Set(hit.models)], [hit.header]);
});
