import assert from "node:assert/strict";
import { test } from "node:test";

import { RequestTelemetry } from "../../src/shared/utils/requestTelemetry.ts";

// Each aggregation test needs its own module-scoped history.
function isolatedTelemetry(
  name: string
): Promise<typeof import("../../src/shared/utils/requestTelemetry.ts")> {
  const url = new URL("../../src/shared/utils/requestTelemetry.ts", import.meta.url);
  url.searchParams.set("history", name);
  return import(url.href);
}

test("RequestTelemetry closes overlapping phases once and reports offsets from request start", (t) => {
  let now = 100;
  t.mock.method(Date, "now", () => now);
  const request = new RequestTelemetry("example");
  request.endPhase();
  now = 103;
  request.startPhase("parse");
  now = 107;
  request.startPhase("resolve");
  now = 119;
  const summary = request.getSummary();
  assert.deepEqual(summary, {
    requestId: "example",
    totalMs: 19,
    phases: [
      { phase: "parse", startMs: 3, endMs: 7, durationMs: 4 },
      { phase: "resolve", startMs: 7, endMs: 19, durationMs: 12 },
    ],
  });
  assert.deepEqual(request.getSummary(), summary);
});

test("RequestTelemetry includes the exact cutoff and expires the last sample one millisecond later", async (t) => {
  const telemetry = await isolatedTelemetry("cutoff");
  let now = 1000;
  t.mock.method(Date, "now", () => now);
  const request = new telemetry.RequestTelemetry("edge");
  request.startPhase("connect");
  now += 7;
  telemetry.recordTelemetry(request);
  now += 50;
  assert.deepEqual(telemetry.getTelemetrySummary(50), {
    count: 1,
    avg: 7,
    p50: 7,
    p95: 7,
    p99: 7,
    phaseBreakdown: { connect: { count: 1, avg: 7, p50: 7, p95: 7 } },
  });
  now++;
  assert.deepEqual(telemetry.getTelemetrySummary(50), {
    count: 0,
    avg: 0,
    p50: 0,
    p95: 0,
    p99: 0,
    phaseBreakdown: {},
  });
});

test("RequestTelemetry evicts the oldest record and ranks the remaining durations numerically", async (t) => {
  const telemetry = await isolatedTelemetry("capacity");
  let now = 1000;
  t.mock.method(Date, "now", () => now);
  const oldest = new telemetry.RequestTelemetry("oldest");
  oldest.startPhase("parse");
  now += 5000;
  telemetry.recordTelemetry(oldest);
  for (let duration = 1000; duration > 0; duration--) {
    const request = new telemetry.RequestTelemetry(String(duration));
    request.startPhase("stream");
    now += duration;
    telemetry.recordTelemetry(request);
  }
  assert.deepEqual(telemetry.getTelemetrySummary(600000), {
    count: 1000,
    avg: 501,
    p50: 500,
    p95: 950,
    p99: 990,
    phaseBreakdown: { stream: { count: 1000, avg: 501, p50: 500, p95: 950 } },
  });
});
