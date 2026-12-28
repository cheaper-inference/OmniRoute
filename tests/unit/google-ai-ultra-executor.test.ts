/**
 * google-ai-ultra-hermes executor — the Interactions wire Hermes speaks.
 *
 * Pins the request translation (steps, system, skip-signature ahead of tools,
 * bare model ids), the non-stream response mapping and the SSE translation.
 * A fake fetch stands in for the upstream.
 */
import assert from "node:assert/strict";
import test, { afterEach } from "node:test";

import { GoogleAiUltraExecutor } from "../../open-sse/executors/googleAiUltra.ts";

const originalFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = originalFetch;
});

const credentials = { accessToken: "at", providerSpecificData: {} };

type Captured = { url: string; body: Record<string, unknown> };

function stubFetch(respond: (captured: Captured) => Response) {
  const calls: Captured[] = [];
  globalThis.fetch = (async (url: string, init: RequestInit = {}) => {
    const captured = { url: String(url), body: JSON.parse(String(init.body)) };
    calls.push(captured);
    return respond(captured);
  }) as typeof fetch;
  return calls;
}

async function execute(body: Record<string, unknown>, stream = false) {
  const executor = new GoogleAiUltraExecutor();
  const result = await executor.execute({
    model: String(body.model ?? "gemini-4-hydrogen"),
    body,
    stream,
    credentials,
  });
  return result instanceof Response ? result : result.response;
}

test("a tool-calling history opens with the skip signature and carries the steps", async () => {
  const calls = stubFetch(
    () =>
      new Response(JSON.stringify({ status: "completed", steps: [], usage: {} }), { status: 200 })
  );
  await execute({
    model: "gemini-4-hydrogen-high",
    messages: [
      { role: "system", content: "be brief" },
      {
        role: "assistant",
        content: "checking",
        tool_calls: [
          { id: "c1", type: "function", function: { name: "read", arguments: '{"p":"a"}' } },
        ],
      },
      { role: "tool", tool_call_id: "c1", name: "read", content: "done" },
      { role: "user", content: "and now?" },
    ],
    tools: [{ type: "function", function: { name: "read", parameters: { type: "object" } } }],
    max_tokens: 120,
    temperature: 0.5,
  });
  const sent = calls[0];
  assert.equal(
    sent.url,
    "https://generativelanguage.googleapis.com/v1beta/interactions:createPerUserQuota"
  );
  assert.equal(sent.body.model, "gemini-4-hydrogen", "the effort suffix never reaches the wire");
  assert.equal(sent.body.system_instruction, "be brief");
  assert.equal(sent.body.store, false);
  const generation = sent.body.generation_config as Record<string, unknown>;
  assert.equal(generation.max_output_tokens, 120);
  assert.equal(generation.thinking_level, "high");
  assert.equal("temperature" in generation, false, "Gemini 4 rejects sampling params");
  const steps = sent.body.input as Array<Record<string, unknown>>;
  assert.equal(steps[0].type, "thought");
  assert.equal(steps[0].signature, "skip_thought_signature_validator");
  assert.equal(steps[1].type, "model_output");
  assert.deepEqual(steps[2], {
    type: "function_call",
    id: "c1",
    name: "read",
    arguments: { p: "a" },
  });
  assert.deepEqual(steps[3], {
    type: "function_result",
    call_id: "c1",
    name: "read",
    result: "done",
  });
  assert.equal(steps[4].type, "user_input");
  assert.deepEqual(sent.body.tools, [
    { type: "function", name: "read", parameters: { type: "object" } },
  ]);
});

test("data-url images survive, remote ones are dropped", async () => {
  const calls = stubFetch(
    () =>
      new Response(JSON.stringify({ status: "completed", steps: [], usage: {} }), { status: 200 })
  );
  await execute({
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: "look" },
          { type: "image_url", image_url: { url: "data:image/png;base64,AAAA" } },
          { type: "image_url", image_url: { url: "https://x/y.png" } },
        ],
      },
    ],
  });
  const steps = calls[0].body.input as Array<Record<string, unknown>>;
  assert.equal(steps[0].type, "user_input");
  assert.deepEqual(steps[0].content, [
    { type: "text", text: "look" },
    { type: "image", mime_type: "image/png", data: "AAAA" },
  ]);
});

