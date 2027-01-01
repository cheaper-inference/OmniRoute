import test from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";

import { VertexExecutor } from "../../open-sse/executors/vertex.ts";

// Vertex Claude answers rawPredict with one JSON body. For a streaming request `VertexExecutor` rebuilds an
// Anthropic event stream from it (`synthesizeClaudeSse`). That stream dropped the `signature` of a thinking block and
// every `redacted_thinking` block. Anthropic needs the signed thinking back unchanged in the next turn of a tool use,
// and the Claude to OpenAI translator already reads `signature_delta` and `redacted_thinking` events.

const { privateKey } = generateKeyPairSync("rsa", {
  modulusLength: 2048,
  privateKeyEncoding: { type: "pkcs8", format: "pem" },
  publicKeyEncoding: { type: "spki", format: "pem" },
});

type SseEvent = {
  type: string;
  index?: number;
  content_block?: Record<string, unknown>;
  delta?: Record<string, unknown>;
};

async function synthesize(content: unknown[]): Promise<SseEvent[]> {
  const executor = new VertexExecutor();
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({
        id: "msg_v1",
        type: "message",
        role: "assistant",
        model: "claude-sonnet-4-6",
        content,
        stop_reason: "tool_use",
        stop_sequence: null,
        usage: { input_tokens: 10, output_tokens: 20 },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  try {
    const result = await executor.execute({
      model: "claude-sonnet-4-6",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: true,
      credentials: {
        apiKey: JSON.stringify({
          project_id: "vertex-project-123",
          client_email: "svc@example.iam.gserviceaccount.com",
          private_key: privateKey,
        }),
        accessToken: "fixture",
      },
    });
    return (await result.response.text())
      .split(/\r?\n/)
      .filter((line) => line.startsWith("data:"))
      .map((line) => JSON.parse(line.slice(5).trim()) as SseEvent);
  } finally {
    globalThis.fetch = originalFetch;
  }
}

const shape = (events: SseEvent[]) =>
  events.map((event) => `${event.type}:${event.delta?.type ?? event.content_block?.type ?? ""}`);

test("a signed thinking block gets a signature_delta after its thinking_delta", async () => {
  const events = await synthesize([
    { type: "thinking", thinking: "let me think", signature: "SIG123" },
    { type: "text", text: "done" },
  ]);
  assert.deepEqual(shape(events).slice(0, 6), [
    "message_start:",
    "content_block_start:thinking",
    "content_block_delta:thinking_delta",
    "content_block_delta:signature_delta",
    "content_block_stop:",
    "content_block_start:text",
  ]);
  const signature = events.find((event) => event.delta?.type === "signature_delta");
  assert.equal(signature?.delta?.signature, "SIG123");
  assert.equal(signature?.index, 0);
});

test("a thinking block with no text but a signature still gets its signature_delta", async () => {
  const events = await synthesize([{ type: "thinking", thinking: "", signature: "SIG-ONLY" }]);
  assert.deepEqual(shape(events).slice(1, 4), [
    "content_block_start:thinking",
    "content_block_delta:signature_delta",
    "content_block_stop:",
  ]);
});

test("a thinking block with no signature gets no signature_delta", async () => {
  const events = await synthesize([{ type: "thinking", thinking: "plain" }]);
  assert.equal(
    events.some((event) => event.delta?.type === "signature_delta"),
    false
  );
});

test("a redacted_thinking block is sent as a content_block_start with its data", async () => {
  const events = await synthesize([
    { type: "redacted_thinking", data: "REDACTED-OPAQUE" },
    { type: "tool_use", id: "toolu_1", name: "f", input: { a: 1 } },
  ]);
  assert.deepEqual(shape(events).slice(1, 5), [
    "content_block_start:redacted_thinking",
    "content_block_stop:",
    "content_block_start:tool_use",
    "content_block_delta:input_json_delta",
  ]);
  const redacted = events.find((event) => event.content_block?.type === "redacted_thinking");
  assert.equal(redacted?.content_block?.data, "REDACTED-OPAQUE");
  assert.equal(redacted?.index, 0);
});

test("a text and tool_use reply keeps its event sequence", async () => {
  const events = await synthesize([
    { type: "text", text: "hi" },
    { type: "tool_use", id: "toolu_1", name: "f", input: {} },
  ]);
  assert.deepEqual(shape(events), [
    "message_start:",
    "content_block_start:text",
    "content_block_delta:text_delta",
    "content_block_stop:",
    "content_block_start:tool_use",
    "content_block_delta:input_json_delta",
    "content_block_stop:",
    "message_delta:",
    "message_stop:",
  ]);
});

test("a streaming Messages request through the route keeps signature and redacted thinking", async () => {
  const { createChatPipelineHarness } = await import("../integration/_chatPipelineHarness.ts");
  const harness = await createChatPipelineHarness("vertex-synthesize-thinking");
  const { POST } = await import("../../src/app/api/v1/messages/route.ts");
  try {
    await harness.seedConnection("vertex", {
      apiKey: JSON.stringify({
        project_id: "vertex-project-123",
        client_email: "svc@example.iam.gserviceaccount.com",
        private_key: privateKey,
      }),
    });
    globalThis.fetch = async (input) =>
      String(input instanceof Request ? input.url : input).includes("oauth2")
        ? Response.json({ access_token: "test-access-token", expires_in: 3600 })
        : Response.json({
            id: "msg_v1",
            type: "message",
            role: "assistant",
            model: "claude-sonnet-4-6",
            content: [
              { type: "thinking", thinking: "let me think", signature: "SIG123" },
              { type: "redacted_thinking", data: "REDACTED-OPAQUE" },
              { type: "text", text: "done" },
            ],
            stop_reason: "end_turn",
            usage: { input_tokens: 10, output_tokens: 20 },
          });

    const response = await POST(
      harness.buildRequest({
        url: "http://localhost/v1/messages",
        body: {
          model: "vertex/claude-sonnet-4-6",
          stream: true,
          max_tokens: 2048,
          thinking: { type: "enabled", budget_tokens: 1024 },
          messages: [{ role: "user", content: "hi" }],
        },
      })
    );
    const text = await response.text();

    assert.equal(response.status, 200, text);
    assert.match(text, /"signature":"SIG123"/);
    assert.match(text, /"data":"REDACTED-OPAQUE"/);
  } finally {
    await harness.cleanup();
  }
});
