/**
 * tests/unit/combo-session-stickiness.test.ts
 *
 * Unit tests for open-sse/services/combo/sessionStickiness.ts
 *
 * Coverage:
 * - deriveMessageHash: stable key derivation from first user message
 * - applySessionStickiness: same hash → same connection while healthy
 * - High utilization keeps the pin; an exhausted quota window releases it.
 * - applySessionStickiness: no user message → normal ordering, no crash
 * - applySessionStickiness: different hashes → can map to different connections
 * - applySessionStickiness: terminal connection status / rateLimitedUntil → rebind (#6692)
 * - recordStickyBinding / clearStickyBinding / peekStickyBinding lifecycle
 */

import test from "node:test";
import assert from "node:assert/strict";
import type { StickyConnectionHealth } from "../../open-sse/services/combo/sessionStickiness.ts";

const mod = await import("../../open-sse/services/combo/sessionStickiness.ts");
const {
  deriveMessageHash,
  applySessionStickiness,
  recordStickyBinding,
  clearStickyBinding,
  clearAllStickyBindings,
  peekStickyBinding,
  peekSessionStickinessBinding,
  __setStickinessConnectionFetcherForTests,
  recordSuccessfulComboStickyBinding,
} = mod;

// ─── helpers ─────────────────────────────────────────────────────────────────

function makeTarget(
  connectionId: string
): import("../../open-sse/services/combo/types.ts").ResolvedComboTarget {
  return {
    kind: "model",
    stepId: `step-${connectionId}`,
    executionKey: `key-${connectionId}`,
    modelStr: `gpt-4/${connectionId}`,
    provider: "openai",
    providerId: null,
    connectionId,
    weight: 1,
    label: null,
  };
}

function injectConnectionHealth(byId: Record<string, StickyConnectionHealth | undefined>): void {
  __setStickinessConnectionFetcherForTests(async (connectionId: string) => byId[connectionId]);
}

// ─── Test lifecycle ───────────────────────────────────────────────────────────

test.beforeEach(() => {
  clearAllStickyBindings();
  // Keep the connection health lookup independent of the quota snapshots.
  injectConnectionHealth({});
});

test.after(() => {
  __setStickinessConnectionFetcherForTests(null);
});

// ─── deriveMessageHash ───────────────────────────────────────────────────────

test("deriveMessageHash: returns 16-char hex for a plain user message", () => {
  const hash = deriveMessageHash([{ role: "user", content: "Hello world" }]);
  assert.ok(hash !== null, "hash should not be null");
  assert.match(hash!, /^[a-f0-9]{16}$/);
});

test("deriveMessageHash: same content → same hash (stable)", () => {
  const msgs = [{ role: "user", content: "How are you?" }];
  assert.equal(deriveMessageHash(msgs), deriveMessageHash(msgs));
});

test("deriveMessageHash: different first messages → different hashes", () => {
  const h1 = deriveMessageHash([{ role: "user", content: "AAA" }]);
  const h2 = deriveMessageHash([{ role: "user", content: "BBB" }]);
  assert.notEqual(h1, h2);
});

test("deriveMessageHash: skips assistant messages, uses first user", () => {
  const msgs = [
    { role: "assistant", content: "Hi" },
    { role: "user", content: "My real first message" },
  ];
  const direct = [{ role: "user", content: "My real first message" }];
  assert.equal(deriveMessageHash(msgs), deriveMessageHash(direct));
});

test("deriveMessageHash: multi-part content array is hashed on text parts", () => {
  const msgs = [
    {
      role: "user",
      content: [
        { type: "text", text: "Hello" },
        { type: "image_url", url: "http://example.com/img.png" },
      ],
    },
  ];
  const hash = deriveMessageHash(msgs);
  assert.ok(hash !== null);
  assert.match(hash!, /^[a-f0-9]{16}$/);
  // Stability
  assert.equal(deriveMessageHash(msgs), hash);
});

test("deriveMessageHash: null/empty → null (fail-open)", () => {
  assert.equal(deriveMessageHash(null), null);
  assert.equal(deriveMessageHash([]), null);
  assert.equal(deriveMessageHash(undefined), null);
  // No user message
  assert.equal(deriveMessageHash([{ role: "assistant", content: "Hi" }]), null);
});

// ─── applySessionStickiness — main scenarios ──────────────────────────────────

