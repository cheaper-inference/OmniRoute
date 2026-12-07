// @ts-nocheck
/**
 * (1) Four more client-negotiated betas (compact, mid-conversation tool changes, mid-conversation
 *     system clear, task budgets) travel through the allowlist merge when the client sent them.
 * (2) An upstream that answers 400 "Unexpected value(s) `X` for the `anthropic-beta` header" (or
 *     "invalid beta flag") is asked again once without that beta, and the rejection is remembered
 *     for the connection so later requests do not pay the extra round trip.
 *
 * Two-call tests: call N and call N+1 (N plus one turn) go through handleChatCore on the claude route.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-beta-forward-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { FORWARDABLE_CLIENT_BETAS, mergeClientAnthropicBeta } =
  await import("../../open-sse/config/anthropicHeaders.ts");

const NEW_BETAS = [
  "compact-2026-09-04",
  "mid-conversation-tool-changes-2026-07-01",
  "mid-conversation-system-clear-at-2026-08-21",
  "task-budgets-2026-03-13",
];
const EFFORT = "effort-2025-11-24";
const CONTEXT_1M = "context-1m-2025-08-07";
const CLIENT_BETAS = [
  "claude-code-20250219",
  "interleaved-thinking-2025-05-14",
  EFFORT,
  ...NEW_BETAS,
];

const originalFetch = globalThis.fetch;
const noopLog = { debug() {}, info() {}, warn() {}, error() {} };

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const conversation = () => ({
  model: "claude-sonnet-4-6",
  max_tokens: 64,
  stream: false,
  system: [{ type: "text", text: "You are terse." }],
  messages: [{ role: "user", content: [{ type: "text", text: "list files" }] }],
});
const withNextTurn = (body) => {
  const next = structuredClone(body);
  next.messages.push(
    { role: "assistant", content: [{ type: "text", text: "a.ts" }] },
    { role: "user", content: [{ type: "text", text: "and b?" }] }
  );
  return next;
};

const okReply = () =>
  new Response(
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
const betaError = (message) =>
  new Response(
    JSON.stringify({ type: "error", error: { type: "invalid_request_error", message } }),
    { status: 400, headers: { "Content-Type": "application/json" } }
  );
const unexpected = (...tokens) =>
  `Unexpected value(s) ${tokens.map((t) => `\`${t}\``).join(", ")} for the \`anthropic-beta\` header. ` +
  "Please consult our documentation at docs.anthropic.com or try again without specifying the header.";

// Sends one client request on the claude route. `replies` are the upstream answers in order
// (the last one repeats). Returns the handler result and every upstream request seen.
async function send({ connectionId, clientBeta, body, replies = [okReply] }) {
  const calls = [];
  globalThis.fetch = async (url, init = {}) => {
    calls.push({
      url: String(url),
      headers: new Headers(init.headers),
      body: JSON.parse(String(init.body || "{}")),
    });
    return replies[Math.min(calls.length - 1, replies.length - 1)]();
  };
  let result;
  try {
    result = await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider: "claude", model: "claude-sonnet-4-6", extendedContext: false },
      credentials: { apiKey: "test-claude-key", connectionId, providerSpecificData: {} },
      log: noopLog,
      clientRawRequest: {
        endpoint: "/v1/messages",
        body: structuredClone(body),
        headers: new Headers({
          accept: "application/json",
          "content-type": "application/json",
          "user-agent": "claude-cli/2.1.337 (external, cli)",
          "x-app": "cli",
          "x-claude-code-session-id": "session-beta-forward",
          ...(clientBeta ? { "anthropic-beta": clientBeta } : {}),
        }),
      },
      userAgent: "claude-cli/2.1.337 (external, cli)",
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
  return { result, calls };
}

const betaTokens = (call) => (call.headers.get("anthropic-beta") ?? "").split(",").filter(Boolean);

test("the four betas are on the forwardable client allowlist", () => {
  for (const beta of NEW_BETAS) assert.ok(FORWARDABLE_CLIENT_BETAS.includes(beta), beta);
});

test("mergeClientAnthropicBeta keeps each new beta the client sent, once, and adds none it did not", () => {
  const out = mergeClientAnthropicBeta("claude-code-20250219", CLIENT_BETAS.join(","));
  for (const beta of NEW_BETAS)
    assert.equal(out.split(",").filter((t) => t === beta).length, 1, beta);
  const none = mergeClientAnthropicBeta("claude-code-20250219", EFFORT);
  for (const beta of NEW_BETAS) assert.equal(none.split(",").includes(beta), false, beta);
});

test("two calls: the new betas reach the upstream on call N and call N+1", async () => {
  const first = conversation();
  const a = await send({
    connectionId: "conn-forward",
    clientBeta: CLIENT_BETAS.join(","),
    body: first,
  });
  const b = await send({
    connectionId: "conn-forward",
    clientBeta: CLIENT_BETAS.join(","),
    body: withNextTurn(first),
  });
  for (const { calls } of [a, b]) {
    assert.equal(calls.length, 1);
    for (const beta of NEW_BETAS) assert.ok(betaTokens(calls[0]).includes(beta), `${beta} missing`);
  }
  assert.equal(betaTokens(b.calls[0]).join(","), betaTokens(a.calls[0]).join(","));
});

test("a rejected beta is resent once without it, and call N+1 on the connection never sends it", async () => {
  const first = conversation();
  const a = await send({
    connectionId: "conn-reject",
    clientBeta: CLIENT_BETAS.join(","),
    body: first,
    replies: [() => betaError(unexpected(EFFORT)), okReply],
  });
  assert.equal(a.result.success, true, JSON.stringify(a.result).slice(0, 300));
  assert.equal(a.calls.length, 2);
  assert.ok(betaTokens(a.calls[0]).includes(EFFORT));
  assert.equal(betaTokens(a.calls[1]).includes(EFFORT), false);
  // everything else stays: the other betas and the body are identical on the resend
  assert.deepEqual(
    betaTokens(a.calls[1]),
    betaTokens(a.calls[0]).filter((t) => t !== EFFORT)
  );
  assert.deepEqual(a.calls[1].body, a.calls[0].body);

  const b = await send({
    connectionId: "conn-reject",
    clientBeta: CLIENT_BETAS.join(","),
    body: withNextTurn(first),
  });
  assert.equal(b.result.success, true);
  assert.equal(b.calls.length, 1, "the remembered rejection costs no extra round trip");
  assert.equal(betaTokens(b.calls[0]).includes(EFFORT), false);
  for (const beta of NEW_BETAS) assert.ok(betaTokens(b.calls[0]).includes(beta));
});

test("the remembered rejection belongs to its connection only", async () => {
  await send({
    connectionId: "conn-learns",
    clientBeta: CLIENT_BETAS.join(","),
    body: conversation(),
    replies: [() => betaError(unexpected(EFFORT)), okReply],
  });
  const other = await send({
    connectionId: "conn-other",
    clientBeta: CLIENT_BETAS.join(","),
    body: conversation(),
  });
  assert.equal(other.calls.length, 1);
  assert.ok(betaTokens(other.calls[0]).includes(EFFORT));
});

test("an error that names two betas drops both in one resend", async () => {
  const { result, calls } = await send({
    connectionId: "conn-two",
    clientBeta: CLIENT_BETAS.join(","),
    body: conversation(),
    replies: [() => betaError(unexpected(NEW_BETAS[0], NEW_BETAS[3])), okReply],
  });
  assert.equal(result.success, true);
  assert.equal(calls.length, 2);
  for (const beta of [NEW_BETAS[0], NEW_BETAS[3]])
    assert.equal(betaTokens(calls[1]).includes(beta), false);
  assert.ok(betaTokens(calls[1]).includes(NEW_BETAS[1]));
});

test("a nameless 'invalid beta flag' drops the context-1m beta the client sent", async () => {
  const { result, calls } = await send({
    connectionId: "conn-nameless",
    clientBeta: [...CLIENT_BETAS, CONTEXT_1M].join(","),
    body: conversation(),
    replies: [() => betaError("invalid beta flag"), okReply],
  });
  assert.equal(result.success, true);
  assert.equal(calls.length, 2);
  assert.ok(betaTokens(calls[0]).includes(CONTEXT_1M));
  assert.equal(betaTokens(calls[1]).includes(CONTEXT_1M), false);
  assert.ok(betaTokens(calls[1]).includes(EFFORT));
});

test("a beta that is still rejected on the resend is returned to the client, with no third request", async () => {
  const { result, calls } = await send({
    connectionId: "conn-twice",
    clientBeta: CLIENT_BETAS.join(","),
    body: conversation(),
    replies: [() => betaError(unexpected(EFFORT)), () => betaError(unexpected(NEW_BETAS[1]))],
  });
  assert.equal(calls.length, 2);
  assert.equal(result.success, false);
  assert.equal(result.status, 400);
});

test("no retry: an identity beta, a beta that was not sent, or another 400", async () => {
  for (const message of [
    unexpected("claude-code-20250219"),
    unexpected("some-beta-the-client-never-sent-2026-01-01"),
    "messages: text content blocks must be non-empty",
  ]) {
    const { result, calls } = await send({
      connectionId: "conn-noretry",
      clientBeta: CLIENT_BETAS.join(","),
      body: conversation(),
      replies: [() => betaError(message)],
    });
    assert.equal(calls.length, 1, message);
    assert.equal(result.success, false, message);
    assert.equal(result.status, 400, message);
  }
});
