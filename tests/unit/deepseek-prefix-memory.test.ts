import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";

import type { ConnectionCacheOverride } from "../../open-sse/utils/cacheControlPolicy.ts";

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
type Payload = { messages: Message[]; system?: string | { text: string }[] };
type Shape = "chat" | "string" | "blocks";

function captureDispatch(t: TestContext, provider: string, shape: Shape) {
  const captured: Payload[] = [];
  const network = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Unexpected network access");
  });
  const transport = DefaultExecutor.prototype as unknown as {
    dispatchRequest(url: string, init: RequestInit): Promise<Response>;
  };
  t.mock.method(transport, "dispatchRequest", async (_url: string, init: RequestInit) => {
    const wire = JSON.parse(String(init.body));
    captured.push(wire);
    throw new DOMException("Captured request", "AbortError");
  });
  t.after(() => assert.equal(network.mock.callCount(), 0));
  const id = "fixture-" + provider + "-" + shape;
  const system =
    shape === "string"
      ? instructions
      : [
          { type: "text", text: instructions },
          { type: "text", text: "Keep it concise." },
        ];
  const input =
    shape === "chat"
      ? { messages: [{ role: "system", content: instructions }, ...turns] }
      : { system, messages: turns };
  const model = provider === "deepseek" ? "deepseek-chat" : "gpt-4o";
  return async (color: string, cache?: ConnectionCacheOverride) => {
    await createMemory({
      apiKeyId: id,
      sessionId: "fixture",
      type: MemoryType.FACTUAL,
      key: "color",
      content: `The preferred color is ${color}`,
      metadata: {},
      expiresAt: null,
    });
    const body = { model, ...structuredClone(input), max_tokens: 128, stream: false };
    const count = captured.length;
    const result = await handleChatCore({
      body,
      modelInfo: { provider, model },
      apiKeyInfo: { id },
      credentials: {
        apiKey: "fixture",
        providerSpecificData: {
          cache,
          ...(provider === compatible && {
            baseUrl: "https://fixture.example/v1",
            apiType: "chat",
          }),
        },
      },
      correlationId: id + "-" + color,
      clientRawRequest: {
        endpoint: shape === "chat" ? "/v1/chat/completions" : "/v1/messages",
        body: structuredClone(body),
        headers: new Headers({ accept: "application/json" }),
      },
    } as Parameters<typeof handleChatCore>[0]);
    await result.response.text();
    assert.equal(captured.length, count + 1);
    return captured[count];
  };
}

const compatible = "openai-compatible-chat-fixture";
const declared = { supportsPromptCaching: true, cacheControlPassthrough: "strip" } as const;
for (const provider of ["deepseek", "openai", compatible]) {
  test(
    provider + " keeps memory off a reusable prefix and honors the connection opt-out",
    async (t) => {
      const dispatch = captureDispatch(t, provider, "chat");
      const enabled = provider === compatible ? declared : undefined;
      const messages = [{ role: "system", content: instructions }, ...turns];
      const expected = messages.map((message) =>
        provider === "deepseek" && message.role === "assistant"
          ? { ...message, reasoning_content: " " }
          : message
      );
      const a = (await dispatch("blue", enabled)).messages;
      const b = (await dispatch("gold", enabled)).messages;
      const original = (await dispatch("pink", { supportsPromptCaching: false })).messages;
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
    }
  );
}

for (const provider of ["deepseek", compatible]) {
  for (const shape of ["string", "blocks"] as const) {
    test(
      provider + " keeps /v1/messages system " + shape + " ahead of changing memory",
      async (t) => {
        const dispatch = captureDispatch(t, provider, shape);
        const prefix = shape === "string" ? instructions : instructions + "\nKeep it concise.";
        const enabled = provider === compatible ? declared : undefined;
        const verify = async (
          color: string,
          cache: ConnectionCacheOverride | undefined,
          append: boolean
        ) => {
          const wire = await dispatch(color, cache);
          const system = wire.system ?? wire.messages[0].content;
          const text =
            typeof system === "string" ? system : system.map((part) => part.text).join("\n");
          const memory = "Memory context:\nKey: color\nValue: The preferred color is " + color;
          const expected = append ? [prefix, memory] : [memory, prefix];
          assert.ok(
            text === expected.join("\n"),
            color + " system order, starts with " + text.slice(0, 38)
          );
          const history = wire.system ? wire.messages : wire.messages.slice(1);
          assert.deepEqual(
            history.map(({ role, content }) => ({ role, content })),
            turns
          );
          return Buffer.from(JSON.stringify(wire));
        };
        const before = await verify("blue", enabled, true);
        const after = await verify("gold", enabled, true);
        const matched = before.findIndex((byte, i) => byte !== after[i]);
        t.diagnostic("Matching serialized request prefix: " + matched + " bytes");
        assert.ok(matched > Buffer.byteLength(prefix));
        await verify("pink", { supportsPromptCaching: false }, false);
        await verify("red", { cacheControlPassthrough: "openai-format" }, false);
        await verify("green", { cacheControlPassthrough: "claude-format" }, false);
        if (provider === compatible) {
          await verify("cyan", { supportsPromptCaching: true }, false);
          await verify("amber", { cacheControlPassthrough: "strip" }, false);
        }
      }
    );
  }
}
