/**
 * #23853: the ChatGPT provider kept the system prompt in top-level `instructions`, which GPT-6.2
 * does not cache on the OpenAI Responses API (#20846). It must travel in `input` as a developer
 * message, after the packaged client tools, without changing the derived `prompt_cache_key`.
 *
 * The first group goes through handleChatCore with a mocked upstream; the second pins the executor.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

type Json = Record<string, unknown>;
type Item = Json & { type?: string; role?: string; content?: { text?: string }[] };
type Sent = { headers: Headers; body: Json & { input: Item[] } };

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "chatgpt-system-prompt-23853-"));
const originalDataDir = process.env.DATA_DIR;
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { ChatGptExecutor } = await import("../../open-sse/executors/chatgpt.ts");
const { deriveCodexConversationCacheKey } =
  await import("../../open-sse/executors/codex/promptCacheKey.ts");
const { CHATGPT_PLAN_SCOPE } = await import("../../open-sse/config/chatgpt.ts");
const { setPayloadRulesConfig, resetPayloadRulesConfigForTests } =
  await import("../../open-sse/services/payloadRules.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { setSystemPromptConfig } = await import("../../open-sse/services/systemPrompt.ts");

test.after(async () => {
  assert.ok(await waitForCallLogSaves(5_000), "call-log writes must finish before DB cleanup");
  resetPayloadRulesConfigForTests();
  core.resetDbInstance();
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
  fs.rmSync(dataDir, { recursive: true, force: true });
});

const MODEL = "gpt-6.3-astra";
const SYSTEM = "You are a coding agent.\n\nFollow the project rules.";
const RULE = "Operator rule: answer in French.";
const CREDENTIALS = {
  accessToken: "test-access",
  connectionId: "conn-23853",
  expiresAt: new Date(Date.now() + 3600_000).toISOString(),
  providerSpecificData: { scopes: [CHATGPT_PLAN_SCOPE] },
};
const noop = { debug() {}, info() {}, warn() {}, error() {} };
const completed = {
  type: "response.completed",
  response: {
    id: "resp_1",
    object: "response",
    status: "completed",
    model: MODEL,
    output: [
      {
        id: "msg_1",
        type: "message",
        role: "assistant",
        content: [{ type: "output_text", text: "ok", annotations: [] }],
      },
    ],
    usage: { input_tokens: 4, output_tokens: 2, total_tokens: 6 },
  },
};

/** Sends one client request through handleChatCore; returns what the upstream received. */
async function send(endpoint: string, body: Json): Promise<Sent> {
  const originalFetch = globalThis.fetch;
  const seen: Sent[] = [];
  globalThis.fetch = (async (url: unknown, init: RequestInit = {}) => {
    assert.equal(String(url), "https://api.openai.com/v1/responses");
    seen.push({ headers: new Headers(init.headers), body: JSON.parse(String(init.body)) });
    return new Response(`event: response.completed\ndata: ${JSON.stringify(completed)}\n\n`, {
      headers: { "content-type": "text/event-stream" },
    });
  }) as typeof globalThis.fetch;
  try {
    await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider: "chatgpt", model: MODEL, extendedContext: false },
      credentials: structuredClone(CREDENTIALS),
      log: noop,
      clientRawRequest: {
        endpoint,
        body: structuredClone(body),
        headers: new Headers({ accept: "application/json" }),
      },
      userAgent: "unit-test",
      isCombo: false,
      reasoningTransportFallback: "drop",
    } as unknown as Parameters<typeof handleChatCore>[0]);
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.equal(seen.length, 1, "exactly one upstream request");
  return seen[0];
}

const claudeTool = (name: string) => ({
  name,
  description: `Runs ${name}.`,
  input_schema: { type: "object", properties: { path: { type: "string" } } },
});
const TOOLS = [claudeTool("Read"), claudeTool("Edit")];
const TURN_1 = [{ role: "user", content: [{ type: "text", text: "Fix the failing test." }] }];
const TURN_2 = [
  ...TURN_1,
  {
    role: "assistant",
    content: [{ type: "tool_use", id: "toolu_1", name: "Read", input: { path: "a.ts" } }],
  },
  {
    role: "user",
    content: [{ type: "tool_result", tool_use_id: "toolu_1", content: "file body" }],
  },
];
const TURN_3 = [
  ...TURN_2,
  { role: "assistant", content: [{ type: "text", text: "Fixed." }] },
  { role: "user", content: [{ type: "text", text: "Now run the suite." }] },
];
const claude = (messages: unknown[], extra: Json = {}): Json => ({
  model: MODEL,
  max_tokens: 1024,
  stream: false,
  // Claude Code rotates this line on every request.
  system: [
    { type: "text", text: `x-anthropic-billing-header: cch=${messages.length}aaaa;` },
    { type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } },
  ],
  messages,
  tools: TOOLS,
  ...extra,
});
const developerTexts = (body: Sent["body"]) =>
  body.input
    .filter((item) => item.role === "developer" && item.type !== "additional_tools")
    .map((item) => item.content?.[0]?.text);

