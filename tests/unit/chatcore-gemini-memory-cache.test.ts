import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omni-gemini-memory-"));
process.env.DATA_DIR = dataDir;

const { ensureDbInitialized, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { invalidateMemorySettingsCache } = await import("../../src/lib/memory/settings.ts");
const { createMemory } = await import("../../src/lib/memory/store.ts");
const { MemoryType } = await import("../../src/lib/memory/types.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");
const { VertexExecutor } = await import("../../open-sse/executors/vertex.ts");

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

type Provider = "gemini" | "vertex";
type GeminiBody = {
  systemInstruction: { role: string; parts: { text: string }[] };
  contents: { role: string; parts: { text: string }[] }[];
};

function captureDispatch(t: TestContext, provider: Provider) {
  const sent: GeminiBody[] = [];
  const network = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Unexpected network access");
  });
  // Stop after serialization, before the transport sends any bytes.
  const executor = provider === "gemini" ? DefaultExecutor.prototype : VertexExecutor.prototype;
  const transport = executor as unknown as {
    dispatchRequest(url: string, init: RequestInit): Promise<Response>;
  };
  t.mock.method(transport, "dispatchRequest", async (_url: string, init: RequestInit) => {
    assert.equal(typeof init.body, "string");
    sent.push(JSON.parse(String(init.body)));
    throw new DOMException("Request captured", "AbortError");
  });
  t.after(() => assert.equal(network.mock.callCount(), 0));
  return sent;
}

for (const provider of ["gemini", "vertex"] as const) {
  for (const shape of ["chat", "system string", "system blocks"] as const) {
    test(`${provider} places memory after ${shape} instructions only with implicit caching`, async (t) => {
      const sent = captureDispatch(t, provider);
      const id = `${provider}-${shape}`;
      const chat = shape === "chat";
      const system =
        shape === "system string" ? instructions : [{ type: "text", text: instructions }];
      const input = chat
        ? { messages: [{ role: "system", content: instructions }, ...turns] }
        : { system, messages: turns };

      async function dispatch(color: string, mode?: "off" | "implicit", optOut = false) {
        const content = `The preferred color is ${color}`;
        await createMemory({
          apiKeyId: id,
          sessionId: "fixture",
          type: MemoryType.FACTUAL,
          key: "color",
          content,
          metadata: {},
          expiresAt: null,
        });
        const body = {
          model: "client-alias",
          ...structuredClone(input),
          max_tokens: 128,
          stream: false,
        };
        const count = sent.length;
        const result = await handleChatCore({
          body,
          modelInfo: { provider, model: "gemini-4-neon" },
          apiKeyInfo: { id },
          credentials: {
            apiKey: "fixture-credential",
            accessToken: "fixture-credential",
            projectId: "fixture-project",
            providerSpecificData: optOut ? { cache: { supportsPromptCaching: false } } : {},
          },
          cachedSettings: { geminiPromptCacheMode: mode },
          correlationId: `${id}-${color}`,
          clientRawRequest: {
            endpoint: chat ? "/v1/chat/completions" : "/v1/messages",
            body: structuredClone(body),
            headers: new Headers({ accept: "application/json" }),
          },
        } as Parameters<typeof handleChatCore>[0]);
        await result.response.text();
        assert.equal(sent.length, count + 1);
        const { contents, systemInstruction } = sent[count];
        assert.equal(systemInstruction.role, "system");
        assert.deepEqual(
          contents.map((item) => [item.role, item.parts[0].text]),
          turns.map((item) => [item.role === "assistant" ? "model" : item.role, item.content])
        );
        const text = systemInstruction.parts.map((part) => part.text).join("\n");
        const memory = `Memory context:\nKey: color\nValue: ${content}`;
        const expected =
          mode === "implicit" && !optOut ? [instructions, memory] : [memory, instructions];
        assert.ok(
          text === expected.join("\n"),
          `Unexpected system order for ${color}: ${text.slice(0, 50)}`
        );
      }

      await dispatch("default");
      await dispatch("off", "off");
      await dispatch("denied", "implicit", true);
      await dispatch("blue", "implicit");
      await dispatch("pink", "implicit");
    });
  }
}