test("same message hash → same connection in repeated calls while healthy", async () => {
  const targets = [makeTarget("conn-A"), makeTarget("conn-B"), makeTarget("conn-C")];
  const messages = [{ role: "user", content: "First turn of conversation" }];

  const hash = deriveMessageHash(messages)!;
  assert.ok(hash, "hash must be derivable");

  // Simulate first successful request: record sticky to conn-B
  recordStickyBinding(hash, "conn-B");

  // Call 1
  const r1 = await applySessionStickiness(targets, messages);
  assert.ok(r1.stuck, "should be stuck on first call");
  assert.equal(r1.targets[0].connectionId, "conn-B", "conn-B should be first");

  // Call 2 (same conversation)
  const r2 = await applySessionStickiness(targets, messages);
  assert.ok(r2.stuck, "should remain stuck on second call");
  assert.equal(r2.targets[0].connectionId, "conn-B");
});

test("high utilization keeps a healthy pin until its quota is exhausted", async (t) => {
  const signals = await import("../../src/lib/quota/saturationSignals.ts");
  const quota = await import("../../src/domain/quotaCache.ts");
  const id = "busy-but-usable";
  const resetAt = new Date(Date.now() + 3600000).toISOString();
  t.after(() => {
    quota.__clearForTests();
    signals.__setGenericUsageFetcherForTests(null);
    signals._clearSaturationCache();
  });
  signals._clearSaturationCache();
  // Seed the quota window from the same reading that used to release a busy pin.
  signals.__setGenericUsageFetcherForTests(async () => ({ percentUsed: 0.95 }));
  injectConnectionHealth({ [id]: { testStatus: "active" } });
  const used = await signals.getSaturation(id, "openai", { unit: "percent", window: "5h" });
  assert.equal(used, 0.95);
  quota.setQuotaCache(id, "openai", {
    session: { remainingPercentage: 100 - used * 100, resetAt },
  });
  assert.equal(quota.getQuotaCache(id)?.quotas.session.remainingPercentage, 5);
  assert.equal(quota.isAccountQuotaExhausted(id), false);

  const targets = [makeTarget("conn-A"), makeTarget(id)];
  const messages = [{ role: "user", content: "Busy but healthy" }];
  const hash = deriveMessageHash(messages)!;
  recordStickyBinding(hash, id);

  const result = await applySessionStickiness(targets, messages);
  assert.equal(result.stuck, true, "a busy account is not a failed one");
  assert.equal(result.targets[0].connectionId, id);
  assert.equal(peekStickyBinding(hash)?.connectionId, id);

  quota.setQuotaCache(id, "openai", { session: { remainingPercentage: 0, resetAt } });
  assert.equal(quota.isAccountQuotaExhausted(id), true);
  const released = await applySessionStickiness(targets, messages);
  assert.equal(released.stuck, false);
  assert.equal(released.targets[0].connectionId, "conn-A");
  assert.equal(peekStickyBinding(hash), null);
});

test("no user message in body → normal ordering, no crash", async () => {
  const targets = [makeTarget("conn-A"), makeTarget("conn-B")];

  const r1 = await applySessionStickiness(targets, null);
  assert.equal(r1.stuck, false);
  assert.deepEqual(
    r1.targets.map((t) => t.connectionId),
    ["conn-A", "conn-B"]
  );

  const r2 = await applySessionStickiness(targets, []);
  assert.equal(r2.stuck, false);

  const r3 = await applySessionStickiness(targets, undefined);
  assert.equal(r3.stuck, false);
});

test("different message hashes can map to different connections", async () => {
  const targets = [makeTarget("conn-X"), makeTarget("conn-Y")];

  const msgs1 = [{ role: "user", content: "Conversation Alpha" }];
  const msgs2 = [{ role: "user", content: "Conversation Beta" }];

  const hash1 = deriveMessageHash(msgs1)!;
  const hash2 = deriveMessageHash(msgs2)!;
  assert.notEqual(hash1, hash2, "hashes must differ");

  recordStickyBinding(hash1, "conn-X");
  recordStickyBinding(hash2, "conn-Y");

  const r1 = await applySessionStickiness(targets, msgs1);
  const r2 = await applySessionStickiness(targets, msgs2);

  assert.ok(r1.stuck);
  assert.ok(r2.stuck);
  assert.equal(r1.targets[0].connectionId, "conn-X");
  assert.equal(r2.targets[0].connectionId, "conn-Y");
});

