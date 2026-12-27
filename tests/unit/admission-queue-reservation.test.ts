import assert from "node:assert/strict";
import test from "node:test";

import { FairCostQueue } from "../../open-sse/services/admission/queue.ts";

test("the oldest reserved head blocks a younger one even when the younger fits", () => {
  const queue = new FairCostQueue<string>(10, 100);
  function enqueue(id: string, cost: number, enqueuedAtMs: number) {
    assert.ok(
      queue.enqueue({ id, tenantKey: id, cost, enqueuedAtMs, deadlineMs: Infinity, payload: id })
    );
  }

  enqueue("younger", 4, 20);
  enqueue("older", 6, 10);
  enqueue("small-1", 1, 30);
  assert.equal(queue.dequeue(1)?.id, "small-1");
  enqueue("small-2", 1, 40);
  assert.equal(queue.dequeue(1)?.id, "small-2");
  assert.equal(queue.dequeue(4), undefined);
  assert.equal(queue.dequeue(6)?.id, "older");
  assert.equal(queue.dequeue(4)?.id, "younger");
});
