import assert from "node:assert/strict";
import test from "node:test";

import {
  hasSseDoneMarker,
  isCompleteToolCallArguments,
  withholdCutToolCalls,
  isTruncatedStreamBody,
  markTruncatedStreamBody,
} from "../../open-sse/handlers/sseParser/truncation.ts";

test("only a standalone data sentinel marks a stream done", () => {
  assert.equal(hasSseDoneMarker(null), false);
  assert.equal(hasSseDoneMarker(': [DONE]\ndata: {"text":"[DONE]"}\ndata: [DONE] later'), false);
  assert.equal(hasSseDoneMarker("event: message\r\ndata:  [DONE]  \r\n"), true);
});

test("empty tool arguments require an upstream close and nonempty arguments require a JSON object", () => {
  assert.equal(isCompleteToolCallArguments(undefined), false);
  assert.equal(isCompleteToolCallArguments("   ", true), true);
  assert.equal(isCompleteToolCallArguments(' {"query":"ok"} '), true);
  for (const args of ["null", "[]", "true", "42", '{"query":']) {
    assert.equal(isCompleteToolCallArguments(args, true), false, args);
  }
});

test("one incomplete call withholds the full group only on a cut stream", () => {
  const calls = ['{"first":1}', '{"second":'];
  const complete = (args: string) => isCompleteToolCallArguments(args);
  assert.deepEqual(withholdCutToolCalls(true, calls, complete), []);
  assert.equal(withholdCutToolCalls(false, calls, complete), calls);
  const valid = ["{}", "{}"];
  assert.equal(withholdCutToolCalls(true, valid, complete), valid);
});

test("truncation follows object identity and stays out of serialized output", () => {
  const body = { finish_reason: "length" };
  assert.equal(markTruncatedStreamBody(body), body);
  assert.equal(isTruncatedStreamBody(body), true);
  assert.equal(isTruncatedStreamBody({ ...body }), false);
  assert.equal(JSON.stringify(body), '{"finish_reason":"length"}');
  assert.equal(isTruncatedStreamBody(markTruncatedStreamBody({ ...body }, false)), false);
});
