import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-persistent-bg-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { handleComboChat } = await import("../../open-sse/services/combo.ts");

const originalFetch = globalThis.fetch;

function noopLog() {
  return {
    debug() {},
    info() {},
    warn() {},
    error() {},
  };
}

async function flushAsyncSideEffects() {
  for (let i = 0; i < 5; i++) await new Promise((resolve) => setImmediate(resolve));
  await new Promise((resolve) => setTimeout(resolve, 50));
}

test.after(async () => {
  globalThis.fetch = originalFetch;
  await flushAsyncSideEffects();
  try {
    core.resetDbInstance();
  } finally {
    fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

test("combo routing dispatches Persistent only to a capability-checked target", async () => {
  const attempted: string[] = [];
  const result = await handleComboChat({
    body: {
      model: "persistent-combo",
      stream: false,
      background: true,
      persistent_mode: true,
      input: "work",
    },
    combo: {
      name: "persistent-combo-routing-test",
      strategy: "priority",
      models: ["openai/gpt-5", "openai/gpt-6.3-astra"],
    },
    handleSingleModel: async (_body: unknown, modelStr: string) => {
      attempted.push(modelStr);
      return Response.json({
        id: "resp_combo_1",
        object: "response",
        status: "in_progress",
        output: [],
      });
    },
    isModelAvailable: async () => true,
    log: noopLog(),
    settings: null,
    relayOptions: null,
    allCombos: null,
  } as Parameters<typeof handleComboChat>[0]);
  assert.equal(result.status, 200, await result.clone().text());
  assert.deepEqual(attempted, ["openai/gpt-6.3-astra"]);
  await flushAsyncSideEffects();
});

test("public Responses background Persistent request returns the in-progress response id", async () => {
  let captured: Record<string, unknown> | null = null;
  globalThis.fetch = (async (_url, init = {}) => {
    captured = init.body ? JSON.parse(String(init.body)) : null;
    return new Response(
      JSON.stringify({
        id: "resp_bg_test_123",
        object: "response",
        created_at: Math.floor(Date.now() / 1000),
        status: "in_progress",
        background: true,
        model: "gpt-6.3-astra",
        output: [],
        metadata: { persistent_mode: true, transport: "openai-responses" },
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  }) as typeof fetch;

  try {
    const requestBody = {
      model: "gpt-6.3-astra",
      stream: false,
      background: true,
      persistent_mode: true,
      input: "work on the migration",
      tools: [{ type: "clock" }],
      reasoning: { experimental: { persistent: { deadline: "24h" } } },
    };
    const result = await handleChatCore({
      body: structuredClone(requestBody),
      modelInfo: { provider: "openai", model: "gpt-6.3-astra", extendedContext: false },
      credentials: {
        apiKey: "sk-test",
        providerSpecificData: {},
      },
      log: noopLog(),
      clientRawRequest: {
        endpoint: "/v1/responses",
        body: structuredClone(requestBody),
        headers: new Headers({ accept: "application/json" }),
      },
      userAgent: "unit-test",
    });
    assert.equal(result.success, true, JSON.stringify(result));
    const payload = (await result.response!.json()) as Record<string, unknown>;
    assert.equal(payload.id, "resp_bg_test_123");
    assert.equal(payload.status, "in_progress");
    assert.equal(captured?.stream ?? false, false);
    assert.equal(captured?.background, true);
    assert.ok(captured?.reasoning);
    await flushAsyncSideEffects();
  } finally {
    globalThis.fetch = originalFetch;
  }
});
