/**
 * An Antigravity client parses every `data:` payload as protobuf-JSON. When the provider failed in
 * the middle of the answer, it got the OpenAI error envelope (`code` as text, `type`) and, on a
 * translated answer, a `data: [DONE]` that ends the turn with a syntax error. Both paths must send
 * the Google error object that a network failure already sends (antigravity-stream-error-frame).
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-antigravity-error-"));
process.env.DATA_DIR = TEST_DATA_DIR;
const core = await import("../../src/lib/db/core.ts");
const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { createStreamController, pipeWithDisconnect } =
  await import("../../open-sse/utils/streamHandler.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { ensureStreamReadiness, hasStreamReadinessSignal } =
  await import("../../open-sse/utils/streamReadiness.ts");
const { projectStreamFailureEvent } = await import("../../open-sse/utils/streamErrorFormat.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

type Failure = { status: number; code?: string };

const data = (payload: unknown) => `data: ${JSON.stringify(payload)}\n\n`;

const OPENAI_TEXT = data({
  id: "chatcmpl-1",
  object: "chat.completion.chunk",
  created: 1,
  model: "m",
  choices: [{ index: 0, delta: { role: "assistant", content: "partial" }, finish_reason: null }],
});
const CLAUDE_TEXT = [
  {
    type: "message_start",
    message: { id: "msg_1", type: "message", role: "assistant", content: [] },
  },
  { type: "content_block_start", index: 0, content_block: { type: "text", text: "" } },
  { type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "partial" } },
]
  .map((event) => `event: ${event.type}\n${data(event)}`)
  .join("");
const googleText = (text: string) =>
  data({ response: { candidates: [{ content: { role: "model", parts: [{ text }] } }] } });
const GOOGLE_TEXT = googleText("partial");

/** Runs the whole path to the client: the disconnect-aware pipe writes an error of its own. */
async function run(options: Record<string, unknown>, parts: Array<string | Error>) {
  const failures: Failure[] = [];
  const pending = [...parts];
  const source = new ReadableStream<Uint8Array>({
    pull(controller) {
      const part = pending.shift();
      if (part === undefined) controller.close();
      else if (part instanceof Error) controller.error(part);
      else controller.enqueue(new TextEncoder().encode(part));
    },
  });
  const stream = createSSEStream({
    provider: "test-provider",
    model: "m",
    body: { messages: [{ role: "user", content: "hi" }] },
    onFailure: (failure: Failure) => {
      failures.push(failure);
      return false;
    },
    ...options,
  } as never);
  const client = createStreamController({
    provider: "test-provider",
    model: "m",
    clientResponseFormat: options.sourceFormat,
  } as never);
  const response = new Response(source, { headers: { "content-type": "text/event-stream" } });
  const text = await new Response(pipeWithDisconnect(response, stream, client)).text();
  const payloads = text
    .split("\n")
    .filter((line) => line.startsWith("data:"))
    .map((line) => line.slice("data:".length).trim());
  return { text, payloads, failures };
}

const translated = (upstream: string, parts: string[], client: string = FORMATS.ANTIGRAVITY) =>
  run({ mode: "translate", targetFormat: upstream, sourceFormat: client }, parts);
const sameFormat = (client: string, parts: Array<string | Error>) =>
  run({ mode: "passthrough", sourceFormat: client, clientResponseFormat: client }, parts);

/** The client gets exactly one error, as its last payload, and one failure is recorded. */
function assertOneGoogleError(
  result: Awaited<ReturnType<typeof run>>,
  error: { code: number; message: string; status: string }
) {
  assert.deepEqual(JSON.parse(result.payloads.at(-1) ?? "null"), { error }, result.text);
  assert.equal(result.payloads.filter((payload) => payload.includes('"error"')).length, 1);
  assert.doesNotMatch(result.text, /\[DONE\]/);
  assert.equal(result.failures.length, 1);
}

/** The answer so far also reached the client. */
function assertGoogleError(...args: Parameters<typeof assertOneGoogleError>) {
  assert.match(args[0].text, /partial/);
  assertOneGoogleError(...args);
}

