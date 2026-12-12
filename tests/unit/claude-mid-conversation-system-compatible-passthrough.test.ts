// @ts-nocheck
/**
 * Mid-conversation system turns on a plain `anthropic-compatible-*` connection (#16236).
 *
 * The claude → claude passthrough for a non-native provider runs
 * normalizeClaudeUpstreamMessages(), which hoists EVERY system-role turn into the
 * top-level `system`. A client that appends a system notification each turn (e.g. a
 * `<total_tokens>` budget update) therefore grows `system` — the head of the prompt —
 * on every request, so the cached conversation history after it never matches again
 * (observed: ~27K cache read / ~105K cache write per turn on a 133K prompt).
 *
 * Keeping those turns in place needs an upstream that accepts `role: "system"` inside
 * messages[]. Relays without it 400, so the in-place shape is a per-connection opt-in:
 * providerSpecificData.keepMidConversationSystem (default off). It no longer depends on the
 * client sending the `mid-conversation-system-2026-04-07` beta — some Claude Code builds keep
 * the turns but never send it. Opt-in off keeps the legacy full hoist byte-for-byte.
 * These tests assert the FINAL body and headers handed to fetch, not the helper in isolation.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-compat-midsys-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");

const originalFetch = globalThis.fetch;
const PROVIDER = "anthropic-compatible-relay-test";
const MODEL = "claude-opus-5-5";
const MID_SYSTEM_BETA = "mid-conversation-system-2026-04-07";
let keepMidSystem = false;

function setFlag(on) {
  keepMidSystem = on;
}

// Captured Claude Code shape: it negotiates the beta itself when it sends such turns.
const CLAUDE_CODE_HEADERS = {
  "user-agent": "claude-cli/2.1.286 (external, cli)",
  "x-app": "cli",
  "anthropic-beta": `claude-code-20250219,${MID_SYSTEM_BETA},effort-2025-11-24,per-turn-control-2026-07-01`,
};
// Same beta from a non-Claude Code client: identity must not matter.
const SDK_HEADERS = {
  "user-agent": "opencode/1.4.0 ai-sdk/anthropic",
  "anthropic-beta": MID_SYSTEM_BETA,
};
// A client that did NOT negotiate the beta.
const NO_BETA_HEADERS = {
  "user-agent": "claude-cli/2.1.160 (external, cli)",
  "anthropic-beta": "claude-code-20250219,effort-2025-11-24",
};

function noopLog() {
  return { debug() {}, info() {}, warn() {}, error() {} };
}

async function flushAsyncSideEffects() {
  for (let i = 0; i < 5; i++) await new Promise((resolve) => setImmediate(resolve));
}

test.afterEach(async () => {
  keepMidSystem = false;
  globalThis.fetch = originalFetch;
  await flushAsyncSideEffects();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function credentials() {
  return {
    apiKey: "sk-relay-test",
    providerSpecificData: {
      baseUrl: "https://relay.example.test/v1",
      ...(keepMidSystem ? { keepMidConversationSystem: true } : {}),
    },
  };
}

/** Synthetic Claude Code-shaped turn `n`: each turn appends assistant/tool/user + a budget notice. */
function buildBody(turns, model = MODEL) {
  const messages = [
    { role: "user", content: [{ type: "text", text: "Initial request" }] },
    { role: "system", content: "Environment instructions: auto mode is active." },
  ];
  for (let i = 0; i < turns; i++) {
    messages.push(
      {
        role: "assistant",
        content: [
          { type: "thinking", thinking: `plan ${i}`, signature: `sig-${i}` },
          { type: "tool_use", id: `toolu_${i}`, name: "Bash", input: { command: `ls ${i}` } },
        ],
      },
      {
        role: "user",
        content: [{ type: "tool_result", tool_use_id: `toolu_${i}`, content: `result ${i}` }],
      },
      {
        role: "system",
        content: `<total_tokens>${15_000_000 - i * 1000} tokens left</total_tokens>`,
      }
    );
  }
  // The client advances its last breakpoint to the newest tool_result.
  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  lastUser.content[lastUser.content.length - 1].cache_control = { type: "ephemeral", ttl: "1h" };
  return {
    model,
    max_tokens: 1024,
    stream: false,
    thinking: { type: "adaptive" },
    output_config: { effort: "high" },
    system: [
      { type: "text", text: "You are Claude Code, Anthropic's official CLI for Claude." },
      { type: "text", text: "BASE SYSTEM", cache_control: { type: "ephemeral", ttl: "1h" } },
    ],
    tools: [{ name: "Bash", description: "Run a command", input_schema: { type: "object" } }],
    messages,
  };
}

