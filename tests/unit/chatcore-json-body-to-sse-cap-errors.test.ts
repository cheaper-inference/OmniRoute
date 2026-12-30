import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { NonStreamingResponseTooLargeError } from "../../open-sse/utils/responseBodyCap.ts";

const dataDir = mkdtempSync(join(tmpdir(), "json-sse-cap-"));
process.env.DATA_DIR = dataDir;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});
const { convertJsonBodyWithinCap } =
  await import("../../open-sse/handlers/chatCore/jsonBodyToSse.ts");

test("a missing body passes through without acquiring a reader", async () => {
  const original = new Response(null, { headers: { "content-type": "application/json" } });
  const result = await convertJsonBodyWithinCap(original, { provider: "fixture", model: "test" });
  assert.equal(result.response, original);
  assert.equal(result.overCap, null);
});

function readFailure(reason: unknown) {
  const stream = new ReadableStream<Uint8Array>({
    pull(controller) {
      controller.error(reason);
    },
  });
  const response = new Response(stream, { headers: { "content-type": "application/json" } });
  return convertJsonBodyWithinCap(response, { provider: "fixture", model: "test" });
}

test("a size error during the initial stream read produces the same 502 for both callers", async () => {
  const failure = new NonStreamingResponseTooLargeError(101, 100);
  const { response, overCap } = await readFailure(failure);
  assert.ok(overCap);
  assert.equal(overCap.response, response);
  assert.equal(response.status, 502);
  assert.equal(overCap.code, "upstream_response_too_large");
  assert.equal(overCap.reason, failure.message);
});

test("a plain rejection with the size error fields is rethrown unchanged", async () => {
  const reason = { name: "NonStreamingResponseTooLargeError", bytesSeen: 101, maxBytes: 100 };
  await assert.rejects(readFailure(reason), (error: unknown) => error === reason);
});