test("an OpenAI upstream that fails mid-answer sends the Google error to Antigravity", async () => {
  const limited = await translated(FORMATS.OPENAI, [
    OPENAI_TEXT,
    data({
      error: { message: "slow down", type: "rate_limit_error", code: "rate_limit_exceeded" },
    }),
  ]);
  assertGoogleError(limited, { code: 429, message: "slow down", status: "RESOURCE_EXHAUSTED" });

  const failed = await translated(FORMATS.OPENAI, [
    OPENAI_TEXT,
    data({ error: { message: "boom", type: "server_error", code: "server_error" } }),
  ]);
  assertGoogleError(failed, { code: 502, message: "boom", status: "UNAVAILABLE" });
});

test("a Claude upstream that fails mid-answer sends the Google error to Antigravity", async () => {
  const result = await translated(FORMATS.CLAUDE, [
    CLAUDE_TEXT,
    `event: error\n${data({ type: "error", error: { type: "overloaded_error", message: "Overloaded" } })}`,
  ]);
  assertGoogleError(result, { code: 502, message: "Overloaded", status: "UNAVAILABLE" });
});

test("an error before any text reaches Antigravity once, with the provider's status", async () => {
  const chunk = (delta: unknown) => data({ choices: [{ index: 0, delta, finish_reason: null }] });
  const call = { index: 0, id: "t1", type: "function", function: { name: "f", arguments: "{" } };
  const limited = data({ error: { message: "slow down", code: "rate_limit_exceeded" } });
  for (const delta of [
    { role: "assistant", content: "" },
    { role: "assistant", tool_calls: [call] },
  ]) {
    assertOneGoogleError(await translated(FORMATS.OPENAI, [chunk(delta), limited]), {
      code: 429,
      message: "slow down",
      status: "RESOURCE_EXHAUSTED",
    });
  }

  const start = {
    type: "message_start",
    message: { id: "msg_1", type: "message", role: "assistant", content: [] },
  };
  const overloaded = { type: "error", error: { type: "overloaded_error", message: "Overloaded" } };
  assertOneGoogleError(
    await translated(FORMATS.CLAUDE, [
      `event: message_start\n${data(start)}`,
      `event: error\n${data(overloaded)}`,
    ]),
    { code: 502, message: "Overloaded", status: "UNAVAILABLE" }
  );

  const error = { code: 429, message: "slow down", status: "RESOURCE_EXHAUSTED" };
  assertOneGoogleError(
    await sameFormat(FORMATS.ANTIGRAVITY, [googleText(""), data({ error })]),
    error
  );
});

test("a same-format Antigravity stream keeps the Google error envelope", async () => {
  const error = { code: 503, message: "high demand", status: "UNAVAILABLE" };
  const frame = data({ error: { ...error, details: [{ reason: "INTERNAL_DIAGNOSTIC" }] } });
  // With its blank line, with only a line break and with nothing after it.
  for (const ending of [frame, frame.trimEnd() + "\n", frame.trimEnd()]) {
    const result = await sameFormat(FORMATS.ANTIGRAVITY, [GOOGLE_TEXT, ending]);
    assertGoogleError(result, error);
    assert.doesNotMatch(result.text, /INTERNAL_DIAGNOSTIC/);
  }
});

test("an empty error object does not hide the failure that comes after it", async () => {
  const candidates = [{ content: { role: "model", parts: [{ text: "partial" }] } }];
  const result = await sameFormat(FORMATS.ANTIGRAVITY, [
    data({ response: { candidates }, error: {} }),
    new Error("socket hang up"),
  ]);
  assert.match(result.text, /partial/);
  const last = JSON.parse(result.payloads.at(-1) ?? "null");
  assert.deepEqual([last.error?.code, last.error?.status], [502, "UNAVAILABLE"], result.text);
});

test("a bare error in a same-format Antigravity stream becomes the Google error", async () => {
  const bare = '  "error": {\n    "code": 503,\n    "message": "high demand"\n  }\n\n';
  const result = await sameFormat(FORMATS.ANTIGRAVITY, [GOOGLE_TEXT, bare]);
  assertGoogleError(result, { code: 503, message: "high demand", status: "UNAVAILABLE" });
});