test("a completion maps steps back to an OpenAI message with reasoning and tool calls", async () => {
  stubFetch(
    () =>
      new Response(
        JSON.stringify({
          status: "completed",
          steps: [
            { type: "thought", signature: "s1", summary: [{ type: "text", text: "thinking" }] },
            { type: "model_output", content: [{ type: "text", text: "hello" }] },
            { type: "function_call", id: "c9", name: "read", arguments: { p: "b" } },
          ],
          usage: {
            total_input_tokens: 5,
            total_output_tokens: 7,
            total_thought_tokens: 3,
            total_tokens: 15,
          },
        }),
        { status: 200 }
      )
  );
  const response = await execute({ messages: [{ role: "user", content: "hi" }] });
  const payload = await response.json();
  assert.equal(payload.choices[0].message.content, "hello");
  assert.equal(payload.choices[0].message.reasoning_content, "thinking");
  assert.equal(payload.choices[0].finish_reason, "tool_calls");
  assert.equal(payload.choices[0].message.tool_calls[0].function.name, "read");
  assert.equal(payload.usage.completion_tokens, 10);
  assert.equal(payload.usage.completion_tokens_details.reasoning_tokens, 3);
});

test("the stream translates steps to OpenAI chunks and finishes with usage", async () => {
  const events = [
    { event_type: "step.start", index: 0, step: { type: "thought", signature: "s1" } },
    {
      event_type: "step.delta",
      index: 0,
      delta: { type: "thought_summary", content: { type: "text", text: "hmm" } },
    },
    { event_type: "step.start", index: 1, step: { type: "model_output", content: [] } },
    { event_type: "step.delta", index: 1, delta: { type: "text", text: "hola" } },
    {
      event_type: "interaction.completed",
      interaction: {
        status: "completed",
        usage: { total_input_tokens: 2, total_output_tokens: 4, total_tokens: 6 },
      },
    },
  ];
  const sse = events.map((event) => `data: ${JSON.stringify(event)}\n\n`).join("");
  stubFetch(
    () =>
      new Response(sse, {
        status: 200,
        headers: { "content-type": "text/event-stream" },
      })
  );
  const response = await execute({ messages: [{ role: "user", content: "hi" }] }, true);
  const text = await response.text();
  const chunks = text
    .split("\n\n")
    .filter((block) => block.startsWith("data: ") && block !== "data: [DONE]")
    .map((block) => JSON.parse(block.slice(6)));
  const reasoning = chunks.filter((chunk) => chunk.choices[0].delta.reasoning_content);
  assert.equal(reasoning.length, 1);
  assert.ok(chunks.some((chunk) => chunk.choices[0].delta.content === "hola"));
  const finish = chunks.at(-1);
  assert.equal(finish.choices[0].finish_reason, "stop");
  assert.equal(finish.usage.prompt_tokens, 2);
  assert.ok(text.endsWith("data: [DONE]\n\n"));
});

test("a streamed tool call becomes OpenAI tool_call deltas with its signature", async () => {
  const events = [
    {
      event_type: "step.start",
      index: 0,
      step: { type: "thought", signature: "skip_thought_signature_validator" },
    },
    {
      event_type: "step.start",
      index: 1,
      step: { type: "function_call", id: "c1", name: "read", arguments: {} },
    },
    { event_type: "step.delta", index: 1, delta: { type: "arguments_delta", arguments: '{"p":' } },
    { event_type: "step.delta", index: 1, delta: { type: "arguments_delta", arguments: '"a"}' } },
    {
      event_type: "interaction.completed",
      interaction: {
        status: "completed",
        usage: { total_input_tokens: 1, total_output_tokens: 2 },
      },
    },
  ];
  stubFetch(
    () =>
      new Response(events.map((event) => `data: ${JSON.stringify(event)}\n\n`).join(""), {
        status: 200,
        headers: { "content-type": "text/event-stream" },
      })
  );
  const response = await execute({ messages: [{ role: "user", content: "go" }] }, true);
  const text = await response.text();
  const chunks = text
    .split("\n\n")
    .filter((block) => block.startsWith("data: ") && block !== "data: [DONE]")
    .map((block) => JSON.parse(block.slice(6)));
  const calls = chunks.filter((chunk) => chunk.choices[0].delta.tool_calls);
  assert.equal(
    calls[0].choices[0].delta.tool_calls[0].extra_content.google.thought_signature,
    "skip_thought_signature_validator"
  );
  assert.deepEqual(calls[0].choices[0].delta.tool_calls[0].function, {
    name: "read",
    arguments: "",
  });
  const args = calls
    .slice(1)
    .map((chunk) => chunk.choices[0].delta.tool_calls[0].function.arguments)
    .join("");
  assert.equal(args, '{"p":"a"}');
  assert.equal(chunks.at(-1).choices[0].finish_reason, "tool_calls");
});

