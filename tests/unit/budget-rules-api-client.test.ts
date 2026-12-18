import test from "node:test";
import assert from "node:assert/strict";

const { budgetApi } =
  await import("../../src/app/(dashboard)/dashboard/costs/budget-rules/useBudgetRules.ts");

type Call = { method: string; body: Record<string, unknown> };

function stubFetch(reply: (call: Call) => unknown) {
  const calls: Call[] = [];
  const original = globalThis.fetch;
  globalThis.fetch = (async (_url: string, init: RequestInit) => {
    const call = { method: String(init.method), body: JSON.parse(String(init.body)) };
    calls.push(call);
    return new Response(JSON.stringify(reply(call)), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;
  return { calls, restore: () => (globalThis.fetch = original) };
}

const ids = (n: number) => Array.from({ length: n }, (_, i) => `id-${i}`);

test("removeOverrides sends at most 500 ids per request and resolves to a truthy result", async () => {
  const stub = stubFetch(() => ({ deleted: 1 }));
  try {
    const result = await budgetApi.removeOverrides(ids(1200));
    assert.ok(result, "the page treats an empty result as a failed write");
    assert.deepEqual(
      stub.calls.map((c) => (c.body.ruleIds as string[]).length),
      [500, 500, 200]
    );
    assert.ok(stub.calls.every((c) => c.method === "DELETE"));
  } finally {
    stub.restore();
  }
});

test("setOverrides splits a large selection and merges the results", async () => {
  const stub = stubFetch((call) => ({
    updated: (call.body.keyIds as string[]).length - 1,
    skipped: [{ keyId: (call.body.keyIds as string[])[0], reason: "unknown_key" }],
  }));
  try {
    const result = await budgetApi.setOverrides({
      keyIds: ids(600),
      op: "set",
      amountUsd: 5,
      period: "monthly",
    });
    assert.equal(stub.calls.length, 2);
    assert.equal(result.updated, 499 + 99);
    assert.equal(result.skipped.length, 2);
    assert.ok(stub.calls.every((c) => c.body.op === "set" && c.body.amountUsd === 5));
  } finally {
    stub.restore();
  }
});
