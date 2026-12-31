import assert from "node:assert/strict";
import test, { afterEach, beforeEach, type TestContext } from "node:test";
import "../_setup/isolateDataDir.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import { handleChatCore } from "../../open-sse/handlers/chatCore.ts";
import { openAIToBedrockConverse } from "../../open-sse/executors/bedrock.ts";
import { translateRequest } from "../../open-sse/translator/index.ts";
import "../../open-sse/translator/bootstrap.ts";
import { FEATURE_FLAG_DEFINITIONS } from "../../src/shared/constants/featureFlagDefinitions.ts";

// Bedrock Converse, OpenRouter anthropic/* and Xiaomi MiMo cache only up to explicit
// cache_control markers, and OmniRoute added none unless the client sent them and was Claude
// Code. With OPENAI_FORMAT_EXPLICIT_CACHE_MARKERS_ENABLED it adds the same breakpoints the
// Claude path adds (system tail, second-to-last user turn, last assistant turn) to a body that
// carries none. DashScope (alibaba, alibaba-cn, qwen-cloud) is covered by its own flag.

const FLAG = "OPENAI_FORMAT_EXPLICIT_CACHE_MARKERS_ENABLED";
const RESOLVER_KEY = Symbol.for("omniroute.featureFlagResolver");
const globalStore = globalThis as Record<symbol, unknown>;
const EPHEMERAL = { type: "ephemeral" };

let savedEnv: string | undefined;
let savedResolver: unknown;
beforeEach(() => {
  savedEnv = process.env[FLAG];
  savedResolver = globalStore[RESOLVER_KEY];
  // Read the flag from the environment only, never from a DB override another suite left.
  delete globalStore[RESOLVER_KEY];
  delete process.env[FLAG];
});
afterEach(() => {
  if (savedEnv === undefined) delete process.env[FLAG];
  else process.env[FLAG] = savedEnv;
  if (savedResolver === undefined) delete globalStore[RESOLVER_KEY];
  else globalStore[RESOLVER_KEY] = savedResolver;
});
test.after(async () => {
  await waitForCallLogSaves(2_000);
  resetDbInstance();
});

type Json = Record<string, unknown>;
type Part = Json & { cache_control?: unknown };
type Msg = { role: string; content?: string | Part[] | null; tool_calls?: unknown };

const text = (t: string): Part => ({ type: "text", text: t });
const SYSTEM: Msg = { role: "system", content: "You are a careful coding assistant." };
const turnN = (): Msg[] => [
  SYSTEM,
  { role: "user", content: "u1" },
  { role: "assistant", content: "a1" },
  { role: "user", content: "u2" },
];
const turnN1 = (): Msg[] => [
  ...turnN(),
  { role: "assistant", content: "a2" },
  { role: "user", content: "u3" },
];

const parts = (m: Msg): Part[] => (Array.isArray(m.content) ? m.content : []);
const marked = (messages: Msg[]): number[] =>
  messages.flatMap((m, i) => (parts(m).some((p) => p.cache_control) ? [i] : []));
const countMarkers = (node: unknown): number =>
  (JSON.stringify(node).match(/"cache_control"/g) ?? []).length;
// Role and text only (the translator adds unrelated fields such as reasoning_content to assistant
// turns); a string turn and a one-part turn with the same text are the same text.
const flat = (messages: Msg[]) =>
  JSON.stringify(
    messages.map((m) => [
      m.role,
      typeof m.content === "string"
        ? m.content
        : m.content == null
          ? null
          : parts(m)
              .map((p) => p.text)
              .join(""),
    ])
  );

function translate(provider: string, model: string, messages: Msg[], extra: Json = {}) {
  return translateRequest(
    "openai",
    "openai",
    model,
    { model, messages: structuredClone(messages), ...extra },
    false,
    extra.credentials ?? null,
    provider,
    null,
    {}
  ) as { messages: Msg[]; tools?: unknown[] };
}

const OPENROUTER = ["openrouter", "anthropic/claude-sonnet-4-6"] as const;
const MIMO = ["xiaomi-mimo", "mimo-v2-flash"] as const;

test("the flag is registered and off by default", () => {
  const def = FEATURE_FLAG_DEFINITIONS.find((f) => f.key === FLAG);
  assert.ok(def, `${FLAG} must be a registered feature flag`);
  assert.equal(def.defaultValue, "false");
});

