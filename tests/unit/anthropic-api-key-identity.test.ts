import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import "../_setup/isolateDataDir.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import type { ProviderCredentials } from "../../open-sse/executors/base.ts";
import { handleChatCore } from "../../open-sse/handlers/chatCore.ts";

const MODEL = "claude-sonnet-4-6";
const KEY = "fixture-api-key";
const OAUTH_TOKEN = "sk-ant-oat-test";
const CLI = "You are Claude Code, Anthropic's official CLI for Claude.";
const SDK = "You are a Claude agent, built on Anthropic's Claude Agent SDK.";
const BILLING = "x-anthropic-billing-header: cc_version=2.1.326; cc_entrypoint=cli;";
const IDENTITY_BETA = "claude-code-20250219";
const FEATURE_BETA = "context-management-2025-06-27";
const NATIVE = "/v1/messages";
const CHAT = "/v1/chat/completions";
const OFFICIAL = "anthropic-compatible-official";

const customHeaders = {
  "ANTHROPIC-BETA": `${IDENTITY_BETA}, ${FEATURE_BETA}, ${FEATURE_BETA}`,
  "X-App": "cli",
  "Anthropic-Dangerous-Direct-Browser-Access": "true",
  "X-Fixture": "keep",
};

function textBlock(text: string) {
  return { type: "text", text };
}

function nativeBody(system: string | Array<ReturnType<typeof textBlock>>) {
  return {
    model: MODEL,
    stream: false,
    max_tokens: 32,
    system,
    messages: [{ role: "user", content: [textBlock("Hello")] }],
  };
}

function compatibleCredentials(baseUrl = "https://API.anthropic.com/v1"): ProviderCredentials {
  return { apiKey: KEY, providerSpecificData: { baseUrl, customHeaders } };
}

async function dispatch(
  context: TestContext,
  provider: string,
  endpoint: string,
  body: Record<string, unknown>,
  credentials: ProviderCredentials
) {
  const calls: Array<{ url: URL; headers: Headers; body: Record<string, unknown> }> = [];
  context.mock.method(globalThis, "fetch", async (url: string, init: RequestInit = {}) => {
    calls.push({
      url: new URL(url),
      headers: new Headers(init.headers),
      body: JSON.parse(String(init.body)),
    });
    return Response.json({
      id: "msg_fixture",
      type: "message",
      model: MODEL,
      role: "assistant",
      content: [textBlock("OK")],
      stop_reason: "end_turn",
      usage: { input_tokens: 4, output_tokens: 1 },
    });
  });
  const snapshot = structuredClone(body);
  const headers = new Headers({
    "content-type": "application/json",
    "anthropic-beta": `${IDENTITY_BETA},${FEATURE_BETA}`,
  });
  const result = await handleChatCore({
    body: { ...body },
    credentials,
    modelInfo: { provider, model: MODEL, extendedContext: false },
    clientRawRequest: { endpoint, headers, body: structuredClone(body) },
    onCredentialsRefreshed: undefined,
    onRequestSuccess: undefined,
    onStreamFailure: undefined,
    onDisconnect: undefined,
    connectionId: undefined,
    userAgent: undefined,
    comboName: undefined,
    log: { debug() {}, info() {}, warn() {}, error() {} },
  });
  assert.equal(result.success, true);
  assert.equal(calls.length, 1);
  assert.deepEqual(body, snapshot);
  return calls[0];
}

function systemTexts(system: unknown) {
  assert.ok(Array.isArray(system));
  return system.map((block: { text: string }) => block.text);
}

test.after(async () => {
  await waitForCallLogSaves(2_000);
  resetDbInstance();
});

test("native Anthropic strips the leading CLI preamble from a system string", async (context) => {
  const instructions = `Keep this exact text.\r\n${CLI}\r\n`;
  const call = await dispatch(
    context,
    "anthropic",
    NATIVE,
    nativeBody(`${BILLING}\r\n${CLI}\r\n${instructions}`),
    { apiKey: KEY }
  );
  assert.equal(call.url.origin + call.url.pathname, "https://api.anthropic.com/v1/messages");
  assert.equal(call.headers.get("x-api-key"), KEY);
  assert.equal(call.headers.get("authorization"), null);
  assert.equal(call.body.system, instructions);
});

test("official compatible Messages strips the CLI and SDK preamble and preserves cache markers", async (context) => {
  const instructions = {
    ...textBlock("Keep this instruction."),
    cache_control: { type: "ephemeral", ttl: "1h" },
  };
  const call = await dispatch(
    context,
    OFFICIAL,
    NATIVE,
    nativeBody([
      textBlock(BILLING),
      textBlock(CLI),
      { ...instructions, text: `${SDK}\n${instructions.text}` },
      textBlock(CLI),
    ]),
    compatibleCredentials()
  );
  assert.deepEqual(call.body.system, [instructions, textBlock(CLI)]);
});

