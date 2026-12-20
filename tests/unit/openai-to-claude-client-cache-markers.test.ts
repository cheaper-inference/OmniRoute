import assert from "node:assert/strict";
import test from "node:test";
import "../_setup/isolateDataDir.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { updateSettings } from "../../src/lib/db/settings.ts";
import { invalidateCacheControlSettingsCache } from "../../src/lib/cacheControlSettings.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import { handleChatCore } from "../../open-sse/handlers/chatCore.ts";
import { openaiToClaudeRequest } from "../../open-sse/translator/request/openai-to-claude.ts";

// With alwaysPreserveClientCache = "always", an OpenAI-format client that marks cache breakpoints
// (system text, last tool, user and assistant text parts) must reach a Claude target with those
// markers on the same blocks. OmniRoute used to drop the part markers and add its own.

type Json = Record<string, unknown>;
const ephemeral = { type: "ephemeral" };
const mark = { cache_control: ephemeral };
const schema = { type: "object", properties: { q: { type: "string" } } };
const fn = (name: string) => ({
  type: "function",
  function: { name, description: name, parameters: schema },
});

const tools = () => [fn("lookup"), { ...fn("read_file"), ...mark }];

// Call N: markers on the system part, the last tool and the last user part.
const callN = (): Json[] => [
  { role: "system", content: [{ type: "text", text: "Stable rules.", ...mark }] },
  { role: "user", content: [{ type: "text", text: "first question" }] },
  { role: "assistant", content: [{ type: "text", text: "first answer" }] },
  { role: "user", content: [{ type: "text", text: "second question", ...mark }] },
];
// Call N+1: call N plus one assistant turn and one user turn; the client moves its tail marker.
const callN1 = (): Json[] => {
  const messages = structuredClone(callN());
  const last = (messages[3].content as Json[])[0];
  delete last.cache_control;
  return [
    ...messages,
    { role: "assistant", content: [{ type: "text", text: "second answer" }] },
    { role: "user", content: [{ type: "text", text: "third question", ...mark }] },
  ];
};

const reply = {
  id: "msg_fixture",
  type: "message",
  model: "claude-sonnet-4-6",
  role: "assistant",
  content: [{ type: "text", text: "ok" }],
  stop_reason: "end_turn",
  usage: { input_tokens: 4, output_tokens: 1 },
};

async function upstreamBody(
  context: import("node:test").TestContext,
  mode: "auto" | "always" | "never",
  messages: Json[],
  toolDefs: Json[] = tools(),
  userAgent = "pi-coding-agent/1.8.0"
): Promise<Json> {
  await updateSettings({ alwaysPreserveClientCache: mode });
  invalidateCacheControlSettingsCache();
  const calls: Json[] = [];
  context.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit = {}) => {
    calls.push(JSON.parse(String(init.body)));
    return Response.json(reply);
  });
  const body = {
    model: "claude-sonnet-4-6",
    stream: false,
    max_tokens: 64,
    messages,
    tools: toolDefs,
  };
  const result = await handleChatCore({
    body: structuredClone(body),
    credentials: { apiKey: "fixture-key", providerSpecificData: {} },
    modelInfo: { provider: "anthropic", model: "claude-sonnet-4-6", extendedContext: false },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      headers: new Headers({ "content-type": "application/json" }),
      body: structuredClone(body),
    },
    userAgent,
    log: { debug() {}, info() {}, warn() {}, error() {} },
  } as Parameters<typeof handleChatCore>[0]);
  context.mock.restoreAll();
  assert.equal(result.success, true);
  assert.equal(calls.length, 1);
  return calls[0];
}

const blocks = (body: Json, index: number) =>
  ((body.messages as Json[])[index].content as Json[]).map((block) => block.cache_control);
const markerPositions = (body: Json) => {
  const out: string[] = [];
  (body.system as Json[] | undefined)?.forEach(
    (b, i) => b.cache_control && out.push(`system.${i}`)
  );
  (body.tools as Json[] | undefined)?.forEach((b, i) => b.cache_control && out.push(`tools.${i}`));
  (body.messages as Json[]).forEach((m, i) =>
    (m.content as Json[]).forEach((b, j) => b.cache_control && out.push(`messages.${i}.${j}`))
  );
  return out;
};