test("flag off: openrouter anthropic/* and xiaomi-mimo bodies carry no marker", () => {
  for (const [provider, model] of [OPENROUTER, MIMO]) {
    const out = translate(provider, model, turnN1());
    assert.equal(countMarkers(out), 0, provider);
    assert.equal(flat(out.messages), flat(turnN1()), provider);
  }
});

test("flag on: system tail, second-to-last user and last assistant carry a marker", () => {
  process.env[FLAG] = "true";
  for (const [provider, model] of [OPENROUTER, MIMO]) {
    const out = translate(provider, model, turnN1());
    // [system, u1, a1, u2, a2, u3] -> system, u2 (second-to-last user), a2 (last assistant)
    assert.deepEqual(marked(out.messages), [0, 3, 4], provider);
    for (const i of [0, 3, 4]) assert.deepEqual(parts(out.messages[i])[0].cache_control, EPHEMERAL);
    assert.equal(flat(out.messages), flat(turnN1()), `${provider}: text is unchanged`);
  }
});

test("flag on: the caller's body is not mutated", () => {
  process.env[FLAG] = "true";
  const body = { model: OPENROUTER[1], messages: turnN1() };
  const before = structuredClone(body);
  translateRequest("openai", "openai", OPENROUTER[1], body, false, null, OPENROUTER[0], null, {});
  assert.deepEqual(body, before);
});

test("flag on: only the explicit-marker targets are touched", () => {
  process.env[FLAG] = "true";
  const untouched: Array<[string, string]> = [
    ["openrouter", "openai/gpt-4o"], // OpenRouter: only anthropic/* documents markers
    ["openai", "gpt-4.1"], // automatic prefix caching, rejects markers
    ["mistral", "mistral-small-latest"],
    ["groq", "llama-3.3-70b"],
    // DashScope breakpoints belong to DASHSCOPE_REQUEST_EXTRAS_ENABLED, not to this flag.
    ["alibaba", "qwen3-max"],
    ["alibaba-cn", "qwen3-max"],
    ["qwen-cloud", "qwen3-max"],
  ];
  for (const [provider, model] of untouched) {
    assert.equal(countMarkers(translate(provider, model, turnN1())), 0, `${provider}/${model}`);
  }
});

test("flag on: a body that carries a client marker gets nothing added", () => {
  process.env[FLAG] = "true";
  const messages = turnN1();
  messages[1] = {
    role: "user",
    content: [{ ...text("u1"), cache_control: { type: "ephemeral" } }],
  };
  const call = (preserveCacheControl: boolean) =>
    translateRequest(
      "openai",
      "openai",
      OPENROUTER[1],
      { model: OPENROUTER[1], messages: structuredClone(messages) },
      false,
      null,
      OPENROUTER[0],
      null,
      { preserveCacheControl }
    ) as { messages: Msg[] };
  // Preserved (Claude Code, or alwaysPreserveClientCache): the client's one marker, no more.
  const preserved = call(true);
  assert.deepEqual(marked(preserved.messages), [1]);
  assert.equal(countMarkers(preserved), 1);
  // Not preserved: the marker is stripped as before and OmniRoute adds none of its own, because
  // the client manages its markers.
  assert.equal(countMarkers(call(false)), 0);
});

test("flag on: connection opt-outs win", () => {
  process.env[FLAG] = "true";
  for (const cache of [{ supportsPromptCaching: false }, { cacheControlPassthrough: "strip" }]) {
    const out = translate(OPENROUTER[0], OPENROUTER[1], turnN1(), {
      credentials: { providerSpecificData: { cache } },
    });
    assert.equal(countMarkers(out), 0, JSON.stringify(cache));
  }
});

