import assert from "node:assert/strict";
import test from "node:test";

import { emitFamilyFallbackFailureEvent } from "../../open-sse/handlers/chatCore/familyFallbackBilling.ts";
import {
  initRoutingObservability,
  recentRoutingEvents,
  resetRoutingObservability,
} from "../../open-sse/services/routing/index.ts";

test("family fallback failures only add an event for the sibling that served", (t) => {
  initRoutingObservability({});
  t.after(resetRoutingObservability);
  const event = {
    requestId: "limited",
    provider: "example",
    model: "sibling",
    latencyMs: 42,
    status: 429,
  };

  emitFamilyFallbackFailureEvent("sibling", event);
  assert.deepEqual(recentRoutingEvents(), []);

  emitFamilyFallbackFailureEvent("requested", event);
  const events = recentRoutingEvents();
  assert.equal(events.length, 1);
  assert.equal(events[0].model, "sibling");
  assert.equal(events[0].requestId, "limited");
  assert.equal(events[0].status, 429);
  assert.equal(events[0].outcome, "rate_limited");
});

test("an explicit fallback failure overrides a successful transport status", (t) => {
  initRoutingObservability({});
  t.after(resetRoutingObservability);
  emitFamilyFallbackFailureEvent("requested", {
    requestId: "malformed",
    provider: "example",
    model: "sibling",
    latencyMs: 30,
    status: 200,
    outcome: "error",
  });
  const events = recentRoutingEvents();
  assert.equal(events.length, 1);
  assert.equal(events[0].status, 200);
  assert.equal(events[0].outcome, "error");
});
