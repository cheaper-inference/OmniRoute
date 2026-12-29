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
//     user input, does not collapse into one fingerprint;
//   - the leading system/developer items of a Responses `input` are part of the fingerprint;
//   - the xAI and Grok Build key leaves the tools out (a tool list that changes between turns keeps
//     the key); a caller without that option (GLM, ZCode) still counts them.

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
  providerSpecificData: Json = {},
  cachedSettings?: Json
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
    ...(cachedSettings ? { cachedSettings } : {}),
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

test("the fallback fingerprint reads the leading system and developer items of a Responses input", () => {
  const user = { role: "user", content: "hello" };
  const developer = (content: unknown) => ({ role: "developer", content });
  const a = stableSessionUuid("xai:c", { input: [developer("Agent A"), user] }, null);
  const b = stableSessionUuid("xai:c", { input: [developer("Agent B"), user] }, null);
  assert.match(String(a), UUID);
  assert.notEqual(a, b, "a different developer message is a different conversation");

  const parts = (text: string) => ({
    input: [{ role: "system", content: [{ type: "input_text", text }] }, user],
  });
  assert.notEqual(
    stableSessionUuid("xai:c", parts("Agent A"), null),
    stableSessionUuid("xai:c", parts("Agent B"), null),
    "a system item with content parts counts too"
  );

  const withInstructions = (text: string) => ({
    instructions: "Shared rules.",
    input: [developer(text), user],
  });
  assert.notEqual(
    stableSessionUuid("xai:c", withInstructions("Agent A"), null),
    stableSessionUuid("xai:c", withInstructions("Agent B"), null),
    "instructions do not hide the developer message that follows them"
  );

  // Guard: a developer item after the first user turn is not the system prompt.
  const laterTurn = {
    input: [
      developer("Agent A"),
      user,
      { role: "assistant", content: "hi" },
      developer("Answer briefly from now on."),
      { role: "user", content: "again" },
    ],
  };
  assert.equal(
    stableSessionUuid("xai:c", laterTurn, null),
    a,
    "a later developer item keeps the key"
  );
});

test("leaveToolsOut keeps one key across tool subsets; without it the tools still count", () => {
  const input = [{ role: "user", content: "same first message" }];
  const tool = (name: string) => ({ type: "function", name, parameters: { type: "object" } });
  const bodies = [
    { input, tools: [tool("alpha"), tool("beta")] },
    { input, tools: [tool("alpha")] },
    { input, tools: [tool("beta")] },
    { input },
  ];

  const leaveOut = bodies.map((body) =>
    stableSessionUuid("xai:c", body, null, { leaveToolsOut: true })
  );
  assert.match(String(leaveOut[0]), UUID);
  assert.equal(new Set(leaveOut).size, 1, "xAI and Grok Build: one key for every tool subset");

  // Guard: a caller without the option (GLM, ZCode) keeps the tools in its session id.
  const counted = bodies.map((body) => stableSessionUuid("xai:c", body, null));
  assert.equal(new Set(counted).size, bodies.length, "without the option each tool set differs");
});

const fnTool = (name: string, description: string) => ({
  type: "function",
  function: { name, description, parameters: { type: "object", properties: {} } },
});
const DISCLOSED_TOOLS = [
  fnTool("get_weather_forecast", "Get the weather forecast for a city"),
  fnTool("send_customer_invoice", "Send an invoice to a customer by email"),
];
const DISCLOSED_NAMES = new Set(["get_weather_forecast", "send_customer_invoice"]);
const sentToolNames = (body: Json): string[] =>
  ((body.tools as Json[] | undefined) ?? [])
    .map((tool) => String((tool.function as Json | undefined)?.name ?? tool.name))
    .filter((name) => DISCLOSED_NAMES.has(name));

for (const provider of ["xai", "grok-cli"] as const) {
  test(`${provider}: tool disclosure sending another tool on the next turn keeps the conversation key`, async (context) => {
    const settings = { toolDisclosure: { enabled: true, maxTools: 1 } };
    const system = { role: "system", content: "You are a careful assistant." };
    const first = { role: "user", content: "What is the weather forecast in Paris?" };
    const turnN = { max_tokens: 64, tools: DISCLOSED_TOOLS, messages: [system, first] };
    const turnN1 = {
      max_tokens: 64,
      tools: DISCLOSED_TOOLS,
      messages: [
        system,
        first,
        { role: "assistant", content: "Sunny." },
        { role: "user", content: "Now send the invoice to the customer." },
      ],
    };
    const a = await call(context, provider, turnN, {}, settings);
    const b = await call(context, provider, turnN1, {}, settings);
    // The scenario: each turn reaches xAI with a different single client tool.
    assert.deepEqual(sentToolNames(a.body), ["get_weather_forecast"]);
    assert.deepEqual(sentToolNames(b.body), ["send_customer_invoice"]);
    const id = a.headers.get("x-grok-conv-id");
    assert.match(String(id), UUID);
    assert.equal(b.headers.get("x-grok-conv-id"), id, "one conversation, one key");
    if (provider === "grok-cli") {
      assert.equal(b.body.prompt_cache_key, a.body.prompt_cache_key);
    }
  });
}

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