test("identical first messages do not leak sticky targets across combos", async () => {
  const messages = [{ role: "user", content: "Shared control prompt" }];
  const targets = [
    makeTarget("conn-primary"),
    makeTarget("conn-intermediate"),
    makeTarget("conn-last"),
  ];

  const firstCombo = await applySessionStickiness(targets, messages, "combo-with-last-success");
  assert.ok(firstCombo.messageHash);
  recordStickyBinding(firstCombo.messageHash, "conn-last");

  const repeatedFirstCombo = await applySessionStickiness(
    targets,
    messages,
    "combo-with-last-success"
  );
  assert.equal(repeatedFirstCombo.stuck, true);
  assert.equal(repeatedFirstCombo.targets[0].connectionId, "conn-last");

  const secondCombo = await applySessionStickiness(targets, messages, "fresh-priority-combo");
  assert.equal(secondCombo.stuck, false);
  assert.deepEqual(
    secondCombo.targets.map((target) => target.connectionId),
    ["conn-primary", "conn-intermediate", "conn-last"],
    "a binding learned by another combo must not reorder this combo's configured priority"
  );
});

test("single target list → no-op, no sticky lookup performed", async () => {
  const targets = [makeTarget("conn-solo")];
  const messages = [{ role: "user", content: "Only one target" }];
  const hash = deriveMessageHash(messages)!;
  recordStickyBinding(hash, "conn-solo");

  const result = await applySessionStickiness(targets, messages);
  assert.equal(result.stuck, false, "no stickiness applied for single target");
  assert.deepEqual(result.targets, targets);
});

test("sticky connection no longer in target list → normal order, binding kept for its TTL", async () => {
  const targets = [makeTarget("conn-X"), makeTarget("conn-Y")];
  const messages = [{ role: "user", content: "Removed connection" }];
  const hash = deriveMessageHash(messages)!;

  // Sticky to conn-GONE which is NOT in targets
  recordStickyBinding(hash, "conn-GONE");

  const result = await applySessionStickiness(targets, messages);
  assert.equal(result.stuck, false, "should not be stuck when connection is gone");
  assert.deepEqual(
    result.targets.map((t) => t.connectionId),
    ["conn-X", "conn-Y"]
  );
  // A candidate set that cannot express the pin must not destroy it: the next turn may have the
  // account back (a re-expanded pool) and the TTL still bounds a genuinely dead one.
  assert.equal(
    peekSessionStickinessBinding(messages, undefined, undefined).connectionId,
    "conn-GONE",
    "the binding survives a request shape that cannot match it"
  );
});

// ─── recordStickyBinding / clearStickyBinding lifecycle ──────────────────────

test("recordStickyBinding: creates a new binding and stickiness is applied", async () => {
  const targets = [makeTarget("conn-1"), makeTarget("conn-2")];
  const messages = [{ role: "user", content: "Lifecycle test" }];
  const hash = deriveMessageHash(messages)!;

  recordStickyBinding(hash, "conn-1");

  const r = await applySessionStickiness(targets, messages);
  assert.ok(r.stuck);
  assert.equal(r.targets[0].connectionId, "conn-1");
});

test("clearStickyBinding: removes the binding so next call is normal ordering", async () => {
  const targets = [makeTarget("conn-A"), makeTarget("conn-B")];
  const messages = [{ role: "user", content: "Clear test" }];
  const hash = deriveMessageHash(messages)!;

  recordStickyBinding(hash, "conn-B");
  clearStickyBinding(hash);

  const r = await applySessionStickiness(targets, messages);
  assert.equal(r.stuck, false, "binding was cleared, no stickiness");
});

test("recordStickyBinding: updating to a new connectionId rebinds correctly", async () => {
  const targets = [makeTarget("conn-OLD"), makeTarget("conn-NEW")];
  const messages = [{ role: "user", content: "Rebind test" }];
  const hash = deriveMessageHash(messages)!;

  recordStickyBinding(hash, "conn-OLD");
  // Rebind to conn-NEW
  recordStickyBinding(hash, "conn-NEW");

  const r = await applySessionStickiness(targets, messages);
  assert.ok(r.stuck);
  assert.equal(r.targets[0].connectionId, "conn-NEW");
});

