/**
 * Regression test for #23768.
 *
 * Some OpenAI-compatible gateways return HTTP 200, start a valid SSE stream, then inject
 * an upstream error as pretty-printed JSON lines **without the `data:` prefix**, followed
 * by `data: [DONE]`:
 *
 *   data: {"choices":[{"delta":{"content":"partial"}}]}
 *
 *     "error": {
 *       "code": 503,
 *       "message": "This model is currently experiencing high demand...",
 *       "status": "UNAVAILABLE"
 *     }
 *
 *   data: [DONE]
 *
 * Before the fix, `open-sse/utils/stream.ts` buffered those bare lines in the passthrough
 * event-prefix buffer (never parsing them) and the stream reached the clean-finish path,
 * so the client got a truncated 200 reply with a synthetic `finish_reason: "stop"` and the
 * failure was never recorded. Once content has reached the client the current request does
 * not move to another combo target or account; the recorded failure counts for the next
 * requests. The bare error JSON must instead surface as a real stream failure (one
 * sanitized error frame plus a failure outcome), going through the same projection as a
 * `data:`-framed upstream error (the status can differ: a numeric `code` of 429 or 5xx is
 * promoted to `status_code` here, every other code falls back to the generic 502, as does
 * the same JSON on a `data:` line).
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-bare-json-error-"));
process.env.DATA_DIR = TEST_DATA_DIR;
const core = await import("../../src/lib/db/core.ts");

const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { createBareSseErrorBuffer } = await import("../../open-sse/utils/bareSseError.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

const textEncoder = new TextEncoder();

type Completion = { status: number };
type Failure = { status: number; code?: string; message?: string };

const chunk = (content: string, finish: string | null = null) =>
  `data: ${JSON.stringify({
    id: "chatcmpl-bareerror1",
    object: "chat.completion.chunk",
    created: 1,
    model: "m",
    choices: [{ index: 0, delta: content ? { content } : {}, finish_reason: finish }],
  })}\n\n`;

/** The multi-line pretty JSON error from the issue, with no `data:` prefix. */
const PRETTY_BARE_ERROR = [
  '  "error": {',
  '    "code": 503,',
  '    "message": "This model is currently experiencing high demand. Please try again later.",',
  '    "status": "UNAVAILABLE"',
  "  }",
];

async function run(
  parts: string[],
  options: { clientResponseFormat?: string; sourceFormat?: string } = {}
) {
  const clientResponseFormat = options.clientResponseFormat ?? FORMATS.OPENAI;
  const sourceFormat = options.sourceFormat ?? FORMATS.OPENAI;
  const completes: Completion[] = [];
  const failures: Failure[] = [];
  const source = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const part of parts) controller.enqueue(textEncoder.encode(part));
      controller.close();
    },
  });
  const stream = createSSEStream({
    mode: "passthrough",
    sourceFormat,
    clientResponseFormat,
    provider: "openai-compatible-gateway",
    model: "m",
    body: { messages: [{ role: "user", content: "hi" }] },
    onComplete: (payload: Completion) => {
      completes.push(payload);
    },
    onFailure: (payload: Failure) => {
      failures.push(payload);
      return false;
    },
  } as never);

  const reader = source.pipeThrough(stream).getReader();
  const decoder = new TextDecoder();
  let text = "";
  let readerError: Error | null = null;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      text += decoder.decode(value, { stream: true });
    }
  } catch (error) {
    readerError = error as Error;
  }
  const dataLines = text.split("\n").filter((line) => line.startsWith("data: "));
  const payloads = dataLines
    .filter((line) => line.slice(6) !== "[DONE]")
    .flatMap((line) => {
      try {
        return [JSON.parse(line.slice(6)) as Record<string, unknown>];
      } catch {
        return [];
      }
    });
  const syntheticStop = payloads.some((payload) =>
    Array.isArray(payload.choices)
      ? (payload.choices as Array<Record<string, unknown>>).some(
          (choice) => choice.finish_reason === "stop"
        )
      : false
  );
  const errorFrames = payloads.filter(
    (payload) =>
      payload.error != null ||
      (payload.response != null &&
        typeof payload.response === "object" &&
        (payload.response as Record<string, unknown>).error != null) ||
      payload.type === "error"
  );
  const invalidFrames = dataLines.filter((line) => {
    const payload = line.slice(6);
    if (payload === "[DONE]") return false;
    try {
      JSON.parse(payload);
      return false;
    } catch {
      return true;
    }
  });
  return {
    text,
    readerError,
    completes,
    failures,
    syntheticStop,
    errorFrames,
    invalidFrames,
    hasResponseFailed: text.includes("event: response.failed"),
  };
}

