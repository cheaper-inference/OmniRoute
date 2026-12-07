// @ts-nocheck
/**
 * Claude Code sends `tool-provenance-2026-10-26` and, while it is negotiated, tags tool
 * definitions with `ownership_metadata`. The beta was not on FORWARDABLE_CLIENT_BETAS, so the
 * allowlist merge dropped it and the upstream got the tagged tools without the beta that gates them.
 *
 * Two-call tests: call N and call N+1 (N plus one tool turn) go through handleChatCore on the claude
 * route; the beta must reach the upstream on both, with the tool definitions unchanged.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-tool-provenance-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { FORWARDABLE_CLIENT_BETAS, mergeClientAnthropicBeta } =
  await import("../../open-sse/config/anthropicHeaders.ts");

const PROVENANCE_BETA = "tool-provenance-2026-10-26";
const CLIENT_BETAS = [
  "claude-code-20250219",
  "interleaved-thinking-2025-05-14",
  "context-management-2025-06-27",
  "effort-2025-11-24",
  PROVENANCE_BETA,
].join(",");

const originalFetch = globalThis.fetch;
const noopLog = { debug() {}, info() {}, warn() {}, error() {} };

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const schema = { type: "object", properties: { command: { type: "string" } } };
const tools = [
  {
    name: "Bash",
    description: "Run a command",
    input_schema: schema,
    ownership_metadata: { verified: false, owner: "mcp" },
  },
  { name: "Read", description: "Read a file", input_schema: schema },
];
const conversation = () => ({
  model: "claude-sonnet-4-6",
  max_tokens: 64,
  stream: false,
  system: [{ type: "text", text: "You are terse." }],
  tools: structuredClone(tools),
  messages: [
    { role: "user", content: [{ type: "text", text: "list files" }] },
    {
      role: "assistant",
      content: [{ type: "tool_use", id: "toolu_1", name: "Bash", input: { command: "ls" } }],
    },
    { role: "user", content: [{ type: "tool_result", tool_use_id: "toolu_1", content: "a.ts" }] },
  ],
});
const withNextTurn = (body) => {
  const next = structuredClone(body);
  next.messages.push(
    {
      role: "assistant",
      content: [{ type: "tool_use", id: "toolu_2", name: "Read", input: { path: "a.ts" } }],
    },
    {
      role: "user",
      content: [{ type: "tool_result", tool_use_id: "toolu_2", content: "export {}" }],
    }
  );
  return next;
};

// Sends one client request on the claude route and returns what the upstream received.
async function send({ credentials, clientBeta, body }) {
  let captured = null;
  globalThis.fetch = async (url, init = {}) => {
    captured = {
      url: String(url),
      headers: new Headers(init.headers),
      body: JSON.parse(String(init.body || "{}")),
    };
    return new Response(
      JSON.stringify({
        id: "msg_test",
        type: "message",
        role: "assistant",
        model: "claude-sonnet-4-6",
        content: [{ type: "text", text: "OK" }],
        stop_reason: "end_turn",
        usage: { input_tokens: 4, output_tokens: 1 },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  };
  try {
    const result = await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider: "claude", model: "claude-sonnet-4-6", extendedContext: false },
      credentials,
      log: noopLog,
      clientRawRequest: {
        endpoint: "/v1/messages",
        body: structuredClone(body),
        headers: new Headers({
          accept: "application/json",
          "content-type": "application/json",
          "user-agent": "claude-cli/2.1.337 (external, cli)",
          "x-app": "cli",
          "x-claude-code-session-id": "session-tool-provenance",
          ...(clientBeta ? { "anthropic-beta": clientBeta } : {}),
        }),
      },
      userAgent: "claude-cli/2.1.337 (external, cli)",
    });
    assert.equal(result.success, true, JSON.stringify(result).slice(0, 300));
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.ok(captured, "no upstream request was made");
  assert.ok(captured.url.startsWith("https://api.anthropic.com/v1/messages"));
  return captured;
}

const betaTokens = (upstream) => (upstream.headers.get("anthropic-beta") ?? "").split(",");

test("the provenance beta is on the forwardable client allowlist", () => {
  assert.ok(FORWARDABLE_CLIENT_BETAS.includes(PROVENANCE_BETA));
});

test("mergeClientAnthropicBeta keeps the provenance beta the client sent, once, after the base", () => {
  const out = mergeClientAnthropicBeta("claude-code-20250219,oauth-2025-04-20", CLIENT_BETAS);
  const tokens = out.split(",");
  assert.equal(tokens.filter((token) => token === PROVENANCE_BETA).length, 1);
  assert.deepEqual(tokens.slice(0, 2), ["claude-code-20250219", "oauth-2025-04-20"]);
});

test("mergeClientAnthropicBeta does not add the provenance beta the client did not send", () => {
  const out = mergeClientAnthropicBeta("claude-code-20250219", "effort-2025-11-24");
  assert.equal(out.split(",").includes(PROVENANCE_BETA), false);
});

for (const [label, credentials] of [
  ["API key", { apiKey: "test-claude-key", providerSpecificData: {} }],
  ["access token", { accessToken: "synthetic-access-token", providerSpecificData: {} }],
]) {
  test(`two calls (${label}): the provenance beta and the tool definitions reach the upstream both times`, async () => {
    const first = conversation();
    const a = await send({ credentials, clientBeta: CLIENT_BETAS, body: first });
    const b = await send({ credentials, clientBeta: CLIENT_BETAS, body: withNextTurn(first) });

    for (const upstream of [a, b]) {
      assert.ok(betaTokens(upstream).includes(PROVENANCE_BETA), "provenance beta missing upstream");
      assert.deepEqual(upstream.body.tools[0].ownership_metadata, {
        verified: false,
        owner: "mcp",
      });
    }
    assert.equal(JSON.stringify(b.body.tools), JSON.stringify(a.body.tools), "tools differ");
    assert.equal(betaTokens(b).join(","), betaTokens(a).join(","), "beta header differs");
  });
}

test("a client that did not negotiate the provenance beta does not get it", async () => {
  const upstream = await send({
    credentials: { accessToken: "synthetic-access-token", providerSpecificData: {} },
    clientBeta: "claude-code-20250219,effort-2025-11-24",
    body: conversation(),
  });
  assert.equal(betaTokens(upstream).includes(PROVENANCE_BETA), false);
});
