import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Command } from "commander";
import { registerTelemetry } from "../../bin/cli/commands/telemetry.mjs";
import { GET } from "../../src/app/api/telemetry/summary/route.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { RequestTelemetry, recordTelemetry } from "../../src/shared/utils/requestTelemetry.ts";

const HOUR = 3_600_000;
const start = Date.now();

test.after(() => resetDbInstance());

function record(t: TestContext, requestId: string, hoursAgo: number) {
  const clock = t.mock.method(Date, "now", () => start - hoursAgo * HOUR);
  const telemetry = new RequestTelemetry(requestId);
  telemetry.startPhase("connect");
  telemetry.endPhase({ note: "internal" });
  recordTelemetry(telemetry);
  clock.mock.restore();
}

const event = (requestId: string, hoursAgo: number) => ({
  requestId,
  recordedAt: new Date(start - hoursAgo * HOUR).toISOString(),
  totalMs: 0,
  phases: [{ phase: "connect", startMs: 0, endMs: 0, durationMs: 0 }],
});

async function telemetry(t: TestContext, ...args: string[]) {
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) =>
    GET(new Request(String(input)))
  );
  let output = "";
  const write = t.mock.method(process.stdout, "write", (chunk: string) => {
    output += chunk;
    return true;
  });
  const program = new Command().exitOverride().option("--output <format>", "", "json");
  registerTelemetry(program);
  await program.parseAsync(["telemetry", ...args], { from: "user" });
  write.mock.restore();
  return output;
}

test("telemetry export writes the recorded requests of the period", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-telemetry-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const out = path.join(dir, "telemetry.jsonl");
  record(t, "two-days-ago", 48);
  record(t, "one-hour-ago", 1);
  const exported = () =>
    fs
      .readFileSync(out, "utf8")
      .split("\n")
      .map((line) => JSON.parse(line));

  assert.match(await telemetry(t, "export", "--out", out), /Exported 2 events/);
  assert.deepEqual(exported(), [event("two-days-ago", 48), event("one-hour-ago", 1)]);

  await telemetry(t, "export", "--period", "24h", "--out", out);
  assert.deepEqual(exported(), [event("one-hour-ago", 1)]);
});

test("telemetry summary counts the requests of the period", async (t) => {
  const total = async (period: string) =>
    JSON.parse(await telemetry(t, "summary", "--period", period)).find(
      (row: { metric: string }) => row.metric === "totalRequests"
    ).value;

  assert.equal(await total("24h"), 1);
  assert.equal(await total("7d"), 2);
});

test("telemetry summary says that --compare-to has no effect", async (t) => {
  let warning = "";
  t.mock.method(process.stderr, "write", (chunk: string) => {
    warning += chunk;
    return true;
  });
  const rows = JSON.parse(await telemetry(t, "summary", "--compare-to", "7d"));
  assert.match(warning, /--compare-to has no effect/);
  assert.equal(rows[0].metric, "count");
});

test("telemetry summary refuses a period it cannot read", async () => {
  const response = await GET(new Request("http://localhost/api/telemetry/summary?period=soon"));
  assert.equal(response.status, 400);
});