test("official compatible Messages filters custom identity headers and retains one copy of the feature beta", async (context) => {
  const call = await dispatch(
    context,
    OFFICIAL,
    NATIVE,
    nativeBody("Keep this."),
    compatibleCredentials()
  );
  assert.equal(call.url.hostname, "api.anthropic.com");
  assert.equal(call.headers.get("x-api-key"), KEY);
  assert.equal(call.headers.get("authorization"), null);
  assert.equal(call.headers.get("anthropic-beta"), FEATURE_BETA);
  assert.equal(call.headers.get("x-app"), null);
  assert.equal(call.headers.get("anthropic-dangerous-direct-browser-access"), null);
  assert.equal(call.headers.get("x-fixture"), "keep");
});

test("native Anthropic filters identity from headers supplied by the connection", async (context) => {
  const call = await dispatch(context, "anthropic", NATIVE, nativeBody("Keep this."), {
    apiKey: KEY,
    providerSpecificData: { customHeaders },
  });
  assert.equal(call.headers.get("anthropic-beta"), FEATURE_BETA);
});

for (const provider of ["anthropic", OFFICIAL]) {
  test(`${provider} strips a translated Chat Completions system preamble`, async (context) => {
    const instruction = `${CLI} Analyze this sentence as an example.`;
    const parts = [BILLING, SDK, instruction];
    const system = provider === OFFICIAL ? parts.map(textBlock) : parts.join("\n");
    const call = await dispatch(
      context,
      provider,
      CHAT,
      {
        model: MODEL,
        stream: false,
        max_tokens: 32,
        messages: [
          { role: "system", content: system },
          { role: "user", content: "Hello" },
        ],
      },
      provider === OFFICIAL ? compatibleCredentials() : { apiKey: KEY }
    );
    assert.equal(call.url.pathname, "/v1/messages");
    assert.deepEqual(systemTexts(call.body.system), [instruction]);
  });
}

test("Anthropic omits the system field when it contains only the leading identity", async (context) => {
  const call = await dispatch(
    context,
    "anthropic",
    NATIVE,
    nativeBody([textBlock(BILLING), textBlock(SDK)]),
    { apiKey: KEY }
  );
  assert.equal(Object.hasOwn(call.body, "system"), false);
});

test("Claude OAuth keeps the CLI identity and subscription betas", async (context) => {
  const body = {
    ...nativeBody([textBlock(CLI), textBlock("Keep this.")]),
    tools: [{ name: "Read", description: "Read an item", input_schema: { type: "object" } }],
  };
  const call = await dispatch(context, "claude", NATIVE, body, {
    accessToken: OAUTH_TOKEN,
  });
  assert.equal(call.headers.get("authorization"), `Bearer ${OAUTH_TOKEN}`);
  assert.match(call.headers.get("anthropic-beta") ?? "", /\bclaude-code-20250219\b/);
  assert.match(call.headers.get("anthropic-beta") ?? "", /\boauth-2025-04-20\b/);
  assert.ok(systemTexts(call.body.system).includes(CLI));
  assert.ok(systemTexts(call.body.system).includes("Keep this."));
});

test("a compatible connection carrying an OAuth token keeps the identity", async (context) => {
  const system = [textBlock(CLI)];
  const { providerSpecificData } = compatibleCredentials();
  const call = await dispatch(context, OFFICIAL, NATIVE, nativeBody(system), {
    accessToken: OAUTH_TOKEN,
    providerSpecificData,
  });
  assert.equal(call.headers.get("authorization"), `Bearer ${OAUTH_TOKEN}`);
  assert.match(call.headers.get("anthropic-beta") ?? "", /\bclaude-code-20250219\b/);
  assert.deepEqual(systemTexts(call.body.system), [CLI]);
});

test("a third-party compatible gateway keeps its system prompt, headers and dual authentication", async (context) => {
  const system = [textBlock(BILLING), textBlock(CLI)];
  const call = await dispatch(
    context,
    "anthropic-compatible-gateway",
    NATIVE,
    nativeBody(system),
    compatibleCredentials("https://api.anthropic.com.example.test/v1")
  );
  assert.equal(call.url.hostname, "api.anthropic.com.example.test");
  assert.equal(call.headers.get("authorization"), `Bearer ${KEY}`);
  assert.equal(call.headers.get("x-api-key"), KEY);
  assert.match(call.headers.get("anthropic-beta") ?? "", /\bclaude-code-20250219\b/);
  assert.equal(call.headers.get("x-app"), "cli");
  assert.deepEqual(systemTexts(call.body.system), [BILLING, CLI]);
});
