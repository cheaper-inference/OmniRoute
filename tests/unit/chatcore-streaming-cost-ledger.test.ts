import assert from "node:assert/strict";
import test from "node:test";
import { setImmediate } from "node:timers/promises";

import {
  buildStreamLedgerDetails,
  recordStreamingCost,
} from "../../open-sse/handlers/chatCore/streamingCost.ts";

const request = {
  apiKeyId: "test-key-id",
  provider: "example",
  model: "test-model",
  streamUsage: { completion_tokens: 7 },
};

test("a failed stream keeps its completion timestamp and request context through delayed pricing", async (t) => {
  const timestamp = "2026-03-04T05:06:07.000Z";
  t.mock.timers.enable({ apis: ["Date"], now: Date.parse(timestamp) });
  const ledger = buildStreamLedgerDetails("flex", false, "request-1");
  const price = Promise.withResolvers<number>();
  const recorded: unknown[] = [];
  recordStreamingCost({
    ...request,
    ledger,
    calculateCost: () => price.promise,
    recordCost: (...args) => recorded.push(args),
  });
  t.mock.timers.tick(1000);
  price.resolve(0.25);
  await setImmediate();
  assert.deepEqual(recorded, [
    [
      request.apiKeyId,
      0.25,
      {
        provider: request.provider,
        model: request.model,
        tokens: request.streamUsage,
        serviceTier: "flex",
        success: false,
        timestamp,
        requestId: "request-1",
      },
    ],
  ]);
});

test("explicit service tier wins over the ledger tier for both pricing and recording", async () => {
  const tiers: unknown[] = [];
  recordStreamingCost({
    ...request,
    serviceTier: "priority",
    ledger: { serviceTier: "flex" },
    calculateCost: async (_provider, _model, _usage, options) => {
      tiers.push(options.serviceTier);
      return { priced: true, costUsd: 0.5 };
    },
    recordCost: (_id, _cost, details) => tiers.push(details?.serviceTier),
  });
  await setImmediate();
  assert.deepEqual(tiers, ["priority", "priority"]);
});

test("a rejected calculator produces neither a charge nor an unpriced result", async () => {
  const events: string[] = [];
  recordStreamingCost({
    ...request,
    calculateCost: async () => {
      events.push("calculate");
      throw new Error("pricing unavailable");
    },
    recordCost: () => events.push("charge"),
    recordUnpricedCost: () => events.push("unpriced"),
  });
  await setImmediate();
  assert.deepEqual(events, ["calculate"]);
});

test("an explicit pricing failure reaches the unpriced callback with its failure flag intact", async () => {
  const events: unknown[] = [];
  recordStreamingCost({
    ...request,
    calculateCost: async () => ({ costUsd: 0, priced: false, failed: true }),
    recordCost: () => events.push("charge"),
    recordUnpricedCost: (id, cost) => events.push([id, cost]),
  });
  await setImmediate();
  assert.deepEqual(events, [[request.apiKeyId, { costUsd: 0, priced: false, failed: true }]]);
});
