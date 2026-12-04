/**
 * A connection whose own RPD/TPM/TPD override is spent must not take the
 * whole provider down: the request moves to a sibling account, and the spent
 * connection is parked (rateLimitedUntil) until its budget window frees up,
 * so later requests skip it at selection time.
 */
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("connection-budget-fallback");
const { buildOpenAIResponse, buildRequest, handleChat, resetStorage, seedConnection } = harness;
const rateLimitManager = await import("../../open-sse/services/rateLimitManager.ts");
const providersDb = await import("../../src/lib/db/providers.ts");

/** Persist the override (the limiter reloads overrides from the DB on first use) and apply it. */
async function setBudget(connectionId: string, overrides: { rpd?: number }) {
  await providersDb.updateProviderConnection(connectionId, { rateLimitOverrides: overrides });
  rateLimitManager.refreshConnectionRateLimits(connectionId, overrides);
}

const seededIds: string[] = [];

test.beforeEach(async () => {
  await resetStorage();
  await rateLimitManager.__resetRateLimitManagerForTests();
  await harness.settingsDb.updateSettings({ fallbackStrategy: "fill-first" });
});

test.afterEach(async () => {
  for (const id of seededIds.splice(0)) rateLimitManager.refreshConnectionRateLimits(id, null);
  await rateLimitManager.__resetRateLimitManagerForTests();
});

test.after(async () => {
  await harness.cleanup();
});

const chatBody = {
  model: "openai/gpt-4o-mini",
  stream: false,
  messages: [{ role: "user", content: "hello" }],
};

test("a spent RPD budget falls back to a sibling account and parks the spent connection", async () => {
  const a = await seedConnection("openai", {
    name: "budget-a",
    apiKey: "sk-budget-a",
    priority: 1,
  });
  const b = await seedConnection("openai", {
    name: "budget-b",
    apiKey: "sk-budget-b",
    priority: 2,
  });
  seededIds.push(a.id, b.id);

  const upstreamKeys: string[] = [];
  globalThis.fetch = async (input, init) => {
    const request = input instanceof Request ? input : new Request(input, init);
    upstreamKeys.push(request.headers.get("authorization") || "");
    return buildOpenAIResponse("ok", "gpt-4o-mini");
  };
  const send = () => handleChat(buildRequest({ body: chatBody }));

  // Fill-first: learn which account is preferred, then cap it at one request a day.
  const warmup = await send();
  assert.equal(warmup.status, 200);
  const spentId = warmup.headers.get("X-OmniRoute-Selected-Connection-Id");
  assert.ok(spentId === a.id || spentId === b.id);
  const siblingId = spentId === a.id ? b.id : a.id;
  await setBudget(spentId, { rpd: 1 });

  const admitted = await send();
  assert.equal(admitted.status, 200);
  assert.equal(admitted.headers.get("X-OmniRoute-Selected-Connection-Id"), spentId);

  // The preferred account's single daily request is spent: this request must
  // be served by the sibling instead of returning the local 429.
  const startedAt = Date.now();
  const fallback = await send();
  assert.equal(fallback.status, 200);
  assert.equal(fallback.headers.get("X-OmniRoute-Selected-Connection-Id"), siblingId);
  assert.equal(fallback.headers.get("X-OmniRoute-Account-Fallbacks"), "1");

  const parked = await providersDb.getProviderConnectionById(spentId);
  const parkedUntil = Date.parse(String(parked?.rateLimitedUntil ?? ""));
  assert.ok(
    Number.isFinite(parkedUntil) && parkedUntil > startedAt + 23 * 60 * 60 * 1000,
    `spent connection must be parked until its RPD window frees up (got ${parked?.rateLimitedUntil})`
  );

  // Selection now skips the parked connection: no fallback hop is needed.
  const skipped = await send();
  assert.equal(skipped.status, 200);
  assert.equal(skipped.headers.get("X-OmniRoute-Selected-Connection-Id"), siblingId);
  assert.equal(skipped.headers.get("X-OmniRoute-Account-Fallbacks"), null);

  const spentKey = spentId === a.id ? "sk-budget-a" : "sk-budget-b";
  assert.equal(upstreamKeys.filter((key) => key.includes(spentKey)).length, 2);
  assert.equal(upstreamKeys.length, 4);
});

test("a spent budget on the only account returns a 429 with Retry-After and no connection id", async () => {
  const only = await seedConnection("openai", { name: "budget-only", apiKey: "sk-budget-only" });
  seededIds.push(only.id);
  await setBudget(only.id, { rpd: 1 });
  let upstreamCalls = 0;
  globalThis.fetch = async () => {
    upstreamCalls++;
    return buildOpenAIResponse("ok", "gpt-4o-mini");
  };

  assert.equal((await handleChat(buildRequest({ body: chatBody }))).status, 200);
  const rejected = await handleChat(buildRequest({ body: chatBody }));
  assert.equal(rejected.status, 429);
  const retryAfter = Number(rejected.headers.get("Retry-After"));
  assert.ok(
    retryAfter > 23 * 60 * 60,
    `Retry-After must carry the window reset (got ${retryAfter})`
  );
  const text = await rejected.text();
  assert.doesNotMatch(text, new RegExp(only.id));
  assert.equal(upstreamCalls, 1);
});
