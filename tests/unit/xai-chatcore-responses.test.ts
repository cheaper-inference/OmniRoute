import assert from "node:assert/strict";
import test from "node:test";
import "../_setup/isolateDataDir.ts";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");

test.after(async () => {
  for (let i = 0; i < 5; i++) await new Promise((resolve) => setImmediate(resolve));
  resetDbInstance();
});

function upstreamReply(stream: boolean) {
  const message = {
    id: "msg_xai",
    type: "message",
    role: "assistant",
    status: "completed",
    content: [{ type: "output_text", text: "OK", annotations: [] }],
  };
  const response = {
    id: "resp_xai",
    object: "response",
    status: "completed",
    model: "grok-4.3",
    output: [message],
    usage: { input_tokens: 7, output_tokens: 1, total_tokens: 8 },
  };
  if (!stream) return Response.json(response);
  const events = [
    { type: "response.created", response: { ...response, status: "in_progress", output: [] } },
    {
      type: "response.output_item.added",
      output_index: 0,
      item: { ...message, content: [], status: "in_progress" },
    },
    {
      type: "response.output_text.delta",
      item_id: message.id,
      output_index: 0,
      content_index: 0,
      delta: "OK",
    },
    { type: "response.output_item.done", output_index: 0, item: message },
    { type: "response.completed", response },
  ];
  return new Response(
    events.map((e) => `event: ${e.type}\ndata: ${JSON.stringify(e)}\n\n`).join(""),
    {
      headers: { "Content-Type": "text/event-stream" },
    }
  );
}

/** The Responses upstream reports usage in `response.completed`; no `stream_options` is sent. */
function assertClientUsage(usage: Record<string, unknown>) {
  assert.equal(usage.prompt_tokens, 7);
  assert.equal(usage.completion_tokens, 1);
  assert.equal(usage.total_tokens, 8);
}

for (const stream of [false, true]) {
  const provider = stream ? "xai-oauth" : "xai";
  test(
    provider + " returns Chat Completions to the client over a Responses upstream",
    async (t) => {
      const sent: { url: string; body: Record<string, unknown> }[] = [];
      t.mock.method(globalThis, "fetch", async (url: unknown, init?: RequestInit) => {
        const body = JSON.parse(String(init?.body));
        sent.push({ url: String(url), body });
        return upstreamReply(body.stream === true);
      });
      const body = {
        model: provider + "/grok-4.3",
        messages: [{ role: "user", content: "Reply OK " + provider }],
        max_tokens: 64,
        user: "end-user-1",
        seed: 7,
        stop: ["END"],
        metadata: { trace: "t1" },
        stream,
      };
      const result = await handleChatCore({
        body: structuredClone(body),
        modelInfo: { provider, model: "grok-4.3", extendedContext: false },
        credentials: stream ? { accessToken: "test-oauth" } : { apiKey: "test-key" },
        log: { debug() {}, info() {}, warn() {}, error() {} },
        clientRawRequest: {
          endpoint: "/v1/chat/completions",
          body,
          headers: new Headers({ accept: stream ? "text/event-stream" : "application/json" }),
        },
        onCredentialsRefreshed: undefined,
        onRequestSuccess: undefined,
        onStreamFailure: undefined,
        onDisconnect: undefined,
        connectionId: undefined,
        userAgent: undefined,
        comboName: undefined,
      });
      assert.equal(result.success, true);
      const reply = await result.response.text();
      assert.equal(sent.length, 1);
      assert.equal(sent[0].url, "https://api.x.ai/v1/responses");
      const wire = sent[0].body;
      assert.ok(Array.isArray(wire.input));
      assert.equal(wire.messages, undefined);
      assert.equal(wire.max_output_tokens, 64);
      assert.equal(wire.stream_options, undefined);
      assert.equal(wire.store, false);
      assert.equal(wire.user, "end-user-1");
      assert.equal(wire.seed, 7);
      assert.equal(wire.metadata, undefined, "xAI answers 400 to metadata");
      if (stream) {
        assert.equal(wire.stream, true);
        assert.match(reply, /"chat\.completion\.chunk"/);
        assert.match(reply, /"content":"OK"/);
        assert.match(reply, /data: \[DONE\]/);
        const usages = reply
          .split("\n")
          .filter((line) => line.startsWith("data: {"))
          .map((line) => JSON.parse(line.slice("data: ".length)).usage)
          .filter(Boolean);
        assert.equal(usages.length, 1, "the client receives usage once");
        assertClientUsage(usages[0]);
      } else {
        const json = JSON.parse(reply);
        assert.equal(json.object, "chat.completion");
        assert.equal(json.choices[0].message.content, "OK");
        assertClientUsage(json.usage);
      }
    }
  );
}
