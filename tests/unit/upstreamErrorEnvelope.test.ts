import test from "node:test";
import assert from "node:assert/strict";
import { parseUpstreamError } from "../../open-sse/utils/error.ts";
import {
  extractJsonErrorFields,
  unwrapTencentEnvelope,
} from "../../open-sse/utils/tencentEnvelope.ts";

test("parseUpstreamError unwraps Tencent/CodeBuddy nested Response.Error envelope", async () => {
  const body = JSON.stringify({
    Response: {
      Error: {
        Code: "11102",
        Message: "model service info not found",
      },
      RequestId: "req-123",
    },
  });
  const res = new Response(body, { status: 400, headers: { "content-type": "application/json" } });
  const parsed = await parseUpstreamError(res, "codebuddy-intl");
  assert.equal(parsed.message, "model service info not found");
  assert.equal(parsed.errorCode, "11102");
});

test("parseUpstreamError unwraps Tencent nested data.Response.Error envelope", async () => {
  const body = JSON.stringify({
    data: {
      Response: {
        Error: {
          Code: "11103",
          Message: "quota exceeded",
        },
      },
    },
  });
  const res = new Response(body, { status: 400, headers: { "content-type": "application/json" } });
  const parsed = await parseUpstreamError(res, "codebuddy-cn");
  assert.equal(parsed.message, "quota exceeded");
  assert.equal(parsed.errorCode, "11103");
});

test("parseUpstreamError unwraps Tencent top-level code + msg error", async () => {
  const body = JSON.stringify({
    code: 11101,
    msg: "Non-stream chat request is currently not supported",
  });
  const res = new Response(body, { status: 400, headers: { "content-type": "application/json" } });
  const parsed = await parseUpstreamError(res, "codebuddy-intl");
  assert.equal(parsed.message, "Non-stream chat request is currently not supported");
  assert.equal(parsed.errorCode, 11101);
});

test("unwrapTencentEnvelope reads nested Response.Error", () => {
  const fields = unwrapTencentEnvelope({
    Response: { Error: { Code: "11102", Message: "model service info not found" } },
  });
  assert.equal(fields.message, "model service info not found");
  assert.equal(fields.errorCode, "11102");
});

test("unwrapTencentEnvelope reads data.Response.Error", () => {
  const fields = unwrapTencentEnvelope({
    data: { Response: { Error: { Code: "11103", Message: "quota exceeded" } } },
  });
  assert.equal(fields.message, "quota exceeded");
  assert.equal(fields.errorCode, "11103");
});

test("unwrapTencentEnvelope reads top-level code + msg and prefers it over nested Error", () => {
  const fields = unwrapTencentEnvelope({
    code: 11101,
    msg: "Non-stream chat request is currently not supported",
    Response: { Error: { Code: "nested", Message: "nested should lose" } },
  });
  assert.equal(fields.message, "Non-stream chat request is currently not supported");
  assert.equal(fields.errorCode, 11101);
});

test("unwrapTencentEnvelope passes OpenAI / non-object shapes through as empty fields", () => {
  assert.deepEqual(
    unwrapTencentEnvelope({ error: { message: "openai", code: "invalid_request" } }),
    { message: null, errorCode: undefined }
  );
  assert.deepEqual(unwrapTencentEnvelope("plain"), { message: null, errorCode: undefined });
  assert.deepEqual(unwrapTencentEnvelope(null), { message: null, errorCode: undefined });
  assert.deepEqual(unwrapTencentEnvelope([1, 2]), { message: null, errorCode: undefined });
});

test("extractJsonErrorFields prefers OpenAI error.message over a Tencent envelope", () => {
  const fields = extractJsonErrorFields({
    error: { message: "openai wins", code: "invalid_request", type: "invalid_request_error" },
    msg: "tencent should lose",
    Response: { Error: { Code: "11102", Message: "nested should lose" } },
  });
  assert.equal(fields.message, "openai wins");
  assert.equal(fields.errorCode, "invalid_request");
  assert.equal(fields.errorType, "invalid_request_error");
});

test("parseUpstreamError still surfaces OpenAI-shaped error.message", async () => {
  const body = JSON.stringify({
    error: {
      message: "insufficient_quota",
      code: "insufficient_quota",
      type: "insufficient_quota",
    },
  });
  const res = new Response(body, { status: 429, headers: { "content-type": "application/json" } });
  const parsed = await parseUpstreamError(res, "openai");
  assert.equal(parsed.message, "insufficient_quota");
  assert.equal(parsed.errorCode, "insufficient_quota");
  assert.equal(parsed.errorType, "insufficient_quota");
});

