import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import { Command } from "commander";
import { registerTelemetry } from "../../bin/cli/commands/telemetry.mjs";

function setup(t: TestContext, data: unknown, status = 200) {
  const previous = process.env.OMNIROUTE_CLI_TOKEN;
  process.env.OMNIROUTE_CLI_TOKEN = "";
  t.after(() => {
    if (previous === undefined) delete process.env.OMNIROUTE_CLI_TOKEN;
    else process.env.OMNIROUTE_CLI_TOKEN = previous;
  });
  const requests: URL[] = [];
  const output: string[] = [];
  t.mock.method(process.stdout, "write", (chunk: string) => {
    output.push(chunk);
    return true;
  });
  t.mock.method(globalThis, "fetch", async (url: string) => {
    requests.push(new URL(url));
    return Response.json(data, { status });
  });
  const cli = new Command().option("--output <format>", "output format", "json");
  registerTelemetry(cli);
  return {
    requests,
    output,
    run: (...args: string[]) => cli.parseAsync(["telemetry", ...args], { from: "user" }),
  };
}

test("telemetry summary formats magnitudes, fractional values and signed deltas in CSV", async (t) => {
  const { run, output } = setup(t, {
    metrics: {
      large: { value: 2500000000, delta: 0.125, trend: "up" },
      medium: { value: 1250000, delta: -0.02, trend: "down" },
      small: { value: 1500, delta: 0, trend: "flat" },
      latency: 1.234,
      count: 0,
      label: "cold, idle",
      missing: null,
    },
  });
  await run("summary", "--output", "csv");
  assert.deepEqual(output.join("").trimEnd().split(/\r?\n/), [
    "Metric,Value,Δ vs prev,Trend",
    "large,2.50B,↑ +12.5%,up",
    "medium,1.25M,↓ -2.0%,down",
    "small,1.50K,→ 0.0%,flat",
    "latency,1.23,,",
    "count,0,,",
    'label,"cold, idle",,',
    "missing,,,",
  ]);
});

test("telemetry summary preserves raw numbers and nested values from a flat response", async (t) => {
  const sessions = { activeCount: 2 };
  const { run, requests, output } = setup(t, { totalRequests: 2500000, sessions, errorRate: 0 });
  await run("summary");
  assert.equal(requests[0].pathname + requests[0].search, "/api/telemetry/summary?period=24h");
  assert.deepEqual(JSON.parse(output.join("")), [
    { metric: "totalRequests", value: 2500000 },
    { metric: "sessions", value: sessions },
    { metric: "errorRate", value: 0 },
  ]);
});

test("telemetry summary keeps the comparison period separate and preserves zero deltas", async (t) => {
  const { run, requests, output } = setup(t, {
    metrics: { requests: { value: 0, delta: 0, trend: "steady" } },
  });
  await run("summary", "--period", "7d", "--compare-to", "30d");
  assert.deepEqual(Object.fromEntries(requests[0].searchParams), {
    period: "7d",
    compareTo: "30d",
  });
  assert.deepEqual(JSON.parse(output.join("")), [
    { metric: "requests", value: 0, delta: 0, trend: "steady" },
  ]);
});

function destination(t: TestContext) {
  const dir = mkdtempSync(join(tmpdir(), "telemetry-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return join(dir, "events file.jsonl");
}

const rows = [{ name: "one\ntwo" }, { name: "Grüße" }];
for (const [name, data] of [
  ["events", { events: rows, items: [{ name: "ignored" }] }],
  ["items", { items: rows }],
] as const) {
  test("telemetry export writes one JSON record per line from " + name, async (t) => {
    const out = destination(t);
    const { run, output, requests } = setup(t, data);
    await run("export", "--out", out);
    assert.equal(
      requests[0].pathname + requests[0].search,
      "/api/telemetry/summary?format=jsonl&period=7d"
    );
    assert.deepEqual(
      readFileSync(out, "utf8")
        .trimEnd()
        .split("\n")
        .map((line) => JSON.parse(line)),
      rows
    );
    assert.equal(output.join(""), "Exported 2 events to " + out + "\n");
  });
}

test("telemetry export reports zero events for a summary without event arrays", async (t) => {
  const { run, output, requests } = setup(t, { totalRequests: 2 });
  const out = destination(t);
  await run("export", "--period", "30d", "--out", out);
  assert.equal(requests[0].searchParams.get("period"), "30d");
  assert.equal(readFileSync(out, "utf8"), "");
  assert.match(output.join(""), /Exported 0 events/);
});

for (const command of ["summary", "export"]) {
  test("telemetry " + command + " reports HTTP failure before emitting output", async (t) => {
    const { run, output } = setup(t, {}, 400);
    const errors: string[] = [];
    t.mock.method(process.stderr, "write", (chunk: string) => {
      errors.push(chunk);
      return true;
    });
    const stopped = new Error("exit");
    t.mock.method(process, "exit", (code: number) => {
      assert.equal(code, 1);
      throw stopped;
    });
    const out = destination(t);
    writeFileSync(out, "previous");
    const args = command === "export" ? ["--out", out] : [];
    await assert.rejects(run(command, ...args), (err) => err === stopped);
    assert.match(errors.join(""), /Error: 400/);
    assert.deepEqual(output, []);
    assert.equal(readFileSync(out, "utf8"), "previous");
  });
}
