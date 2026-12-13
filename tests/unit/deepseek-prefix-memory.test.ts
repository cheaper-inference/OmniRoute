import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omni-prefix-memory-"));
process.env.DATA_DIR = dataDir;

const { ensureDbInitialized, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { invalidateMemorySettingsCache } = await import("../../src/lib/memory/settings.ts");
const { createMemory } = await import("../../src/lib/memory/store.ts");
const { MemoryType } = await import("../../src/lib/memory/types.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");

test.before(async () => {
  await ensureDbInitialized();
  await updateSettings({ memoryEnabled: true, memoryMaxTokens: 2000, skillsEnabled: false });
  invalidateMemorySettingsCache();
});

test.after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const instructions = "Static prefix. ".repeat(1024).trimEnd();
const turns = [
  { role: "user", content: "Which color?" },
  { role: "assistant", content: "You pick!" },
  { role: "user", content: "Tell me the color." },
];

const { detectCachingContext } =
  await import("../../open-sse/services/compression/cachingAware.ts");

test("only the direct DeepSeek route advertises automatic prefix caching", () => {
  const detect = (provider: string, supportsPromptCaching?: boolean) =>
    detectCachingContext(
      {},
      {
        provider,
        connectionCacheOverride: { supportsPromptCaching },
      }
    ).usesAutomaticPrefixCaching;
  assert.equal(detect("deepseek"), true);
  assert.equal(detect("DEEPSEEK"), true);
  assert.equal(detect("deepseek", false), false);
  assert.equal(detect("deepseek-web"), false);
  assert.equal(detect("unrelated"), false);
});

type Message = { role: string; content: string };

for (const provider of ["deepseek", "openai"]) {
  test(`${provider} keeps memory off a reusable prefix and honors the connection opt-out`, async (t: TestContext) => {
    const captured: Message[][] = [];
    const network = t.mock.method(globalThis, "fetch", async () => {
      throw new Error("Unexpected network access");
    });
    const transport = DefaultExecutor.prototype as unknown as {
      dispatchRequest(url: string, init: RequestInit): Promise<Response>;
    };
    t.mock.method(transport, "dispatchRequest", async (_url: string, init: RequestInit) => {
      const wire = JSON.parse(String(init.body));
      captured.push(wire.messages);
      throw new DOMException("Captured request", "AbortError");
    });
    const id = "fixture-" + provider;
    const messages = [{ role: "system", content: instructions }, ...turns];
    const expected = messages.map((message) =>
      provider === "deepseek" && message.role === "assistant"
        ? { ...message, reasoning_content: " " }
        : message
    );
    const model = provider === "deepseek" ? "deepseek-chat" : "gpt-4o";
    const dispatch = async (color: string, optOut = false) => {
      await createMemory({
        apiKeyId: id,
        sessionId: "fixture",
        type: MemoryType.FACTUAL,
        key: "color",
        content: `The preferred color is ${color}`,
        metadata: {},
        expiresAt: null,
      });
      const body = { model, messages: structuredClone(messages), max_tokens: 128, stream: false };
      const count = captured.length;
      const result = await handleChatCore({
        body,
        modelInfo: { provider, model },
        apiKeyInfo: { id },
        credentials: {
          apiKey: "fixture",
          providerSpecificData: optOut ? { cache: { supportsPromptCaching: false } } : {},
        },
        correlationId: id + "-" + color,
        clientRawRequest: {
          endpoint: "/v1/chat/completions",
          body: structuredClone(body),
          headers: new Headers({ accept: "application/json" }),
        },
      } as Parameters<typeof handleChatCore>[0]);
      await result.response.text();
      assert.equal(captured.length, count + 1);
      return captured[count];
    };
    const a = await dispatch("blue");
    const b = await dispatch("gold");
    const original = await dispatch("pink", true);
    assert.equal(network.mock.callCount(), 0);
    const bytes = (history: Message[]) => Buffer.from(JSON.stringify(history));
    const before = bytes(a),
      after = bytes(b);
    const matched = before.findIndex((byte, i) => byte !== after[i]);
    t.diagnostic(`Matching serialized history prefix: ${matched} bytes`);
    assert.ok(matched > Buffer.byteLength(instructions));
    assert.deepEqual(bytes(a.slice(0, 3)), bytes(b.slice(0, 3)));
    for (const [idx, wire] of [a, b].entries()) {
      assert.deepEqual(wire.slice(0, 3), expected.slice(0, 3));
      assert.equal(wire.length, 5);
      assert.equal(wire[3].role, "system");
      assert.ok(wire[3].content.includes(idx === 0 ? "blue" : "gold"));
      assert.deepEqual(wire[4], turns[2]);
    }
    assert.ok(original[0].content.includes("pink"));
    assert.deepEqual(original.slice(1), expected);
  });
}
