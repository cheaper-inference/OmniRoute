import assert from "node:assert/strict";
import { test } from "node:test";
import { getCheaperInferenceUsage } from "../../open-sse/services/usage/cheaperInference.ts";

test("Cheaper Inference maps the spendable and reserved amounts to USD credits", async (t) => {
  t.mock.method(globalThis, "fetch", async (url: RequestInfo | URL, options?: RequestInit) => {
    assert.equal(url, "https://api.cheaperinference.com/v1/account/balance");
    assert.equal(new Headers(options?.headers).get("authorization"), "Bearer test-reporting-key");
    assert.equal(options?.redirect, "error");
    return Response.json({
      currency: "USD",
      balance_usd: 12.5,
      available_usd: 0,
      reserved_usd: 12.5,
      workspace_name: "Test workspace",
    });
  });

  const result = await getCheaperInferenceUsage("test-reporting-key");
  assert.ok("quotas" in result);
  assert.equal(result.plan, "PAYG");
  assert.equal(result.quotas.credits_usd.remaining, 0);
  assert.equal(result.quotas.credits_usd.currency, "USD");
  assert.equal(result.quotas.credits_usd.unlimited, true);
  assert.equal(result.quotas.credits_reserved.remaining, 12.5);
  assert.equal("workspace_name" in result, false);
});

test("Cheaper Inference explains the permission needed when balance access is denied", async (t) => {
  t.mock.method(globalThis, "fetch", async () => new Response(null, { status: 403 }));
  const result = await getCheaperInferenceUsage("test-inference-key");
  assert.ok("message" in result);
  assert.match(result.message, /Read account data \(account:read\)/);
});

test("Cheaper Inference returns no balance from invalid or failed requests", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ currency: "USD", available_usd: "invalid", reserved_usd: 12.5 })
  );
  const invalid = await getCheaperInferenceUsage("test-key");
  fetchMock.mock.mockImplementation(async () => { throw new Error("sensitive upstream detail"); });
  const failed = await getCheaperInferenceUsage("test-key");
  assert.deepEqual(invalid, failed);
  assert.ok("message" in failed);
  assert.doesNotMatch(failed.message, /sensitive upstream detail/);
});