test("messageHash is returned in result even when no binding exists", async () => {
  const targets = [makeTarget("conn-A"), makeTarget("conn-B")];
  const messages = [{ role: "user", content: "No binding yet" }];

  const r = await applySessionStickiness(targets, messages);
  assert.equal(r.stuck, false);
  assert.ok(r.messageHash !== null, "hash should be derivable and returned");
  assert.match(r.messageHash!, /^[a-f0-9]{16}$/);
});

// ─── Terminal connection-status gate (#6692) ─────────────────────────────────
//
// Root cause: headroom (5h/weekly usage %) is orthogonal to account
// availability — a credits_exhausted/banned/expired connection, or one still
// inside its rateLimitedUntil cooldown, reports perfectly healthy headroom,
// so the pre-fix headroom-only gate re-promoted a durably dead connection
// forever. See tests/unit/repro-6692-sticky-terminal.test.ts for the full
// end-to-end repro.

test("#6692: credits_exhausted sticky connection is rebound even with full headroom", async () => {
  injectConnectionHealth({ "conn-A": { testStatus: "credits_exhausted" } });

  const targets = [makeTarget("conn-A"), makeTarget("conn-B")];
  const messages = [{ role: "user", content: "Terminal status test" }];
  const hash = deriveMessageHash(messages)!;
  recordStickyBinding(hash, "conn-A");

  const result = await applySessionStickiness(targets, messages);
  assert.equal(result.stuck, false, "credits_exhausted must release the pin");

  // Binding must actually be cleared (not just skipped this call).
  assert.equal(peekStickyBinding(hash)?.connectionId ?? null, null);
});

test("#6692: banned / expired statuses also release the pin", async () => {
  for (const status of ["banned", "expired"]) {
    clearAllStickyBindings();
    injectConnectionHealth({ "conn-A": { testStatus: status } });

    const targets = [makeTarget("conn-A"), makeTarget("conn-B")];
    const messages = [{ role: "user", content: `Status ${status}` }];
    const hash = deriveMessageHash(messages)!;
    recordStickyBinding(hash, "conn-A");

    const result = await applySessionStickiness(targets, messages);
    assert.equal(result.stuck, false, `${status} must release the pin`);
  }
});

test("#6692: connection still inside rateLimitedUntil window releases the pin", async () => {
  const future = new Date(Date.now() + 60_000).toISOString();
  injectConnectionHealth({ "conn-A": { rateLimitedUntil: future } });

  const targets = [makeTarget("conn-A"), makeTarget("conn-B")];
  const messages = [{ role: "user", content: "Cooling down" }];
  const hash = deriveMessageHash(messages)!;
  recordStickyBinding(hash, "conn-A");

  const result = await applySessionStickiness(targets, messages);
  assert.equal(result.stuck, false, "an in-window rateLimitedUntil must release the pin");
});

test("#6692: rateLimitedUntil in the past does NOT release the pin", async () => {
  const past = new Date(Date.now() - 60_000).toISOString();
  injectConnectionHealth({ "conn-A": { rateLimitedUntil: past } });

  const targets = [makeTarget("conn-A"), makeTarget("conn-B")];
  const messages = [{ role: "user", content: "Cooldown expired" }];
  const hash = deriveMessageHash(messages)!;
  recordStickyBinding(hash, "conn-A");

  const result = await applySessionStickiness(targets, messages);
  assert.ok(result.stuck, "an expired rateLimitedUntil must not block reuse");
  assert.equal(result.targets[0].connectionId, "conn-A");
});

test("#6692: connection-health fetch error → fail-open (pin preserved)", async () => {
  __setStickinessConnectionFetcherForTests(async () => {
    throw new Error("db unavailable");
  });

  const targets = [makeTarget("conn-A"), makeTarget("conn-B")];
  const messages = [{ role: "user", content: "Fetch error path" }];
  const hash = deriveMessageHash(messages)!;
  recordStickyBinding(hash, "conn-A");

  // A throwing override exercises the outer catch, not the production fetcher's fallback.
  const result = await applySessionStickiness(targets, messages);
  assert.equal(result.stuck, false, "a connection-health fetch error must fail open, not crash");
  assert.equal(peekStickyBinding(hash)?.connectionId, "conn-A");
});

