import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";
import { gunzipSync } from "node:zlib";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omni-prefix-memory-"));
process.env.DATA_DIR = dataDir;

const { ensureDbInitialized, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { invalidateMemorySettingsCache } = await import("../../src/lib/memory/settings.ts");
const { createMemory } = await import("../../src/lib/memory/store.ts");
const { MemoryType } = await import("../../src/lib/memory/types.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { getExecutor } = await import("../../open-sse/executors/index.ts");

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

test("native Anthropic sends the existing system breakpoint before changing memory", async (t: TestContext) => {
  const captured: RequestInit[] = [];
  const network = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Unexpected network access");
  });
  const transport = (await getExecutor("anthropic")) as unknown as {
    dispatchRequest(url: string, init: RequestInit): Promise<Response>;
  };
  t.mock.method(transport, "dispatchRequest", async (_url: string, init: RequestInit) => {
    captured.push(init);
    throw new DOMException("Captured request", "AbortError");
  });
  const model = "claude-sonnet-4-6";
  const id = "fixture-anthropic";
  const system = [{ type: "text", text: instructions, cache_control: { type: "ephemeral" } }];
  for (const color of ["blue", "gold"]) {
    await createMemory({
      apiKeyId: id,
      sessionId: "fixture",
      type: MemoryType.FACTUAL,
      key: "color",
      content: `The preferred color is ${color}`,
      metadata: {},
      expiresAt: null,
    });
    const body = {
      model,
      system: structuredClone(system),
      messages: structuredClone(turns),
      max_tokens: 128,
      stream: false,
    };
    const result = await handleChatCore({
      body,
      modelInfo: { provider: "anthropic", model },
      apiKeyInfo: { id },
      credentials: { apiKey: "fixture" },
      correlationId: id + "-" + color,
      clientRawRequest: {
        endpoint: "/v1/messages",
        body: structuredClone(body),
        headers: new Headers({ accept: "application/json" }),
      },
    } as Parameters<typeof handleChatCore>[0]);
    await result.response.text();
    assert.equal(
      captured.length,
      color === "blue" ? 1 : 2,
      `Missing Anthropic dispatch (HTTP ${result.response.status})`
    );
  }
  assert.equal(network.mock.callCount(), 0);
  assert.equal(captured.length, 2);
  // Direct requests can be compressed while proxied requests use plain JSON.
  // Decode after dispatch so a parse error surfaces as a test failure.
  const systems = await Promise.all(
    captured.map(async (init) => {
      const encoding = new Headers(init.headers).get("content-encoding");
      const bytes = Buffer.from(await new Response(init.body).arrayBuffer());
      const raw = encoding === "gzip" ? gunzipSync(bytes) : bytes;
      const wire = JSON.parse(raw.toString("utf8"));
      assert.ok(Array.isArray(wire.system));
      return wire.system as Array<Record<string, unknown>>;
    })
  );
  const [a, b] = systems.map((x) => Buffer.from(JSON.stringify(x)));
  const matched = a.findIndex((byte, i) => byte !== b[i]);
  t.diagnostic(`Matching serialized system prefix: ${matched} bytes`);
  assert.ok(matched > Buffer.byteLength(instructions));
  for (const [idx, wire] of systems.entries()) {
    assert.deepEqual(wire[0], system[0]);
    assert.ok(String(wire[1]?.text).includes(idx === 0 ? "blue" : "gold"));
  }
});
