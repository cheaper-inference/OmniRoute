import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "L06-context-overflow-"));

const { isContextOverflowText } = await import("../../open-sse/services/accountFallback.ts");
const { isContextOverflow400 } = await import("../../open-sse/services/combo/comboPredicates.ts");
const { createErrorResult } = await import("../../open-sse/utils/error.ts");
const {
  formatTranslatedStreamError,
  formatResponsesContextOverflow,
  normalizeStreamFailurePayload,
} = await import("../../open-sse/utils/streamErrorFormat.ts");
const { isSafetyRejection } = await import("../../open-sse/services/combo/safetyStopLatch.ts");

test("HTTP and streaming refusals distinguish context size from quota and parameter validation", () => {
  const oversized =
    "The input token count exceeds the maximum number of tokens allowed (131072); input token count: 131215.";
  const http = createErrorResult(400, oversized, null, "bad_request");
  const sse = normalizeStreamFailurePayload({ error: { message: oversized } });
  assert.equal(http.errorCode, "context_length_exceeded");
  assert.equal(sse?.code, "context_length_exceeded");
  assert.equal(sse?.status, 400);

  for (const [status, message] of [
    [429, "maximum input tokens per minute exceeded"],
    [400, "input exceeds maximum input tokens per minute"],
    [400, "The max_tokens parameter is illegal: maximum token value exceeded"],
  ] as const) {
    assert.equal(
      createErrorResult(status, message, null, "upstream_error").errorCode,
      "upstream_error"
    );
    assert.equal(
      normalizeStreamFailurePayload({ error: { status, message } })?.code,
      "upstream_error"
    );
  }
});

test("context wording cannot replace a structured provider refusal", async (t) => {
  const previous = process.env.PROVIDER_SAFETY_STOPS_TERMINAL;
  process.env.PROVIDER_SAFETY_STOPS_TERMINAL = "true";
  t.after(() => {
    if (previous === undefined) delete process.env.PROVIDER_SAFETY_STOPS_TERMINAL;
    else process.env.PROVIDER_SAFETY_STOPS_TERMINAL = previous;
  });

  const result = createErrorResult(
    400,
    "This request violates our content policy: prompt is too long",
    null,
    "content_policy_violation",
    "invalid_request_error"
  );
  assert.equal(result.errorCode, "content_policy_violation");
  assert.equal(await isSafetyRejection(result.response), true);
});

test("translated Responses streams report context overflow as an invalid request", () => {
  const wire = formatTranslatedStreamError(
    { error: { type: "server_error", message: "prompt is too long" } },
    "openai-responses"
  );
  const event = JSON.parse(
    wire
      .split("\n")
      .find((line) => line.startsWith("data: "))!
      .slice(6)
  );
  assert.equal(event.type, "response.failed");
  assert.equal(event.response.error.code, "context_length_exceeded");
  assert.equal(event.response.error.type, "invalid_request_error");
});

test("explicit context_window_exceeded also frames as a Responses overflow", async () => {
  const response = new Response(
    JSON.stringify({ error: { code: "context_window_exceeded", message: "Bad Request" } }),
    { status: 400, headers: { "content-type": "application/json" } }
  );
  const framed = await formatResponsesContextOverflow(response, new Uint8Array());
  assert.equal(framed.headers.get("content-type"), "text/event-stream");
  const dataLine = (await framed.text()).split("\n").find((line) => line.startsWith("data: "));
  assert.ok(dataLine);
  const event = JSON.parse(dataLine.slice(6));
  assert.equal(event.response.error.code, "context_length_exceeded");
});

const validationErrors = [
  'Provider error 400: {"error":{"message":"Invalid value for max_tokens: maximum token count is 32768","code":"invalid_value","param":"max_tokens"}}',
  '{"error":{"code":"invalid_type","param":"max_completion_tokens","message":"max_completion_tokens must be an integer"}}',
  "The max_tokens parameter is illegal: maximum token value exceeded",
  '{"error":{"code":"invalid_value","param":"tools[0].function.name","message":"Invalid value: maximum token length exceeded"}}',
];

test("parameter validation echoes are not context overflow", () => {
  for (const error of validationErrors) {
    assert.equal(isContextOverflowText(error), false, error);
    assert.equal(isContextOverflow400(error), false, error);
  }
});

test("genuine context overflow and rate-limit guards keep their behavior", () => {
  const overflow =
    'Provider error 400: {"error":{"code":"context_length_exceeded","message":"prompt is too long"}}';
  assert.equal(isContextOverflowText(overflow), true);
  assert.equal(isContextOverflow400(overflow), true);
  assert.equal(isContextOverflowText("input exceeds maximum input tokens per minute"), false);
});

test("context overflow bodies that name a token field and a param keep matching", () => {
  const vllm =
    '{"object":"error","message":"\'max_tokens\' or \'max_completion_tokens\' is too large: 5000. This model\'s maximum context length is 4096 tokens and your request has 40 input tokens (5000 > 4096 - 40).","type":"BadRequestError","param":null,"code":400}';
  assert.equal(isContextOverflowText(vllm), true);
  assert.equal(isContextOverflow400(vllm), true);
});

test("an explicit overflow message keeps matching when the error code is invalid_value", () => {
  const explicit = [
    '{"error":{"code":"invalid_value","message":"input too long"}}',
    '{"error":{"code":"invalid_value","message":"input is too long for this model"}}',
  ];
  for (const error of explicit) {
    assert.equal(isContextOverflowText(error), true, error);
    assert.equal(isContextOverflow400(error), true, error);
  }
});
