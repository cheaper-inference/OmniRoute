/**
 * GitHub Copilot (`gh/`) Claude models: mid-conversation system turns (#18689).
 *
 * Claude Code on `/v1/messages` appends a `role: "system"` reminder after each tool_result and
 * moves its last cache breakpoint onto the newest one. The claude → claude passthrough hoisted
 * every such turn into the top-level `system` for the `github` provider, so `system` — the head
 * of the prompt — grew on every request and the cached history after it never matched again.
 *
 * The `github` passthrough still hoists the leading system run, and now moves each later system or
 * developer turn into the adjacent user turn, after its tool_result blocks (never between a tool_use
 * and its tool_result). A turn with no user turn next to it is still hoisted. The first tests assert
 * the FINAL body handed to fetch; the last ones pin the placement rules on
 * normalizeClaudeUpstreamMessages directly.
 */
import assert from "node:assert/strict";
import test from "node:test";

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { normalizeClaudeUpstreamMessages } =
  await import("../../open-sse/handlers/chatCore/claudeUpstreamMessages.ts");

type Block = Record<string, unknown>;
type Message = { role: string; content: string | Block[] } & Record<string, unknown>;
type Body = Record<string, unknown> & { system?: unknown; messages: Message[] };

const originalFetch = globalThis.fetch;
const MODELS = ["claude-sonnet-5", "claude-opus-5", "claude-sonnet-5.5"];
const CLAUDE_CODE_HEADERS = {
  "user-agent": "claude-cli/2.1.286 (external, cli)",
  "x-app": "cli",
  "anthropic-beta": "claude-code-20250219,effort-2025-11-24",
};
const STATIC_SYSTEM = [
  { type: "text", text: "You are Claude Code, Anthropic's official CLI for Claude." },
  { type: "text", text: "BASE SYSTEM", cache_control: { type: "ephemeral" } },
];

function noopLog() {
  return { debug() {}, info() {}, warn() {}, error() {} };
}

async function flushAsyncSideEffects() {
  for (let i = 0; i < 5; i++) await new Promise((resolve) => setImmediate(resolve));
}

test.afterEach(async () => {
  globalThis.fetch = originalFetch;
  await flushAsyncSideEffects();
  core.resetDbInstance();
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
});

const reminder = (i: number) => `<system-reminder>turn ${i}: todo list unchanged</system-reminder>`;

/** Claude Code-shaped body after `turns` tool calls, as captured in #18689. */
function buildBody(turns: number, model: string): Body {
  const messages: Message[] = [{ role: "user", content: [{ type: "text", text: "Fix the bug" }] }];
  for (let i = 0; i < turns; i++) {
    messages.push(
      {
        role: "assistant",
        content: [
          { type: "tool_use", id: `toolu_${i}`, name: "Bash", input: { command: `ls ${i}` } },
        ],
      },
      {
        role: "user",
        content: [{ type: "tool_result", tool_use_id: `toolu_${i}`, content: `result ${i}` }],
      },
      { role: "system", content: [{ type: "text", text: reminder(i) }] }
    );
  }
  // The client keeps its last breakpoint on the newest reminder.
  const last = messages[messages.length - 1].content as Block[];
  last[0].cache_control = { type: "ephemeral" };
  return {
    model,
    max_tokens: 1024,
    stream: false,
    system: structuredClone(STATIC_SYSTEM),
    tools: [{ name: "Bash", description: "Run a command", input_schema: { type: "object" } }],
    messages,
  };
}

