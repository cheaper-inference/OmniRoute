import test from "node:test";
import assert from "node:assert/strict";

// KEA-10841: /v1/api/chat with stream:false returned the OpenAI body unchanged.
const { transformToOllama } = await import("../../open-sse/utils/ollamaTransform.ts");

test("KEA-10841: a non-stream OpenAI JSON answer becomes one Ollama /api/chat object", async () => {
  const upstream = new Response(
    JSON.stringify({
      id: "x",
      object: "chat.completion",
      model: "cheaperinference/gpt-5.4-nano",
      choices: [{ index: 0, message: { role: "assistant", content: "OK" }, finish_reason: "stop" }],
      usage: { prompt_tokens: 5, completion_tokens: 1, total_tokens: 6 },
    }),
    { headers: { "Content-Type": "application/json" } }
  );
  const res = await transformToOllama(upstream, "cheaperinference/gpt-5.4-nano");
  const body = (await res.json()) as Record<string, unknown>;
  assert.equal(body.object, undefined, "no OpenAI object field");
  assert.equal(body.model, "cheaperinference/gpt-5.4-nano");
  assert.deepEqual(body.message, { role: "assistant", content: "OK" });
  assert.equal(body.done, true);
});

test("non-stream Ollama answers include completion metadata and preserve response headers", async () => {
  const upstream = Response.json(
    {
      object: "chat.completion",
      model: "upstream-model",
      created: 1_700_000_000,
      choices: [
        {
          message: { content: "Olá", reasoning_content: "plan", reasoning: "alias" },
          finish_reason: "length",
        },
      ],
      usage: { prompt_tokens: 7, completion_tokens: 3 },
    },
    {
      status: 201,
      statusText: "Created",
      headers: {
        "Content-Type": "Application/JSON; charset=utf-8",
        "Content-Length": "9999",
        "X-OmniRoute-Provider": "ollama",
        "X-Request-Id": "example",
      },
    }
  );
  const res = await transformToOllama(upstream, "requested-model");
  assert.equal(res.status, 201);
  assert.equal(res.statusText, "Created");
  assert.equal(res.headers.get("Content-Type"), "application/json");
  assert.equal(res.headers.get("Content-Length"), null);
  assert.equal(res.headers.get("X-OmniRoute-Provider"), "ollama");
  assert.equal(res.headers.get("X-Request-Id"), "example");
  assert.deepEqual(await res.json(), {
    model: "upstream-model",
    created_at: "2023-11-14T22:13:20.000Z",
    message: { role: "assistant", content: "Olá", thinking: "plan" },
    done: true,
    done_reason: "length",
    prompt_eval_count: 7,
    eval_count: 3,
  });
});

test("non-stream Ollama tool calls include object arguments and readable reasoning", async () => {
  const upstream = Response.json({
    object: "chat.completion",
    choices: [
      {
        message: {
          content: null,
          reasoning: "use tools",
          tool_calls: [
            { id: "one", function: { name: "weather", arguments: '{"city":"Recife"}' } },
            { id: "two", function: { name: "forecast", arguments: "{" } },
            { id: "three", function: { name: "timezone", arguments: "[]" } },
          ],
        },
        finish_reason: "tool_calls",
      },
    ],
  });
  const res = await transformToOllama(upstream, "requested-model");
  const body = await res.json();
  assert.equal(body.model, "requested-model");
  assert.equal(body.done_reason, "tool_calls");
  assert.deepEqual(body.message, {
    role: "assistant",
    content: "",
    thinking: "use tools",
    tool_calls: [
      { function: { name: "weather", arguments: { city: "Recife" } } },
      { function: { name: "forecast", arguments: {} } },
      { function: { name: "timezone", arguments: {} } },
    ],
  });
});

test("the adapter preserves a bodyless response and an unreadable JSON response", async () => {
  const bodyless = new Response(null, {
    status: 204,
    headers: { "Content-Type": "application/json" },
  });
  assert.equal(await transformToOllama(bodyless, "model"), bodyless);

  const malformed = new Response("{", { headers: { "Content-Type": "application/json" } });
  assert.equal(await transformToOllama(malformed, "model"), malformed);
  assert.equal(await malformed.text(), "{");
});
