import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("pii-response-block-mode");
const { guardrailRegistry } = await import("../../src/lib/guardrails/index.ts");
const { protectPayloadForLog, protectPayloadForLogAsync } =
  await import("../../src/lib/logPayloads.ts");
const { sanitizeErrorForLog } = await import("../../src/lib/usage/callLogs/format.ts");

const EMAIL = "jane.doe@example.com";
const CPF = "529.982.247-25";
const KEYS = [
  "PII_RESPONSE_SANITIZATION",
  "PII_RESPONSE_SANITIZATION_MODE",
  "CREDENTIAL_REDACTION_ENABLED",
] as const;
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

const chatToolCall = (text: string) => ({
  ...chat(""),
  choices: [
    {
      index: 0,
      message: {
        role: "assistant",
        content: null,
        tool_calls: [
          { id: "call_1", type: "function", function: { name: "send", arguments: text } },
        ],
      },
      finish_reason: "tool_calls",
    },
  ],
});
const responsesToolCall = (text: string) => ({
  object: "response",
  output: [{ type: "function_call", call_id: "call_1", name: "send", arguments: text }],
});
const TOOL_INPUTS: Record<string, (input: object) => object> = {
  "Chat Completions": (input) => chatToolCall(JSON.stringify(input)),
  Responses: (input) => responsesToolCall(JSON.stringify(input)),
  Messages: (input) => ({
    type: "message",
    role: "assistant",
    content: [{ type: "tool_use", id: "toolu_2125551234", name: "save", input }],
    stop_reason: "tool_use",
  }),
  Gemini: (input) => ({
    candidates: [
      {
        content: {
          role: "model",
          parts: [{ functionCall: { id: "call_2125551234", name: "save", args: input } }],
        },
        finishReason: "STOP",
      },
    ],
  }),
};
// Names that the envelope of a response uses too.
const ENVELOPE_NAMES = [
  ...["id", "model", "object", "created", "finish_reason", "finishReason", "role", "type"],
  ...["index", "stop_reason"],
];
const REFUSED_INPUTS = [
  ...ENVELOPE_NAMES.map((name) => ({ [name]: EMAIL })),
  { user: { id: EMAIL } },
  { users: [{ id: EMAIL }] },
  { id: [EMAIL] },
  { [EMAIL]: true },
  { note: `Document:\n${CPF}` },
  { [`\n${CPF}`]: true },
  { payload: JSON.stringify({ note: `Document:\n${CPF}` }) },
  { payload: JSON.stringify({ phone: 2125551234 }) },
];
// A Unix time has ten digits, as a phone number does.
const KEPT_INPUTS = [
  { id: "42", type: "note", role: "owner", model: "X1", index: 3, to: "bob" },
  { id: "3f2b8c1e-9d4a-4b7f-8c2d-1a5e6f7b8c9d", port: 8080, cents: 1999900, day: 20261223 },
  { created: 1766458000, at: 1766458000.25, ms: 1766458000123, user_id: 2345678901 },
  { created: 1766458000, note: "line one\nline two" },
];

for (const [format, build] of Object.entries(TOOL_INPUTS)) {
  for (const input of REFUSED_INPUTS) {
    test(`block mode drops a ${format} tool call with ${JSON.stringify(input)}`, async () => {
      setMode("block");
      const outcome = await guardrailRegistry.runPostCallHooks(build(input));
      assert.equal(outcome.blocked, true);
      assert.equal(outcome.guardrail, "pii-masker");
    });
  }

  test(`block mode keeps a ${format} tool call with ordinary values`, async () => {
    setMode("block");
    for (const input of KEPT_INPUTS) {
      const outcome = await guardrailRegistry.runPostCallHooks(build(input));
      assert.equal(outcome.blocked, false, JSON.stringify(input));
      assert.deepEqual(outcome.response, build(input));
    }
  });

  test(`warn and off modes leave a ${format} tool call as it is`, async () => {
    for (const mode of ["warn", "off"]) {
      setMode(mode);
      for (const input of [...REFUSED_INPUTS, ...KEPT_INPUTS]) {
        const outcome = await guardrailRegistry.runPostCallHooks(build(input));
        assert.equal(outcome.blocked, false, mode);
        assert.deepEqual(outcome.response, build(input), mode);
      }
    }
  });
}