async function send(body: Body, model: string): Promise<Body> {
  const calls: Array<{ url: string; body: Body }> = [];
  globalThis.fetch = (async (url: unknown, init: RequestInit = {}) => {
    calls.push({ url: String(url), body: JSON.parse(String(init.body || "{}")) });
    return new Response(
      JSON.stringify({
        id: "msg_test",
        type: "message",
        role: "assistant",
        model,
        content: [{ type: "text", text: "OK" }],
        stop_reason: "end_turn",
        usage: { input_tokens: 4, output_tokens: 1 },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }) as typeof fetch;
  const result = await handleChatCore({
    body: structuredClone(body),
    modelInfo: { provider: "github", model, extendedContext: false },
    credentials: {
      accessToken: "gho-synthetic",
      copilotToken: "copilot-synthetic",
      copilotTokenExpiresAt: Math.floor(Date.now() / 1000) + 3600,
      providerSpecificData: {},
    },
    log: noopLog(),
    clientRawRequest: {
      endpoint: "/v1/messages",
      body: structuredClone(body),
      headers: new Headers({ "content-type": "application/json", ...CLAUDE_CODE_HEADERS }),
    },
    userAgent: CLAUDE_CODE_HEADERS["user-agent"],
  });
  assert.equal(result.success, true, "request should succeed");
  assert.equal(calls.length, 1, "exactly one upstream call");
  assert.match(calls[0].url, /\/v1\/messages/);
  return calls[0].body;
}

const systemTexts = (system: unknown) =>
  Array.isArray(system) ? system.map((block) => (block as Block).text) : [system];
const stripCacheControl = (value: unknown) =>
  JSON.parse(JSON.stringify(value), (key, v) => (key === "cache_control" ? undefined : v));
const blocksOf = (message: Message): Block[] =>
  typeof message.content === "string" ? [{ type: "text", text: message.content }] : message.content;

for (const model of MODELS) {
  test(`github ${model}: system stays as sent and each reminder follows its tool_result`, async () => {
    const sent = await send(buildBody(3, model), model);

    assert.equal(sent.messages.filter((m) => m.role === "system").length, 0);
    assert.deepEqual(systemTexts(sent.system), systemTexts(STATIC_SYSTEM));
    for (let i = 0; i < 3; i++) {
      const user = sent.messages.find((m) =>
        blocksOf(m).some((b) => b.type === "tool_result" && b.tool_use_id === `toolu_${i}`)
      );
      assert.ok(user, `user turn with toolu_${i}`);
      assert.equal(user.role, "user");
      const blocks = blocksOf(user);
      assert.equal(blocks[0].type, "tool_result", "tool_result stays first");
      assert.deepEqual(
        blocks.slice(1).map((b) => b.text),
        [reminder(i)],
        "the reminder follows the tool_result"
      );
    }
    const lastUser = sent.messages[sent.messages.length - 1];
    const lastBlock = blocksOf(lastUser).at(-1);
    assert.equal(lastBlock?.text, reminder(2));
    assert.deepEqual(lastBlock?.cache_control, { type: "ephemeral" }, "breakpoint kept on it");
  });
}

test("github claude-sonnet-5: successive turns keep system and the earlier messages stable", async () => {
  const model = "claude-sonnet-5";
  const bodies: Body[] = [];
  for (const turns of [1, 2, 3]) bodies.push(await send(buildBody(turns, model), model));
  for (let i = 1; i < bodies.length; i++) {
    assert.deepEqual(bodies[i].system, bodies[i - 1].system);
    assert.deepEqual(
      stripCacheControl(bodies[i].messages.slice(0, bodies[i - 1].messages.length)),
      stripCacheControl(bodies[i - 1].messages)
    );
  }
});

// ── Placement rules (normalizeClaudeUpstreamMessages, github route) ─────────────────────────

const GITHUB_ROUTE = {
  preserveToolResultBlocks: true,
  provider: "github",
  sourceFormat: "claude",
  model: "claude-sonnet-5",
};

test("a system turn between a tool_use and its tool_result goes after the tool_result", () => {
  const payload: Body = {
    system: "BASE",
    messages: [
      { role: "user", content: "go" },
      { role: "assistant", content: [{ type: "tool_use", id: "t1", name: "Bash", input: {} }] },
      { role: "system", content: "note A" },
      { role: "user", content: [{ type: "tool_result", tool_use_id: "t1", content: "ok" }] },
    ],
  };
  normalizeClaudeUpstreamMessages(payload, GITHUB_ROUTE);
  assert.deepEqual(
    payload.messages.map((m) => m.role),
    ["user", "assistant", "user"]
  );
  assert.deepEqual(payload.messages[2].content, [
    { type: "tool_result", tool_use_id: "t1", content: "ok" },
    { type: "text", text: "note A" },
  ]);
  assert.equal(payload.system, "BASE");
});

test("a system turn after a plain-text user turn is appended to it", () => {
  const payload: Body = {
    system: "BASE",
    messages: [
      { role: "user", content: "hello" },
      { role: "system", content: "note B" },
      { role: "assistant", content: "hi" },
    ],
  };
  normalizeClaudeUpstreamMessages(payload, GITHUB_ROUTE);
  assert.deepEqual(payload.messages[0].content, [
    { type: "text", text: "hello" },
    { type: "text", text: "note B" },
  ]);
  assert.equal(payload.system, "BASE");
});

test("guard: a trailing system turn with no user turn next to it keeps the legacy hoist", () => {
  const payload: Body = {
    system: "BASE",
    messages: [
      { role: "user", content: "hello" },
      { role: "assistant", content: "hi" },
      { role: "system", content: "note C" },
    ],
  };
  normalizeClaudeUpstreamMessages(payload, GITHUB_ROUTE);
  assert.deepEqual(
    payload.messages.map((m) => m.role),
    ["user", "assistant"]
  );
  assert.deepEqual(systemTexts(payload.system), ["BASE", "note C"]);
});

test("guard: the leading system run is still hoisted and a directive folds into output_config", () => {
  const payload: Body = {
    system: "BASE",
    messages: [
      { role: "system", content: "style" },
      { role: "user", content: "hello" },
      { role: "system", content: [], output_config: { effort: "low" } },
      { role: "assistant", content: "hi" },
    ],
  };
  normalizeClaudeUpstreamMessages(payload, GITHUB_ROUTE);
  assert.deepEqual(systemTexts(payload.system), ["BASE", "style"]);
  assert.deepEqual(
    payload.messages.map((m) => m.role),
    ["user", "assistant"]
  );
  assert.deepEqual(payload.output_config, { effort: "low" });
});

test("guard: the caller's message objects are not mutated (combos replay the body)", () => {
  const user = {
    role: "user",
    content: [{ type: "tool_result", tool_use_id: "t1", content: "ok" }],
  };
  const payload: Body = {
    system: "BASE",
    messages: [
      { role: "assistant", content: [{ type: "tool_use", id: "t1", name: "Bash", input: {} }] },
      user,
      { role: "system", content: "note D" },
    ],
  };
  const before = structuredClone(user);
  normalizeClaudeUpstreamMessages(payload, GITHUB_ROUTE);
  assert.deepEqual(user, before);
  assert.notEqual(payload.messages[1], user);
});

test("a developer turn mid-conversation is demoted like a system turn", () => {
  const payload: Body = {
    system: "BASE",
    messages: [
      { role: "user", content: "go" },
      { role: "assistant", content: [{ type: "tool_use", id: "t1", name: "Bash", input: {} }] },
      { role: "user", content: [{ type: "tool_result", tool_use_id: "t1", content: "ok" }] },
      { role: "developer", content: [{ type: "text", text: "note E" }] },
      { role: "assistant", content: "done" },
    ],
  };
  normalizeClaudeUpstreamMessages(payload, GITHUB_ROUTE);
  assert.deepEqual(
    payload.messages.map((m) => m.role),
    ["user", "assistant", "user", "assistant"]
  );
  assert.deepEqual(payload.messages[2].content, [
    { type: "tool_result", tool_use_id: "t1", content: "ok" },
    { type: "text", text: "note E" },
  ]);
  assert.equal(payload.system, "BASE");
});

// Negative control: passes before and after the fix. Only `github` demotes; `ghe-copilot` is
// left out on purpose, and any other provider on the same claude → claude path keeps the hoist.
for (const provider of ["ghe-copilot", "openrouter"]) {
  test(`negative: provider ${provider} keeps the legacy hoist of a mid-conversation system turn`, () => {
    const payload: Body = {
      system: "BASE",
      messages: [
        { role: "user", content: "go" },
        { role: "assistant", content: [{ type: "tool_use", id: "t1", name: "Bash", input: {} }] },
        { role: "user", content: [{ type: "tool_result", tool_use_id: "t1", content: "ok" }] },
        { role: "system", content: "note F" },
        { role: "assistant", content: "done" },
      ],
    };
    normalizeClaudeUpstreamMessages(payload, { ...GITHUB_ROUTE, provider });
    assert.deepEqual(
      payload.messages.map((m) => m.role),
      ["user", "assistant", "user", "assistant"]
    );
    assert.deepEqual(payload.messages[2].content, [
      { type: "tool_result", tool_use_id: "t1", content: "ok" },
    ]);
    assert.deepEqual(systemTexts(payload.system), ["BASE", "note F"]);
  });
}
