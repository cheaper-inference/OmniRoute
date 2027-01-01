import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("chat-retry-cancellation");
const { getProviderConnectionById } = await import("../../src/lib/db/providers.ts");

test.after(() => harness.cleanup());

test(
  "cancelling a 429 backoff returns 499 without penalizing or rotating accounts",
  { timeout: 90_000 },
  async (t) => {
    const { id: primaryId } = await harness.seedConnection("openai", {
      name: "primary",
      apiKey: "primary-key",
      priority: 1,
    });
    const { id: siblingId } = await harness.seedConnection("openai", {
      name: "sibling",
      apiKey: "sibling-key",
      priority: 2,
    });
    assert.ok(typeof primaryId === "string" && typeof siblingId === "string");
    const before = await getProviderConnectionById(primaryId);
    const siblingBefore = await getProviderConnectionById(siblingId);
    const client = new AbortController();
    const attempts: (string | null)[] = [];
    const retryAfterMs = 3999;
    const realSetTimeout = globalThis.setTimeout;
    t.mock.method(globalThis, "setTimeout", (...args: Parameters<typeof setTimeout>) => {
      const timer = realSetTimeout(...args);
      // The wait leaves out the time already spent on the 429, so it can be a few ms shorter.
      const waitMs = args[1] ?? 0;
      if (attempts.length === 1 && waitMs > retryAfterMs - 1000 && waitMs <= retryAfterMs)
        setImmediate(() => client.abort("test client cancellation"));
      return timer;
    });
    t.mock.method(globalThis, "fetch", async (_url: string, init?: RequestInit) => {
      attempts.push(new Headers(init?.headers).get("authorization"));
      return attempts.length === 1
        ? new Response(null, { status: 429, headers: { "Retry-After": "3.999" } })
        : harness.buildOpenAIResponse();
    });

    const request = new Request(
      harness.buildRequest({
        body: { model: "openai/gpt-4.1", messages: [{ role: "user", content: "hello" }] },
      }),
      { signal: client.signal }
    );
    const response = await harness.handleChat(request);

    assert.equal(response.status, 499);
    assert.deepEqual(attempts, ["Bearer primary-key"]);
    const after = await getProviderConnectionById(primaryId);
    assert.equal(after?.rateLimitedUntil, before?.rateLimitedUntil);
    assert.equal(after?.backoffLevel, before?.backoffLevel);
    assert.equal(after?.testStatus, before?.testStatus);
    assert.equal(after?.lastErrorAt, before?.lastErrorAt);
    const siblingAfter = await getProviderConnectionById(siblingId);
    assert.equal(siblingAfter?.lastErrorAt, siblingBefore?.lastErrorAt);
  }
);