test.after(async () => {
  await waitForCallLogSaves(2_000);
  resetDbInstance();
});

test("always: the client's markers reach the Claude upstream on the blocks they were set on", async (context) => {
  const sent = await upstreamBody(context, "always", callN());
  assert.deepEqual(sent.system, [
    { type: "text", text: "Stable rules.", cache_control: ephemeral },
  ]);
  // The client's three markers and nothing else: OmniRoute adds none of its own.
  assert.deepEqual(markerPositions(sent), ["system.0", "tools.1", "messages.2.0"]);
  assert.deepEqual(blocks(sent, 2), [ephemeral]);
});

test("always: a request without client markers keeps the markers OmniRoute derives", async (context) => {
  const plain = callN().map((m) =>
    JSON.parse(JSON.stringify(m).replace(/,"cache_control":\{"type":"ephemeral"\}/g, ""))
  );
  const sent = await upstreamBody(context, "always", plain, [fn("lookup"), fn("read_file")]);
  assert.ok(markerPositions(sent).length > 0, "OmniRoute still anchors the cache");
});

test("auto and never: client part markers are still re-derived (unchanged)", async (context) => {
  for (const mode of ["auto", "never"] as const) {
    const sent = await upstreamBody(context, mode, callN());
    // OmniRoute joins the system text into one block and marks the tail itself.
    assert.equal((sent.system as Json[]).length, 1, mode);
    assert.ok(!markerPositions(sent).includes("messages.2.0"), mode);
  }
});

test("two calls: call N+1 keeps tools, system and the cached prefix of call N, markers on the client's blocks", async (context) => {
  const first = await upstreamBody(context, "always", callN());
  const second = await upstreamBody(context, "always", callN1());
  assert.equal(JSON.stringify(second.tools), JSON.stringify(first.tools));
  assert.equal(JSON.stringify(second.system), JSON.stringify(first.system));
  // Everything call N sent is the prefix of call N+1 once the moving tail marker is ignored.
  const bare = (value: unknown) =>
    JSON.stringify(value, (key, v) => (key === "cache_control" ? undefined : v));
  assert.equal(
    bare((second.messages as Json[]).slice(0, (first.messages as Json[]).length)),
    bare(first.messages)
  );
  assert.deepEqual(markerPositions(first), ["system.0", "tools.1", "messages.2.0"]);
  assert.deepEqual(markerPositions(second), ["system.0", "tools.1", "messages.4.0"]);
});

test("translator: _preserveCacheControl keeps system, assistant and user part markers; without it nothing changes", () => {
  const body = {
    messages: [
      {
        role: "system",
        content: [
          { type: "text", text: "A", ...mark },
          { type: "text", text: "B" },
        ],
      },
      { role: "user", content: [{ type: "text", text: "u1", ...mark }] },
      { role: "assistant", content: [{ type: "text", text: "a1", ...mark }] },
      { role: "user", content: "u2" },
    ],
    tools: tools(),
  };
  const on = openaiToClaudeRequest("claude-sonnet-4-5", structuredClone(body), false, {
    _preserveCacheControl: true,
  }) as { system: Json[]; messages: Json[]; tools: Json[] };
  assert.deepEqual(on.system, [
    { type: "text", text: "A", cache_control: ephemeral },
    { type: "text", text: "B" },
  ]);
  assert.deepEqual(markerPositions(on as Json), [
    "system.0",
    "tools.1",
    "messages.0.0",
    "messages.1.0",
  ]);
  assert.equal(
    JSON.stringify(on.system),
    JSON.stringify([
      { type: "text", text: "A", cache_control: ephemeral },
      { type: "text", text: "B" },
    ])
  );

  const off = openaiToClaudeRequest("claude-sonnet-4-5", structuredClone(body), false);
  const offFlag = openaiToClaudeRequest("claude-sonnet-4-5", structuredClone(body), false, {
    _preserveCacheControl: false,
  });
  assert.deepEqual(offFlag, off);
  assert.equal((off.system as Json[]).length, 1);
  assert.equal((off.system as Json[])[0].text, "A\nB");
});

test("auto with a Claude Code client: the client's markers reach the Claude upstream like in always", async (context) => {
  const sent = await upstreamBody(
    context,
    "auto",
    callN(),
    tools(),
    "claude-cli/2.1.0 (external, cli)"
  );
  assert.deepEqual(markerPositions(sent), ["system.0", "tools.1", "messages.2.0"]);
  assert.equal((sent.system as Json[]).length, 1);
  assert.deepEqual(blocks(sent, 2), [ephemeral]);
});