test("an upstream error keeps its status and surfaces the message", async () => {
  stubFetch(
    () =>
      new Response(JSON.stringify({ error: { code: "too_many_requests", message: "slow down" } }), {
        status: 429,
      })
  );
  const response = await execute({ messages: [{ role: "user", content: "hi" }] });
  assert.equal(response.status, 429);
  const payload = await response.json();
  assert.match(JSON.stringify(payload), /slow down/);
});

test("streamed SSE error events sanitize secrets and paths from upstream messages", async () => {
  const events = [
    {
      event_type: "error",
      error: { message: "boom Bearer sk-secret-token-123456 at /srv/app/secret.ts:10" },
    },
    {
      event_type: "interaction.completed",
      interaction: {
        status: "failed",
        errors: [{ message: "failed Bearer ya29.super-secret-oauth-token" }],
      },
    },
  ];
  const sse = events.map((event) => `data: ${JSON.stringify(event)}\n\n`).join("");
  stubFetch(
    () =>
      new Response(sse, {
        status: 200,
        headers: { "content-type": "text/event-stream" },
      })
  );
  const response = await execute({ messages: [{ role: "user", content: "hi" }] }, true);
  const text = await response.text();
  assert.doesNotMatch(text, /sk-secret-token-123456/);
  assert.doesNotMatch(text, /ya29\.super-secret-oauth-token/);
  assert.doesNotMatch(text, /\/srv\/app\/secret\.ts/);
});

test("an unset effort takes the model's own default level", async () => {
  const calls = stubFetch(
    () =>
      new Response(JSON.stringify({ status: "completed", steps: [], usage: {} }), { status: 200 })
  );
  await execute({ model: "gemini-4-carbon", messages: [{ role: "user", content: "hi" }] });
  const generation = calls[0].body.generation_config as Record<string, unknown>;
  assert.equal(generation.thinking_level, "medium");
});

test("the caller's reasoning_effort wins on a bare model and is clamped to its levels", async () => {
  const calls = stubFetch(
    () =>
      new Response(JSON.stringify({ status: "completed", steps: [], usage: {} }), { status: 200 })
  );
  await execute({
    model: "gemini-flash-lite-latest",
    messages: [{ role: "user", content: "hi" }],
    reasoning_effort: "high",
  });
  const flash = calls[0].body.generation_config as Record<string, unknown>;
  assert.equal(flash.thinking_level, "high");

  // Flash-Lite rejects xhigh; the model's default stands in.
  await execute({
    model: "gemini-flash-lite-latest",
    messages: [{ role: "user", content: "hi" }],
    reasoning_effort: "xhigh",
  });
  const clamped = calls[1].body.generation_config as Record<string, unknown>;
  assert.equal(clamped.thinking_level, "low");
});

test("a failed non-stream interaction does not return a successful empty completion", async () => {
  stubFetch(() =>
    Response.json({ status: "failed", errors: [{ message: "provider failed the interaction" }] })
  );
  const response = await execute({ messages: [{ role: "user", content: "hello" }] });
  assert.equal(response.status, 502);
  assert.match(await response.text(), /provider failed the interaction/);
});

test("invalid non-stream JSON does not return a successful empty completion", async () => {
  stubFetch(() => new Response("{invalid json", { status: 200 }));
  const response = await execute({ messages: [{ role: "user", content: "hello" }] });
  assert.equal(response.status, 502);
  assert.match(await response.text(), /invalid JSON/);
});