const TOOL_TEXTS: Record<string, string> = {
  "a repeated field": `{"note":"${EMAIL}","note":"ok"}`,
  "a repeated field with an escape": `{"note":"\\n${CPF}","note":"ok"}`,
  "text that is cut": `{"note":"${EMAIL}`,
  "text that is not JSON": `note: ${EMAIL}`,
  "a JSON string": JSON.stringify(EMAIL),
  "a match written with an escape": `{"note":"${EMAIL.replace("@", "\\u0040")}"}`,
  "text that is cut after an escape": `{"note":"line\\n${CPF}","path":"/tm`,
  "text that is cut inside JSON in a text": JSON.stringify({ note: `{"a":"line\\n${CPF}` }),
  "two JSON documents": `{"note":"ok"}{"note":"line\\n${CPF}"}`,
  "text encoded twice": JSON.stringify(JSON.stringify({ note: `line\n${CPF}` })),
  "JSON three levels down": [1, 2, 3].reduce(
    (text) => JSON.stringify({ text }),
    JSON.stringify({ note: `line\n${CPF}` })
  ),
  "a phone number in text that is not JSON": "call 2125551234",
  "a match after a tab": JSON.stringify({ note: `line\t${CPF}` }),
};
for (const [name, text] of Object.entries(TOOL_TEXTS)) {
  test(`block mode drops tool arguments with ${name}`, async () => {
    setMode("block");
    for (const build of [chatToolCall, responsesToolCall]) {
      const outcome = await guardrailRegistry.runPostCallHooks(build(text));
      assert.equal(outcome.blocked, true);
    }
  });
}

test("block mode drops a match in arguments sent as an object", async () => {
  setMode("block");
  for (const input of REFUSED_INPUTS) {
    const output = [{ type: "tool_search_call", call_id: "call_1", arguments: input }];
    const outcome = await guardrailRegistry.runPostCallHooks({ object: "response", output });
    assert.equal(outcome.blocked, true, JSON.stringify(input));
  }
});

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

const TOOL_CALL = chatToolCall(JSON.stringify({ to: EMAIL }));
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

type Second = {
  headers?: Record<string, string>;
  mode?: string;
  redactCredentials?: boolean;
  reply?: () => Response;
  stored?: string;
  stream?: boolean;
};

async function sendTwice(second: Second) {
  await harness.resetStorage();
  await harness.seedConnection("openai", { apiKey: "sk-openai" });
  const stored = Response.json(chat(second.stored ?? `Write to ${EMAIL}`));
  let calls = 0;
  globalThis.fetch = async () =>
    calls++ === 0 ? stored : (second.reply?.() ?? Response.json(chat("Done")));
  const body = {
    model: "openai/gpt-4.1",
    stream: false,
    temperature: 0,
    messages: [{ role: "user", content: "hi" }],
  };
  setMode("warn");
  await (await harness.handleChat(harness.buildRequest({ body }))).text();
  setMode(second.mode ?? "block");
  if (second.redactCredentials) process.env.CREDENTIAL_REDACTION_ENABLED = "true";
  const request = harness.buildRequest({
    body: { ...body, stream: second.stream ?? false },
    headers: second.headers,
  });
  const response = await harness.handleChat(request);
  return { calls, status: response.status, text: await response.text() };
}

test("block mode does not replay a cached response with a match", async () => {
  const result = await sendTwice({});
  assert.equal(result.status, 200, result.text);
  assert.equal(result.calls, 2);
  assert.match(result.text, /Done/);
  assert.ok(!result.text.includes(EMAIL));
});

test("block mode does not stream a cached response with a match", async () => {
  const result = await sendTwice({ stream: true, reply: () => streamOf("Done") });
  assert.equal(result.calls, 2);
  assert.match(result.text, /Done/);
  assert.ok(!result.text.includes(EMAIL));
});

test("block mode does not fall back to a cached response with a match when the provider fails", async () => {
  const reply = () => Response.json({ error: { message: "bad request" } }, { status: 400 });
  const result = await sendTwice({ reply });
  assert.equal(result.calls, 2);
  assert.equal(result.status, 400, result.text);
  assert.ok(!result.text.includes(EMAIL));
});

test("block mode does not replay a cached response that another filter would change", async () => {
  const key = ["AKIA", "IOSFODNN7EXAMPLE"].join("");
  const result = await sendTwice({ stored: `Use ${key}`, redactCredentials: true });
  assert.equal(result.calls, 2);
  assert.match(result.text, /Done/);
  assert.ok(!result.text.includes(key));
});

test("warn and off modes replay the cached response as before", async () => {
  for (const mode of ["warn", "off"]) {
    const result = await sendTwice({ mode });
    assert.equal(result.calls, 1, mode);
    assert.ok(result.text.includes(EMAIL), mode);
  }
});

test("block mode still replays a clean cached response, or any to a request that skips the filter", async () => {
  const clean = await sendTwice({ stored: "Nothing to hide" });
  assert.equal(clean.calls, 1);
  assert.match(clean.text, /Nothing to hide/);

  const headers = { "x-omniroute-disabled-guardrails": "pii-masker" };
  const skipped = await sendTwice({ headers });
  assert.equal(skipped.calls, 1);
  assert.ok(skipped.text.includes(EMAIL));
});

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
