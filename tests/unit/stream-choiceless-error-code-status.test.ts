import test from "node:test";
import assert from "node:assert/strict";

const { classifyChoicelessErrorFrame, prepareTranslatedStreamFailure } =
  await import("../../open-sse/utils/streamErrorFormat.ts");

// A choice-less error frame keeps the provider's own code and status when the stream is rebuilt,
// frames with `type: "error"` included.

test("a typed error frame keeps its provider code: object error with a rate-limit code is a 429", () => {
  const failure = prepareTranslatedStreamFailure(
    { object: "error", code: "rate_limit_error", message: "slow down" },
    true
  );
  assert.ok(failure);
  assert.equal(failure.internalFailure.status, 429);
  assert.equal(failure.internalFailure.code, "rate_limit_error");
});

test("a type:error frame keeps its provider code and status", () => {
  const failure = prepareTranslatedStreamFailure(
    { type: "error", code: "invalid_api_key", message: "bad key" },
    true
  );
  assert.ok(failure);
  assert.equal(failure.internalFailure.status, 401);
  assert.equal(failure.internalFailure.code, "invalid_api_key");
});

test("a type:error frame with an Azure-style statusCode keeps its 429", () => {
  const failure = prepareTranslatedStreamFailure(
    { type: "error", statusCode: 429, message: "slow down" },
    true
  );
  assert.ok(failure);
  assert.equal(failure.internalFailure.status, 429);
});

test("a type:error frame with a numeric code keeps it as the status", () => {
  const failure = prepareTranslatedStreamFailure(
    { type: "error", code: 503, message: "busy" },
    true
  );
  assert.ok(failure);
  assert.equal(failure.internalFailure.status, 503);
});

test("a frame with a numeric status keeps both the status and a textual code", () => {
  const failure = prepareTranslatedStreamFailure(
    { statusCode: 503, code: "overloaded", message: "busy" },
    true
  );
  assert.ok(failure);
  assert.equal(failure.internalFailure.status, 503);
  assert.equal(failure.internalFailure.code, "overloaded");
});

test("classifying a typed frame reports its code", () => {
  const frame = classifyChoicelessErrorFrame({
    object: "error",
    code: "rate_limit_error",
    message: "slow down",
  });
  assert.ok(frame);
  assert.equal(frame.code, "rate_limit_error");
});

test("a frame without any provider code is still a 502 upstream error", () => {
  const failure = prepareTranslatedStreamFailure({ object: "error", message: "boom" }, true);
  assert.ok(failure);
  assert.equal(failure.internalFailure.status, 502);
});
