import test from "node:test";
import assert from "node:assert/strict";

const { translateNonStreamingResponse } =
  await import("../../open-sse/handlers/responseTranslator.ts");
const { createChatPipelineHarness } = await import("../integration/_chatPipelineHarness.ts");

const harness = await createChatPipelineHarness("claude-cut-tool-call");
const messagesRoute = await import("../../src/app/api/v1/messages/route.ts");
const originalFetch = globalThis.fetch;

type Block = { type: string; text?: string; name?: string; input?: unknown };
type ClaudeReply = { content: Block[]; stop_reason: string };

const CUT = '{"command":"ls';
const WHOLE = '{"command":"pwd"}';

const call = (id: string, name: string, args: string) => ({
  id,
  type: "function",
  function: { name, arguments: args },
});

const completion = (finish: string, content: string | null, toolCalls: object[]) => ({
  id: "chatcmpl-cut",
  object: "chat.completion",
  model: "gpt-4o-mini",
  choices: [
    {
      index: 0,
      message: { role: "assistant", content, tool_calls: toolCalls },
      finish_reason: finish,
    },
  ],
  usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 },
});

const toClaude = (body: unknown) =>
  translateNonStreamingResponse(body, "openai", "claude") as ClaudeReply;

for (const [finish, stopReason] of [
  ["length", "max_tokens"],
  ["content_filter", "refusal"],
] as const) {
  test(`${finish}: a tool call cut in the middle is dropped and the text stays`, () => {
    const reply = toClaude(completion(finish, "Let me run it.", [call("call_0", "Bash", CUT)]));
    assert.equal(reply.stop_reason, stopReason);
    assert.deepEqual(
      reply.content.map((block) => block.type),
      ["text"]
    );
    assert.equal(reply.content[0].text, "Let me run it.");
  });
}

test("length: a whole call is kept next to a cut call, and the stop reason stays max_tokens", () => {
  const reply = toClaude(
    completion("length", null, [call("call_0", "Bash", WHOLE), call("call_1", "Bash", CUT)])
  );
  assert.equal(reply.stop_reason, "max_tokens");
  const uses = reply.content.filter((block) => block.type === "tool_use");
  assert.equal(uses.length, 1);
  assert.deepEqual(uses[0].input, { command: "pwd" });
});

// Without text or a whole call the reply would be empty, and a combo would stop at it.
for (const finish of ["length", "content_filter"]) {
  for (const text of [null, "", "\n"]) {
    test(`${finish}: a cut call with text ${JSON.stringify(text)} is still the typed error`, () => {
      assert.throws(
        () => toClaude(completion(finish, text, [call("call_0", "Bash", CUT)])),
        (error: Error & { code?: string }) => error.code === "malformed_tool_call_arguments"
      );
    });
  }
}

// The last three would reach the client as "end_turn" or "tool_use", with no sign of the cut.
for (const finish of [
  "tool_calls",
  "stop",
  "MAX_TOKENS",
  "SAFETY",
  "model_context_window_exceeded",
]) {
  test(`${finish}: a call with unusable arguments still fails with the typed error`, () => {
    assert.throws(
      () => toClaude(completion(finish, null, [call("call_0", "Bash", CUT)])),
      (error: Error & { code?: string }) => error.code === "malformed_tool_call_arguments"
    );
  });
}

async function postMessages(finish: string, text: string | null = "Let me run it.", combo = false) {
  await harness.resetStorage();
  await harness.seedConnection("openai", { apiKey: ["sk", "test", "0000"].join("-") });
  if (combo) {
    await harness.combosDb.createCombo({
      name: "cut-call",
      strategy: "priority",
      models: ["openai/gpt-4o-mini", "openai/gpt-4o"],
    });
  }
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
    const first = JSON.parse(String(init?.body)).model === "gpt-4o-mini";
    const reply = first
      ? completion(finish, text, [call("call_0", "Bash", CUT)])
      : completion("stop", "From the second model.", []);
    return new Response(JSON.stringify(reply), {
      headers: { "Content-Type": "application/json" },
    });
  }) as typeof fetch;
  const response = await messagesRoute.POST(
    harness.buildRequest({
      url: "http://localhost/v1/messages",
      headers: { "x-omniroute-no-cache": "true" },
      body: {
        model: combo ? "cut-call" : "openai/gpt-4o-mini",
        max_tokens: 100,
        stream: false,
        messages: [{ role: "user", content: "use a tool" }],
        tools: [
          {
            name: "Bash",
            description: "run a command",
            input_schema: {
              type: "object",
              properties: { command: { type: "string" } },
              required: ["command"],
            },
          },
        ],
      },
    })
  );
  return { status: response.status, body: await response.json() };
}

test.after(async () => {
  globalThis.fetch = originalFetch;
  await harness.cleanup();
});

test("/v1/messages: a reply cut by the token limit inside a tool call is a 200 with max_tokens", async () => {
  const { status, body } = await postMessages("length");
  assert.equal(status, 200, JSON.stringify(body));
  assert.equal(body.stop_reason, "max_tokens");
  assert.equal(body.content[0].text, "Let me run it.");
  assert.equal(
    body.content.some((block: Block) => block.type === "tool_use"),
    false
  );
});

test("/v1/messages: a cut call with no text is a 502, and a combo answers with its next model", async () => {
  const { status, body } = await postMessages("length", null);
  assert.equal(status, 502, JSON.stringify(body));
  assert.equal(body.error.code, "malformed_tool_call_arguments");

  const combo = await postMessages("length", null, true);
  assert.equal(combo.status, 200, JSON.stringify(combo.body));
  assert.equal(combo.body.content[0].text, "From the second model.");
});

test("/v1/messages: unusable arguments with finish_reason tool_calls are still a 502", async () => {
  const { status, body } = await postMessages("tool_calls");
  assert.equal(status, 502, JSON.stringify(body));
  assert.equal(body.error.code, "malformed_tool_call_arguments");
});