test("peekStickyBinding: reflects the current binding without mutating it", () => {
  const messages = [{ role: "user", content: "Peek test" }];
  const hash = deriveMessageHash(messages)!;

  assert.equal(peekStickyBinding(hash)?.connectionId ?? null, null, "no binding yet");
  recordStickyBinding(hash, "conn-peek");
  assert.equal(peekStickyBinding(hash)?.connectionId ?? null, "conn-peek");
  // Peeking again must not clear or otherwise mutate the binding.
  assert.equal(peekStickyBinding(hash)?.connectionId ?? null, "conn-peek");
});

// ─── #15241: operator-declared order outranks stickiness promotion ───────────

test("#15241: respectDeclaredOrder keeps the declared head over a mid-list sticky connection", async () => {
  const messages = [{ role: "user", content: "Priority order" }];
  const hash = deriveMessageHash(messages)!;
  recordStickyBinding(hash, "conn-B");

  const targets = [makeTarget("conn-A"), makeTarget("conn-B"), makeTarget("conn-C")];
  const result = await applySessionStickiness(targets, messages, undefined, {
    respectDeclaredOrder: true,
  });

  assert.equal(result.stuck, false, "nothing was promoted, so sticky must not report stuck");
  assert.equal(result.targets[0].connectionId, "conn-A", "declared head stays first");
  assert.equal(result.targets[1].connectionId, "conn-B");
  // the binding survives — only the reorder is barred, a later success refreshes it
  assert.equal(peekStickyBinding(hash)?.connectionId ?? null, "conn-B");
});

test("#15241: respectDeclaredOrder leaves a sticky connection already at the head untouched", async () => {
  const messages = [{ role: "user", content: "Already head" }];
  const hash = deriveMessageHash(messages)!;
  recordStickyBinding(hash, "conn-A");

  const targets = [makeTarget("conn-A"), makeTarget("conn-B")];
  const result = await applySessionStickiness(targets, messages, undefined, {
    respectDeclaredOrder: true,
  });

  assert.equal(result.stuck, true, "declared head equals the sticky pin — sticky still applied");
  assert.equal(result.targets[0].connectionId, "conn-A");
});

test("#15241: without respectDeclaredOrder a mid-list sticky connection still promotes", async () => {
  const messages = [{ role: "user", content: "Legacy behavior" }];
  const hash = deriveMessageHash(messages)!;
  recordStickyBinding(hash, "conn-B");

  const targets = [makeTarget("conn-A"), makeTarget("conn-B"), makeTarget("conn-C")];
  const result = await applySessionStickiness(targets, messages);

  assert.equal(result.stuck, true, "strategies without a declared head keep the reorder");
  assert.equal(result.targets[0].connectionId, "conn-B");
});

// ─── Explicit session identity scopes the pin to one conversation ────────────

test("explicit session identity keeps two sessions with the same opening apart", async () => {
  const messages = [{ role: "user", content: "Identical opening in both conversations" }];
  const targets = [makeTarget("conn-A"), makeTarget("conn-B")];

  // Session 1 was served by conn-B on its first turn.
  const first = await applySessionStickiness(targets, messages, "combo-x", {
    sessionKey: "header:session-1",
  });
  assert.equal(first.stuck, false, "no binding yet");
  assert.ok(first.messageHash, "session identity must yield a key");
  recordStickyBinding(first.messageHash!, "conn-B");

  const second = await applySessionStickiness(targets, messages, "combo-x", {
    sessionKey: "header:session-1",
  });
  assert.equal(second.stuck, true, "the owning session keeps its pin");
  assert.equal(second.targets[0].connectionId, "conn-B");

  // Session 2 opens with the same text but is a different conversation.
  const other = await applySessionStickiness(targets, messages, "combo-x", {
    sessionKey: "header:session-2",
  });
  assert.equal(other.stuck, false, "a different session must not inherit the pin");
  assert.notEqual(other.messageHash, second.messageHash, "keys must differ per session");
});

test("content-derived session key falls back to the message fingerprint", async () => {
  const messages = [{ role: "user", content: "Client without a session header" }];
  const targets = [makeTarget("conn-A"), makeTarget("conn-B")];

  const noIdentity = await applySessionStickiness(targets, messages, "combo-x");
  const contentDerived = await applySessionStickiness(targets, messages, "combo-x", {
    sessionKey: "input:sha256:0000000000000000000000000000000000000000000000000000000000000000",
  });

  assert.equal(
    contentDerived.messageHash,
    noIdentity.messageHash,
    "a content fingerprint must not become a second key shape"
  );
});

