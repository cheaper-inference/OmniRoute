/**
 * Regression tests for #24564:
 *
 * Azure OpenAI terminates streamed `/v1/chat/completions` responses with a final
 * event carrying root-level infrastructure objects (`routing` and
 * `latency_checkpoint`) alongside `usage`. Because `isMetadataSubtree()` did not
 * recognize `"routing"` or `"latency_checkpoint"` at `"root"`, their nested
 * string leaves (`serving_pipereplica`, `stage`) were classified as `"content"`,
 * emptied in the terminal chunk, buffered by credential/PII stream transforms,
 * and flushed as synthetic `delta.content` chunks after `usage` (including on
 * tool-call-only turns).
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-24564-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
const ORIGINAL_PII_SANITIZATION = process.env.PII_RESPONSE_SANITIZATION;
const ORIGINAL_PII_MODE = process.env.PII_RESPONSE_SANITIZATION_MODE;
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.PII_RESPONSE_SANITIZATION = "true";
process.env.PII_RESPONSE_SANITIZATION_MODE = "redact";

const { createCredentialSseTransform } =
  await import("../../src/lib/streamingCredentialTransform.ts");
const { createPiiSseTransform } = await import("../../src/lib/streamingPiiTransform.ts");
const { isMetadataSubtree } = await import("../../src/lib/sseTextTransform.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => {
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  if (ORIGINAL_PII_SANITIZATION === undefined) delete process.env.PII_RESPONSE_SANITIZATION;
  else process.env.PII_RESPONSE_SANITIZATION = ORIGINAL_PII_SANITIZATION;
  if (ORIGINAL_PII_MODE === undefined) delete process.env.PII_RESPONSE_SANITIZATION_MODE;
  else process.env.PII_RESPONSE_SANITIZATION_MODE = ORIGINAL_PII_MODE;
});

async function runStream(transform: TransformStream, chunks: string[]): Promise<string> {
  const writer = transform.writable.getWriter();
  const reader = transform.readable.getReader();
  const writePromise = (async () => {
    for (const chunk of chunks) {
      await writer.write(new TextEncoder().encode(chunk));
    }
    await writer.close();
  })();

  const decoder = new TextDecoder();
  const out: string[] = [];
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    out.push(decoder.decode(value, { stream: true }));
  }
  out.push(decoder.decode());
  await writePromise;
  return out.join("");
}

type LatencyCheckpoint = {
  engine_ttft_ms?: number;
  stage?: string;
};

type AzureRouting = {
  serving_pipereplica?: string;
};

type AzureChatEvent = {
  choices?: Array<{
    index?: number;
    delta?: {
      role?: string;
      content?: string;
      tool_calls?: Array<{
        index?: number;
        id?: string;
        type?: string;
        function?: { name?: string; arguments?: string };
      }>;
    };
    finish_reason?: string | null;
  }>;
  latency_checkpoint?: LatencyCheckpoint;
  routing?: AzureRouting;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
};

type GenericAzureEvent = {
  id?: string;
  text?: string;
  latency_checkpoint?: LatencyCheckpoint;
  routing?: AzureRouting;
};

function parseDataEvents<T = AzureChatEvent>(sse: string): T[] {
  return sse
    .split(/\r?\n/)
    .filter((line) => line.startsWith("data: ") && line.slice(6).trim().startsWith("{"))
    .map((line) => JSON.parse(line.slice(6)) as T);
}

const EXPECTED_LATENCY_CHECKPOINT: LatencyCheckpoint = {
  engine_ttft_ms: 106,
  stage: "decode",
};

const EXPECTED_ROUTING: AzureRouting = {
  serving_pipereplica: "d20261116232749-220a5266-prefill-r13-dp0-prefill",
};

const AZURE_TERMINAL_EVENT =
  `data: {"id":"chatcmpl-24564","object":"chat.completion.chunk","created":1796552190,"model":"gpt-5.4","choices":[],` +
  `"latency_checkpoint":{"engine_ttft_ms":106,"stage":"decode"},` +
  `"routing":{"serving_pipereplica":"d20261116232749-220a5266-prefill-r13-dp0-prefill"},` +
  `"usage":{"prompt_tokens":12,"completion_tokens":4,"total_tokens":16}}\n\n`;

const AZURE_TEXT_STREAM = [
  `data: {"id":"chatcmpl-24564","object":"chat.completion.chunk","created":1796552190,"model":"gpt-5.4","choices":[{"index":0,"delta":{"role":"assistant","content":"OK"},"finish_reason":null}]}\n\n`,
  `data: {"id":"chatcmpl-24564","object":"chat.completion.chunk","created":1796552190,"model":"gpt-5.4","choices":[{"index":0,"delta":{},"finish_reason":"stop"}]}\n\n`,
  AZURE_TERMINAL_EVENT,
  `data: [DONE]\n\n`,
];

const AZURE_TOOL_CALL_STREAM = [
  `data: {"id":"chatcmpl-24564-tool","object":"chat.completion.chunk","created":1796552191,"model":"gpt-5.4","choices":[{"index":0,"delta":{"role":"assistant","tool_calls":[{"index":0,"id":"call_24564","type":"function","function":{"name":"read_file","arguments":"{\\"path\\":\\"README.md\\"}"}}]},"finish_reason":null}]}\n\n`,
  `data: {"id":"chatcmpl-24564-tool","object":"chat.completion.chunk","created":1796552191,"model":"gpt-5.4","choices":[{"index":0,"delta":{},"finish_reason":"tool_calls"}]}\n\n`,
  AZURE_TERMINAL_EVENT,
  `data: [DONE]\n\n`,
];

test("#24564: credential SSE transform preserves Azure root routing and latency_checkpoint on text turns", async () => {
  const output = await runStream(createCredentialSseTransform(), AZURE_TEXT_STREAM);
  const events = parseDataEvents(output);

  const assembledContent = events.map((e) => e.choices?.[0]?.delta?.content ?? "").join("");
  assert.equal(assembledContent, "OK");

  const usageIdx = events.findIndex((e) => e.usage !== undefined);
  assert.notEqual(usageIdx, -1, "usage chunk must be preserved");
  assert.equal(
    usageIdx,
    events.length - 1,
    "no trailing synthetic delta chunk may be emitted after the usage chunk"
  );

  assert.equal(events[usageIdx].routing?.serving_pipereplica, EXPECTED_ROUTING.serving_pipereplica);
  assert.deepEqual(events[usageIdx].routing, EXPECTED_ROUTING);
  assert.deepEqual(events[usageIdx].latency_checkpoint, EXPECTED_LATENCY_CHECKPOINT);
});

test("#24564: PII SSE transform in redact mode preserves Azure root routing and latency_checkpoint on text turns", async () => {
  const output = await runStream(createPiiSseTransform(), AZURE_TEXT_STREAM);
  const events = parseDataEvents(output);

  const assembledContent = events.map((e) => e.choices?.[0]?.delta?.content ?? "").join("");
  assert.equal(assembledContent, "OK");

  const usageIdx = events.findIndex((e) => e.usage !== undefined);
  assert.notEqual(usageIdx, -1, "usage chunk must be preserved");
  assert.equal(
    usageIdx,
    events.length - 1,
    "no trailing synthetic delta chunk may be emitted after the usage chunk"
  );

  assert.equal(events[usageIdx].routing?.serving_pipereplica, EXPECTED_ROUTING.serving_pipereplica);
  assert.deepEqual(events[usageIdx].routing, EXPECTED_ROUTING);
  assert.deepEqual(events[usageIdx].latency_checkpoint, EXPECTED_LATENCY_CHECKPOINT);
});

test("#24564: credential and PII SSE transforms emit zero delta.content on tool-call-only turns with Azure terminal event", async () => {
  for (const [label, transform] of [
    ["credential", createCredentialSseTransform()],
    ["pii-redact", createPiiSseTransform()],
  ] as const) {
    const output = await runStream(transform, AZURE_TOOL_CALL_STREAM);
    const events = parseDataEvents(output);

    const contentChunks = events.filter(
      (e) => typeof e.choices?.[0]?.delta?.content === "string" && e.choices[0].delta.content
    );
    assert.deepEqual(
      contentChunks,
      [],
      `${label}: tool-call-only turn must not emit synthetic delta.content`
    );

    const usageIdx = events.findIndex((e) => e.usage !== undefined);
    assert.equal(
      usageIdx,
      events.length - 1,
      `${label}: usage chunk must remain the final JSON event before [DONE]`
    );
    assert.deepEqual(events[usageIdx].routing, EXPECTED_ROUTING);
    assert.deepEqual(events[usageIdx].latency_checkpoint, EXPECTED_LATENCY_CHECKPOINT);
  }
});

test("#24564: isMetadataSubtree scopes routing and latency_checkpoint strictly to root", () => {
  assert.equal(isMetadataSubtree("routing", "root"), true);
  assert.equal(isMetadataSubtree("latency_checkpoint", "root"), true);

  for (const location of ["payload", "message", "response", "x_groq"] as const) {
    assert.equal(
      isMetadataSubtree("routing", location),
      false,
      `routing must not be a metadata subtree at ${location}`
    );
    assert.equal(
      isMetadataSubtree("latency_checkpoint", location),
      false,
      `latency_checkpoint must not be a metadata subtree at ${location}`
    );
  }
  assert.equal(isMetadataSubtree("routing"), false);
  assert.equal(isMetadataSubtree("latency_checkpoint"), false);
});

test("#24564: generic fallback flush preserves root routing and latency_checkpoint verbatim", async () => {
  const genericStream = [
    `data: {"id":"gen-24564","text":"hello world","latency_checkpoint":{"engine_ttft_ms":106,"stage":"decode"},"routing":{"serving_pipereplica":"d20261116232749-220a5266-prefill-r13-dp0-prefill"}}\n\n`,
    `data: [DONE]\n\n`,
  ];

  for (const [label, transform] of [
    ["credential", createCredentialSseTransform()],
    ["pii-redact", createPiiSseTransform()],
  ] as const) {
    const output = await runStream(transform, genericStream);
    const events = parseDataEvents<GenericAzureEvent>(output);

    const combinedText = events.map((e) => e.text ?? "").join("");
    assert.equal(combinedText, "hello world", `${label}: generic text must flush cleanly`);
    assert.ok(events.length > 0, `${label}: at least one generic event expected`);
    for (const event of events) {
      assert.deepEqual(
        event.routing,
        EXPECTED_ROUTING,
        `${label}: generic flush must preserve root routing`
      );
      assert.deepEqual(
        event.latency_checkpoint,
        EXPECTED_LATENCY_CHECKPOINT,
        `${label}: generic flush must preserve root latency_checkpoint`
      );
    }
  }
});

test("#24564: credentials in nested tool_use.input.routing/latency_checkpoint and chat content remain redacted", async () => {
  const secretChat = "sk-" + "A".repeat(48);
  const secretRouting = "sk-" + "B".repeat(48);
  const secretLatency = "sk-" + "C".repeat(48);

  // 1. Secret in chat delta.content alongside Azure root routing and latency_checkpoint.
  const chatWithSecret = [
    `data: {"id":"chatcmpl-24564-sec","object":"chat.completion.chunk","created":1796552192,"model":"gpt-5.4","choices":[{"index":0,"delta":{"content":"token=${secretChat}"},"finish_reason":null}]}\n\n`,
    `data: {"id":"chatcmpl-24564-sec","object":"chat.completion.chunk","created":1796552192,"model":"gpt-5.4","choices":[{"index":0,"delta":{},"finish_reason":"stop"}]}\n\n`,
    AZURE_TERMINAL_EVENT,
    `data: [DONE]\n\n`,
  ];

  const chatOut = await runStream(createCredentialSseTransform(), chatWithSecret);
  const chatEvents = parseDataEvents(chatOut);
  const chatText = chatEvents.map((e) => e.choices?.[0]?.delta?.content ?? "").join("");

  assert.ok(!chatText.includes(secretChat), "secret must be redacted from chat content");
  assert.match(chatText, /\[REDACTED:openai\]/);
  assert.ok(!chatText.includes("decode"), "latency_checkpoint.stage must not leak into content");
  assert.ok(
    !chatText.includes(EXPECTED_ROUTING.serving_pipereplica ?? ""),
    "routing.serving_pipereplica must not leak into content"
  );

  const usageEvent = chatEvents.find((e) => e.usage !== undefined);
  assert.deepEqual(usageEvent?.routing, EXPECTED_ROUTING);
  assert.deepEqual(usageEvent?.latency_checkpoint, EXPECTED_LATENCY_CHECKPOINT);

  // 2. Claude tool_use.input containing nested routing and latency_checkpoint objects
  //    must still be traversed and redacted while root routing/latency_checkpoint remain intact.
  const claudeToolStream = [
    `event: message_start\ndata: {"type":"message_start","message":{"id":"msg_24564","type":"message","role":"assistant","model":"claude-opus-5-5","content":[],"usage":{"input_tokens":5}}}\n\n`,
    `event: content_block_start\ndata: {"type":"content_block_start","index":0,"content_block":{"type":"tool_use","id":"toolu_24564","name":"inspect_infra","input":{"routing":{"apiKey":"${secretRouting}"},"latency_checkpoint":{"apiKey":"${secretLatency}"}}}}\n\n`,
    `event: message_delta\ndata: {"type":"message_delta","delta":{"stop_reason":"tool_use"},"usage":{"output_tokens":5},"routing":{"serving_pipereplica":"d20261116232749-220a5266-prefill-r13-dp0-prefill"},"latency_checkpoint":{"engine_ttft_ms":106,"stage":"decode"}}\n\n`,
    `event: message_stop\ndata: {"type":"message_stop"}\n\n`,
  ];

  const claudeOut = await runStream(createCredentialSseTransform(), claudeToolStream);
  assert.ok(!claudeOut.includes(secretRouting), "secret inside tool_use.input.routing must redact");
  assert.ok(
    !claudeOut.includes(secretLatency),
    "secret inside tool_use.input.latency_checkpoint must redact"
  );
  assert.equal(
    (claudeOut.match(/\[REDACTED:openai\]/g) ?? []).length,
    2,
    "both credential-shaped values inside tool_use.input must be redacted"
  );
  assert.ok(
    claudeOut.includes(`"serving_pipereplica":"${EXPECTED_ROUTING.serving_pipereplica}"`),
    "root routing on message_delta must stay intact"
  );
  assert.ok(
    claudeOut.includes(`"latency_checkpoint":{"engine_ttft_ms":106,"stage":"decode"}`),
    "root latency_checkpoint on message_delta must stay intact"
  );
});

test("#24564: root routing with sample key and email is masked in place across chat, Responses, and Claude message_delta", async () => {
  const sampleKey = ["sk", "R".repeat(48)].join("-");
  const sampleEmail = ["ops.alert", "example.test"].join("@");
  const routingPayload = {
    serving_pipereplica: EXPECTED_ROUTING.serving_pipereplica,
    token: sampleKey,
    contact: sampleEmail,
  };
  const routingJson = JSON.stringify(routingPayload);

  // 1. Chat Completions chunk (both mid-stream before finish and terminal usage chunk).
  const chatStream = [
    `data: {"id":"chatcmpl-24564-mask","object":"chat.completion.chunk","created":1796552193,"model":"gpt-5.4","choices":[{"index":0,"delta":{"role":"assistant","content":"Hello"},"finish_reason":null}],"routing":${routingJson},"latency_checkpoint":{"engine_ttft_ms":106,"stage":"decode"}}\n\n`,
    `data: {"id":"chatcmpl-24564-mask","object":"chat.completion.chunk","created":1796552193,"model":"gpt-5.4","choices":[{"index":0,"delta":{"content":" world"},"finish_reason":null}]}\n\n`,
    `data: {"id":"chatcmpl-24564-mask","object":"chat.completion.chunk","created":1796552193,"model":"gpt-5.4","choices":[{"index":0,"delta":{},"finish_reason":"stop"}]}\n\n`,
    `data: {"id":"chatcmpl-24564-mask","object":"chat.completion.chunk","created":1796552193,"model":"gpt-5.4","choices":[],"routing":${routingJson},"latency_checkpoint":{"engine_ttft_ms":106,"stage":"decode"},"usage":{"prompt_tokens":10,"completion_tokens":2,"total_tokens":12}}\n\n`,
    `data: [DONE]\n\n`,
  ];

  const chatCredOut = await runStream(createCredentialSseTransform(), chatStream);
  const chatCredEvents = parseDataEvents<
    AzureChatEvent & { routing?: AzureRouting & { token?: string; contact?: string } }
  >(chatCredOut);
  assert.equal(
    chatCredEvents.map((e) => e.choices?.[0]?.delta?.content ?? "").join(""),
    "Hello world",
    "chat credential: routing fields must not leak into delta.content"
  );
  assert.ok(!chatCredOut.includes(sampleKey), "chat credential: sample key must be masked");
  const chatCredRoutingEvents = chatCredEvents.filter((e) => e.routing !== undefined);
  assert.equal(chatCredRoutingEvents.length, 2);
  for (const event of chatCredRoutingEvents) {
    assert.equal(event.routing?.token, "[REDACTED:openai]");
    assert.equal(event.routing?.serving_pipereplica, EXPECTED_ROUTING.serving_pipereplica);
    assert.deepEqual(event.latency_checkpoint, EXPECTED_LATENCY_CHECKPOINT);
  }

  const chatPiiOut = await runStream(createPiiSseTransform(), chatStream);
  const chatPiiEvents = parseDataEvents<
    AzureChatEvent & { routing?: AzureRouting & { token?: string; contact?: string } }
  >(chatPiiOut);
  assert.equal(
    chatPiiEvents.map((e) => e.choices?.[0]?.delta?.content ?? "").join(""),
    "Hello world",
    "chat PII: routing fields must not leak into delta.content"
  );
  assert.ok(!chatPiiOut.includes(sampleKey), "chat PII: sample key must be masked");
  assert.ok(!chatPiiOut.includes(sampleEmail), "chat PII: sample email must be masked");
  const chatPiiRoutingEvents = chatPiiEvents.filter((e) => e.routing !== undefined);
  assert.equal(chatPiiRoutingEvents.length, 2);
  for (const event of chatPiiRoutingEvents) {
    assert.equal(event.routing?.token, "[API_KEY_REDACTED]");
    assert.equal(event.routing?.contact, "[EMAIL_REDACTED]");
    assert.equal(event.routing?.serving_pipereplica, EXPECTED_ROUTING.serving_pipereplica);
    assert.deepEqual(event.latency_checkpoint, EXPECTED_LATENCY_CHECKPOINT);
  }

  // 2. Responses API event (root routing on non-snapshot delta and completed event).
  const responsesStream = [
    `event: response.output_text.delta\ndata: {"type":"response.output_text.delta","item_id":"msg_24564","output_index":0,"content_index":0,"delta":"Done","routing":${routingJson},"latency_checkpoint":{"engine_ttft_ms":106,"stage":"decode"}}\n\n`,
    `event: response.completed\ndata: {"type":"response.completed","response":{"id":"resp_24564","status":"completed","output":[{"id":"msg_24564","type":"message","role":"assistant","content":[{"type":"output_text","text":"Done"}]}]},"routing":${routingJson},"latency_checkpoint":{"engine_ttft_ms":106,"stage":"decode"}}\n\n`,
  ];

  type ResponsesEvent = {
    type?: string;
    delta?: string;
    routing?: AzureRouting & { token?: string; contact?: string };
    latency_checkpoint?: LatencyCheckpoint;
  };

  const respCredOut = await runStream(createCredentialSseTransform(), responsesStream);
  const respCredEvents = parseDataEvents<ResponsesEvent>(respCredOut);
  assert.equal(
    respCredEvents
      .filter((e) => e.type === "response.output_text.delta")
      .map((e) => e.delta ?? "")
      .join(""),
    "Done",
    "responses credential: routing fields must not leak into output_text.delta"
  );
  assert.ok(!respCredOut.includes(sampleKey), "responses credential: sample key must be masked");
  const respCredRoutingEvents = respCredEvents.filter((e) => e.routing !== undefined);
  assert.equal(respCredRoutingEvents.length, 2);
  for (const event of respCredRoutingEvents) {
    assert.equal(event.routing?.token, "[REDACTED:openai]");
    assert.equal(event.routing?.serving_pipereplica, EXPECTED_ROUTING.serving_pipereplica);
    assert.deepEqual(event.latency_checkpoint, EXPECTED_LATENCY_CHECKPOINT);
  }

  const respPiiOut = await runStream(createPiiSseTransform(), responsesStream);
  const respPiiEvents = parseDataEvents<ResponsesEvent>(respPiiOut);
  assert.equal(
    respPiiEvents
      .filter((e) => e.type === "response.output_text.delta")
      .map((e) => e.delta ?? "")
      .join(""),
    "Done",
    "responses PII: routing fields must not leak into output_text.delta"
  );
  assert.ok(!respPiiOut.includes(sampleKey), "responses PII: sample key must be masked");
  assert.ok(!respPiiOut.includes(sampleEmail), "responses PII: sample email must be masked");
  const respPiiRoutingEvents = respPiiEvents.filter((e) => e.routing !== undefined);
  assert.equal(respPiiRoutingEvents.length, 2);
  for (const event of respPiiRoutingEvents) {
    assert.equal(event.routing?.token, "[API_KEY_REDACTED]");
    assert.equal(event.routing?.contact, "[EMAIL_REDACTED]");
    assert.equal(event.routing?.serving_pipereplica, EXPECTED_ROUTING.serving_pipereplica);
    assert.deepEqual(event.latency_checkpoint, EXPECTED_LATENCY_CHECKPOINT);
  }

  // 3. Claude Messages message_delta event.
  const claudeStream = [
    `event: message_start\ndata: {"type":"message_start","message":{"id":"msg_24564_c","type":"message","role":"assistant","model":"claude-opus-5-5","content":[],"usage":{"input_tokens":5}}}\n\n`,
    `event: content_block_start\ndata: {"type":"content_block_start","index":0,"content_block":{"type":"text","text":""}}\n\n`,
    `event: content_block_delta\ndata: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"All set"}}\n\n`,
    `event: content_block_stop\ndata: {"type":"content_block_stop","index":0}\n\n`,
    `event: message_delta\ndata: {"type":"message_delta","delta":{"stop_reason":"end_turn"},"usage":{"output_tokens":2},"routing":${routingJson},"latency_checkpoint":{"engine_ttft_ms":106,"stage":"decode"}}\n\n`,
    `event: message_stop\ndata: {"type":"message_stop"}\n\n`,
  ];

  type ClaudeEvent = {
    type?: string;
    delta?: { type?: string; text?: string; stop_reason?: string };
    routing?: AzureRouting & { token?: string; contact?: string };
    latency_checkpoint?: LatencyCheckpoint;
  };

  const claudeCredOut = await runStream(createCredentialSseTransform(), claudeStream);
  const claudeCredEvents = parseDataEvents<ClaudeEvent>(claudeCredOut);
  assert.equal(
    claudeCredEvents
      .filter((e) => e.type === "content_block_delta" && e.delta?.type === "text_delta")
      .map((e) => e.delta?.text ?? "")
      .join(""),
    "All set",
    "claude credential: routing fields must not leak into text_delta"
  );
  assert.ok(!claudeCredOut.includes(sampleKey), "claude credential: sample key must be masked");
  const claudeCredDelta = claudeCredEvents.find((e) => e.type === "message_delta");
  assert.equal(claudeCredDelta?.routing?.token, "[REDACTED:openai]");
  assert.equal(claudeCredDelta?.routing?.serving_pipereplica, EXPECTED_ROUTING.serving_pipereplica);
  assert.deepEqual(claudeCredDelta?.latency_checkpoint, EXPECTED_LATENCY_CHECKPOINT);

  const claudePiiOut = await runStream(createPiiSseTransform(), claudeStream);
  const claudePiiEvents = parseDataEvents<ClaudeEvent>(claudePiiOut);
  assert.equal(
    claudePiiEvents
      .filter((e) => e.type === "content_block_delta" && e.delta?.type === "text_delta")
      .map((e) => e.delta?.text ?? "")
      .join(""),
    "All set",
    "claude PII: routing fields must not leak into text_delta"
  );
  assert.ok(!claudePiiOut.includes(sampleKey), "claude PII: sample key must be masked");
  assert.ok(!claudePiiOut.includes(sampleEmail), "claude PII: sample email must be masked");
  const claudePiiDelta = claudePiiEvents.find((e) => e.type === "message_delta");
  assert.equal(claudePiiDelta?.routing?.token, "[API_KEY_REDACTED]");
  assert.equal(claudePiiDelta?.routing?.contact, "[EMAIL_REDACTED]");
  assert.equal(claudePiiDelta?.routing?.serving_pipereplica, EXPECTED_ROUTING.serving_pipereplica);
  assert.deepEqual(claudePiiDelta?.latency_checkpoint, EXPECTED_LATENCY_CHECKPOINT);
});
