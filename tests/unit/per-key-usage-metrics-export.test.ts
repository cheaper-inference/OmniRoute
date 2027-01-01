import assert from "node:assert/strict";
import test from "node:test";
import { setImmediate } from "node:timers/promises";

import { startUsageMetricsExporter } from "@/lib/observability/usageMetricsExport";

test("delta export skips overlapping ticks and retains unreported totals after a network failure", async (t) => {
  t.mock.timers.enable({ apis: ["setInterval", "Date"], now: 1000 });
  const pending = Promise.withResolvers<Response>();
  const points: {
    attributes: unknown;
    asInt: string;
    startTimeUnixNano: string;
    timeUnixNano: string;
  }[] = [];
  t.mock.method(globalThis, "fetch", async (_input: unknown, init: RequestInit) => {
    const payload = JSON.parse(String(init.body));
    const [metric] = payload.resourceMetrics[0].scopeMetrics[0].metrics;
    points.push(metric.sum.dataPoints[0]);
    return points.length === 1 ? pending.promise : new Response(null);
  });
  let total = 2;
  const collect = t.mock.fn(() => [
    { metric: "omniroute.requests" as const, attributes: { streaming: false }, value: total },
  ]);
  const stop = startUsageMetricsExporter(
    {
      endpoint: "https://collector.test/v1/metrics",
      headers: {},
      serviceName: "test",
      intervalMs: 100,
      timeoutMs: 100,
      delta: true,
    },
    "1000000000",
    collect
  );
  t.after(stop);
  const tick = async () => {
    t.mock.timers.tick(100);
    await setImmediate();
  };
  await tick();
  total = 5;
  await tick();
  assert.equal(collect.mock.callCount(), 1);
  pending.reject(new Error("collector offline"));
  await setImmediate();
  await tick();
  await tick();
  assert.equal(collect.mock.callCount(), 3);
  assert.deepEqual(
    points.map((p) => p.asInt),
    ["2", "5"]
  );
  assert.deepEqual(points[1].attributes, [{ key: "streaming", value: { boolValue: false } }]);
  assert.equal(points[1].startTimeUnixNano, "1000000000");
  total = 8;
  await tick();
  assert.equal(points[2].asInt, "3");
  assert.equal(points[2].startTimeUnixNano, points[1].timeUnixNano);
});
