import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { z } from "zod";

function firstText(content: unknown): string {
  const block = z.object({ type: z.literal("text"), text: z.string() });
  const first = z.tuple([block]).rest(z.unknown()).parse(content)[0];
  assert.equal(first.type, "text");
  return first.text;
}

// Complements the structural extraction checks in integration-wiring.test.ts.
// Exercise registered MCP RPC tools and the exported A2A skill, not private handlers.
describe("Quota — public A2A and MCP consumers", () => {
  it("serializes the quota API response through the real consumers", async () => {
    const { exerciseQuotaWiring } = await import("../helpers/quotaWiring.ts");
    const { a2a, quota, metrics, requests } = await exerciseQuotaWiring();
    assert.equal(a2a.metadata.providerCount, 1);
    assert.match(a2a.artifacts[0].content, /\*\*quota-fixture:\*\* 20 \/ 100 \(valid\)/);
    assert.notEqual(quota.isError, true);
    const quotaBody = z
      .object({ providers: z.array(z.unknown()).nonempty() })
      .parse(JSON.parse(firstText(quota.content)));
    assert.equal(quotaBody.providers.length, 1);
    const provider = quotaBody.providers[0];
    assert.partialDeepStrictEqual(provider, { provider: "quota-fixture" });
    assert.partialDeepStrictEqual(provider, { quotaUsed: 20 });
    assert.partialDeepStrictEqual(provider, { quotaTotal: 100 });
    assert.partialDeepStrictEqual(provider, { percentRemaining: 80 });
    assert.notEqual(metrics.isError, true);
    const metricsBody: unknown = JSON.parse(firstText(metrics.content));
    assert.ok(
      typeof metricsBody === "object" && metricsBody !== null && "quotaInfo" in metricsBody
    );
    assert.deepEqual(metricsBody.quotaInfo, {
      used: 20,
      total: 100,
      resetAt: "2026-10-11T00:00:00Z",
    });
    assert.deepEqual(requests, [
      "/api/usage/quota",
      "/api/combos",
      "/api/usage/quota?provider=quota-fixture",
      "/api/monitoring/health",
      "/api/usage/quota?provider=quota-fixture",
      "/api/usage/analytics?range=1d&provider=quota-fixture",
    ]);
  });

  it("does not report a successful MCP quota response when the quota API fails", async () => {
    const { exerciseQuotaWiring } = await import("../helpers/quotaWiring.ts");
    const { quota, requests } = await exerciseQuotaWiring(503);
    assert.equal(quota.isError, true);
    assert.match(firstText(quota.content), /503/);
    assert.ok(requests.includes("/api/usage/quota?provider=quota-fixture"));
  });
});
