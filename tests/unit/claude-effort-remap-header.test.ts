/**
 * When OmniRoute lowers a reasoning effort for a Claude target (max/xhigh to high on a model
 * without them, minimal to no thinking), the response says so in X-OmniRoute-Effort-Applied.
 * A request whose effort is kept as asked gets no such header.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { claudeEffortRemap } from "../../open-sse/translator/request/openai-to-claude/thinkingConfig.ts";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("claude-effort-remap");
const providersDb = await import("../../src/lib/db/providers.ts");
const { buildClaudeResponse, buildRequest, handleChat, resetStorage, seedConnection } = harness;

test.beforeEach(async () => {
  await resetStorage();
  await seedConnection("claude", { apiKey: "sk-ant-remap-test" });
});
test.after(harness.cleanup);

const HEADER = "X-OmniRoute-Effort-Applied";
type UpstreamBody = { thinking?: { type?: string }; output_config?: { effort?: string } };
const remap = (effort: string, model: string) =>
  claudeEffortRemap({ reasoning_effort: effort }, model);

test("max on a Claude model without max is reported as high", () => {
  assert.deepEqual(remap("max", "claude-sonnet-4-5-20250929"), {
    requested: "max",
    effective: "high",
  });
});

test("xhigh on a Claude model without xhigh is reported as high", () => {
  assert.deepEqual(remap("xhigh", "claude-sonnet-4-6"), { requested: "xhigh", effective: "high" });
});

test("minimal on a manual-thinking Claude model is reported as none", () => {
  assert.deepEqual(remap("minimal", "claude-sonnet-4-5-20250929"), {
    requested: "minimal",
    effective: "none",
  });
});

test("an effort the model keeps is not reported", () => {
  assert.equal(remap("max", "claude-opus-4-8"), null);
  assert.equal(remap("high", "claude-sonnet-4-5-20250929"), null);
  assert.equal(remap("low", "claude-sonnet-4-5-20250929"), null);
  assert.equal(remap("none", "claude-sonnet-4-5-20250929"), null);
});

test("an explicit thinking object wins, so no effort is reported", () => {
  const body = { reasoning_effort: "max", thinking: { type: "enabled", budget_tokens: 2048 } };
  assert.equal(claudeEffortRemap(body, "claude-sonnet-4-5"), null);
});

function buildClaudeStreamResponse() {
  const event = (name: string, data: unknown) =>
    `event: ${name}\ndata: ${JSON.stringify(data)}\n\n`;
  const message = { id: "msg_s", type: "message", role: "assistant", model: "claude-sonnet-4-5" };
  return new Response(
    [
      event("message_start", {
        type: "message_start",
        message: { ...message, usage: { input_tokens: 5, output_tokens: 0 } },
      }),
      event("content_block_start", {
        type: "content_block_start",
        index: 0,
        content_block: { type: "text", text: "" },
      }),
      event("content_block_delta", {
        type: "content_block_delta",
        index: 0,
        delta: { type: "text_delta", text: "ok" },
      }),
      event("content_block_stop", { type: "content_block_stop", index: 0 }),
      event("message_delta", {
        type: "message_delta",
        delta: { stop_reason: "end_turn" },
        usage: { output_tokens: 2 },
      }),
      event("message_stop", { type: "message_stop" }),
    ].join(""),
    { status: 200, headers: { "Content-Type": "text/event-stream" } }
  );
}

async function send(model: string, effort: string, stream = false) {
  let upstream: UpstreamBody | null = null;
  globalThis.fetch = async (_url, init) => {
    upstream = JSON.parse(String(init?.body));
    return stream ? buildClaudeStreamResponse() : buildClaudeResponse("ok");
  };
  const response = await handleChat(
    buildRequest({
      body: {
        model,
        stream,
        reasoning_effort: effort,
        messages: [{ role: "user", content: "hi" }],
      },
    })
  );
  await response.text();
  assert.equal(response.status, 200);
  return { response, upstream: upstream as UpstreamBody | null };
}

test("a lowered max reaches the client as a response header and matches the upstream body", async () => {
  const { response, upstream } = await send("claude/claude-sonnet-4-5-20250929", "max");
  assert.equal(response.headers.get(HEADER), "requested=max; effective=high");
  assert.equal(upstream?.thinking?.type, "enabled");
  assert.equal(upstream?.output_config?.effort, undefined);
});

test("the header is also sent on a streaming response", async () => {
  const { response } = await send("claude/claude-sonnet-4-5-20250929", "max", true);
  assert.equal(response.headers.get(HEADER), "requested=max; effective=high");
});

test("minimal sends no thinking upstream and says so", async () => {
  const { response, upstream } = await send("claude/claude-sonnet-4-5-20250929", "minimal");
  assert.equal(response.headers.get(HEADER), "requested=minimal; effective=none");
  assert.equal(upstream?.thinking, undefined);
});

test("an effort that is kept as asked gets no header", async () => {
  const { response } = await send("claude/claude-sonnet-4-5-20250929", "high");
  assert.equal(response.headers.get(HEADER), null);
});

// Paths that set the upstream effort on their own: the header would report a value
// that was never sent, so they get none.
type CapturedUpstream = { output_config?: { effort?: string } } | null;

async function sendAndCapture(model: string, effort: string) {
  let upstream: CapturedUpstream = null;
  globalThis.fetch = async (_url, init) => {
    try {
      upstream = JSON.parse(String(init?.body));
    } catch {
      // not a JSON request body: keep the last captured one
    }
    return buildClaudeStreamResponse();
  };
  const response = await handleChat(
    buildRequest({
      body: {
        model,
        stream: true,
        reasoning_effort: effort,
        messages: [{ role: "user", content: "hi" }],
      },
    })
  );
  await response.text();
  assert.equal(response.status, 200);
  return { response, upstream: upstream as CapturedUpstream };
}

test("kimi-coding sends the effort as asked, so no effort header is reported", async () => {
  await seedConnection("kimi-coding-apikey");
  const { response, upstream } = await sendAndCapture(
    "kimi-coding-apikey/kimi-for-coding",
    "minimal"
  );
  assert.equal(upstream?.output_config?.effort, "minimal");
  assert.equal(response.headers.get(HEADER), null);
});

test("the Claude Code compatible path maps the effort itself, so no effort header is reported", async () => {
  const providerSpecificData = {
    baseUrl: "https://gateway.example",
    chatPath: "/v1/messages",
    modelsPath: "/v1/models",
  };
  await providersDb.createProviderNode({
    id: "anthropic-compatible-cc-effort",
    type: "anthropic-compatible",
    name: "Effort CC node",
    prefix: "cceff",
    ...providerSpecificData,
  });
  await seedConnection("anthropic-compatible-cc-effort", { providerSpecificData });
  const { response, upstream } = await sendAndCapture(
    "cceff/claude-sonnet-4-5-20250929",
    "minimal"
  );
  assert.ok(
    ["high", "xhigh"].includes(String(upstream?.output_config?.effort)),
    `the bridge sends its own mapping, got ${upstream?.output_config?.effort}`
  );
  assert.equal(response.headers.get(HEADER), null);
});