test("flag on: a string turn becomes one text part; a turn with no text is skipped", () => {
  process.env[FLAG] = "true";
  const messages: Msg[] = [
    SYSTEM,
    { role: "user", content: "u1" },
    { role: "assistant", content: "a1" },
    { role: "user", content: "u2" },
    // the newest assistant turn is a tool call with no text: the marker falls back to a1
    {
      role: "assistant",
      content: null,
      tool_calls: [{ id: "c1", type: "function", function: { name: "f", arguments: "{}" } }],
    },
    { role: "tool", content: "result" },
  ];
  const out = translate(OPENROUTER[0], OPENROUTER[1], messages);
  assert.deepEqual(marked(out.messages), [0, 1, 2]);
  assert.deepEqual(parts(out.messages[1]), [{ ...text("u1"), cache_control: EPHEMERAL }]);
  assert.equal(out.messages[4].content ?? null, null);
});

test("flag on, bedrock Converse: call N and call N+1 share the system block and the turn prefix", () => {
  process.env[FLAG] = "true";
  for (const model of ["anthropic.claude-sonnet-4-5", "amazon.nova-pro-v1:0"]) {
    const call = (messages: Msg[]) =>
      openAIToBedrockConverse(model, translate("bedrock", model, messages)) as unknown as {
        system: Json[];
        messages: Array<{ role: string; content: Json[] }>;
      };
    const first = call(turnN());
    const second = call(turnN1());
    const points = (c: typeof first) =>
      JSON.stringify([c.system, c.messages]).match(/"cachePoint"/g)?.length ?? 0;
    assert.equal(points(first), 3, model);
    assert.equal(points(second), 3, model);
    assert.deepEqual(first.system, [{ text: SYSTEM.content }, { cachePoint: { type: "default" } }]);
    assert.deepEqual(second.system, first.system, `${model}: system block is byte-identical`);
    // The text up to the end of call N's prompt is unchanged in call N+1.
    const bare = (c: typeof first) => c.messages.map((m) => m.content.filter((b) => !b.cachePoint));
    assert.deepEqual(bare(second).slice(0, bare(first).length), bare(first), model);
  }
});

test("flag off, bedrock Converse: no cache point is added", () => {
  const model = "anthropic.claude-sonnet-4-5";
  const out = openAIToBedrockConverse(model, translate("bedrock", model, turnN1()));
  assert.equal(JSON.stringify(out).includes("cachePoint"), false);
});

async function chat(context: TestContext, provider: string, model: string, messages: Msg[]) {
  const seen: Json[] = [];
  context.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit = {}) => {
    seen.push(JSON.parse(String(init.body)) as Json);
    return Response.json({
      id: "chatcmpl_fixture",
      object: "chat.completion",
      model,
      choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
      usage: { prompt_tokens: 4, completion_tokens: 1, total_tokens: 5 },
    });
  });
  const body = { model, stream: false, max_tokens: 64, messages };
  await handleChatCore({
    body: structuredClone(body),
    credentials: { apiKey: "fixture-key", providerSpecificData: {} },
    modelInfo: { provider, model, extendedContext: false },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      headers: new Headers({ "content-type": "application/json" }),
      body: structuredClone(body),
    },
    log: { debug() {}, info() {}, warn() {}, error() {} },
  } as Parameters<typeof handleChatCore>[0]);
  context.mock.restoreAll();
  assert.equal(seen.length, 1, `${provider}: one upstream call`);
  return seen[0] as { messages: Msg[] };
}

for (const [provider, model] of [OPENROUTER, MIMO]) {
  test(`flag on, ${provider}: call N and call N+1 reach the upstream with a stable marked prefix`, async (context) => {
    process.env[FLAG] = "true";
    const first = await chat(context, provider, model, turnN());
    const second = await chat(context, provider, model, turnN1());
    // call N: system, u1, a1 marked; call N+1: system, u2, a2 marked
    assert.deepEqual(marked(first.messages), [0, 1, 2]);
    assert.deepEqual(marked(second.messages), [0, 3, 4]);
    // The system message is byte-identical, marker included, so its cache entry is read.
    assert.equal(JSON.stringify(second.messages[0]), JSON.stringify(first.messages[0]));
    // Everything call N sent is still the start of call N+1, apart from where the markers sit.
    assert.equal(flat(second.messages.slice(0, 4)), flat(first.messages));
  });

  test(`flag off, ${provider}: call N and call N+1 reach the upstream without markers`, async (context) => {
    const first = await chat(context, provider, model, turnN());
    const second = await chat(context, provider, model, turnN1());
    assert.equal(countMarkers(first), 0);
    assert.equal(countMarkers(second), 0);
  });
}