test("#23768 detector: normal bare JSON and a null error are not failures", () => {
  const buffer = createBareSseErrorBuffer();
  assert.equal(buffer.push('{"choices":[{"delta":{"content":"hi"}}]}'), null);
  assert.equal(buffer.push('{"error": null}'), null);
  assert.equal(buffer.push("event: done"), null);
  // A `data:` line closes the group; a later bare error string is still detected.
  assert.equal(buffer.push("data: {}"), null);
  const failure = buffer.push('{"error":"quota exceeded"}');
  assert.ok(failure, "a bare string error is a failure");
  assert.equal(failure.publicMessage, "quota exceeded");
  assert.equal(
    failure.internalFailure.status,
    429,
    "a quota message keeps its rate-limit classification for fallback"
  );
});

test("#23768 detector: a numeric code that is not 429 or 5xx stays a generic 502", () => {
  const buffer = createBareSseErrorBuffer();
  assert.equal(buffer.push('"error": {'), null);
  assert.equal(buffer.push('"code": 200,'), null);
  const failure = buffer.push('"message": "odd status", "status": "OK" }');
  assert.ok(failure);
  assert.equal(failure.internalFailure.status, 502);
  assert.equal(failure.internalFailure.message, "odd status");
});

test("#23768 detector: mid-stream 401/402/403 codes are not promoted, so the key is not expired", () => {
  const buffer = createBareSseErrorBuffer();
  for (const code of [401, 402, 403]) {
    const failure = buffer.push(
      `{"error":{"code":${code},"message":"gateway upstream rejected the call"}}`
    );
    assert.ok(failure, `code ${code} is still a failure`);
    assert.equal(
      failure.internalFailure.status,
      502,
      `code ${code} must take the generic status, not expire the working key`
    );
  }
  const rateLimited = buffer.push('{"error":{"code":429,"message":"slow down"}}');
  assert.ok(rateLimited);
  assert.equal(rateLimited.internalFailure.status, 429);
  const serverError = buffer.push('{"error":{"code":500,"message":"internal"}}');
  assert.ok(serverError);
  assert.equal(serverError.internalFailure.status, 500);
});

test("#23768 detector: repeated error keys stay bounded and the real error is still found", () => {
  const buffer = createBareSseErrorBuffer();
  // A line echoing `"error": {` many times: the scan stops at the first open value instead
  // of re-walking every occurrence on every following line of the group.
  const repeatedOpen = `{"chunks":[${Array.from({ length: 900 }, () => '{"error":{').join(",")}]}`;
  assert.equal(buffer.push(repeatedOpen), null);
  for (let i = 0; i < 8; i++) {
    assert.equal(buffer.push(`"more": ${i},`), null);
  }
  // The group resets on a `data:` line, so a later complete error is still detected.
  assert.equal(buffer.push("data: {}"), null);
  const failure = buffer.push('{"error":{"code":503,"message":"real failure"}}');
  assert.ok(failure);
  assert.equal(failure.internalFailure.status, 503);

  // Repeated closed non-error values are each parsed once and skipped to the next key.
  const repeatedClosed = `[${Array.from({ length: 400 }, () => '{"error":{}}').join(",")},{"error":{"code":503,"message":"last"}}]`;
  const closedFailure = buffer.push(repeatedClosed);
  assert.ok(closedFailure, "the real error after the closed non-error values is found");
  assert.equal(closedFailure.internalFailure.status, 503);
  assert.equal(closedFailure.internalFailure.message, "last");
});

