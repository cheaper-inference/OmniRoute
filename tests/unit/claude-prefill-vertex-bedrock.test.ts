import assert from "node:assert/strict";
import test from "node:test";

import { stripTrailingAssistantForProvider } from "../../open-sse/services/contextManager.ts";
import { BedrockExecutor, openAIToBedrockConverse } from "../../open-sse/executors/bedrock.ts";
import { VertexExecutor } from "../../open-sse/executors/vertex.ts";

// Claude 4.6 and later (and every 5.x model) answer 400 "This model does not support
// assistant message prefill" to a request whose last turn is `assistant`. The native API,
// Vertex AI and Bedrock all behave the same. Older Claude models and the other models these
// two hosts serve still accept a trailing assistant turn.

const history = [
  { role: "user", content: "Name a colour." },
  { role: "assistant", content: "Blue" },
];

const REJECT: Array<[string, string]> = [
  ["vertex", "claude-opus-4-8"],
  ["vertex", "claude-sonnet-4-6"],
  ["vertex", "claude-opus-5-5"],
  ["vertex", "claude-sonnet-5@20261001"],
  ["vertex", "claude-fable-5-1"],
  ["bedrock", "anthropic.claude-opus-4-6"],
  ["bedrock", "us.anthropic.claude-sonnet-4-6-v1:0"],
  ["bedrock", "global.anthropic.claude-opus-5-5-v1:0"],
  ["bedrock", "anthropic.claude-haiku-5-5"],
];

const ACCEPT: Array<[string, string]> = [
  ["vertex", "claude-sonnet-4-5"],
  ["vertex", "claude-opus-4-1@20250805"],
  ["vertex", "claude-opus-4-20250514"],
  ["vertex", "claude-haiku-4-5@20251001"],
  ["vertex", "gemini-3.5-flash"],
  ["vertex", "deepseek-ai/deepseek-v3.2-maas"],
  ["bedrock", "anthropic.claude-sonnet-4-5-20250929-v1:0"],
  ["bedrock", "anthropic.claude-3-7-sonnet-20250219-v1:0"],
  ["bedrock", "us.meta.llama4-maverick-17b-instruct-v1:0"],
  ["bedrock", "amazon.nova-pro-v1:0"],
];

for (const [provider, model] of REJECT) {
  test(`${provider}/${model}: a trailing assistant turn is dropped`, () => {
    assert.deepEqual(stripTrailingAssistantForProvider(history, provider, model), [history[0]]);
  });
}

for (const [provider, model] of ACCEPT) {
  test(`${provider}/${model}: a trailing assistant turn is kept`, () => {
    assert.equal(stripTrailingAssistantForProvider(history, provider, model), history);
  });
}