async function send(body, { headers = CLAUDE_CODE_HEADERS, model = MODEL, mode } = {}) {
  const calls = [];
  globalThis.fetch = async (url, init = {}) => {
    calls.push({
      url: String(url),
      headers: new Headers(init.headers),
      body: JSON.parse(String(init.body || "{}")),
    });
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
  };
  const connection = credentials();
  if (mode !== undefined) connection.providerSpecificData.midConversationSystemMode = mode;
  const result = await handleChatCore({
    body,
    modelInfo: { provider: PROVIDER, model, extendedContext: false },
    credentials: connection,
    log: noopLog(),
    clientRawRequest: {
      endpoint: "/v1/messages",
      body: structuredClone(body),
      headers: new Headers({ "content-type": "application/json", ...headers }),
    },
    userAgent: headers["user-agent"],
  });
  assert.equal(result.success, true, "request should succeed");
  assert.equal(calls.length, 1, "exactly one upstream call");
  return calls[0];
}

const roles = (messages) => messages.map((m) => m.role);
const systemTexts = (system) => (Array.isArray(system) ? system.map((b) => b.text) : [system]);
const betaTokens = (call) => (call.headers.get("anthropic-beta") || "").split(",").filter(Boolean);
const stripCacheControl = (value) =>
  JSON.parse(JSON.stringify(value), (key, v) => (key === "cache_control" ? undefined : v));

function assertInPlace(call, body) {
  assert.deepEqual(roles(call.body.messages), roles(body.messages));
  assert.deepEqual(call.body.system, body.system);
}

function assertHoisted(call) {
  assert.equal(call.body.messages.filter((m) => m.role === "system").length, 0);
  const texts = systemTexts(call.body.system);
  assert.ok(texts.includes("Environment instructions: auto mode is active."));
  assert.ok(texts.some((t) => /<total_tokens>/.test(t)));
  assert.ok(!betaTokens(call).includes(MID_SYSTEM_BETA), `beta: ${betaTokens(call)}`);
}

// ── Flag off (default): byte-for-byte legacy hoist ───────────────────────────────────────

test("opt-in off (default): every system turn is hoisted even when the client sent the beta", async () => {
  setFlag(false);
  const body = buildBody(3);
  const call = await send(body);
  assert.ok(call.url.startsWith("https://relay.example.test/v1/messages"));
  assertHoisted(call);
  assert.deepEqual(
    roles(call.body.messages),
    roles(body.messages).filter((r) => r !== "system"),
    "only the system turns leave messages[]"
  );
});

test("opt-in off (default): a beta-less client is hoisted too", async () => {
  setFlag(false);
  assertHoisted(await send(buildBody(2), { headers: NO_BETA_HEADERS }));
});

test("demote mode keeps the final system prompt and message prefix stable across turns", async () => {
  const marker = { type: "ephemeral", ttl: "1h" };
  const request = (turn) => {
    const body = buildBody(turn);
    body.messages.unshift(
      { role: "system", content: "Leading prompt" },
      {
        role: "system",
        content: [{ type: "text", text: "Another leading prompt", cache_control: marker }],
      }
    );
    body.messages[3] = {
      role: "system",
      content: [{ type: "text", text: "Client environment", cache_control: marker }],
    };
    return body;
  };

  const first = request(1);
  const second = request(2);
  const snapshots = [structuredClone(first), structuredClone(second)];
  const prev = await send(first, { mode: "demote", headers: NO_BETA_HEADERS });
  const next = await send(second, { mode: "demote" });
  assert.deepEqual([first, second], snapshots, "caller messages and cache markers are unchanged");
  assert.deepEqual(next.body.system, prev.body.system);
  assert.deepEqual(systemTexts(prev.body.system), [
    ...systemTexts(first.system),
    "Leading prompt",
    "Another leading prompt",
  ]);
  assert.deepEqual(prev.body.system.at(-1).cache_control, marker);
  assert.deepEqual(
    roles(next.body.messages),
    roles(second.messages.slice(2)).map((role) => (role === "system" ? "user" : role))
  );
  assert.deepEqual(prev.body.messages[1], { role: "user", content: first.messages[3].content });
  assert.deepEqual(next.body.messages[1], prev.body.messages[1]);
  assert.deepEqual(prev.body.messages.at(-1), { ...first.messages.at(-1), role: "user" });
  assert.deepEqual(
    stripCacheControl(next.body.messages.slice(0, prev.body.messages.length)),
    stripCacheControl(prev.body.messages)
  );
  assert.ok(!betaTokens(next).includes(MID_SYSTEM_BETA));
});

