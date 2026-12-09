// #22303: streamed OpenAI-compatible chunks that carry `usage.usage_evidence` must not have
// their string leaves (`input.source`, `output.source`, …) treated as answer text. The
// credential/PII SSE walker used to recurse into the metadata object, buffer every `source`
// string as `content`, and splice `reportedreportedreportedunknown` into the next (or final)
// delta. The evidence must stay inside `usage`, and the assembled answer must be exactly the
// model text.
import test from "node:test";
import assert from "node:assert/strict";
import { createCredentialSseTransform } from "../../src/lib/streamingCredentialTransform.ts";
import { isMetadataSubtree } from "../../src/lib/sseTextTransform.ts";

async function run(transform: TransformStream, chunks: string[]): Promise<string> {
  const writer = transform.writable.getWriter();
  const reader = transform.readable.getReader();
  const writing = (async () => {
    for (const chunk of chunks) await writer.write(new TextEncoder().encode(chunk));
    await writer.close();
  })();
  const out: string[] = [];
  let read = await reader.read();
  while (!read.done) {
    out.push(new TextDecoder().decode(read.value));
    read = await reader.read();
  }
  await writing;
  return out.join("");
}

type SseEvent = {
  choices?: Array<{
    delta?: { content?: string; tool_calls?: unknown };
    finish_reason?: string;
  }>;
  usage?: {
    usage_evidence?: Record<string, { source?: string }>;
  };
};

function dataEvents(sse: string): SseEvent[] {
  return sse
    .split("\n")
    .filter((line) => line.startsWith("data: ") && line.slice(6).trim().startsWith("{"))
    .map((line) => JSON.parse(line.slice(6)));
}

const EVIDENCE = {
  input: { source: "reported" },
  output: { source: "reported" },
  cacheRead: { source: "reported" },
  cacheCreation: { source: "unknown" },
};

const usageChunk = (usageEvidence: unknown) =>
  `data: ${JSON.stringify({
    id: "chatcmpl-test",
    object: "chat.completion.chunk",
    created: 1_796_552_190,
    model: "Qwen4-35B-A3B",
    choices: [],
    usage: {
      prompt_tokens: 29,
      completion_tokens: 59,
      total_tokens: 88,
      usage_evidence: usageEvidence,
    },
    timings: { predicted_per_second: 23.658 },
  })}\n\n`;

test("#22303 usage_evidence is an envelope metadata subtree, not payload", () => {
  assert.equal(isMetadataSubtree("usage_evidence", "root"), true);
  assert.equal(isMetadataSubtree("usage_evidence", "message"), true);
  assert.equal(isMetadataSubtree("usage_evidence", "response"), true);
  assert.equal(isMetadataSubtree("usage_evidence", "x_groq"), true);
  assert.equal(isMetadataSubtree("usage_evidence", "payload"), false);
});

test("#22303 streamed usage_evidence stays out of the assembled answer", async () => {
  const stream = [
    `data: {"id":"chatcmpl-test","object":"chat.completion.chunk","choices":[{"index":0,"delta":{"content":"Hello"},"finish_reason":null}]}\n\n`,
    `data: {"id":"chatcmpl-test","object":"chat.completion.chunk","choices":[{"index":0,"delta":{"content":" world"},"finish_reason":"stop"}]}\n\n`,
    usageChunk(EVIDENCE),
    "data: [DONE]\n\n",
  ];

  const events = dataEvents(await run(createCredentialSseTransform(), stream));
  const content = events.map((event) => event.choices?.[0]?.delta?.content ?? "").join("");

  assert.equal(content, "Hello world", "the assembled answer must be only the model text");
  assert.ok(!content.includes("reported"), "usage evidence sources must never become content");
  assert.ok(!content.includes("unknown"), "an unknown evidence source must never become content");

  const usageEvent = events.find((event) => event.usage?.usage_evidence);
  assert.ok(usageEvent, "the usage chunk still reaches the client");
  assert.deepEqual(usageEvent?.usage?.usage_evidence, EVIDENCE);
});

test("#22303 tool-call turns do not grow a text part from usage_evidence", async () => {
  const stream = [
    `data: {"id":"chatcmpl-test","object":"chat.completion.chunk","choices":[{"index":0,"delta":{"tool_calls":[{"index":0,"id":"call_1","type":"function","function":{"name":"get_weather","arguments":"{}"}}]},"finish_reason":"tool_calls"}]}\n\n`,
    usageChunk(EVIDENCE),
    "data: [DONE]\n\n",
  ];

  const events = dataEvents(await run(createCredentialSseTransform(), stream));
  const content = events.map((event) => event.choices?.[0]?.delta?.content ?? "").join("");

  assert.equal(content, "", "a tool-call turn must not gain a text delta");
});

test("#22303 a top-level usage_evidence object is ignored by the walker too", async () => {
  const stream = [
    `data: {"id":"chatcmpl-test","object":"chat.completion.chunk","choices":[{"index":0,"delta":{"content":"OK"},"finish_reason":"stop"}]}\n\n`,
    `data: {"id":"chatcmpl-test","object":"chat.completion.chunk","choices":[],"usage_evidence":${JSON.stringify(EVIDENCE)}}\n\n`,
    "data: [DONE]\n\n",
  ];

  const events = dataEvents(await run(createCredentialSseTransform(), stream));
  const content = events.map((event) => event.choices?.[0]?.delta?.content ?? "").join("");
  assert.equal(content, "OK");
});

test("#22303 nested usage keys in structured tool arguments stay redacted", async () => {
  const secret = "sk-ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuv";
  const chunk = {
    id: "chatcmpl-test",
    object: "chat.completion.chunk",
    choices: [
      {
        index: 0,
        delta: {
          tool_calls: [
            {
              index: 0,
              id: "call_1",
              type: "function",
              function: { name: "lookup", arguments: { usage: { token: secret } } },
            },
          ],
        },
        finish_reason: "tool_calls",
      },
    ],
  };

  const out = await run(createCredentialSseTransform(), [
    `data: ${JSON.stringify(chunk)}\n\n`,
    "data: [DONE]\n\n",
  ]);

  assert.ok(
    !out.includes(secret),
    "a usage object nested inside structured tool arguments must not bypass credential masking"
  );
});

test("#22303 a long answer keeps its full tail when usage evidence arrives at EOF", async () => {
  // The credential transform holds back the last WINDOW_SIZE (512) characters. An answer long
  // enough to fill that window must still be delivered in full when the usage-evidence chunk is
  // the last JSON payload before [DONE]; the evidence strings must not displace the tail.
  const text = "word ".repeat(160).trim(); // 799 chars
  const mid = Math.floor(text.length / 2);
  const stream = [
    `data: ${JSON.stringify({
      id: "chatcmpl-test",
      object: "chat.completion.chunk",
      choices: [{ index: 0, delta: { content: text.slice(0, mid) }, finish_reason: null }],
    })}\n\n`,
    `data: ${JSON.stringify({
      id: "chatcmpl-test",
      object: "chat.completion.chunk",
      choices: [{ index: 0, delta: { content: text.slice(mid) }, finish_reason: "stop" }],
    })}\n\n`,
    usageChunk(EVIDENCE),
    "data: [DONE]\n\n",
  ];

  const events = dataEvents(await run(createCredentialSseTransform(), stream));
  const content = events.map((event) => event.choices?.[0]?.delta?.content ?? "").join("");

  assert.equal(content.length, text.length, "the held tail must not be displaced by evidence");
  assert.equal(content, text);
});
