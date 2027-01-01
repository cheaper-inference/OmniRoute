import assert from "node:assert/strict";
import test from "node:test";

import { attachMediaResponseMeta, normalizeMediaUsage } from "@/lib/usage/mediaRequestAccounting";

test("explicit zero USD wins over a fallback cost and invalid scalars are discarded", () => {
  assert.deepEqual(
    normalizeMediaUsage({
      cost_usd: 0,
      cost: 0.25,
      seconds: 0,
      input_tokens: "10",
      output_tokens: -1,
      reasoning_tokens: Infinity,
      provider_credits: NaN,
    }),
    { cost_usd: 0, seconds: 0 }
  );
  assert.deepEqual(normalizeMediaUsage({ cost_usd: NaN, cost: 0.25 }), { cost_usd: 0.25 });
  assert.deepEqual(normalizeMediaUsage(null), {});
});

test("unknown media cost removes a stale cost header without changing the response payload", async () => {
  const response = new Response("queued", {
    status: 202,
    headers: { "X-OmniRoute-Response-Cost": "0.75", "X-OmniRoute-Cost-Status": "known" },
  });
  const result = attachMediaResponseMeta(response, { costUsd: null });
  assert.equal(result.headers.get("X-OmniRoute-Cost-Status"), "unknown");
  assert.equal(result.headers.get("X-OmniRoute-Response-Cost"), null);
  assert.equal(result.status, 202);
  assert.equal(await result.text(), "queued");
});

test("zero and fractional media costs both produce known numeric response headers", () => {
  for (const costUsd of [0, 0.0025]) {
    const result = attachMediaResponseMeta(new Response(null), { costUsd });
    assert.equal(result.headers.get("X-OmniRoute-Cost-Status"), "known");
    assert.equal(result.headers.get("X-OmniRoute-Response-Cost"), costUsd.toFixed(10));
  }
});