test("demote mode folds blank directives into the request and disables the mid-system beta", async () => {
  const body = buildBody(1);
  const expectedRoles = roles(body.messages).map((role) => (role === "system" ? "user" : role));
  delete body.output_config;
  delete body.thinking;
  const leadingThinking = { role: "system", content: " \t", thinking: { type: "adaptive" } };
  const leadingConfig = { role: "system", content: [], output_config: { effort: "low" } };
  const midConfig = { role: "system", content: " ", output_config: { effort: "medium" } };
  body.messages.unshift(leadingThinking, leadingConfig);
  body.messages.splice(4, 0, midConfig);

  const call = await send(body, { mode: "demote" });
  assert.deepEqual(call.body.system, body.system);
  assert.deepEqual(roles(call.body.messages), expectedRoles);
  assert.deepEqual(call.body.output_config, leadingConfig.output_config);
  assert.deepEqual(call.body.thinking, leadingThinking.thinking);
  assert.ok(!betaTokens(call).includes(MID_SYSTEM_BETA));
});

test("demote mode preserves request-level directives over directive-only turns", async () => {
  const body = buildBody(1);
  body.messages.push({
    role: "system",
    content: [],
    output_config: { effort: "low" },
    thinking: { type: "disabled" },
  });

  const call = await send(body, { mode: "demote" });
  assert.deepEqual(call.body.output_config, body.output_config);
  assert.deepEqual(call.body.thinking, body.thinking);
  assert.ok(call.body.messages.every((message) => message.role !== "system"));
  assert.ok(!betaTokens(call).includes(MID_SYSTEM_BETA));
});

test("demote mode keeps leading media in valid user turns and hoists leading text", async () => {
  const body = buildBody(1);
  const image = {
    type: "image",
    source: { type: "base64", media_type: "image/png", data: "AA==" },
  };
  body.messages.unshift(
    { role: "system", content: [image] },
    { role: "system", content: [{ type: "text", text: "Leading prompt" }, image] }
  );
  const snapshot = structuredClone(body);

  const call = await send(body, { mode: "demote" });
  assert.deepEqual(call.body.messages.slice(0, 2), [
    { role: "user", content: [image] },
    { role: "user", content: [image] },
  ]);
  assert.deepEqual(systemTexts(call.body.system), [...systemTexts(body.system), "Leading prompt"]);
  assert.ok(!betaTokens(call).includes(MID_SYSTEM_BETA));
  assert.deepEqual(body, snapshot);
});

test("demote mode discards blank system turns without directives", async () => {
  const body = buildBody(1);
  const expectedRoles = roles(body.messages).map((role) => (role === "system" ? "user" : role));
  body.messages.splice(
    2,
    0,
    { role: "system", content: " \t" },
    { role: "system", content: [{ type: "text", text: " " }] }
  );

  const call = await send(body, { mode: "demote" });
  assert.deepEqual(roles(call.body.messages), expectedRoles);
  assert.deepEqual(call.body.system, body.system);
  assert.ok(!betaTokens(call).includes(MID_SYSTEM_BETA));
});

test("an explicit hoist mode overrides the legacy keep flag", async () => {
  setFlag(true);
  assertHoisted(await send(buildBody(2), { mode: "hoist" }));
});

test("an explicit keep mode works without the legacy flag", async () => {
  const body = buildBody(2);
  assertInPlace(await send(body, { mode: "keep", headers: NO_BETA_HEADERS }), body);
});