test("#23853 a Messages client gets its system prompt in input, after the tools, with a stable prefix", async () => {
  const turns: Sent[] = [];
  for (const messages of [TURN_1, TURN_2, TURN_3]) {
    turns.push(await send("/v1/messages", claude(messages)));
  }
  for (const { body, headers } of turns) {
    assert.equal("instructions" in body, false, "GPT-6.2 does not cache top-level instructions");
    assert.equal(body.input[0].type, "additional_tools");
    assert.equal(body.input[1].role, "developer");
    assert.deepEqual(developerTexts(body), [SYSTEM]);
    assert.ok(body.prompt_cache_key);
    assert.equal(body.prompt_cache_key, turns[0].body.prompt_cache_key);
    assert.equal(headers.get("session_id"), body.prompt_cache_key);
  }
  for (const [earlier, later] of [
    [turns[0], turns[1]],
    [turns[1], turns[2]],
  ]) {
    assert.deepEqual(later.body.input.slice(0, earlier.body.input.length), earlier.body.input);
  }
});

test("#23853 the key follows the system prompt and the first question, not the tool list", async () => {
  const key = async (messages: unknown[], extra: Json = {}) =>
    (await send("/v1/messages", claude(messages, extra))).body.prompt_cache_key;
  const base = await key(TURN_1);
  assert.equal(await key(TURN_2, { tools: [...TOOLS, claudeTool("Bash")] }), base);
  assert.notEqual(await key([{ role: "user", content: "Write the changelog." }]), base);
  assert.notEqual(await key(TURN_1, { system: "You are a reviewer." }), base);
});

const forModel = (params: unknown) => [{ models: [{ name: MODEL }], params }];

test("#23853 payload rules written for instructions still act on the system prompt", async () => {
  const cases: [string, Json, (string | undefined)[]][] = [
    ["override", { override: forModel({ instructions: RULE }) }, [RULE]],
    ["default", { default: forModel({ instructions: RULE }) }, [SYSTEM]],
    ["filter", { filter: forModel(["instructions"]) }, []],
  ];
  for (const [name, rules, expected] of cases) {
    setPayloadRulesConfig(rules);
    try {
      const { body } = await send("/v1/messages", claude(TURN_1));
      assert.equal("instructions" in body, false, name);
      assert.deepEqual(developerTexts(body), expected, name);
    } finally {
      resetPayloadRulesConfigForTests();
    }
  }
});

test("#23853 an enabled global system prompt wraps the developer message", async () => {
  setSystemPromptConfig({ enabled: true, prefixPrompt: "PREFIX", suffixPrompt: "SUFFIX" });
  try {
    const { body } = await send("/v1/messages", claude(TURN_1));
    assert.equal("instructions" in body, false);
    assert.equal(body.input[0].type, "additional_tools");
    assert.deepEqual(developerTexts(body), [`PREFIX\n\n${SYSTEM}\n\nSUFFIX`]);
  } finally {
    setSystemPromptConfig({ enabled: false, prefixPrompt: "", suffixPrompt: "" });
  }
});

test("#23853 a native Responses client gets its instructions moved the same way", async () => {
  const { body } = await send("/v1/responses", {
    model: MODEL,
    stream: false,
    instructions: SYSTEM,
    input: [{ type: "message", role: "user", content: [{ type: "input_text", text: "hi" }] }],
  });
  assert.equal("instructions" in body, false);
  assert.deepEqual(
    body.input.map((item) => item.role),
    ["developer", "user"]
  );
  assert.deepEqual(developerTexts(body), [SYSTEM]);
});

const transform = (body: Json) =>
  new ChatGptExecutor().transformRequest(MODEL, body, true, CREDENTIALS) as Sent["body"];
const user = { role: "user", content: "hi" };

test("#23853 a client's own developer message stays in input and in the cache key", () => {
  const own = (text: string) => ({ role: "developer", content: [{ type: "input_text", text }] });
  const tools = { type: "additional_tools", role: "developer", tools: [] };
  const a = transform({ instructions: SYSTEM, input: [tools, own("Project A"), user] });
  const b = transform({ instructions: SYSTEM, input: [tools, own("Project B"), user] });
  assert.equal(a.input[0].type, "additional_tools");
  assert.deepEqual(developerTexts(a), [SYSTEM, "Project A"]);
  assert.equal(a.input[3].role, "user");
  // Same key as before the move: it is derived from the instructions-shaped request.
  assert.equal(
    a.prompt_cache_key,
    deriveCodexConversationCacheKey(
      { model: MODEL, instructions: SYSTEM, input: [own("Project A"), user] },
      CREDENTIALS
    )
  );
  assert.notEqual(a.prompt_cache_key, b.prompt_cache_key);
});

test("#23853 requests without a text system prompt gain no developer message", () => {
  for (const instructions of [undefined, "", "  "]) {
    const body = transform({ instructions, input: [user] });
    assert.deepEqual(body.input, [user]);
    assert.equal(body.instructions, undefined);
  }
  const listed = [{ role: "developer", content: "as a list" }];
  assert.deepEqual(transform({ instructions: listed, input: [user] }).instructions, listed);
});

test("#23853 the transform leaves the caller's body untouched", () => {
  const source = { instructions: SYSTEM, input: [user], previous_response_id: "resp_0" };
  const before = structuredClone(source);
  const body = transform(source);
  assert.deepEqual(source, before);
  assert.deepEqual(developerTexts(body), [SYSTEM], "the provider drops previous_response_id");
});
