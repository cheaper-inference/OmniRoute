/**
 * Regression tests for #22303:
 *
 * `sseTextTransform`'s `METADATA_KEYS` was only checked on string leaves, so
 * `sanitizeObject` still recursed into object metadata subtrees such as `usage`
 * (`usage.usage_evidence.*.source`, `usage.usage_evidence.*.method`), Gemini
 * `usageMetadata` (`promptTokensDetails[].modality`), and llama.cpp `timings`.
 * Because nested metadata leaf keys like `source` and `method` were classified as
 * `"content"`, sliding-window stream transforms (credential masker, PII masker,
 * detokenizer) emptied them to `""`, buffered them into `buffers.content`, re-armed
 * flush after `finish_reason`, and emitted a trailing synthetic chunk
 * `{"choices":[{"index":0,"delta":{"content":"reportedreportedreportedunknown"}}]}`
 * before `[DONE]` — even on tool-call-only turns.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-22303-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
const ORIGINAL_PII_SANITIZATION = process.env.PII_RESPONSE_SANITIZATION;
const ORIGINAL_PII_MODE = process.env.PII_RESPONSE_MODE;
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.PII_RESPONSE_SANITIZATION = "true";
process.env.PII_RESPONSE_MODE = "redact";

const { createCredentialSseTransform } =
  await import("../../src/lib/streamingCredentialTransform.ts");
const { createPiiSseTransform } = await import("../../src/lib/streamingPiiTransform.ts");
const { classifyField, isMetadataSubtree, nextEnvelopeLocation } =
  await import("../../src/lib/sseTextTransform.ts");

test.after(() => {
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  if (ORIGINAL_PII_SANITIZATION === undefined) delete process.env.PII_RESPONSE_SANITIZATION;
  else process.env.PII_RESPONSE_SANITIZATION = ORIGINAL_PII_SANITIZATION;
  if (ORIGINAL_PII_MODE === undefined) delete process.env.PII_RESPONSE_MODE;
  else process.env.PII_RESPONSE_MODE = ORIGINAL_PII_MODE;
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

type UsageEvidenceField = { source?: string; method?: string };
type UsageEvidence = {
  input?: UsageEvidenceField;
  output?: UsageEvidenceField;
  cacheRead?: UsageEvidenceField;
  cacheCreation?: UsageEvidenceField;
};
type ChatEvent = {
  choices?: Array<{
    index?: number;
    delta?: {
      role?: string;
      content?: string;
      tool_calls?: Array<{ index?: number; function?: { name?: string; arguments?: string } }>;
    };
    finish_reason?: string | null;
  }>;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
    usage_evidence?: UsageEvidence;
  };
  timings?: Record<string, unknown>;
};

function parseDataEvents<T = ChatEvent>(sse: string): T[] {
  return sse
    .split(/\r?\n/)
    .filter((line) => line.startsWith("data: ") && line.slice(6).trim().startsWith("{"))
    .map((line) => JSON.parse(line.slice(6)) as T);
}

const LLAMA_CPP_STREAM_WITH_USAGE_EVIDENCE = [
  `data: {"id":"chatcmpl-22303","object":"chat.completion.chunk","created":1796552190,"model":"Qwen4-35B-A3B","choices":[{"index":0,"delta":{"role":"assistant","content":"Hi there!"},"finish_reason":null}]}\n\n`,
  `data: {"id":"chatcmpl-22303","object":"chat.completion.chunk","created":1796552190,"model":"Qwen4-35B-A3B","choices":[{"index":0,"delta":{},"finish_reason":"stop"}]}\n\n`,
  `data: {"id":"chatcmpl-22303","object":"chat.completion.chunk","created":1796552190,"model":"Qwen4-35B-A3B","choices":[],"usage":{"prompt_tokens":29,"completion_tokens":59,"total_tokens":88,"cached_tokens":0,"prompt_tokens_details":{"cached_tokens":0},"usage_evidence":{"input":{"source":"reported"},"output":{"source":"reported"},"cacheRead":{"source":"reported"},"cacheCreation":{"source":"unknown"}},"tokens_per_second":23.658},"timings":{"cache_n":0,"prompt_n":29,"backend":"llamacpp"}}\n\n`,
  `data: [DONE]\n\n`,
];

test("#22303: credential SSE transform preserves usage_evidence and does not leak sources into delta.content", async () => {
  const output = await runStream(
    createCredentialSseTransform(),
    LLAMA_CPP_STREAM_WITH_USAGE_EVIDENCE
  );
  const events = parseDataEvents(output);

  const assembledContent = events.map((e) => e.choices?.[0]?.delta?.content ?? "").join("");
  assert.equal(assembledContent, "Hi there!");

  const usageIdx = events.findIndex((e) => e.usage !== undefined);
  assert.notEqual(usageIdx, -1, "usage chunk must be preserved");
  assert.equal(
    usageIdx,
    events.length - 1,
    "no trailing synthetic delta chunk may be emitted after the usage chunk"
  );

  const evidence = events[usageIdx].usage?.usage_evidence;
  assert.deepEqual(evidence, {
    input: { source: "reported" },
    output: { source: "reported" },
    cacheRead: { source: "reported" },
    cacheCreation: { source: "unknown" },
  });
  assert.equal(events[usageIdx].timings?.backend, "llamacpp");
});

test("#22303: PII SSE transform in redact mode preserves usage_evidence and emits no trailing delta on tool-call turns", async () => {
  const toolCallStream = [
    `data: {"id":"chatcmpl-tool","object":"chat.completion.chunk","created":1796552191,"model":"Qwen4-35B-A3B","choices":[{"index":0,"delta":{"role":"assistant","tool_calls":[{"index":0,"id":"call_1","type":"function","function":{"name":"read_file","arguments":"{\\"path\\":\\"README.md\\"}"}}]},"finish_reason":null}]}\n\n`,
    `data: {"id":"chatcmpl-tool","object":"chat.completion.chunk","created":1796552191,"model":"Qwen4-35B-A3B","choices":[{"index":0,"delta":{},"finish_reason":"tool_calls"}]}\n\n`,
    `data: {"id":"chatcmpl-tool","object":"chat.completion.chunk","created":1796552191,"model":"Qwen4-35B-A3B","choices":[],"usage":{"prompt_tokens":40,"completion_tokens":12,"total_tokens":52,"usage_evidence":{"input":{"source":"estimated","method":"request_body_heuristic"},"output":{"source":"reported"},"cacheRead":{"source":"unknown"},"cacheCreation":{"source":"unknown"}}}}\n\n`,
    `data: [DONE]\n\n`,
  ];

  for (const [label, transform] of [
    ["credential", createCredentialSseTransform()],
    ["pii-redact", createPiiSseTransform()],
  ] as const) {
    const output = await runStream(transform, toolCallStream);
    const events = parseDataEvents(output);

    const contentChunks = events.filter(
      (e) => typeof e.choices?.[0]?.delta?.content === "string" && e.choices[0].delta.content
    );
    assert.deepEqual(
      contentChunks,
      [],
      `${label}: tool-call-only turn must not gain synthetic delta.content`
    );

    const usageIdx = events.findIndex((e) => e.usage !== undefined);
    assert.equal(
      usageIdx,
      events.length - 1,
      `${label}: usage chunk must remain the final JSON event before [DONE]`
    );
    assert.deepEqual(events[usageIdx].usage?.usage_evidence, {
      input: { source: "estimated", method: "request_body_heuristic" },
      output: { source: "reported" },
      cacheRead: { source: "unknown" },
      cacheCreation: { source: "unknown" },
    });
  }
});

test("#22303: Gemini usageMetadata modality strings across multi-chunk streams do not leak into candidate text", async () => {
  const geminiStream = [
    `data: {"candidates":[{"index":0,"content":{"role":"model","parts":[{"text":"Hello "}]}}],"usageMetadata":{"promptTokenCount":10,"candidatesTokenCount":2,"promptTokensDetails":[{"modality":"TEXT","tokenCount":10}]}}\n\n`,
    `data: {"candidates":[{"index":0,"content":{"role":"model","parts":[{"text":"Gemini"}]},"finishReason":"STOP"}],"usageMetadata":{"promptTokenCount":10,"candidatesTokenCount":5,"promptTokensDetails":[{"modality":"TEXT","tokenCount":10}],"candidatesTokensDetails":[{"modality":"TEXT","tokenCount":5}]}}\n\n`,
  ];

  const output = await runStream(createCredentialSseTransform(), geminiStream);
  const events = parseDataEvents<{
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    usageMetadata?: {
      promptTokensDetails?: Array<{ modality?: string }>;
      candidatesTokensDetails?: Array<{ modality?: string }>;
    };
  }>(output);

  const text = events
    .flatMap((e) => e.candidates ?? [])
    .flatMap((c) => c.content?.parts ?? [])
    .map((p) => p.text ?? "")
    .join("");
  assert.equal(text, "Hello Gemini");
  assert.equal(events[0].usageMetadata?.promptTokensDetails?.[0]?.modality, "TEXT");
  assert.equal(events[1].usageMetadata?.candidatesTokensDetails?.[0]?.modality, "TEXT");
});

test("#22303: isMetadataSubtree and classifyField scope metering exclusions strictly to envelope locations", () => {
  assert.equal(isMetadataSubtree("usage", "root"), true);
  assert.equal(isMetadataSubtree("usage", "message"), true);
  assert.equal(isMetadataSubtree("usage", "response"), true);
  assert.equal(isMetadataSubtree("usage", "x_groq"), true);
  assert.equal(isMetadataSubtree("usageMetadata", "root"), true);
  assert.equal(isMetadataSubtree("timings", "root"), true);
  assert.equal(isMetadataSubtree("usage_evidence", "root"), true);
  assert.equal(isMetadataSubtree("usageEvidence", "message"), true);

  // Anywhere inside payload (tool inputs, choices, candidates, etc.) must stay traversed.
  assert.equal(isMetadataSubtree("usage", "payload"), false);
  assert.equal(isMetadataSubtree("usage_evidence", "payload"), false);
  assert.equal(isMetadataSubtree("usageEvidence", "payload"), false);
  assert.equal(isMetadataSubtree("usageMetadata", "payload"), false);
  assert.equal(isMetadataSubtree("timings", "payload"), false);
  assert.equal(isMetadataSubtree("delta", "payload"), false);

  // nextEnvelopeLocation promotes only direct children of root into envelope containers.
  assert.equal(nextEnvelopeLocation("root", "message"), "message");
  assert.equal(nextEnvelopeLocation("root", "response"), "response");
  assert.equal(nextEnvelopeLocation("root", "x_groq"), "x_groq");
  assert.equal(nextEnvelopeLocation("root", "content_block"), "payload");
  assert.equal(nextEnvelopeLocation("payload", "message"), "payload");
  assert.equal(nextEnvelopeLocation("message", "content"), "payload");

  // usage_provenance is skipped at envelope locations, never inside arbitrary payloads.
  assert.equal(classifyField("usage_provenance", "", "root"), null);
  assert.equal(classifyField("usage_provenance", "message", "message"), null);
  assert.equal(classifyField("usage_provenance", "input", "payload"), "content");
});

test("#22303: generic fallback flush preserves envelope usage_evidence instead of clearing or overwriting it", async () => {
  const genericStream = [
    `data: {"id":"gen-1","text":"hello world","usage":{"prompt_tokens":5,"usage_evidence":{"input":{"source":"reported"}}}}\n\n`,
    `data: [DONE]\n\n`,
  ];
  const output = await runStream(createCredentialSseTransform(), genericStream);
  const events = parseDataEvents<{
    text?: string;
    usage?: { usage_evidence?: { input?: { source?: string } } };
  }>(output);
  const combinedText = events.map((e) => e.text ?? "").join("");
  assert.equal(combinedText, "hello world");
  for (const event of events) {
    assert.equal(event.usage?.usage_evidence?.input?.source, "reported");
  }
});

test("#22303: secrets in answer content and nested tool-call args.usage are still redacted", async () => {
  const secret = "sk-ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuv";

  // 1. Secret in chat delta.content alongside usage_evidence is redacted while usage_evidence stays intact.
  const chatWithSecret = [
    `data: {"id":"chatcmpl-sec","object":"chat.completion.chunk","created":1796552192,"model":"Qwen4-35B-A3B","choices":[{"index":0,"delta":{"content":"token=${secret}"},"finish_reason":null}]}\n\n`,
    `data: {"id":"chatcmpl-sec","object":"chat.completion.chunk","created":1796552192,"model":"Qwen4-35B-A3B","choices":[{"index":0,"delta":{},"finish_reason":"stop"}]}\n\n`,
    `data: {"id":"chatcmpl-sec","object":"chat.completion.chunk","created":1796552192,"model":"Qwen4-35B-A3B","choices":[],"usage":{"prompt_tokens":10,"completion_tokens":10,"total_tokens":20,"usage_evidence":{"input":{"source":"reported"},"output":{"source":"reported"},"cacheRead":{"source":"unknown"},"cacheCreation":{"source":"unknown"}}}}\n\n`,
    `data: [DONE]\n\n`,
  ];
  const chatOut = await runStream(createCredentialSseTransform(), chatWithSecret);
  const chatEvents = parseDataEvents(chatOut);
  const chatText = chatEvents.map((e) => e.choices?.[0]?.delta?.content ?? "").join("");
  assert.ok(!chatText.includes(secret), "secret must be redacted from content");
  assert.match(chatText, /\[REDACTED:openai\]/);
  assert.ok(!chatText.includes("reported"), "usage_evidence must not leak into content");

  // 2. Claude tool_use.input containing usage, usage_evidence, usageEvidence, nested
  //    message.usage, or string usage_provenance must ALL stay redacted while real
  //    envelope usage_evidence on message_start / message_delta remains untouched.
  const secret1 = "sk-AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";
  const secret2 = "sk-BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB";
  const secret3 = "sk-CCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCC";
  const secret4 = "sk-DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD";
  const secret5 = "sk-EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE";
  const claudeToolStream = [
    `event: message_start\ndata: {"type":"message_start","message":{"id":"msg_1","type":"message","role":"assistant","model":"claude-opus-5-5","content":[],"usage":{"input_tokens":5,"usage_evidence":{"input":{"source":"reported"}}}}}\n\n`,
    `event: content_block_start\ndata: {"type":"content_block_start","index":0,"content_block":{"type":"tool_use","id":"toolu_1","name":"report","input":{"usage":{"apiKey":"${secret1}"},"usage_evidence":{"apiKey":"${secret2}"},"usageEvidence":{"apiKey":"${secret3}"},"message":{"usage":{"apiKey":"${secret4}"}},"usage_provenance":"${secret5}"}}}\n\n`,
    `event: message_delta\ndata: {"type":"message_delta","delta":{"stop_reason":"tool_use"},"usage":{"output_tokens":5,"usage_evidence":{"output":{"source":"reported"}}}}\n\n`,
    `event: message_stop\ndata: {"type":"message_stop"}\n\n`,
  ];
  const claudeOut = await runStream(createCredentialSseTransform(), claudeToolStream);
  for (const [label, s] of [
    ["tool_use.input.usage", secret1],
    ["tool_use.input.usage_evidence", secret2],
    ["tool_use.input.usageEvidence", secret3],
    ["tool_use.input.message.usage", secret4],
    ["tool_use.input.usage_provenance", secret5],
  ] as const) {
    assert.ok(!claudeOut.includes(s), `secret inside ${label} must stay redacted`);
  }
  assert.equal(
    (claudeOut.match(/\[REDACTED:openai\]/g) ?? []).length,
    5,
    "all five credential-shaped values inside tool_use.input must be redacted"
  );
  assert.ok(
    claudeOut.includes('"input":{"source":"reported"}'),
    "Claude message_start.message.usage.usage_evidence intact"
  );
  assert.ok(
    claudeOut.includes('"output":{"source":"reported"}'),
    "Claude message_delta.usage.usage_evidence intact"
  );
});
