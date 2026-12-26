/**
 * isClaudeCodeOriginatedHeaders must recognise the user agent Claude Code sends on model
 * requests. Claude Code (and the Agent SDK that wraps it) sends `claude-cli/<version> (...)`
 * there. The `claude-code/<version>` form is only used on its OAuth and settings calls.
 * chatCore uses the detector to turn on the response-model echo so `claude --resume` sees the
 * alias or combo name it asked for, not the routed leaf model.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cc-origin-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { isClaudeCodeOriginatedHeaders } = await import("../../open-sse/config/codexIdentity.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const core = await import("../../src/lib/db/core.ts");

test.after(() => {
  try {
    core.getDbInstance().close();
  } catch {}
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("detects the claude-cli user agent of the interactive CLI", () => {
  const headers = new Headers({ "user-agent": "claude-cli/2.1.337 (external, cli)" });
  assert.equal(isClaudeCodeOriginatedHeaders(headers), true);
});

test("detects the claude-cli user agent of the Agent SDK (plain object, any case)", () => {
  assert.equal(
    isClaudeCodeOriginatedHeaders({
      "User-Agent": "claude-cli/2.1.337 (external, sdk-py, agent-sdk/0.2.190)",
    }),
    true
  );
});

test("keeps the claude-code user agent and originator matches", () => {
  assert.equal(isClaudeCodeOriginatedHeaders({ "user-agent": "claude-code/2.1.337" }), true);
  assert.equal(isClaudeCodeOriginatedHeaders({ "user-agent": "anthropic-ai/claude-code" }), true);
  assert.equal(isClaudeCodeOriginatedHeaders({ originator: "claude-code" }), true);
});

test("does not match other clients", () => {
  assert.equal(isClaudeCodeOriginatedHeaders(new Headers({ "user-agent": "curl/8.0" })), false);
  assert.equal(isClaudeCodeOriginatedHeaders({ "user-agent": "claude-clip/1.0" }), false);
  assert.equal(isClaudeCodeOriginatedHeaders({}), false);
  assert.equal(isClaudeCodeOriginatedHeaders(null), false);
});

// End to end: the echo setting is off, so only the client detection can turn the echo on.
const CLIENT_MODEL = "team/my-alias-combo";
const LEAF_MODEL = "gpt-4o-mini";

async function responseModels(userAgent: string) {
  await settingsDb.updateSettings({ echoRequestedModelName: false });
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({
        id: "c1",
        object: "chat.completion",
        model: LEAF_MODEL,
        choices: [
          { index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" },
        ],
        usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  try {
    const messages = [{ role: "user", content: "hello" }];
    const result = await handleChatCore({
      body: { model: `openai/${LEAF_MODEL}`, stream: false, messages },
      modelInfo: { provider: "openai", model: LEAF_MODEL, extendedContext: false },
      credentials: { apiKey: "test-key", providerSpecificData: {} },
      log: { debug() {}, info() {}, warn() {}, error() {} },
      clientRawRequest: {
        endpoint: "/v1/chat/completions",
        body: { model: CLIENT_MODEL, stream: false, messages },
        headers: new Headers({ accept: "application/json", "user-agent": userAgent }),
      },
      userAgent,
    });
    assert.equal(result.success, true);
    const text = await result.response.text();
    return [...text.matchAll(/"model":"([^"]+)"/g)].map((m) => m[1]);
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test("a claude-cli request gets the requested model back in response.model", async () => {
  const models = await responseModels("claude-cli/2.1.337 (external, cli)");
  assert.deepEqual([...new Set(models)], [CLIENT_MODEL]);
});

test("another client keeps the routed model when the echo setting is off", async () => {
  const models = await responseModels("curl/8.0");
  assert.ok(!models.includes(CLIENT_MODEL), JSON.stringify(models));
});
