import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-mcp-fastest-"));
process.env.DATA_DIR = dataDir;
const { handlePickFastestModel } =
  await import("../../open-sse/mcp-server/tools/pickFastestModel.ts");
const { closeAuditDb } = await import("../../open-sse/mcp-server/audit.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => {
  closeAuditDb();
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const slow = {
  provider: "kilocode",
  model: "vendor/slow",
  key: "kilocode/vendor/slow",
  avgTtftMs: 500,
  avgTokensPerSecond: 25,
  avgE2ELatencyMs: 3200,
  p95LatencyMs: 4100,
  latencyStdDev: 800,
  successRate: 0.75,
};
const fast = {
  ...slow,
  model: "vendor/fast",
  key: "kilocode/vendor/fast",
  avgTtftMs: 100,
  avgTokensPerSecond: 100,
  avgE2ELatencyMs: 800,
  p95LatencyMs: 1000,
  latencyStdDev: 50,
  successRate: 1,
};

function mockApi(
  t: TestContext,
  telemetry: Response,
  models: unknown[] = [
    { providerId: "kilocode", model: "kilocode/vendor/slow" },
    { providerId: "kc", model: "kc/vendor/fast" },
  ],
  circuitBreakers: unknown[] = [],
  nestedModels: unknown[] = []
) {
  return t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
    switch (new URL(String(input)).pathname) {
      case "/api/combos":
        return Response.json({
          combos: [
            { id: "test-combo", name: "test-combo", models, data: { models: nestedModels } },
          ],
        });
      case "/api/monitoring/health":
        return Response.json({ circuitBreakers });
      case "/api/usage/quota":
        return Response.json({ providers: [] });
      case "/api/usage/analytics":
        return Response.json({ byProvider: [{ provider: "Kilo Code", avgLatencyMs: 2000 }] });
      case "/api/usage/model-latency-stats":
        return telemetry;
      default:
        throw new Error("Unexpected HTTP path");
    }
  });
}

async function pick(args: Parameters<typeof handlePickFastestModel>[0] = {}) {
  const response = await handlePickFastestModel({ comboId: "test-combo", ...args });
  const failed = "isError" in response && response.isError;
  assert.notEqual(failed, true, response.content[0].text);
  return JSON.parse(response.content[0].text);
}

test("ranks individual models from the latency endpoint using provider aliases", async (t) => {
  const fetch = mockApi(
    t,
    Response.json({ entries: [slow, fast, { ...fast, provider: "other" }] })
  );
  const result = await pick();
  assert.equal(result.fastest.model, "kc/vendor/fast");
  assert.ok(result.ranked[0].score > result.ranked[1].score);
  assert.equal(result.ranked[0].metrics.avgTtftMs, 100);
  assert.equal(result.ranked[0].metrics.avgTokensPerSecond, 100);
  assert.equal(result.ranked[0].metrics.avgE2ELatencyMs, 800);
  assert.equal(result.ranked[0].metrics.p95LatencyMs, 1000);
  assert.equal(result.ranked[0].metrics.latencyStdDev, 50);
  assert.equal(result.ranked[1].metrics.failureRate, 0.25);
  assert.equal(
    fetch.mock.calls.filter(({ arguments: [url] }) =>
      String(url).endsWith("/api/usage/model-latency-stats")
    ).length,
    1
  );
});

test("accepts legacy qualified strings and retains the remainder of a namespaced model", async (t) => {
  mockApi(t, Response.json({ entries: [fast] }), ["kc/vendor/fast"]);
  const result = await pick();
  assert.equal(result.fastest.model, "kc/vendor/fast");
  assert.equal(result.ranked[0].metrics.avgTtftMs, 100);
});

test("keeps a foreign namespace in the model ID and rejects an out-of-range success rate", async (t) => {
  mockApi(t, Response.json({ entries: [{ ...fast, successRate: 1.5 }] }), [
    { providerId: "kc", model: "vendor/fast" },
  ]);
  const result = await pick();
  assert.equal(result.ranked[0].metrics.avgTtftMs, 100);
  assert.equal(result.ranked[0].metrics.failureRate, 0);
});

test("continues with no known speed or reliability telemetry when the API is unavailable", async (t) => {
  mockApi(t, new Response(null, { status: 503 }));
  const result = await pick();
  assert.equal(result.ranked.length, 2);
  assert.ok(
    result.ranked.every(
      ({ metrics }: { metrics: { avgTtftMs: number | null } }) => metrics.avgTtftMs === null
    )
  );
});

test("ranks an unmeasured model without borrowing a different model's telemetry", async (t) => {
  mockApi(t, Response.json({ entries: [fast] }));
  const result = await pick();
  const unmatched = result.ranked.find(({ model }: { model: string }) => model.endsWith("/slow"));
  assert.equal(unmatched.metrics.avgTtftMs, null);
  assert.equal(
    result.ranked.find(({ model }: { model: string }) => model.endsWith("/fast")).metrics.avgTtftMs,
    100
  );
});

test("honors a canonical provider breaker even when the combo uses an alias", async (t) => {
  mockApi(t, Response.json({ entries: [fast] }), undefined, [
    { provider: "kilocode", state: "OPEN" },
  ]);
  assert.equal((await pick()).ranked.length, 0);
});

test("uses nested steps only when the direct list is empty and ignores combo references", async (t) => {
  mockApi(
    t,
    Response.json({ entries: [fast] }),
    [],
    [],
    [null, { type: "combo", comboId: "other" }, "kc/vendor/fast"]
  );
  assert.deepEqual(
    (await pick()).ranked.map(({ model }: { model: string }) => model),
    ["kc/vendor/fast"]
  );
});

test("a direct list takes precedence over nested speed candidates", async (t) => {
  mockApi(t, Response.json({ entries: [slow, fast] }), ["kc/vendor/slow"], [], ["kc/vendor/fast"]);
  assert.equal((await pick()).fastest.model, "kc/vendor/slow");
});