test("vertex: a lone assistant message is kept, so the request never carries an empty messages array", async () => {
  const lone = [{ role: "assistant", content: "Blue" }];
  assert.equal(stripTrailingAssistantForProvider(lone, "vertex", "claude-opus-4-8"), lone);

  const sent: Array<{ body: Record<string, unknown> }> = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (_url: string, options?: { body?: string }) => {
    sent.push({ body: JSON.parse(String(options?.body || "{}")) });
    return new Response(
      JSON.stringify({
        id: "msg_1",
        type: "message",
        role: "assistant",
        model: "claude-opus-4-8",
        content: [{ type: "text", text: "ok" }],
        stop_reason: "end_turn",
        usage: { input_tokens: 3, output_tokens: 1 },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }) as typeof fetch;
  try {
    await new VertexExecutor().execute({
      model: "claude-opus-4-8",
      body: {
        max_tokens: 64,
        messages: [{ role: "assistant", content: [{ type: "text", text: "Blue" }] }],
      },
      stream: false,
      credentials: {
        accessToken: "synthetic-access-token",
        providerSpecificData: { projectId: "proj-test", region: "us-east5" },
      },
    } as never);
    const messages = sent[0].body.messages as Array<{ role: string }>;
    assert.deepEqual(
      messages.map((m) => m.role),
      ["assistant"],
      "the only message must be sent, not an empty array"
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("without a model id the host keeps today's behaviour", () => {
  assert.equal(stripTrailingAssistantForProvider(history, "vertex"), history);
  assert.equal(stripTrailingAssistantForProvider(history, "bedrock"), history);
});

test("vertex: a Claude Messages request ending on assistant is sent ending on user", async () => {
  const sent: Array<{ url: string; body: Record<string, unknown> }> = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (url: string, options?: { body?: string }) => {
    sent.push({ url: String(url), body: JSON.parse(String(options?.body || "{}")) });
    return new Response(
      JSON.stringify({
        id: "msg_1",
        type: "message",
        role: "assistant",
        model: "claude-opus-4-8",
        content: [{ type: "text", text: "ok" }],
        stop_reason: "end_turn",
        usage: { input_tokens: 3, output_tokens: 1 },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }) as typeof fetch;
  try {
    const run = (model: string) =>
      new VertexExecutor().execute({
        model,
        body: {
          max_tokens: 64,
          messages: [
            { role: "user", content: "Name a colour." },
            { role: "assistant", content: [{ type: "text", text: "Blue" }] },
          ],
        },
        stream: false,
        credentials: {
          accessToken: "synthetic-access-token",
          providerSpecificData: { projectId: "proj-test", region: "us-east5" },
        },
      } as never);

    await run("claude-opus-4-8");
    const messages = sent[0].body.messages as Array<{ role: string }>;
    assert.deepEqual(
      messages.map((m) => m.role),
      ["user"],
      "claude-opus-4-8 on Vertex must not receive a trailing assistant turn"
    );

    await run("claude-sonnet-4-5");
    const older = sent[1].body.messages as Array<{ role: string }>;
    assert.deepEqual(
      older.map((m) => m.role),
      ["user", "assistant"],
      "claude-sonnet-4-5 still accepts prefill and keeps it"
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

function bedrockClient(sent: Array<{ input: Record<string, unknown> }>) {
  return new BedrockExecutor(() => ({
    send: async (command: { input: Record<string, unknown> }) => {
      sent.push(command);
      return {
        output: { message: { content: [{ text: "ok" }] } },
        stopReason: "end_turn",
        usage: { inputTokens: 1, outputTokens: 1, totalTokens: 2 },
      };
    },
  }));
}

test("bedrock: a Claude 4.6+ Converse request never ends on an assistant turn", async () => {
  const sent: Array<{ input: Record<string, unknown> }> = [];
  const executor = bedrockClient(sent);
  const credentials = {
    apiKey: "synthetic-test-key",
    providerSpecificData: { region: "eu-west-2" },
  };
  const body = { messages: history, max_tokens: 16 };

  await executor.execute({
    model: "anthropic.claude-opus-4-8",
    body,
    stream: false,
    credentials,
  } as never);
  await executor.execute({
    model: "anthropic.claude-sonnet-4-5-20250929-v1:0",
    body,
    stream: false,
    credentials,
  } as never);

  const roles = (i: number) =>
    (sent[i].input.messages as Array<{ role: string }>).map((m) => m.role);
  assert.deepEqual(roles(0), ["user"], "Claude Opus 4.8 must not receive a prefill");
  assert.deepEqual(roles(1), ["user", "assistant"], "Claude Sonnet 4.5 keeps its prefill");
});

test("bedrock: an assistant turn whose tool call has no result is not left as a prefill", () => {
  const payload = openAIToBedrockConverse("anthropic.claude-opus-4-8", {
    messages: [
      { role: "user", content: "List the files." },
      {
        role: "assistant",
        content: null,
        tool_calls: [{ id: "call_1", type: "function", function: { name: "ls", arguments: "{}" } }],
      },
    ],
  });
  assert.equal(payload.messages.at(-1)?.role, "user");
});

test("bedrock: the only message is never removed", () => {
  const payload = openAIToBedrockConverse("anthropic.claude-opus-4-8", {
    messages: [{ role: "assistant", content: "Blue" }],
  });
  assert.equal(payload.messages.length, 1);
});
