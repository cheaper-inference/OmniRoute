import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-translator-address-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

// Installed before the route loads, so no request of this file leaves the process.
const calls: string[] = [];
const originalFetch = globalThis.fetch;
globalThis.fetch = (async (input: RequestInfo | URL) => {
  calls.push(input instanceof Request ? input.url : String(input));
  return new Response("data: [DONE]\n\n", { headers: { "Content-Type": "text/event-stream" } });
}) as typeof fetch;

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { GET } = await import("../../src/app/api/translator/history/route.ts");
const { POST } = await import("../../src/app/api/translator/send/route.ts");

test.beforeEach(() => {
  calls.length = 0;
});

test.after(() => {
  globalThis.fetch = originalFetch;
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

async function send(provider: string, providerSpecificData?: Record<string, unknown>) {
  await createProviderConnection({
    provider,
    authType: "apikey",
    name: provider + "-connection",
    apiKey: "example-key",
    isActive: true,
    ...(providerSpecificData ? { providerSpecificData } : {}),
  });
  return POST(
    new Request("http://omniroute.local/api/translator/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        provider,
        body: { model: "test-model", messages: [{ role: "user", content: "test" }] },
      }),
    })
  );
}

const COMPATIBLE_NODE = "openai-compatible-chat-11111111-1111-4111-8111-111111111111";
const ANTHROPIC_NODE = "anthropic-compatible-22222222-2222-4222-8222-222222222222";

for (const provider of [
  "tavily-search",
  "elevenlabs",
  "vllm",
  "not-in-the-catalog",
  "constructor",
  "openai-compatible-chat-33333333-3333-4333-8333-333333333333",
]) {
  test(provider + ": a send without a known address is refused and recorded", async () => {
    const response = await send(provider);
    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), {
      success: false,
      error: "The translator cannot send to this provider: " + provider,
    });
    assert.deepEqual(calls, []);

    const { events } = await (
      await GET(new Request("http://omniroute.local/api/translator/history"))
    ).json();
    assert.equal(events[0].provider, provider);
    assert.equal(events[0].status, "error");
    assert.equal(events[0].statusCode, 400);
  });
}

test("a connection with a custom address is refused when the translator does not follow it", async () => {
  const response = await send("mistral", { baseUrl: "https://gateway.example/v1" });
  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    success: false,
    error: "The translator cannot send to the custom address of this connection: mistral",
  });
  assert.deepEqual(calls, []);
});

for (const [provider, host, data] of [
  ["openai", "api.openai.com"],
  ["groq", "api.groq.com", { baseUrl: "https://api.groq.com/openai/v1" }],
  ["anthropic", "api.anthropic.com"],
  ["gemini", "generativelanguage.googleapis.com"],
  [COMPATIBLE_NODE, "node.example", { baseUrl: "https://node.example/v1" }],
  [ANTHROPIC_NODE, "claude-node.example", { baseUrl: "https://claude-node.example/v1" }],
] as Array<[string, string, Record<string, unknown>?]>) {
  test(provider + ": a send reaches the address of the provider", async () => {
    const response = await send(provider, data);
    assert.equal(response.status, 200);
    await response.text();
    assert.deepEqual(
      calls.map((url) => new URL(url).host),
      [host]
    );
  });
}