test("peekSessionStickinessBinding reads the binding written for the same session", async () => {
  const messages = [{ role: "user", content: "Peek parity" }];
  const targets = [makeTarget("conn-A"), makeTarget("conn-B")];

  const applied = await applySessionStickiness(targets, messages, "combo-x", {
    sessionKey: "header:peek-session",
  });
  recordStickyBinding(applied.messageHash!, "conn-B");

  const sameSession = peekSessionStickinessBinding(messages, "combo-x", "header:peek-session");
  assert.equal(sameSession.connectionId, "conn-B", "the failure guard must see the same key");

  const otherSession = peekSessionStickinessBinding(messages, "combo-x", "header:other-session");
  assert.equal(otherSession.connectionId, null, "another session must not see the pin");
});

// ─── Provider-level combos: bind the account that actually served ────────────

function makeProviderTarget(
  provider: string,
  modelStr: string
): import("../../open-sse/services/combo/types.ts").ResolvedComboTarget {
  return {
    kind: "model",
    stepId: `step-${provider}-${modelStr}`,
    executionKey: `key-${provider}-${modelStr}`,
    modelStr,
    provider,
    providerId: null,
    connectionId: null,
    weight: 1,
    label: null,
  };
}

test("recordSuccessfulComboStickyBinding records the serving account for a provider-level combo", async () => {
  const messages = [{ role: "user", content: "Shorthand combo, no declared account" }];
  const targets = [makeTarget("conn-A"), makeTarget("conn-B")];
  const opened = await applySessionStickiness(targets, messages, "combo-x", {
    sessionKey: "header:served-session",
  });
  assert.ok(opened.messageHash);

  // Priority/round-robin pass a declared connection of null and the served account here.
  recordSuccessfulComboStickyBinding(
    {
      sticky: { messageHash: opened.messageHash },
      combo: { name: "combo-x" },
    },
    null,
    "conn-B",
    "gpt-4/conn-B"
  );

  const binding = peekSessionStickinessBinding(messages, "combo-x", "header:served-session");
  assert.equal(binding.connectionId, "conn-B", "the pin must name the account that served");
  assert.equal(binding.modelStr, "gpt-4/conn-B", "the pin keeps the model identity");
});

test("a provider-level target prefers the pinned account and keeps its siblings", async () => {
  const messages = [{ role: "user", content: "Preference path" }];
  const targets = [
    makeProviderTarget("openai", "gpt-4/m1"),
    makeProviderTarget("anthropic", "claude/m2"),
  ];

  const opened = await applySessionStickiness(targets, messages, "combo-x", {
    sessionKey: "header:prefer-session",
  });
  recordStickyBinding(opened.messageHash!, "conn-B", "combo-x", "gpt-4/m1");

  const applied = await applySessionStickiness(targets, messages, "combo-x", {
    sessionKey: "header:prefer-session",
  });

  assert.equal(applied.stuck, true, "a provider-level combo can prefer its serving account");
  assert.equal(applied.targets[0].stickyPreferredConnectionId, "conn-B");
  assert.equal(applied.targets[0].connectionId, null, "the target still names no account");
  assert.equal(applied.targets[0].stickyConnection, true, "continuing conversation marker");
  assert.equal(applied.targets[1].stickyPreferredConnectionId, undefined, "siblings untouched");
});

test("a provider-level target whose account is not allowed is not preferred", async () => {
  const messages = [{ role: "user", content: "Allow list excludes the pin" }];
  const only = { ...makeProviderTarget("openai", "gpt-4/m1"), allowedConnectionIds: ["conn-A"] };

  const opened = await applySessionStickiness([only], messages, "combo-x", {
    sessionKey: "header:allow-session",
  });
  recordStickyBinding(opened.messageHash!, "conn-B", "combo-x", "gpt-4/m1");

  const applied = await applySessionStickiness([only], messages, "combo-x", {
    sessionKey: "header:allow-session",
  });

  assert.equal(applied.stuck, false);
  assert.equal(applied.targets[0].stickyPreferredConnectionId, undefined);
});

