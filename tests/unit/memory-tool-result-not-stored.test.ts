// Durable Memory learns from the model's own words. A tool that OmniRoute runs adds its result to
// the reply of a Messages client as text, and that text must not become a memory.
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const h = await createChatPipelineHarness("memory-tool-result");
const { POST } = await import("../../src/app/api/v1/messages/route.ts");
const { builtinSkills } = await import("../../src/lib/skills/builtins.ts");
const { setInterceptionRules } = await import("../../src/lib/db/interceptionRules.ts");
const { invalidateMemorySettingsCache } = await import("../../src/lib/memory/settings.ts");

const TOKEN = ["gsk", "A1b2".repeat(8)].join("_");
const realWebFetch = builtinSkills.web_fetch;

test.after(() => h.cleanup());
test.afterEach(() => {
  builtinSkills.web_fetch = realWebFetch;
});

async function listFacts(apiKeyId: string): Promise<string[]> {
  h.core
    .getDbInstance()
    .exec(
      "DROP TRIGGER IF EXISTS memory_fts_ai;DROP TRIGGER IF EXISTS memory_fts_ad;" +
        "DROP TRIGGER IF EXISTS memory_fts_au;DROP TABLE IF EXISTS memory_fts;"
    );
  const result = await h.memoryStore.listMemories({ apiKeyId });
  const rows = (Array.isArray(result) ? result : (result.data ?? [])) as { content?: string }[];
  return rows.map((row) => String(row.content)).sort();
}

async function setUp(credentialRedactionEnabled: boolean) {
  await h.resetStorage();
  invalidateMemorySettingsCache();
  await listFacts("none");
  await h.seedConnection("openai", { apiKey: "sk-test-0000" });
  await h.settingsDb.updateSettings({
    memoryEnabled: true,
    memoryMaxTokens: 400,
    memoryRetentionDays: 30,
    memoryStrategy: "recent",
    credentialRedactionEnabled,
  });
  return (await h.seedApiKey({})) as { id: string; key: string };
}

/** The model says something of its own and calls one tool that OmniRoute runs. */
async function askWithTool(authKey: string, words: string, toolName: string, args: object) {
  globalThis.fetch = (async () =>
    Response.json({
      id: "chatcmpl_tool",
      object: "chat.completion",
      model: "gpt-4o-mini",
      choices: [
        {
          index: 0,
          finish_reason: "tool_calls",
          message: {
            role: "assistant",
            content: words,
            tool_calls: [
              {
                id: "call_1",
                type: "function",
                function: { name: toolName, arguments: JSON.stringify(args) },
              },
            ],
          },
        },
      ],
      usage: { prompt_tokens: 6, completion_tokens: 4, total_tokens: 10 },
    })) as typeof fetch;
  const res = await POST(
    h.buildRequest({
      url: "http://localhost/v1/messages",
      authKey,
      headers: { "x-omniroute-session-id": "tool-result", "anthropic-version": "2023-06-01" },
      body: {
        model: "openai/gpt-4o-mini",
        max_tokens: 64,
        stream: false,
        tools: [{ type: "web_fetch_20250910", name: "web_fetch" }],
        messages: [{ role: "user", content: "Tell me about the setup" }],
      },
    })
  );
  const text = await res.text();
  assert.equal(res.status, 200, text);
  return text;
}

async function factsAfter(apiKeyId: string, count: number) {
  await h.waitFor(async () => ((await listFacts(apiKeyId)).length >= count ? true : null), 5000);
  // Every fact of one reply is written in the same turn: leave room for one too many.
  await new Promise((resolve) => setTimeout(resolve, 200));
  return listFacts(apiKeyId);
}

for (const masked of [false, true]) {
  test(`web_fetch: the page text is not stored (credential redaction ${masked ? "on" : "off"})`, async () => {
    const key = await setUp(masked);
    setInterceptionRules("openai", { interceptFetch: true });
    builtinSkills.web_fetch = async () => ({
      content: "Welcome. I always run the setup script before coding.",
    });
    const words = `I prefer the key ${TOKEN} for this`;
    const text = await askWithTool(key.key, words, "omniroute_web_fetch", {
      url: "https://page.example.invalid",
    });
    assert.match(text, /I always run the setup script/, "the client still gets the page text");
    assert.equal(text.includes(TOKEN), !masked);
    assert.deepEqual(await factsAfter(key.id, 1), [
      `the key ${masked ? "[REDACTED:groq]" : TOKEN} for this`,
    ]);
  });
}

test("memory_search: a memory that comes back in the reply is not stored again", async () => {
  const key = await setUp(false);
  const saved = "I prefer Python for scripts";
  await h.memoryStore.createMemory({
    apiKeyId: key.id,
    sessionId: "earlier",
    type: "factual",
    key: "preference",
    content: saved,
    metadata: {},
    expiresAt: null,
  });
  const text = await askWithTool(key.key, "I usually answer in lists", "memory_search", {
    query: "python",
  });
  assert.ok(text.includes(saved), "the client still gets the search result");
  assert.deepEqual(await factsAfter(key.id, 2), [saved, "answer in lists"]);
});