test("the Google error does not carry a stack trace from the provider", async () => {
  const message = "boom\n    at handler (/srv/app/secret/server.js:10:5)";
  const results = [
    await translated(FORMATS.OPENAI, [
      OPENAI_TEXT,
      data({ error: { message, code: "server_error" } }),
    ]),
    await sameFormat(FORMATS.ANTIGRAVITY, [GOOGLE_TEXT, data({ error: { code: 500, message } })]),
  ];
  for (const result of results) {
    assert.match(result.payloads.at(-1) ?? "", /"error":\{"code":50\d,"message":"boom/);
    assert.doesNotMatch(result.text, /server\.js/);
  }
});

test("an OpenAI client still gets the OpenAI error", async () => {
  const error = data({ error: { message: "boom", type: "server_error", code: 503 } });
  const passthrough = await sameFormat(FORMATS.OPENAI, [OPENAI_TEXT, error]);
  assert.match(passthrough.text, /"error":\{"message":"boom","type":"server_error"/);
  assert.doesNotMatch(passthrough.text, /UNAVAILABLE/);

  const claudeUpstream = await translated(
    FORMATS.CLAUDE,
    [
      CLAUDE_TEXT,
      `event: error\n${data({ type: "error", error: { type: "api_error", message: "boom" } })}`,
    ],
    FORMATS.OPENAI
  );
  assert.match(claudeUpstream.text, /"error":\{"message":"boom"/);
  assert.match(claudeUpstream.text, /data: \[DONE\]\n\n$/);
});

test("wrapped Antigravity response.error fails readiness and preserves diagnostic for failover", async () => {
  const wrapped503 = data({
    response: { error: { code: 503, message: "high demand", status: "UNAVAILABLE" } },
  });
  assert.equal(hasStreamReadinessSignal(wrapped503), false);
  assert.equal(
    hasStreamReadinessSignal(data({ response: { error: "upstream overloaded" } })),
    false
  );

  const response = new Response(
    new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new TextEncoder().encode(wrapped503));
        controller.close();
      },
    }),
    { status: 200, headers: { "content-type": "text/event-stream" } }
  );
  const readiness = await ensureStreamReadiness(response, {
    timeoutMs: 500,
    provider: "antigravity",
    model: "claude-sonnet-4-6",
  });
  assert.equal(readiness.ok, false);
  if (readiness.ok) return;
  assert.equal(readiness.code, "STREAM_EARLY_EOF");
  assert.equal(readiness.upstreamDiagnostic, "high demand");
  assert.equal(readiness.upstreamErrorCode, 503);
});

test("wrapped Antigravity response.error projects and aborts mid-stream in passthrough and translated streams", async () => {
  const error = { code: 503, message: "high demand", status: "UNAVAILABLE" };
  const wrapped = data({
    response: { error: { ...error, details: [{ reason: "INTERNAL_DIAGNOSTIC" }] } },
  });

  // 1) Passthrough Antigravity stream
  const passthroughResult = await sameFormat(FORMATS.ANTIGRAVITY, [GOOGLE_TEXT, wrapped]);
  assertGoogleError(passthroughResult, error);
  assert.doesNotMatch(passthroughResult.text, /INTERNAL_DIAGNOSTIC/);

  // 2) Translated Antigravity -> Claude stream
  const claudeResult = await translated(
    FORMATS.ANTIGRAVITY,
    [
      GOOGLE_TEXT,
      data({
        response: { error: { code: 429, message: "slow down", status: "RESOURCE_EXHAUSTED" } },
      }),
    ],
    FORMATS.CLAUDE
  );
  assert.match(claudeResult.text, /partial/);
  assert.match(claudeResult.text, /event: error/);
  assert.match(claudeResult.text, /slow down/);
  assert.equal(claudeResult.failures.length, 1);
  assert.equal(claudeResult.failures[0].status, 429);

  // 3) Guard: empty error or response with candidates is not treated as an error-only envelope
  assert.equal(projectStreamFailureEvent({ response: { error: {} } }), null);
  assert.equal(
    projectStreamFailureEvent({
      response: {
        candidates: [{ content: { role: "model", parts: [{ text: "ok" }] } }],
        error: { message: "non-fatal" },
      },
    }),
    null
  );
  assert.equal(
    hasStreamReadinessSignal(
      data({
        response: {
          candidates: [{ content: { role: "model", parts: [{ text: "ok" }] } }],
          error: { message: "non-fatal" },
        },
      })
    ),
    true
  );
});