test("extractJsonErrorFields summarizes a FastAPI/Pydantic array detail as msg (loc)", () => {
  const fields = extractJsonErrorFields({
    detail: [
      {
        loc: ["body", "messages", 0, "role"],
        msg: "Input should be 'user' or 'assistant'",
        type: "literal_error",
      },
      {
        loc: ["body", "temperature"],
        msg: "Input should be less than or equal to 2",
        type: "less_than_equal",
      },
    ],
  });
  assert.equal(
    fields.message,
    "Input should be 'user' or 'assistant' (body.messages.0.role); " +
      "Input should be less than or equal to 2 (body.temperature)"
  );
});

test("extractJsonErrorFields reads an array detail entry without loc", () => {
  const fields = extractJsonErrorFields({ detail: [{ msg: "Request body is invalid" }] });
  assert.equal(fields.message, "Request body is invalid");
});

test("extractJsonErrorFields falls back to a Pydantic type when the entry has no msg", () => {
  const fields = extractJsonErrorFields({ detail: [{ loc: ["query", "limit"], type: "missing" }] });
  assert.equal(fields.message, "missing (query.limit)");
});

test("extractJsonErrorFields caps the array detail summary at five entries", () => {
  const detail = Array.from({ length: 8 }, (_, index) => ({
    loc: ["body", index],
    msg: `bad field ${index}`,
  }));
  const fields = extractJsonErrorFields({ detail });
  assert.equal(
    fields.message,
    "bad field 0 (body.0); bad field 1 (body.1); bad field 2 (body.2); " +
      "bad field 3 (body.3); bad field 4 (body.4)"
  );
});

test("extractJsonErrorFields ignores an empty or unreadable array detail", () => {
  assert.equal(extractJsonErrorFields({ detail: [] }).message, null);
  assert.equal(extractJsonErrorFields({ detail: [{}, 1, null, "skip"] }).message, null);
  assert.equal(extractJsonErrorFields({ detail: { loc: ["body"], msg: "object" } }).message, null);
});

test("extractJsonErrorFields leaves a string detail unchanged", () => {
  assert.equal(extractJsonErrorFields({ detail: "invalid model id" }).message, "invalid model id");
});

test("parseUpstreamError returns the extracted array detail instead of 'Upstream error: 422'", async () => {
  const body = JSON.stringify({
    detail: [
      {
        loc: ["body", "messages", 1, "content"],
        msg: "Input should be a valid string",
        type: "string_type",
      },
    ],
  });
  const res = new Response(body, { status: 422, headers: { "content-type": "application/json" } });
  const parsed = await parseUpstreamError(res, "openai");
  assert.equal(parsed.statusCode, 422);
  assert.equal(parsed.message, "Input should be a valid string (body.messages.1.content)");
  assert.notEqual(parsed.message, "Upstream error: 422");
});

test("parseUpstreamError keeps 'Upstream error: 422' when the detail array is unreadable", async () => {
  const body = JSON.stringify({ detail: [] });
  const res = new Response(body, { status: 422, headers: { "content-type": "application/json" } });
  const parsed = await parseUpstreamError(res, "openai");
  assert.equal(parsed.statusCode, 422);
  assert.equal(parsed.message, "Upstream error: 422");
});

test("extractJsonErrorFields finds an array detail message after five unreadable entries", () => {
  const fields = extractJsonErrorFields({
    detail: [null, 1, {}, false, "skip", { msg: "Invalid request" }],
  });
  assert.equal(fields.message, "Invalid request");
});

test("extractJsonErrorFields keeps only string and number parts of an array detail location", () => {
  const fields = extractJsonErrorFields({
    detail: [{ loc: ["body", { toString: null }, 0, "role"], msg: "bad role" }],
  });
  assert.equal(fields.message, "bad role (body.0.role)");
});

test("extractJsonErrorFields omits an array detail location with no string or number parts", () => {
  const fields = extractJsonErrorFields({
    detail: [{ loc: [{ toString: null }, null, true], msg: "bad role" }],
  });
  assert.equal(fields.message, "bad role");
});

test("extractJsonErrorFields caps the array detail summary at five readable entries", () => {
  const fields = extractJsonErrorFields({
    detail: [
      { msg: "first" },
      null,
      { msg: "second" },
      {},
      { msg: "third" },
      { msg: "fourth" },
      "skip",
      { msg: "fifth" },
      { msg: "sixth" },
      { msg: "seventh" },
    ],
  });
  assert.equal(fields.message, "first; second; third; fourth; fifth");
});