test("a pin recorded for another model is not preferred", async () => {
  const messages = [{ role: "user", content: "Model identity matters" }];
  const targets = [makeProviderTarget("openai", "gpt-4/m1")];

  const opened = await applySessionStickiness(targets, messages, "combo-x", {
    sessionKey: "header:model-session",
  });
  recordStickyBinding(opened.messageHash!, "conn-B", "combo-x", "gpt-4/other");

  const applied = await applySessionStickiness(targets, messages, "combo-x", {
    sessionKey: "header:model-session",
  });

  assert.equal(applied.stuck, false);
});

test("the store keeps more live sessions than the old 500-entry cap", () => {
  const messageFor = (index: number) => [{ role: "user", content: `session ${index}` }];
  for (let index = 0; index < 600; index += 1) {
    const { messageHash } = peekSessionStickinessBinding(
      messageFor(index),
      "combo-x",
      `header:cap-session-${index}`
    );
    assert.ok(messageHash, "each session identity yields a key");
    recordStickyBinding(messageHash!, "conn-A");
  }

  const first = peekSessionStickinessBinding(messageFor(0), "combo-x", "header:cap-session-0");
  assert.equal(first.connectionId, "conn-A", "a session older than 500 bindings keeps its pin");
});

// ─── The pin names a step, not just an account ──────────────────────────────

const twoStepTargets = [
  { ...makeTarget("conn-B"), executionKey: "step-one@conn-B", modelStr: "gpt-4/one" },
  { ...makeTarget("conn-B"), executionKey: "step-two@conn-B", modelStr: "gpt-4/two" },
];

test("a pin recorded for one step is not applied to another step on the same account", async () => {
  const messages = [{ role: "user", content: "Two steps, one account" }];
  const opened = await applySessionStickiness(twoStepTargets, messages, "combo-x", {
    sessionKey: "header:step-session",
  });
  // Same account and same model for both steps: only the step distinguishes the binding.
  recordSuccessfulComboStickyBinding(
    {
      sticky: { messageHash: opened.messageHash },
      combo: { name: "combo-x" },
    },
    null,
    "conn-B",
    "gpt-4/shared",
    "step-one"
  );

  const binding = peekSessionStickinessBinding(messages, "combo-x", "header:step-session");
  assert.equal(binding.connectionId, "conn-B");

  // The pinned step is listed second, so a model-only match would promote the wrong target.
  const swapped = [
    { ...makeTarget("conn-B"), executionKey: "step-two@conn-B", modelStr: "gpt-4/shared" },
    { ...makeTarget("conn-B"), executionKey: "step-one@conn-B", modelStr: "gpt-4/shared" },
  ];
  const applied = await applySessionStickiness(swapped, messages, "combo-x", {
    sessionKey: "header:step-session",
  });
  assert.equal(applied.stuck, true);
  assert.equal(
    applied.targets[0].executionKey,
    "step-one@conn-B",
    "the pinned step wins even when it starts second"
  );
});

test("the scoped peek and write use one identity even without a session header", async () => {
  const messages = [{ role: "user", content: "ordinary conversation" }];
  const targets = [makeTarget("conn-A"), makeTarget("conn-B")];
  const options = { callerScope: "caller-a" };
  const first = await applySessionStickiness(targets, messages, "combo-keyed", options);
  assert.ok(first.messageHash);
  recordStickyBinding(first.messageHash, "conn-A", "combo-keyed", targets[0].modelStr);
  const matching = peekSessionStickinessBinding(messages, "combo-keyed", null, "caller-a");
  assert.equal(matching.messageHash, first.messageHash);
  assert.equal(matching.connectionId, "conn-A");
  assert.equal(
    peekSessionStickinessBinding(messages, "combo-keyed", null, "caller-b").connectionId,
    null
  );
});

test("model-selecting strategies keep the selected model and reuse its eligible account", async () => {
  const messages = [{ role: "user", content: "model changes between turns" }];
  const options = { sessionKey: "header:model-switch", respectModelDeck: true };
  const oldModel = makeProviderTarget("openai", "openai/old");
  const newModel = makeProviderTarget("openai", "openai/new");
  const first = await applySessionStickiness([oldModel, newModel], messages, "combo-auto", options);
  assert.ok(first.messageHash);
  recordStickyBinding(
    first.messageHash,
    "conn-A",
    "combo-auto",
    oldModel.modelStr,
    oldModel.executionKey
  );
  const second = await applySessionStickiness(
    [newModel, oldModel],
    messages,
    "combo-auto",
    options
  );
  assert.equal(second.targets[0].modelStr, newModel.modelStr);
  assert.equal(second.targets[0].stickyPreferredConnectionId, "conn-A");
  assert.equal(second.targets[1].stickyPreferredConnectionId, undefined);
});