test("demote mode leaves payloads carrying a developer role on the full-hoist path", async () => {
  const body = buildBody(2);
  body.messages.splice(2, 0, { role: "developer", content: "developer note" });
  const call = await send(body, { mode: "demote" });
  assertHoisted(call);
  assert.ok(systemTexts(call.body.system).includes("developer note"));
});

// ── Opt-in on, client without the beta: still in place (the relay, not the client, decides) ──

test("opt-in on, client without the beta: turns stay in place and the beta is never invented", async () => {
  setFlag(true);
  const body = buildBody(2);
  const call = await send(body, { headers: NO_BETA_HEADERS });
  assertInPlace(call, body);
  assert.ok(!betaTokens(call).includes(MID_SYSTEM_BETA), `beta: ${betaTokens(call)}`);
});

test("opt-in on, client without any anthropic-beta header: in place, no beta header invented", async () => {
  setFlag(true);
  const body = buildBody(2);
  const call = await send(body, { headers: { "user-agent": "curl/8.0" } });
  assertInPlace(call, body);
  assert.ok(!betaTokens(call).includes(MID_SYSTEM_BETA));
});

test("opt-in on, a token that only looks like the beta: in place, the look-alike is not forwarded", async () => {
  setFlag(true);
  const body = buildBody(2);
  const call = await send(body, {
    headers: { ...SDK_HEADERS, "anthropic-beta": `${MID_SYSTEM_BETA}x` },
  });
  assertInPlace(call, body);
  assert.ok(!betaTokens(call).some((t) => t.toLowerCase() === MID_SYSTEM_BETA));
});

test("opt-in on, beta-less client: successive turns keep system stable and messages a prefix", async () => {
  setFlag(true);
  const bodies = [];
  for (const turns of [1, 2, 3]) {
    bodies.push((await send(buildBody(turns), { headers: NO_BETA_HEADERS })).body);
  }
  for (let i = 1; i < bodies.length; i++) {
    assert.deepEqual(bodies[i].system, bodies[i - 1].system);
    assert.deepEqual(
      stripCacheControl(bodies[i].messages.slice(0, bodies[i - 1].messages.length)),
      stripCacheControl(bodies[i - 1].messages)
    );
  }
});

// ── Flag on + client-negotiated beta: turns stay in place ──────────────────────────────────

test("opt-in on + client beta: mid-conversation system turns stay in place in the final body", async () => {
  setFlag(true);
  const body = buildBody(3);
  const call = await send(body);

  assert.ok(call.url.startsWith("https://relay.example.test/v1/messages"));
  assert.deepEqual(roles(call.body.messages), roles(body.messages));
  assert.equal(call.body.messages.filter((m) => m.role === "system").length, 4);
  assert.equal(call.body.messages[1].content, "Environment instructions: auto mode is active.");
  assert.match(call.body.messages.at(-1).content, /<total_tokens>/);
  // Top-level system is exactly what the client sent — no hoisted turns appended.
  assert.deepEqual(call.body.system, body.system);
  // Tools, thinking history, message-level config and cache markers survive.
  // (The shared tool normalization may stamp `type: "custom"`; it is deterministic per turn.)
  assert.deepEqual(
    call.body.tools.map(({ name, input_schema }) => ({ name, input_schema })),
    body.tools.map(({ name, input_schema }) => ({ name, input_schema }))
  );
  assert.deepEqual(call.body.messages[2].content[0], body.messages[2].content[0]);
  assert.deepEqual(call.body.output_config, body.output_config);
  const lastToolResult = call.body.messages.at(-2).content.at(-1);
  assert.deepEqual(lastToolResult.cache_control, { type: "ephemeral", ttl: "1h" });
  assert.equal(lastToolResult.type, "tool_result", "tool_result block is not collapsed to text");
  // The client's own beta token reaches upstream next to the rest of its allowlisted set.
  assert.ok(betaTokens(call).includes(MID_SYSTEM_BETA), `beta: ${betaTokens(call)}`);
  assert.ok(betaTokens(call).includes("per-turn-control-2026-07-01"), `beta: ${betaTokens(call)}`);
});