test("auto with another client: the markers are still re-derived (unchanged)", async (context) => {
  const sent = await upstreamBody(context, "auto", callN(), tools(), "pi-coding-agent/1.8.0");
  assert.ok(!markerPositions(sent).includes("messages.2.0"));
});

test("translator: a marker on body.system alone makes the request client-managed", () => {
  const body = {
    system: [{ type: "text", text: "Stable rules.", ...mark }],
    messages: [
      { role: "user", content: [{ type: "text", text: "u1" }] },
      { role: "assistant", content: [{ type: "text", text: "a1" }] },
      { role: "user", content: [{ type: "text", text: "u2" }] },
    ],
    tools: [fn("lookup"), fn("read_file")],
  };
  const on = openaiToClaudeRequest("claude-sonnet-4-5", structuredClone(body), false, {
    _preserveCacheControl: true,
  }) as { system: Json[]; messages: Json[]; tools: Json[] };
  assert.deepEqual(on.system, [{ type: "text", text: "Stable rules.", cache_control: ephemeral }]);
  // The client's one marker and nothing else: OmniRoute adds none on the tools or the last assistant turn.
  assert.deepEqual(markerPositions(on as Json), ["system.0"]);

  // A system array without a marker keeps the markers OmniRoute derives.
  const plain = structuredClone(body);
  delete (plain.system[0] as Json).cache_control;
  const derived = openaiToClaudeRequest("claude-sonnet-4-5", plain, false, {
    _preserveCacheControl: true,
  }) as { system: Json[]; messages: Json[]; tools: Json[] };
  assert.ok(markerPositions(derived as Json).length > 0);
});

test("translator: a system message whose content is one bare marked block keeps its marker", () => {
  const bare = { type: "text", text: "Stable rules.", ...mark };
  const body = {
    messages: [
      { role: "system", content: bare },
      { role: "user", content: [{ type: "text", text: "u1" }] },
    ],
    tools: tools(),
  };
  const on = openaiToClaudeRequest("claude-sonnet-4-5", structuredClone(body), false, {
    _preserveCacheControl: true,
  }) as { system: Json[]; messages: Json[]; tools: Json[] };
  assert.deepEqual(on.system, [{ type: "text", text: "Stable rules.", cache_control: ephemeral }]);
  // The client's two markers (system and last tool) and nothing else.
  assert.deepEqual(markerPositions(on as Json), ["system.0", "tools.1"]);

  // The bare block alone, with no other marker, is enough to make the request client-managed.
  const alone = openaiToClaudeRequest(
    "claude-sonnet-4-5",
    { ...structuredClone(body), tools: [fn("lookup"), fn("read_file")] },
    false,
    { _preserveCacheControl: true }
  ) as { system: Json[]; messages: Json[]; tools: Json[] };
  assert.deepEqual(markerPositions(alone as Json), ["system.0"]);
});

test("translator: a bare user block that carries the only marker makes the request client-managed", () => {
  const body = {
    messages: [
      { role: "user", content: { type: "text", text: "u1", ...mark } },
      { role: "assistant", content: [{ type: "text", text: "a1" }] },
      { role: "user", content: [{ type: "text", text: "u2" }] },
    ],
    tools: [fn("lookup"), fn("read_file")],
  };
  const on = openaiToClaudeRequest("claude-sonnet-4-5", structuredClone(body), false, {
    _preserveCacheControl: true,
  }) as { system: Json[]; messages: Json[]; tools: Json[] };
  // The client's one marker stays on its block; OmniRoute adds none on the tools or the tail.
  assert.deepEqual(markerPositions(on as Json), ["messages.0.0"]);

  // The same request without the marker keeps the markers OmniRoute derives.
  const plain = structuredClone(body);
  delete (plain.messages[0].content as Json).cache_control;
  const derived = openaiToClaudeRequest("claude-sonnet-4-5", plain, false, {
    _preserveCacheControl: true,
  }) as { system: Json[]; messages: Json[]; tools: Json[] };
  assert.ok(markerPositions(derived as Json).length > 0);
});
