import test from "node:test";
import assert from "node:assert/strict";

import { resolveStreamErrorFrameStatus } from "../../open-sse/utils/streamErrorFormat.ts";

test("a numeric code or status is the frame's HTTP status", () => {
  assert.equal(resolveStreamErrorFrameStatus({ code: 429 }), 429);
  assert.equal(resolveStreamErrorFrameStatus({ code: "503" }), 503);
  assert.equal(resolveStreamErrorFrameStatus({ status: 504, code: "upstream_error" }), 504);
});

test("the public error codes the pipeline writes map back to their status", () => {
  assert.equal(resolveStreamErrorFrameStatus({ code: "rate_limit_exceeded" }), 429);
  assert.equal(resolveStreamErrorFrameStatus({ code: "invalid_authentication" }), 401);
  assert.equal(
    resolveStreamErrorFrameStatus({ type: "authentication_error", code: "permission_denied" }),
    403
  );
  assert.equal(resolveStreamErrorFrameStatus({ code: "service_unavailable" }), 503);
  assert.equal(resolveStreamErrorFrameStatus({ code: "gateway_timeout" }), 504);
});

test("without a known code, the type and message decide, and the default is 502", () => {
  assert.equal(resolveStreamErrorFrameStatus({ type: "rate_limit_error", code: "x" }), 429);
  assert.equal(resolveStreamErrorFrameStatus({ code: "server_error", type: "server_error" }), 502);
  assert.equal(resolveStreamErrorFrameStatus({ code: 200 }), 502);
  assert.equal(resolveStreamErrorFrameStatus(null), 502);
});
