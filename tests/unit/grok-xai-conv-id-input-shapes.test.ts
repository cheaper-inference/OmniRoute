import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import "../_setup/isolateDataDir.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import { handleChatCore } from "../../open-sse/handlers/chatCore.ts";
import { stableSessionUuid } from "../../open-sse/utils/stableSessionUuid.ts";

// One conversation key per conversation, for the xAI Responses target and for Grok Build:
//   - a client session id in `metadata.session_id` survives the Chat to Responses conversion;
//   - a Responses body with a plain string `input`, or with only `instructions` and different
//     user input, does not collapse into one fingerprint.

type Json = Record<string, unknown>;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

const reply = (model: string) => ({
  id: "resp_fixture",
  object: "response",
  status: "completed",
  model,
  output: [
    {
      type: "message",
      id: "msg_fixture",
      role: "assistant",
      status: "completed",
      content: [{ type: "output_text", text: "ok", annotations: [] }],
    },
  ],
  usage: { input_tokens: 4, output_tokens: 1, total_tokens: 5 },
});

async function call(
  context: TestContext,
  provider: "xai" | "grok-cli",
  body: Json,
  providerSpecificData: Json = {}
): Promise<{ url: string; headers: Headers; body: Json }> {
  const model = "grok-4.6";
  const seen: Array<{ url: string; headers: Headers; body: Json }> = [];
  context.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit = {}) => {
    seen.push({
      url: String(_url),
      headers: new Headers(init.headers),
      body: JSON.parse(String(init.body)) as Json,
    });
    return Response.json(reply(model));
  });
  await handleChatCore({
    body: structuredClone({ model, stream: false, ...body }),
    credentials:
      provider === "xai"
        ? { apiKey: "fixture-xai-key", connectionId: "conn-shape", providerSpecificData }
        : { accessToken: "fixture-grok-token", connectionId: "conn-shape", providerSpecificData },
    modelInfo: { provider, model, extendedContext: false },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      headers: new Headers({ "content-type": "application/json" }),
      body: structuredClone({ model, stream: false, ...body }),
    },
    log: { debug() {}, info() {}, warn() {}, error() {} },
  } as Parameters<typeof handleChatCore>[0]);
  context.mock.restoreAll();
  assert.equal(seen.length, 1);
  return seen[0];
}

test.after(async () => {
  await waitForCallLogSaves(2_000);
  resetDbInstance();
});

const chat = (text: string, metadata?: Json): Json => ({
  max_tokens: 64,
  messages: [
    { role: "system", content: "You are a careful assistant." },
    { role: "user", content: text },
  ],
  ...(metadata ? { metadata } : {}),
});

for (const provider of ["xai", "grok-cli"] as const) {
  test(`${provider}: a chat request's metadata.session_id joins two different conversations into one key`, async (context) => {
    const metadata = { session_id: "sess_from_metadata_1" };
    const first = await call(context, provider, chat("Summarise the release notes.", metadata));
    const second = await call(context, provider, chat("Write a haiku.", metadata));
    const id = first.headers.get("x-grok-conv-id");
    assert.match(String(id), UUID);
    assert.equal(second.headers.get("x-grok-conv-id"), id, "same session, one key");
    assert.ok(!String(id).includes("sess_from_metadata_1"), "the client's id is not forwarded");
  });
}

test("the fallback fingerprint reads a native string input", () => {
  const first = stableSessionUuid("xai:c", { input: "Summarise the release notes." }, null);
  const second = stableSessionUuid("xai:c", { input: "Write a haiku." }, null);
  assert.match(String(first), UUID);
  assert.match(String(second), UUID);
  assert.notEqual(first, second, "two string inputs are two conversations");
  assert.equal(
    stableSessionUuid("xai:c", { input: "Summarise the release notes." }, null),
    first,
    "the same string input is one conversation"
  );
});

test("the fallback fingerprint reads the Responses instructions", () => {
  const input = [{ role: "user", content: "same first message" }];
  const a = stableSessionUuid("xai:c", { instructions: "You are agent A.", input }, null);
  const b = stableSessionUuid("xai:c", { instructions: "You are agent B.", input }, null);
  assert.match(String(a), UUID);
  assert.notEqual(a, b, "different instructions are different conversations");
});

test("a body with neither messages, input nor instructions has no identity", () => {
  assert.equal(stableSessionUuid("xai:c", { model: "grok-4.6" }, null), null);
});

test("xai: a connection that opts into prompt caching gets a prompt_cache_key on a Responses target too", async (context) => {
  const providerSpecificData = { cache: { supportsPromptCaching: true } };
  const first = await call(
    context,
    "xai",
    chat("Summarise the release notes."),
    providerSpecificData
  );
  assert.ok(
    first.url.endsWith("/v1/responses"),
    `expected the Responses endpoint, got ${first.url}`
  );
  assert.match(String(first.body.prompt_cache_key), /^omni-[0-9a-f]{32}$/);
  const second = await call(
    context,
    "xai",
    {
      max_tokens: 64,
      messages: [
        { role: "system", content: "You are a careful assistant." },
        { role: "user", content: "Summarise the release notes." },
        { role: "assistant", content: "Here is the summary." },
        { role: "user", content: "Shorter, please." },
      ],
    },
    providerSpecificData
  );
  assert.equal(second.body.prompt_cache_key, first.body.prompt_cache_key);
});

test("xai: a default connection injects no prompt_cache_key on a Responses target", async (context) => {
  const out = await call(context, "xai", chat("Summarise the release notes."));
  assert.equal(out.body.prompt_cache_key, undefined);
});

test("xai: a prompt_cache_key the client sent is kept on a Responses target", async (context) => {
  const providerSpecificData = { cache: { supportsPromptCaching: true } };
  const out = await call(
    context,
    "xai",
    { ...chat("Summarise the release notes."), prompt_cache_key: "client-key" },
    providerSpecificData
  );
  assert.equal(out.body.prompt_cache_key, "client-key");
});