test("#23768 detector: a closed non-error wrapper is searched for a nested error", () => {
  const buffer = createBareSseErrorBuffer();
  assert.equal(buffer.push('"error": {'), null);
  assert.equal(buffer.push('"wrapper": {'), null);
  assert.equal(buffer.push('"error": {'), null);
  assert.equal(buffer.push('"code": 503,'), null);
  assert.equal(buffer.push('"message": "nested failure"'), null);
  assert.equal(buffer.push("}"), null);
  assert.equal(buffer.push("}"), null);
  const failure = buffer.push("}");
  assert.ok(failure, "the closed wrapper carries a nested error");
  assert.equal(failure.internalFailure.status, 503);
  assert.equal(failure.internalFailure.message, "nested failure");
});

test("#23768 detector: `error` used as a plain value is skipped", () => {
  const buffer = createBareSseErrorBuffer();
  assert.equal(buffer.push('{"type":"error"'), null);
  const failure = buffer.push(',"error":{"code":503,"message":"type wrapper"}}');
  assert.ok(failure);
  assert.equal(failure.internalFailure.status, 503);
  assert.equal(failure.internalFailure.message, "type wrapper");
});

test("#23768 detector: a blank line inside an open error object does not reset the group", () => {
  const buffer = createBareSseErrorBuffer();
  assert.equal(buffer.push('"error": {'), null);
  assert.equal(buffer.push(""), null);
  assert.equal(buffer.push('"code": 503,'), null);
  assert.equal(buffer.push(""), null);
  assert.equal(buffer.push('"message": "blank separated"'), null);
  const failure = buffer.push("}");
  assert.ok(failure);
  assert.equal(failure.internalFailure.status, 503);
  // After a closed value the group is no longer open: a blank line resets it, so the next
  // group starts fresh.
  assert.equal(buffer.push('{"error": {}}'), null, "a closed empty object is not an error");
  assert.equal(buffer.push(""), null);
  assert.equal(buffer.push('"error": {'), null);
  assert.equal(buffer.push('"code": 503,'), null);
  assert.equal(buffer.push('"message": "fresh"'), null);
  const fresh = buffer.push("}");
  assert.ok(fresh);
  assert.equal(fresh.internalFailure.message, "fresh");
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("#23768: mid-stream bare multi-line error JSON becomes a failure, not a synthetic stop", async () => {
  const r = await run([
    chunk("partial answer"),
    `${PRETTY_BARE_ERROR.join("\n")}\n\n`,
    "data: [DONE]\n\n",
  ]);

  assert.match(r.text, /partial answer/, "content before the error stays delivered");
  assert.equal(r.invalidFrames.length, 0, `no invalid frame reaches the client:\n${r.text}`);
  assert.equal(r.errorFrames.length, 1, `one error frame, got:\n${r.text}`);
  assert.equal(
    r.errorFrames[0].error?.message,
    "This model is currently experiencing high demand. Please try again later."
  );
  assert.equal(r.syntheticStop, false, `no synthetic finish_reason "stop":\n${r.text}`);
  assert.equal(r.failures.length, 1, "the stream must report a failure outcome");
  assert.equal(r.failures[0].status, 503, "the upstream 503 status is preserved");
  assert.match(String(r.failures[0].message), /high demand/);
  assert.equal(r.completes.length, 1);
  assert.equal(r.completes[0].status, 503, "the call log must not record success");
});

test("#23768: a single-line bare error JSON is detected too", async () => {
  const r = await run([
    chunk("partial"),
    `${JSON.stringify({
      error: {
        code: 503,
        message: "This model is currently experiencing high demand.",
        status: "UNAVAILABLE",
      },
    })}\n\n`,
    "data: [DONE]\n\n",
  ]);

  assert.equal(r.errorFrames.length, 1, `one error frame, got:\n${r.text}`);
  assert.equal(r.syntheticStop, false, `no synthetic finish_reason "stop":\n${r.text}`);
  assert.equal(r.failures.length, 1);
  assert.equal(r.failures[0].status, 503);
  assert.equal(r.completes[0].status, 503);
});

test("#23768: an error JSON left in the unterminated tail buffer fails the stream at flush", async () => {
  const r = await run([
    chunk("partial"),
    // Pretty JSON error lines with no trailing blank line and no [DONE]: the last line
    // stays in the unterminated passthrough tail buffer until flush.
    `\n${PRETTY_BARE_ERROR.join("\n")}`,
  ]);

  assert.equal(r.errorFrames.length, 1, `one error frame, got:\n${r.text}`);
  assert.equal(r.syntheticStop, false, `no synthetic finish_reason "stop":\n${r.text}`);
  assert.equal(r.failures.length, 1);
  assert.equal(r.failures[0].status, 503);
  assert.equal(r.completes[0].status, 503);
});

test("#23768: normal passthrough frames and control lines are unaffected", async () => {
  const r = await run([
    chunk("Hello "),
    "id: 0\n\n",
    "event: done\n",
    ": proxy-internal-metadata\n\n",
    chunk("world"),
    chunk("", "stop"),
    "data: [DONE]\n\n",
  ]);

  assert.equal(r.readerError, null);
  assert.match(r.text, /Hello /);
  assert.match(r.text, /world/);
  assert.equal(r.errorFrames.length, 0, `no error frame for a healthy stream:\n${r.text}`);
  assert.equal(r.failures.length, 0);
  assert.equal(r.completes.length, 1);
  assert.equal(r.completes[0].status, 200);
});

test("#23768: a keepalive block whose body looks like an error does not fail the stream", async () => {
  const r = await run([
    chunk("Hello "),
    'event: keepalive\n{"error":{"code":503,"message":"previous probe failed"}}\n\n',
    chunk("world"),
    chunk("", "stop"),
    "data: [DONE]\n\n",
  ]);

  assert.equal(r.readerError, null);
  assert.match(r.text, /world/);
  assert.equal(r.errorFrames.length, 0, `skipped keepalive bodies stay skipped:\n${r.text}`);
  assert.equal(r.failures.length, 0);
  assert.equal(r.completes.length, 1);
  assert.equal(r.completes[0].status, 200);
});

test("#23768: a bare error object wrapped in an outer array of lines is detected", async () => {
  const r = await run([
    chunk("partial"),
    `[\n  {\n${PRETTY_BARE_ERROR.map((line) => `  ${line}`).join("\n")}\n  }\n]\n\n`,
    "data: [DONE]\n\n",
  ]);

  assert.equal(r.errorFrames.length, 1, `one error frame, got:\n${r.text}`);
  assert.equal(r.syntheticStop, false, `no synthetic finish_reason "stop":\n${r.text}`);
  assert.equal(r.failures.length, 1);
  assert.equal(r.failures[0].status, 503);
});

test("#23768: a bare error JSON after the finish chunk does not fail a finished answer", async () => {
  const r = await run([
    chunk("Done"),
    chunk("", "stop"),
    `${PRETTY_BARE_ERROR.join("\n")}\n\n`,
    "data: [DONE]\n\n",
  ]);

  assert.equal(r.errorFrames.length, 0, `trailing noise stays noise:\n${r.text}`);
  assert.equal(r.failures.length, 0);
  assert.equal(r.completes.length, 1);
  assert.equal(r.completes[0].status, 200);
});

test("#23768: a Responses client gets one response.failed event for a bare error", async () => {
  const r = await run(
    [
      `event: response.created\ndata: ${JSON.stringify({
        type: "response.created",
        response: { id: "resp_bare_error", object: "response", status: "in_progress", output: [] },
      })}\n\n`,
      `event: response.output_text.delta\ndata: ${JSON.stringify({
        type: "response.output_text.delta",
        item_id: "msg_bare_error",
        output_index: 0,
        content_index: 0,
        delta: "partial",
      })}\n\n`,
      `${PRETTY_BARE_ERROR.join("\n")}\n\n`,
      `event: response.completed\ndata: ${JSON.stringify({
        type: "response.completed",
        response: { id: "resp_bare_error", object: "response", status: "completed", output: [] },
      })}\n\n`,
    ],
    { clientResponseFormat: FORMATS.OPENAI_RESPONSES, sourceFormat: FORMATS.OPENAI_RESPONSES }
  );

  assert.equal(r.hasResponseFailed, true, `one response.failed event, got:\n${r.text}`);
  assert.equal(r.errorFrames.length, 1, `one error frame, got:\n${r.text}`);
  assert.equal(r.syntheticStop, false);
  assert.equal(r.failures.length, 1);
  assert.equal(r.failures[0].status, 503);
  assert.equal(r.completes.length, 1);
  assert.equal(r.completes[0].status, 503);
});

test("#23768: a Claude-format client gets one Anthropic error event for a bare error", async () => {
  const r = await run(
    [chunk("partial answer"), `${PRETTY_BARE_ERROR.join("\n")}\n\n`, "data: [DONE]\n\n"],
    { clientResponseFormat: FORMATS.CLAUDE, sourceFormat: FORMATS.OPENAI }
  );

  assert.match(r.text, /partial answer/);
  assert.match(r.text, /event: error\n/);
  assert.equal(r.errorFrames.length, 1, `one error frame, got:\n${r.text}`);
  assert.equal(r.errorFrames[0].type, "error");
  assert.equal(r.invalidFrames.length, 0);
  assert.equal(r.failures.length, 1);
  assert.equal(r.failures[0].status, 503);
  assert.equal(r.completes.length, 1);
  assert.equal(r.completes[0].status, 503);
});

test("#23768: CRLF-separated bare error lines are detected", async () => {
  const r = await run([
    chunk("partial"),
    `\r\n${PRETTY_BARE_ERROR.join("\r\n")}\r\n\r\n`,
    "data: [DONE]\r\n\r\n",
  ]);

  assert.equal(r.errorFrames.length, 1, `one error frame, got:\n${r.text}`);
  assert.equal(r.syntheticStop, false);
  assert.equal(r.failures.length, 1);
  assert.equal(r.failures[0].status, 503);
  assert.equal(r.completes[0].status, 503);
});

test("#23768: a credential-like message in a bare error is masked in the client frame", async () => {
  const secret = "sk-proj-AbCdEf1234567890abcdefghijkl";
  const r = await run([
    chunk("partial"),
    `${JSON.stringify({
      error: { code: 503, message: `upstream failed with key ${secret}`, status: "UNAVAILABLE" },
    })}\n\n`,
    "data: [DONE]\n\n",
  ]);

  assert.equal(r.errorFrames.length, 1, `one error frame, got:\n${r.text}`);
  assert.equal(r.text.includes(secret), false, "the raw credential must not reach the client");
  assert.match(r.text, /\[REDACTED\]/);
  assert.equal(r.failures.length, 1);
  assert.equal(r.failures[0].status, 503);
});

test("#23768: an empty finish_reason on chunks does not hide a following bare error", async () => {
  const r = await run([
    chunk("partial", ""),
    chunk(" answer", ""),
    `${PRETTY_BARE_ERROR.join("\n")}\n\n`,
    "data: [DONE]\n\n",
  ]);

  assert.equal(r.errorFrames.length, 1, `one error frame, got:\n${r.text}`);
  assert.equal(r.syntheticStop, false, `no synthetic finish_reason "stop":\n${r.text}`);
  assert.equal(r.failures.length, 1);
  assert.equal(r.failures[0].status, 503);
  assert.equal(r.completes[0].status, 503);
});
