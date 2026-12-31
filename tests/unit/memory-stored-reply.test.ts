// Durable Memory stores the reply as the client gets it.
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const h = await createChatPipelineHarness("memory-stored-reply");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");
const { guardrailRegistry, resetGuardrailsForTests } =
  await import("../../src/lib/guardrails/registry.ts");
const { BaseGuardrail } = await import("../../src/lib/guardrails/base.ts");
const { invalidateMemorySettingsCache } = await import("../../src/lib/memory/settings.ts");
const { clearAllFeatureFlagOverrides } = await import("../../src/lib/db/featureFlags.ts");

const TOKEN = ["gsk", "A1b2".repeat(8)].join("_");
const SSN = ["123", "45", "6789"].join("-");

test.after(() => h.cleanup());
test.afterEach(() => {
  delete process.env.PII_RESPONSE_SANITIZATION;
  clearAllFeatureFlagOverrides();
  resetGuardrailsForTests();
});

type Fact = { content?: string };

async function listFacts(apiKeyId: string): Promise<Fact[]> {
  h.core
    .getDbInstance()
    .exec(
      "DROP TRIGGER IF EXISTS memory_fts_ai;DROP TRIGGER IF EXISTS memory_fts_ad;" +
        "DROP TRIGGER IF EXISTS memory_fts_au;DROP TABLE IF EXISTS memory_fts;"
    );
  const result = await h.memoryStore.listMemories({ apiKeyId });
  return (Array.isArray(result) ? result : (result.data ?? [])) as Fact[];
}

async function setUp(credentialRedactionEnabled: boolean) {
  await h.resetStorage();
  invalidateMemorySettingsCache();
  await listFacts("none");
  await h.seedConnection("openai", { apiKey: "sk-test-0000" });
  const key = (await h.seedApiKey({})) as { id: string; key: string };
  await h.settingsDb.updateSettings({
    memoryEnabled: true,
    memoryMaxTokens: 400,
    memoryRetentionDays: 30,
    memoryStrategy: "recent",
    credentialRedactionEnabled,
  });
  return key;
}

function upstream(reply: string, stream: boolean) {
  if (!stream) return h.buildOpenAIResponse(reply);
  const chunk = (delta: object, finish: string | null) =>
    `data: ${JSON.stringify({
      id: "chatcmpl_sse",
      object: "chat.completion.chunk",
      model: "gpt-4o-mini",
      choices: [{ index: 0, delta, finish_reason: finish }],
    })}\n\n`;
  return new Response(
    chunk({ role: "assistant", content: reply }, null) + chunk({}, "stop") + "data: [DONE]\n\n",
    { headers: { "Content-Type": "text/event-stream" } }
  );
}

async function chat(authKey: string, reply: string, stream: boolean) {
  globalThis.fetch = (async () => upstream(reply, stream)) as typeof fetch;
  const res = await POST(
    h.buildRequest({
      authKey,
      headers: { "x-omniroute-session-id": "stored-reply" },
      body: {
        model: "openai/gpt-4o-mini",
        stream,
        messages: [{ role: "user", content: "Tell me about the setup" }],
      },
    })
  );
  return { status: res.status, text: await res.text() };
}

async function storedFacts(apiKeyId: string) {
  const facts = await h.waitFor(async () => {
    const list = await listFacts(apiKeyId);
    return list.length > 0 ? list : null;
  }, 5000);
  return (facts ?? []).map((fact) => String(fact.content)).join(" | ");
}

for (const stream of [false, true]) {
  const path = stream ? "stream" : "non-stream";

  test(`${path}: memory stores the reply as the client gets it, key setting on`, async () => {
    const key = await setUp(true);
    const res = await chat(key.key, `I prefer the key ${TOKEN} for this`, stream);
    assert.equal(res.status, 200);
    assert.ok(!res.text.includes(TOKEN), "the client reply must be redacted");
    const stored = await storedFacts(key.id);
    assert.ok(stored.length > 0, "the fact must be stored");
    assert.ok(!stored.includes(TOKEN), `not the client reply: ${stored}`);
    assert.match(stored, /\[REDACTED:groq\]/);
  });

  test(`${path}: memory stores the reply as the client gets it, key setting off`, async () => {
    const key = await setUp(false);
    const res = await chat(key.key, `I prefer the key ${TOKEN} for this`, stream);
    assert.equal(res.status, 200);
    assert.ok(res.text.includes(TOKEN));
    assert.ok((await storedFacts(key.id)).includes(TOKEN));
  });

  test(`${path}: memory stores a plain reply unchanged`, async () => {
    const key = await setUp(true);
    const res = await chat(key.key, "I prefer short answers with examples", stream);
    assert.equal(res.status, 200);
    assert.match(await storedFacts(key.id), /short answers with examples/);
  });

  test(`${path}: memory stores the reply as the client gets it, response filter on`, async () => {
    process.env.PII_RESPONSE_SANITIZATION = "true";
    clearAllFeatureFlagOverrides();
    const key = await setUp(false);
    const res = await chat(key.key, `I prefer the number ${SSN} for forms`, stream);
    assert.equal(res.status, 200);
    assert.ok(!res.text.includes(SSN), "the client reply must be filtered");
    const stored = await storedFacts(key.id);
    assert.ok(stored.length > 0, "the fact must be stored");
    assert.ok(!stored.includes(SSN), stored);
  });
}

test("a blocked reply stores nothing", async () => {
  class DenyAll extends BaseGuardrail {
    constructor() {
      super("deny-all-post-call", { priority: 20 });
    }
    async postCall() {
      return { block: true, message: "blocked by test guardrail" };
    }
  }
  const key = await setUp(true);
  guardrailRegistry.register(new DenyAll());
  const res = await chat(key.key, "I prefer bullet points", false);
  assert.equal(res.status, 400);
  // Extraction is deferred: an allowed request on the same key writes after the blocked one.
  resetGuardrailsForTests();
  await chat(key.key, "I usually answer in numbered lists", false);
  assert.doesNotMatch(await storedFacts(key.id), /bullet points/);
});

for (const [client, route] of [
  ["messages", "../../src/app/api/v1/messages/route.ts"],
  ["responses", "../../src/app/api/v1/responses/route.ts"],
]) {
  test(`non-stream ${client} client: memory stores the reply as the client gets it`, async () => {
    const { POST: send } = await import(route);
    const key = await setUp(true);
    globalThis.fetch = (async () =>
      upstream(`I prefer the key ${TOKEN} for this`, false)) as typeof fetch;
    const res = await send(
      h.buildRequest({
        url: `http://localhost/v1/${client}`,
        authKey: key.key,
        headers: { "x-omniroute-session-id": "stored-reply", "anthropic-version": "2023-06-01" },
        body: {
          model: "openai/gpt-4o-mini",
          stream: false,
          ...(client === "messages"
            ? { max_tokens: 64, messages: [{ role: "user", content: "Tell me" }] }
            : { input: "Tell me" }),
        },
      })
    );
    const text = await res.text();
    assert.equal(res.status, 200, text);
    assert.ok(!text.includes(TOKEN), "the client reply must be redacted");
    const stored = await storedFacts(key.id);
    assert.ok(stored.length > 0, `the fact must be stored: ${text}`);
    assert.ok(!stored.includes(TOKEN), stored);
  });
}
