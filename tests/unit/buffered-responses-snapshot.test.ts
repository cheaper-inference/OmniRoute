import assert from "node:assert/strict";
import test from "node:test";

import { pickResponsesSnapshot } from "../../open-sse/handlers/sseParser/responsesSnapshot.ts";

test("the first usable error frame explains a generic failed response", () => {
  const terminal = { id: "r1", status: "failed", error: { message: "generic" } };
  const events = [
    { type: "error", choices: [], error: "chat chunk" },
    { type: "error", error: " " },
    { type: "error", error: {} },
    { type: "error", error: [] },
    { type: "error", error: { message: "first failure" } },
    { type: "error", error: "later failure" },
  ];
  assert.deepEqual(pickResponsesSnapshot(terminal, null, events), {
    id: "r1",
    status: "failed",
    error: { message: "first failure" },
  });
  assert.deepEqual(terminal.error, { message: "generic" });
});

test("bare errors need evidence of a Responses stream before a failure is synthesized", () => {
  const error = { error: "interrupted" };
  assert.equal(pickResponsesSnapshot(null, null, [error]), null);
  const failed = { status: "failed", error: "interrupted" };
  assert.deepEqual(
    pickResponsesSnapshot(null, null, [{ type: "response.created" }, error]),
    failed
  );
  assert.deepEqual(pickResponsesSnapshot(null, null, [{ type: "error", ...error }]), failed);
});

test("a late error preserves completed responses but marks unfinished output as failed", () => {
  const events = [{ type: "error", error: "closed" }];
  const completed = { status: "completed", id: "r2" };
  const partial = { status: "in_progress", id: "r2", output: ["partial"] };
  assert.equal(pickResponsesSnapshot(completed, partial, events), completed);
  assert.equal(pickResponsesSnapshot(null, completed, events), completed);
  assert.deepEqual(pickResponsesSnapshot(null, partial, events), {
    ...partial,
    status: "failed",
    error: "closed",
  });
  assert.equal(partial.status, "in_progress");
});