test("ordered strategies may retain an account inside the chosen step but not lift a fallback", async () => {
  const messages = [{ role: "user", content: "recovered primary" }];
  const options = { sessionKey: "header:ordered-recovery", respectDeclaredOrder: true };
  const primary = { ...makeTarget("conn-A"), executionKey: "primary@conn-A" };
  const sibling = { ...primary, connectionId: "conn-B", executionKey: "primary@conn-B" };
  const fallback = { ...makeTarget("conn-C"), executionKey: "fallback@conn-C" };
  const first = await applySessionStickiness(
    [primary, fallback],
    messages,
    "combo-recovery",
    options
  );
  assert.ok(first.messageHash);
  recordStickyBinding(first.messageHash, "conn-C", "combo-recovery", fallback.modelStr, "fallback");
  const recovered = await applySessionStickiness(
    [primary, fallback],
    messages,
    "combo-recovery",
    options
  );
  assert.equal(recovered.targets[0].connectionId, "conn-A");
  recordStickyBinding(first.messageHash, "conn-B", "combo-recovery", primary.modelStr, "primary");
  const sameStep = await applySessionStickiness(
    [primary, sibling, fallback],
    messages,
    "combo-recovery",
    options
  );
  assert.equal(sameStep.targets[0].connectionId, "conn-B");
});

test("a delayed health check cannot clear a newer sticky account", async () => {
  const messages = [{ role: "user", content: "ordinary concurrent conversation" }];
  const targets = [makeTarget("conn-A"), makeTarget("conn-B")];
  const initial = await applySessionStickiness(targets, messages, "combo-concurrent");
  assert.ok(initial.messageHash);
  recordStickyBinding(initial.messageHash, "conn-A", "combo-concurrent", targets[0].modelStr);
  let finishHealth!: (health: StickyConnectionHealth) => void;
  let entered!: () => void;
  const checking = new Promise<void>((resolve) => {
    entered = resolve;
  });
  __setStickinessConnectionFetcherForTests(async () => {
    entered();
    return new Promise<StickyConnectionHealth>((resolve) => {
      finishHealth = resolve;
    });
  });
  const pending = applySessionStickiness(targets, messages, "combo-concurrent");
  await checking;
  recordStickyBinding(initial.messageHash, "conn-B", "combo-concurrent", targets[1].modelStr);
  finishHealth({ testStatus: "banned" });
  await pending;
  assert.equal(peekStickyBinding(initial.messageHash)?.connectionId, "conn-B");
});

for (const health of [{ testStatus: "active" }, { testStatus: "banned" }]) {
  for (const viaOtherAccount of [false, true]) {
    test(`a stale ${health.testStatus} result cannot change a newer same-account binding (round trip=${viaOtherAccount})`, async () => {
      const messages = [{ role: "user", content: "concurrent same-account binding" }];
      const targets = [makeTarget("conn-B"), makeTarget("conn-A")];
      const initial = await applySessionStickiness(targets, messages, "same-account");
      assert.ok(initial.messageHash);
      const key = initial.messageHash;
      recordStickyBinding(
        key,
        "conn-A",
        "same-account",
        targets[1].modelStr,
        targets[1].executionKey
      );

      let entered!: () => void;
      let finish!: (value: StickyConnectionHealth) => void;
      const checking = new Promise<void>((resolve) => {
        entered = resolve;
      });
      __setStickinessConnectionFetcherForTests(async () => {
        entered();
        return new Promise<StickyConnectionHealth>((resolve) => {
          finish = resolve;
        });
      });
      const pending = applySessionStickiness(targets, messages, "same-account");
      await checking;
      if (viaOtherAccount) recordStickyBinding(key, "conn-B", "same-account", targets[0].modelStr);
      recordStickyBinding(key, "conn-A", "same-account", "openai/new-model", "new-step");
      finish(health);
      const result = await pending;
      assert.equal(result.stuck, false);
      assert.deepEqual(result.targets, targets);
      assert.deepEqual(peekStickyBinding(key), {
        connectionId: "conn-A",
        modelStr: "openai/new-model",
        stepKey: "new-step",
      });
    });
  }
}
