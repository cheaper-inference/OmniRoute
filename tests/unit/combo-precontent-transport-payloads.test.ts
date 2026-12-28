import assert from "node:assert/strict";
import test from "node:test";

import {
  classifyPreContentReadFailure,
  cloneForQuality,
  createTransportReplayObserver,
  hasObservedTransportReplayVeto,
  inspectTransportReplayPayload,
} from "../../open-sse/services/combo/preContentTransportFailure.ts";

test("incomplete JSON and null do not consume a frame or veto a transport retry", () => {
  for (const data of ['{"type":"response.done"', "null", ""]) {
    assert.deepEqual(inspectTransportReplayPayload(data, "response.done"), {
      consumed: false,
      veto: false,
    });
  }
  assert.deepEqual(inspectTransportReplayPayload(" [DONE] ", ""), { consumed: false, veto: true });
});

test("a payload type takes precedence over the SSE event name unless empty", () => {
  assert.deepEqual(
    inspectTransportReplayPayload('{"type":"response.created"}', "response.failed"),
    { consumed: true, veto: false }
  );
  assert.deepEqual(inspectTransportReplayPayload('{"type":""}', "response.failed"), {
    consumed: true,
    veto: true,
  });
});

test("a locked response stays readable by its owner and retains the replay observation", async () => {
  const response = new Response("pending");
  const observe = createTransportReplayObserver(response);
  const reader = response.body!.getReader();
  try {
    assert.equal(cloneForQuality(response), response);
    observe();
    assert.equal(hasObservedTransportReplayVeto(response), true);
    assert.equal(response.bodyUsed, false);
  } finally {
    reader.releaseLock();
  }
  assert.equal(await response.text(), "pending");
});

test("quality clones share later observations without affecting unrelated responses", () => {
  const response = new Response(null);
  const observe = createTransportReplayObserver(response);
  const clone = cloneForQuality(response);
  assert.notEqual(clone, response);
  assert.equal(hasObservedTransportReplayVeto(clone), false);
  createTransportReplayObserver(clone);
  observe();
  assert.equal(hasObservedTransportReplayVeto(clone), true);
  assert.equal(hasObservedTransportReplayVeto(new Response(null)), false);
});

test("nested abort and malformed cause codes override an outer transport failure", () => {
  const failure = { code: "ECONNRESET" };
  assert.deepEqual(
    classifyPreContentReadFailure({ ...failure, cause: { causeCode: "UND_ERR_ABORTED" } }),
    { kind: "abort" }
  );
  assert.equal(classifyPreContentReadFailure({ ...failure, cause: { causeCode: 42 } }), null);
});
