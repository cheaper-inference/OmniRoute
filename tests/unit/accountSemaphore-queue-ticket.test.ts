import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";

import {
  acquireMany,
  buildAccountSemaphoreKey,
  buildModelSemaphoreKey,
  resetAll,
  runWithQueueTicket,
} from "../../open-sse/services/accountSemaphore";
import { openAIQueueKeepaliveFrame } from "../../open-sse/utils/earlyStreamKeepalive";

afterEach(() => {
  resetAll();
});

const accountKey = buildAccountSemaphoreKey({ provider: "openai", accountKey: "conn-secret-id" });

describe("accountSemaphore queue ticket", () => {
  it("reports no ticket when the slot is free", async () => {
    const { result, read } = runWithQueueTicket(() =>
      acquireMany([{ key: accountKey, maxConcurrency: 1 }])
    );
    const release = await result;
    assert.equal(read(), null);
    release();
  });

  it("reports each waiter's position and clears it once the slot is granted", async () => {
    const holder = await acquireMany([{ key: accountKey, maxConcurrency: 1 }]);

    const first = runWithQueueTicket(() => acquireMany([{ key: accountKey, maxConcurrency: 1 }]));
    const second = runWithQueueTicket(() => acquireMany([{ key: accountKey, maxConcurrency: 1 }]));

    const firstTicket = first.read();
    assert.equal(firstTicket?.position, 1);
    assert.equal(firstTicket?.gate, "account");
    assert.ok((firstTicket?.waitedMs ?? -1) >= 0);
    assert.equal(second.read()?.position, 2);

    holder();
    const firstRelease = await first.result;
    assert.equal(first.read(), null);
    assert.equal(second.read()?.position, 1);

    firstRelease();
    (await second.result)();
    assert.equal(second.read(), null);
  });

  it("names the gate that blocks the waiter, never its key", async () => {
    const modelKey = buildModelSemaphoreKey({
      provider: "openai",
      accountKey: "conn-secret-id",
      model: "gpt-4.1",
    });
    const holder = await acquireMany([
      { key: "global", maxConcurrency: 10 },
      { key: modelKey, maxConcurrency: 1 },
    ]);
    const waiter = runWithQueueTicket(() =>
      acquireMany([
        { key: "global", maxConcurrency: 10 },
        { key: modelKey, maxConcurrency: 1 },
      ])
    );

    const ticket = waiter.read();
    assert.equal(ticket?.gate, "model");
    assert.doesNotMatch(JSON.stringify(ticket), /conn-secret-id/);

    holder();
    (await waiter.result)();
  });

  it("clears the ticket when the waiter's client aborts", async () => {
    const holder = await acquireMany([{ key: accountKey, maxConcurrency: 1 }]);
    const controller = new AbortController();
    const waiter = runWithQueueTicket(() =>
      acquireMany([{ key: accountKey, maxConcurrency: 1 }], { signal: controller.signal })
    );
    assert.equal(waiter.read()?.position, 1);

    controller.abort();
    await assert.rejects(waiter.result);
    assert.equal(waiter.read(), null);
    holder();
  });

  it("keeps reporting an earlier hedged wait after a later one ends", async () => {
    const otherKey = buildAccountSemaphoreKey({ provider: "openai", accountKey: "conn-other" });
    const holderA = await acquireMany([{ key: accountKey, maxConcurrency: 1 }]);
    const holderB = await acquireMany([{ key: otherKey, maxConcurrency: 1 }]);
    const controller = new AbortController();
    const hedged = runWithQueueTicket(() => [
      acquireMany([{ key: accountKey, maxConcurrency: 1 }]),
      acquireMany([{ key: otherKey, maxConcurrency: 1 }], { signal: controller.signal }),
    ]);
    const [earlier, later] = hedged.result;
    assert.equal(hedged.read()?.position, 1);

    controller.abort();
    await assert.rejects(later);
    assert.equal(hedged.read()?.position, 1);

    holderA();
    (await earlier)();
    assert.equal(hedged.read(), null);
    holderB();
  });
});

describe("openAIQueueKeepaliveFrame", () => {
  it("is a choice-free OpenAI chunk carrying the queue ticket", () => {
    const wire = new TextDecoder().decode(
      openAIQueueKeepaliveFrame({ position: 3, gate: "account", waitedMs: 8200 })
    );
    assert.match(wire, /^data: .*\n\n$/s);
    const chunk = JSON.parse(wire.slice("data: ".length));
    assert.deepEqual(chunk.choices, []);
    assert.equal(chunk.object, "chat.completion.chunk");
    assert.deepEqual(chunk.queue, { position: 3, gate: "account", waited_ms: 8200 });
  });
});