test("opt-in on + client beta: successive turns keep system stable and earlier messages a prefix", async () => {
  setFlag(true);
  const bodies = [];
  for (const turns of [1, 2, 3, 4]) bodies.push((await send(buildBody(turns))).body);
  for (let i = 1; i < bodies.length; i++) {
    const prev = bodies[i - 1];
    const next = bodies[i];
    assert.deepEqual(next.tools, prev.tools, `tools changed between turn ${i} and ${i + 1}`);
    assert.deepEqual(next.system, prev.system, `system changed between turn ${i} and ${i + 1}`);
    assert.deepEqual(
      stripCacheControl(next.messages.slice(0, prev.messages.length)),
      stripCacheControl(prev.messages),
      `turn ${i} messages are not a prefix of turn ${i + 1}`
    );
  }
});

test("opt-in on: a non-Claude Code client that sent the beta gets the same treatment", async () => {
  setFlag(true);
  const body = buildBody(2);
  const call = await send(body, { headers: SDK_HEADERS });
  assertInPlace(call, body);
  assert.ok(betaTokens(call).includes(MID_SYSTEM_BETA));
});

test("opt-in on: the client's beta token is matched case-insensitively and with spaces", async () => {
  setFlag(true);
  const body = buildBody(2);
  const call = await send(body, {
    headers: {
      ...SDK_HEADERS,
      "anthropic-beta": `effort-2025-11-24, ${MID_SYSTEM_BETA.toUpperCase()} `,
    },
  });
  assertInPlace(call, body);
  assert.ok(
    betaTokens(call).some((t) => t.toLowerCase() === MID_SYSTEM_BETA),
    `beta: ${betaTokens(call)}`
  );
});

test("opt-in on + beta: a body carrying an OpenAI developer turn keeps the full legacy hoist", async () => {
  setFlag(true);
  const body = buildBody(2);
  body.messages.splice(2, 0, { role: "developer", content: "developer note" });
  const call = await send(body);
  assertHoisted(call);
  assert.equal(call.body.messages.filter((m) => m.role === "developer").length, 0);
  assert.ok(systemTexts(call.body.system).includes("developer note"));
});

test("opt-in on + beta: leading text system turn is hoisted, directive-only one relocated", async () => {
  setFlag(true);
  const body = buildBody(1);
  body.messages.unshift(
    { role: "system", content: [], output_config: { effort: "low" } },
    { role: "system", content: "[Output Styles] terse" }
  );
  const call = await send(body);
  const msgs = call.body.messages;
  assert.equal(msgs[0].role, "user", "messages[0] must be a real turn");
  assert.equal(msgs[1].role, "system");
  assert.deepEqual(msgs[1].output_config, { effort: "low" });
  assert.deepEqual(systemTexts(call.body.system), [
    ...systemTexts(body.system),
    "[Output Styles] terse",
  ]);
  // Genuine mid-conversation turns after the first user turn keep their place.
  assert.equal(msgs[2].content, "Environment instructions: auto mode is active.");
  assert.match(msgs.at(-1).content, /<total_tokens>/);
});

test("opt-in on + beta: requests without system turns keep their shape and get no extra beta", async () => {
  setFlag(true);
  const body = buildBody(1);
  body.messages = body.messages.filter((m) => m.role !== "system");
  const call = await send(body);
  assert.deepEqual(roles(call.body.messages), roles(body.messages));
  assert.deepEqual(call.body.system, body.system);
  assert.ok(!betaTokens(call).includes(MID_SYSTEM_BETA), "no beta without a surviving turn");
});

