import assert from "node:assert/strict";
import crypto from "node:crypto";
import test, { type TestContext } from "node:test";
import "../_setup/isolateDataDir.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import { handleChatCore } from "../../open-sse/handlers/chatCore.ts";
import { analyzePrefix } from "../../src/lib/promptCache/prefixAnalyzer.ts";
import { resolvePromptCacheAffinityKey } from "../../open-sse/services/combo/promptCacheAffinity.ts";

// AI SDK reasoning models and Codex-style chat clients send the system prompt as a leading
// `developer` message. OpenAI and Azure keep that role, so the prefix analyzer must count it
// as the prompt prefix: call N and call N+1 (N plus one more turn) must carry the same key.

type Json = Record<string, unknown>;
type Seen = { body: Json };
const OMNI_KEY = /^omni-[0-9a-f]{32}$/;
// The key the analyzer derives from empty text: what a developer-led body got before the fix.
const EMPTY_PREFIX_KEY = `omni-${crypto.createHash("sha256").update("").digest("hex").slice(0, 32)}`;

const DEV = { role: "developer", content: "You are a careful coding assistant." };
const FIRST = { role: "user", content: "Summarise the release notes." };
const turnN = (lead: Json = DEV): Json[] => [lead, FIRST];
const turnN1 = (lead: Json = DEV): Json[] => [
  ...turnN(lead),
  { role: "assistant", content: "Here is the summary." },
  { role: "user", content: "Shorter, please." },
];

const reply = {
  id: "chatcmpl_fixture",
  object: "chat.completion",
  model: "gpt-4.1",
  choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
  usage: { prompt_tokens: 4, completion_tokens: 1, total_tokens: 5 },
};

async function openaiCall(context: TestContext, messages: Json[]) {
  const seen: Seen[] = [];
  context.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit = {}) => {
    seen.push({ body: JSON.parse(String(init.body)) as Json });
    return Response.json(reply);
  });
  const body = { model: "gpt-4.1", stream: false, max_tokens: 64, messages };
  await handleChatCore({
    body: structuredClone(body),
    credentials: { apiKey: "fixture-key", providerSpecificData: {} },
    modelInfo: { provider: "openai", model: "gpt-4.1", extendedContext: false },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      headers: new Headers({ "content-type": "application/json" }),
      body: structuredClone(body),
    },
    log: { debug() {}, info() {}, warn() {}, error() {} },
  } as Parameters<typeof handleChatCore>[0]);
  context.mock.restoreAll();
  assert.equal(seen.length, 1);
  return seen[0].body;
}

test.after(async () => {
  await waitForCallLogSaves(2_000);
  resetDbInstance();
});

test("openai chat led by a developer message: call N and call N+1 carry the same prompt_cache_key", async (context) => {
  const first = await openaiCall(context, turnN());
  const second = await openaiCall(context, turnN1());
  assert.equal((first.messages as Json[])[0].role, "developer");
  assert.match(String(first.prompt_cache_key), OMNI_KEY);
  assert.notEqual(first.prompt_cache_key, EMPTY_PREFIX_KEY);
  assert.equal(second.prompt_cache_key, first.prompt_cache_key);
});

test("a different developer prompt gets a different key", async (context) => {
  const a = await openaiCall(context, turnN());
  const b = await openaiCall(context, turnN({ role: "developer", content: "Answer in French." }));
  assert.match(String(b.prompt_cache_key), OMNI_KEY);
  assert.notEqual(b.prompt_cache_key, a.prompt_cache_key);
});

test("analyzePrefix counts a leading developer message as the prefix", () => {
  const analysis = analyzePrefix(turnN1());
  assert.equal(analysis.prefixEndIdx, 0);
  assert.equal(analysis.prefixType, "system_only");
});

test("combo cache affinity: call N and call N+1 of a developer-led chat resolve the same key", () => {
  const first = resolvePromptCacheAffinityKey({ messages: turnN() });
  const second = resolvePromptCacheAffinityKey({ messages: turnN1() });
  assert.ok(first, "a developer-led chat must resolve an affinity key");
  assert.equal(first.source, "prefix");
  assert.equal(second?.key, first.key);
});
