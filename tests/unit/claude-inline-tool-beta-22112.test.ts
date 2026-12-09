import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-inline-tool-beta-"));
process.env.DATA_DIR = dataDir;

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { mergeClientAnthropicBeta } = await import("../../open-sse/config/anthropicHeaders.ts");

const INLINE = "inline-tools-2026-09-15";
const BY_REFERENCE = "mid-conversation-tool-changes-2026-07-01";
const model = "claude-opus-5-5";
const definition = {
  name: "get_weather",
  description: "Get the weather",
  input_schema: { type: "object" },
};
const log = { debug() {}, info() {}, warn() {}, error() {} };

test.after(async () => {
  for (let i = 0; i < 5; i++) await new Promise((resolve) => setImmediate(resolve));
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

type Tool =
  | { type: "tool_definition"; definition: typeof definition }
  | {
      type: "tool_reference";
      name: string;
    };

function request(tool?: Tool) {
  return {
    model,
    max_tokens: 64,
    system: [{ type: "text", text: "Help with weather." }],
    tools: [
      {
        ...definition,
        name: tool?.type === "tool_reference" ? definition.name : "other_weather_tool",
        defer_loading: true,
      },
    ],
    messages: [
      { role: "user", content: "hello" },
      { role: "assistant", content: "hello" },
      {
        role: "system",
        content: [
          { type: "text", text: "Tool availability for the next turn." },
          ...(tool ? [{ type: "tool_addition", tool }] : []),
        ],
      },
      { role: "user", content: "check the weather" },
    ],
  };
}

async function dispatch(
  t: TestContext,
  tool?: Tool,
  beta?: string,
  options: { compatibleBaseUrl?: string; configuredBeta?: string } = {}
) {
  const { compatibleBaseUrl, configuredBeta } = options;
  const body = request(tool);
  let wire: { beta: string[]; body: typeof body } | undefined;
  t.mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) => {
    assert.equal(
      new URL(url).origin,
      new URL(compatibleBaseUrl ?? "https://api.anthropic.com").origin
    );
    assert.equal(new URL(url).pathname, "/v1/messages");
    wire = {
      beta: (new Headers(init?.headers).get("anthropic-beta") ?? "").split(",").filter(Boolean),
      body: JSON.parse(String(init?.body)),
    };
    const result = {
      id: "msg_test",
      type: "message",
      role: "assistant",
      model,
      content: [{ type: "text", text: "OK" }],
      stop_reason: "end_turn",
      usage: { input_tokens: 4, output_tokens: 1 },
    };
    return Response.json(result);
  });
  const result = await handleChatCore({
    body: structuredClone(body),
    modelInfo: {
      provider: compatibleBaseUrl ? "anthropic-compatible-inline-test" : "claude",
      model,
      extendedContext: false,
    },
    credentials: {
      apiKey: "test-api-key",
      providerSpecificData: {
        ...(compatibleBaseUrl
          ? { baseUrl: compatibleBaseUrl, keepMidConversationSystem: true }
          : {}),
        ...(configuredBeta ? { customHeaders: { "Anthropic-Beta": configuredBeta } } : {}),
      },
    },
    log,
    onCredentialsRefreshed: null,
    onRequestSuccess: null,
    onStreamFailure: null,
    onDisconnect: null,
    connectionId: null,
    comboName: "test-inline-tools",
    isCombo: true,
    userAgent: "claude-code/2.1.337",
    clientRawRequest: {
      endpoint: "/v1/messages",
      body: structuredClone(body),
      headers: new Headers({
        accept: "application/json",
        "content-type": "application/json",
        "user-agent": "claude-code/2.1.337",
        ...(beta ? { "anthropic-beta": beta } : {}),
      }),
    },
  });
  assert.equal(result.success, true);
  assert.ok(wire, "expected the native Anthropic request to reach the mock");
  return wire;
}

test("a native tool definition without the inline beta ships body and beta together", async (t) => {
  const tool = { type: "tool_definition" as const, definition };
  const wire = await dispatch(t, tool, BY_REFERENCE);
  assert.ok(
    wire.body.messages.some(
      (m) =>
        Array.isArray(m.content) &&
        m.content.some(
          (b) => b.type === "tool_addition" && "tool" in b && b.tool?.type === "tool_definition"
        )
    ),
    JSON.stringify(wire.body.messages)
  );
  assert.equal(wire.beta.filter((flag) => flag === INLINE).length, 1);
});

test("an explicitly negotiated reference beta reaches the official endpoint without the inline beta", async (t) => {
  const tool = { type: "tool_reference" as const, name: definition.name };
  const wire = await dispatch(t, tool, BY_REFERENCE);
  assert.ok(wire.beta.includes(BY_REFERENCE));
  assert.ok(!wire.beta.includes(INLINE));
  // The general client allowlist does not carry it: only the official endpoint gets it (#22116).
  assert.equal(mergeClientAnthropicBeta("", BY_REFERENCE + ",unrecognized-beta"), "");
});

test("a request without tool definitions does not gain the inline beta", async (t) => {
  const wire = await dispatch(t);
  assert.ok(!wire.beta.includes(INLINE));
  assert.ok(!wire.beta.includes(BY_REFERENCE));
});

test("an already negotiated inline beta is not duplicated", async (t) => {
  const wire = await dispatch(t, { type: "tool_definition", definition }, INLINE);
  assert.equal(wire.beta.filter((flag) => flag === INLINE).length, 1);
});

test("an Anthropic-compatible relay gets neither the inline beta nor the official-only reference beta", async (t) => {
  const tool = { type: "tool_definition" as const, definition };
  const wire = await dispatch(t, tool, BY_REFERENCE, {
    compatibleBaseUrl: "https://relay.example.test/v1",
  });
  assert.ok(JSON.stringify(wire.body.messages).includes("tool_definition"));
  assert.ok(!wire.beta.includes(BY_REFERENCE));
  assert.ok(!wire.beta.includes(INLINE));
});

test("a compatible connection to the official endpoint keeps the client's reference beta", async (t) => {
  const tool = { type: "tool_reference" as const, name: definition.name };
  const wire = await dispatch(t, tool, BY_REFERENCE, {
    compatibleBaseUrl: "https://api.anthropic.com/v1",
  });
  assert.equal(wire.beta.filter((flag) => flag === BY_REFERENCE).length, 1);
  assert.ok(!wire.beta.includes(INLINE));
});

test("a compatible connection to the official Messages endpoint gets the required beta", async (t) => {
  const wire = await dispatch(t, { type: "tool_definition", definition }, BY_REFERENCE, {
    compatibleBaseUrl: "https://api.anthropic.com/v1",
  });
  assert.ok(JSON.stringify(wire.body.messages).includes("tool_definition"));
  assert.equal(wire.beta.filter((flag) => flag === INLINE).length, 1);
});

test("a configured beta does not replace the beta required by the final official request", async (t) => {
  const wire = await dispatch(t, { type: "tool_definition", definition }, undefined, {
    configuredBeta: BY_REFERENCE,
  });
  assert.ok(JSON.stringify(wire.body.messages).includes("tool_definition"));
  assert.ok(wire.beta.includes(BY_REFERENCE));
  assert.equal(wire.beta.filter((flag) => flag === INLINE).length, 1);
});