test("opt-in on + beta: the caller's body is not mutated, so retries/combo attempts see the original", async () => {
  setFlag(true);
  const body = buildBody(2);
  const snapshot = structuredClone(body);
  const credentialsFixture = credentials();
  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({
        id: "msg_test",
        type: "message",
        role: "assistant",
        model: MODEL,
        content: [{ type: "text", text: "OK" }],
        usage: { input_tokens: 1, output_tokens: 1 },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  for (let attempt = 0; attempt < 2; attempt++) {
    await handleChatCore({
      body,
      modelInfo: { provider: PROVIDER, model: MODEL, extendedContext: false },
      credentials: credentialsFixture,
      log: noopLog(),
      clientRawRequest: { endpoint: "/v1/messages", body, headers: new Headers(SDK_HEADERS) },
      userAgent: SDK_HEADERS["user-agent"],
    });
  }
  assert.deepEqual(body.messages, snapshot.messages);
  assert.deepEqual(body.system, snapshot.system);
});

test("policy: scope and strict per-connection opt-in", async () => {
  const { resolveClaudeMidConversationSystemPolicy } =
    await import("../../open-sse/services/claudeMidConversationSystem.ts");
  const resolve = (extra = {}) =>
    resolveClaudeMidConversationSystemPolicy({
      provider: PROVIDER,
      sourceFormat: "claude",
      targetFormat: "claude",
      providerSpecificData: { keepMidConversationSystem: true },
      ...extra,
    });
  assert.equal(resolve(), "keep", "plain anthropic-compatible claude passthrough, opted in");
  assert.equal(resolve({ providerSpecificData: {} }), "hoist", "opt-in absent");
  assert.equal(resolve({ providerSpecificData: undefined }), "hoist", "no providerSpecificData");
  assert.equal(
    resolve({ providerSpecificData: { keepMidConversationSystem: "true" } }),
    "hoist",
    "only a real boolean opts in"
  );
  const demote = { midConversationSystemMode: "demote", keepMidConversationSystem: true };
  assert.equal(resolve({ providerSpecificData: demote }), "demote");
  assert.equal(resolve({ targetFormat: "openai", providerSpecificData: demote }), "hoist");
  assert.equal(
    resolve({ provider: "claude", providerSpecificData: demote }),
    "hoist",
    "native path keeps its own policy"
  );
  assert.equal(
    resolve({ provider: "anthropic-compatible-cc-relay", providerSpecificData: demote }),
    "hoist",
    "CC bridge builds its own body"
  );
  assert.equal(resolve({ provider: "openai", providerSpecificData: demote }), "hoist");
});

test("keepMidConversationSystem: validated and normalized as a strict boolean", async () => {
  const { validateProviderSpecificData } =
    await import("../../src/shared/validation/providerSpecificData.ts");
  const { normalizeProviderSpecificData } =
    await import("../../src/lib/providers/requestDefaults.ts");
  const issues = [];
  const ctx = { addIssue: (issue) => issues.push(issue) };
  validateProviderSpecificData({ keepMidConversationSystem: true }, ctx);
  assert.equal(issues.length, 0);
  validateProviderSpecificData({ keepMidConversationSystem: "yes" }, ctx);
  assert.equal(issues.length, 1);
  assert.equal(
    normalizeProviderSpecificData(PROVIDER, { keepMidConversationSystem: true })
      .keepMidConversationSystem,
    true
  );
  assert.equal(
    "keepMidConversationSystem" in
      normalizeProviderSpecificData(PROVIDER, { keepMidConversationSystem: 1, baseUrl: "x" }),
    false
  );
});

test("midConversationSystemMode accepts only explicit modes and null clears the setting", async () => {
  const { validateProviderSpecificData } =
    await import("../../src/shared/validation/providerSpecificData.ts");
  const { normalizeProviderSpecificData } =
    await import("../../src/lib/providers/requestDefaults.ts");
  const issues = [];
  const ctx = { addIssue: (issue) => issues.push(issue) };
  for (const mode of ["demote", "keep", "hoist"]) {
    validateProviderSpecificData({ midConversationSystemMode: mode }, ctx);
    assert.equal(
      normalizeProviderSpecificData(PROVIDER, { midConversationSystemMode: mode })
        .midConversationSystemMode,
      mode
    );
  }
  validateProviderSpecificData({ midConversationSystemMode: null }, ctx);
  assert.deepEqual(issues, []);
  validateProviderSpecificData({ midConversationSystemMode: "drop" }, ctx);
  assert.deepEqual(
    issues.map((issue) => issue.path),
    [["midConversationSystemMode"]]
  );
  for (const mode of [null, true, "drop"]) {
    assert.deepEqual(
      normalizeProviderSpecificData(PROVIDER, {
        keepMidConversationSystem: true,
        midConversationSystemMode: mode,
      }),
      { keepMidConversationSystem: true }
    );
  }
});
