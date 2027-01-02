import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { Command } from "commander";
import { registerEval } from "../../bin/cli/commands/eval.mjs";

function setup(t: TestContext, data: unknown, format = "table", status = 200) {
  const previous = process.env.OMNIROUTE_CLI_TOKEN;
  process.env.OMNIROUTE_CLI_TOKEN = "";
  t.after(() => {
    if (previous === undefined) delete process.env.OMNIROUTE_CLI_TOKEN;
    else process.env.OMNIROUTE_CLI_TOKEN = previous;
  });
  const requests: string[] = [];
  const output: string[] = [];
  t.mock.method(process.stdout, "write", (chunk: string) => {
    output.push(chunk);
    return true;
  });
  t.mock.method(globalThis, "fetch", async (url: string) => {
    const { pathname, search } = new URL(url);
    requests.push(pathname + search);
    return Response.json(data, { status });
  });
  const cli = new Command().option("--output <format>", "output format", format);
  registerEval(cli);
  return {
    requests,
    text: () => output.join(""),
    run: (...args: string[]) => cli.parseAsync(["eval", ...args], { from: "user" }),
  };
}

test("eval scorecard renders nested counts, rounded percentages and mixed breakdown values", async (t) => {
  const { run, text, requests } = setup(t, {
    overallScore: 0.8125,
    summary: { passed: 2, total: 3 },
    breakdown: { quality: 0.87654, grade: "good" },
  });
  await run("scorecard", "r1");
  assert.deepEqual(requests, ["/api/evals/r1?scorecard=true"]);
  assert.match(text(), /Overall score: 81\.3%/);
  assert.match(text(), /Passed: 2\/3/);
  assert.ok(text().includes("[" + "█".repeat(13) + "░".repeat(7) + "] 67%"));
  assert.match(text(), /quality: 0\.877/);
  assert.match(text(), /grade: good/);
});

test("eval scorecard honors explicit zero scores and counts over legacy fields", async (t) => {
  const { run, text } = setup(t, {
    score: 0,
    overallScore: 1,
    passed: 0,
    total: 2,
    summary: { passed: 2, total: 2 },
    metrics: { quality: 0 },
    breakdown: { legacy: 1 },
  });
  await run("scorecard", "r1");
  assert.match(text(), /Overall score: 0\.0%/);
  assert.match(text(), /Passed: 0\/2/);
  assert.ok(text().includes("[" + "░".repeat(20) + "] 0%"));
  assert.match(text(), /quality: 0\.000/);
  assert.doesNotMatch(text(), /legacy/);
});

test("eval scorecard omits percentages for incomplete counts and absent scores", async (t) => {
  const { run, text } = setup(t, { summary: { passed: 1 } });
  await run("scorecard", "r1");
  assert.equal(text().trim(), "=== Scorecard ===");
});

test("eval scorecard JSON preserves unrounded values and extra fields", async (t) => {
  const data = { score: 0.888888, metadata: { suite: "one" } };
  const { run, text } = setup(t, data, "json");
  await run("scorecard", "r1");
  assert.deepEqual(JSON.parse(text()), data);
});

test("eval results formats fallback rows and truncates only oversized fields", async (t) => {
  const exact = "x".repeat(30);
  const { run, requests, text } = setup(
    t,
    {
      results: [
        { id: "one", score: 0.876, passed: true, input: exact, output: exact + "!" },
        { id: "two", score: 0, passed: false, input: "short", output: "none" },
      ],
    },
    "csv"
  );
  await run("results", "r1", "--failed");
  assert.deepEqual(requests, ["/api/evals/r1?filter=failed"]);
  assert.deepEqual(text().trimEnd().split(/\r?\n/).slice(1), [
    "one,0.88,✓," + exact + "," + "x".repeat(29) + "…",
    "two,0.00,✗,short,none",
  ]);
});

test("eval results emits an empty array when neither sample collection exists", async (t) => {
  const { run, text } = setup(t, {}, "json");
  await run("results", "r1");
  assert.deepEqual(JSON.parse(text()), []);
});

test("eval list formats pass rates and average latency from a bare collection", async (t) => {
  const { run, text } = setup(
    t,
    [
      {
        id: "r1",
        suiteId: "suite",
        target: { label: "m" },
        summary: { passRate: 91 },
        avgLatencyMs: 2450,
        createdAt: "",
      },
    ],
    "csv"
  );
  await run("list");
  assert.match(text(), /r1,suite,m,91%,2450ms,-/);
});

for (const command of ["scorecard", "results", "get"]) {
  test("eval " + command + " reports a missing run without rendering results", async (t) => {
    const { run, text } = setup(t, {}, "json", 404);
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
    await assert.rejects(run(command, "missing"), (err) => err === stopped);
    assert.equal(errors.join("").trim(), "Not found: missing");
    assert.equal(text(), "");
  });
}
