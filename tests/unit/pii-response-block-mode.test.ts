import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("pii-response-block-mode");
const { guardrailRegistry } = await import("../../src/lib/guardrails/index.ts");
const { protectPayloadForLog, protectPayloadForLogAsync } =
  await import("../../src/lib/logPayloads.ts");
const { sanitizeErrorForLog } = await import("../../src/lib/usage/callLogs/format.ts");

const EMAIL = "jane.doe@example.com";
const KEYS = ["PII_RESPONSE_SANITIZATION", "PII_RESPONSE_SANITIZATION_MODE"] as const;
const saved = KEYS.map((key) => process.env[key]);

function setMode(mode: string) {
  process.env.PII_RESPONSE_SANITIZATION = "true";
  process.env.PII_RESPONSE_SANITIZATION_MODE = mode;
}

test.afterEach(() => {
  KEYS.forEach((key, index) => {
    if (saved[index] === undefined) delete process.env[key];
    else process.env[key] = saved[index];
  });
});

test.after(async () => {
  await harness.cleanup();
});

const chat = (text: string) => ({
  id: "chatcmpl-1",
  object: "chat.completion",
  model: "gpt-4.1",
  choices: [{ index: 0, message: { role: "assistant", content: text }, finish_reason: "stop" }],
  usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
});
const FORMATS: Record<string, (text: string) => object> = {
  "Chat Completions": chat,
  Responses: (text) => ({
    object: "response",
    output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text }] }],
  }),
  Messages: (text) => ({ type: "message", role: "assistant", content: [{ type: "text", text }] }),
};

for (const [format, build] of Object.entries(FORMATS)) {
  test(`block mode drops a ${format} response with a match`, async () => {
    setMode("block");
    const outcome = await guardrailRegistry.runPostCallHooks(build(`Write to ${EMAIL}`));
    assert.equal(outcome.blocked, true);
    assert.equal(outcome.guardrail, "pii-masker");
    assert.ok(!outcome.message?.includes(EMAIL));
  });

  test(`block mode keeps a ${format} response without a match`, async () => {
    setMode("block");
    const response = build("Nothing to hide");
    const outcome = await guardrailRegistry.runPostCallHooks(response);
    assert.equal(outcome.blocked, false);
    assert.deepEqual(outcome.response, response);
  });
}

test("redact mode still replaces the match and warn mode still leaves it", async () => {
  setMode("redact");
  const redacted = await guardrailRegistry.runPostCallHooks(chat(EMAIL));
  assert.equal(redacted.blocked, false);
  assert.ok(!JSON.stringify(redacted.response).includes(EMAIL));

  setMode("warn");
  const warned = await guardrailRegistry.runPostCallHooks(chat(EMAIL));
  assert.equal(warned.blocked, false);
  assert.deepEqual(warned.response, chat(EMAIL));
});

test("a response that cannot be checked is dropped in redact mode", async () => {
  setMode("redact");
  // Past the depth the walk accepts, and the replacement breaks the JSON of the second attempt.
  let nested: unknown = 4111111111111111;
  for (let depth = 0; depth < 120; depth++) nested = [nested];
  const outcome = await guardrailRegistry.runPostCallHooks({ ...chat("hi"), nested });
  assert.equal(outcome.blocked, true);
  assert.equal(outcome.guardrail, "pii-masker");
});

const TOOL_CALL = {
  ...chat(""),
  choices: [
    {
      index: 0,
      message: {
        role: "assistant",
        content: null,
        tool_calls: [
          {
            id: "call_1",
            type: "function",
            function: { name: "send", arguments: JSON.stringify({ to: EMAIL }) },
          },
        ],
      },
      finish_reason: "tool_calls",
    },
  ],
};
const MANY_CHOICES = {
  ...chat(""),
  choices: Array.from({ length: 30 }, (_, index) => ({
    index,
    message: { role: "assistant", content: index === 29 ? EMAIL : "ok" },
    finish_reason: "stop",
  })),
};

function streamOf(text: string): Response {
  const base = { id: "chatcmpl-1", object: "chat.completion.chunk", created: 1, model: "gpt-4.1" };
  const events = [
    { ...base, choices: [{ index: 0, delta: { role: "assistant", content: text } }] },
    { ...base, choices: [{ index: 0, delta: {}, finish_reason: "stop" }] },
  ].map((event) => `data: ${JSON.stringify(event)}\n\n`);
  return new Response([...events, "data: [DONE]\n\n"].join(""), {
    headers: { "content-type": "text/event-stream" },
  });
}

async function send(reply: () => Response, content = "hi", stream = false) {
  await harness.resetStorage();
  await harness.seedConnection("openai", { apiKey: "sk-openai" });
  let calls = 0;
  globalThis.fetch = async () => {
    calls++;
    return reply();
  };
  const body = { model: "openai/gpt-4.1", stream, messages: [{ role: "user", content }] };
  const response = await harness.handleChat(harness.buildRequest({ body }));
  let text = "";
  let cut = false;
  try {
    const decoder = new TextDecoder();
    for await (const chunk of response.body as unknown as AsyncIterable<Uint8Array>) {
      text += decoder.decode(chunk, { stream: true });
    }
  } catch {
    cut = true;
  }
  return { calls, cut, status: response.status, text };
}

for (const [name, reply] of Object.entries({
  text: chat(`Write to ${EMAIL}`),
  "tool arguments": TOOL_CALL,
  "a late choice": MANY_CHOICES,
})) {
  test(`block mode answers 400 without the match found in ${name}`, async () => {
    setMode("block");
    const result = await send(() => Response.json(reply));
    assert.equal(result.status, 400, result.text);
    assert.equal(result.calls, 1);
    assert.ok(!result.text.includes(EMAIL));
  });
}

test("block mode cuts a stream before the match", async () => {
  setMode("block");
  const result = await send(() => streamOf(`Write to ${EMAIL} now`), "hi", true);
  assert.equal(result.cut, true);
  assert.ok(!result.text.includes(EMAIL));
});

for (const stream of [false, true]) {
  test(`block mode lets a request with a match through (stream: ${stream})`, async () => {
    setMode("block");
    const reply = () => (stream ? streamOf("Done") : Response.json(chat("Done")));
    const result = await send(reply, `My address is ${EMAIL}`, stream);
    assert.equal(result.status, 200, result.text);
    assert.equal(result.calls, 1);
    assert.match(result.text, /Done/);
  });
}

test("stored text is redacted in block mode and unchanged in the other modes", async () => {
  const cases = { block: false, redact: false, warn: true, off: true };
  for (const [mode, kept] of Object.entries(cases)) {
    setMode(mode);
    const payload = { messages: [{ role: "user", content: `${EMAIL} ${"x".repeat(20_000)}` }] };
    for (const stored of [
      protectPayloadForLog(payload),
      await protectPayloadForLogAsync(payload),
    ]) {
      assert.equal(JSON.stringify(stored).includes(EMAIL), kept, mode);
    }
    assert.equal(JSON.stringify(sanitizeErrorForLog(new Error(EMAIL))).includes(EMAIL), kept, mode);
  }
});
