import assert from "node:assert/strict";
import test from "node:test";
import type {
  SavingsReport,
  SavingsResult,
} from "../../src/shared/types/cheaperInferenceSavings.ts";
import { Command } from "commander";
import { registerSavings, runSavings } from "../../bin/cli/commands/savings.mjs";
import { isStdoutData } from "../../bin/cli/utils/stdoutIsData.mjs";

const route = { provider: "openai", model: "gpt-test", targetModel: "gpt-test" };
const report: SavingsReport = {
  range: "7d",
  quotedAt: null,
  reviewUrl: "/dashboard/analytics",
  quoteId: "q",
  revision: "v1",
  connected: false,
  active: [],
  rows: [
    {
      ...route,
      requests: 1,
      inputTokens: 10,
      outputTokens: 12,
      cachedTokens: 0,
      cacheWriteTokens: 0,
      currentCost: 1,
      estimatedCost: 0.7,
      savings: 0.3,
      eligible: true,
    },
  ],
  totalRequests: 2,
  matchedRequests: 1,
  currentCost: 1,
  estimatedCost: 0.7,
  savings: 0.3,
  savingsPercent: 30,
  eligibleSavings: 0.3,
};
const opts = { baseUrl: "https://example.test", period: "7d", output: "table" };
const result: SavingsResult = {
  active: [route],
  revision: "v2",
  benchmarks: [{ model: route.model, latencyMs: 125, cost: null, passed: true }],
};

function harness(answer = "yes", changes = {}, status = 200) {
  const calls: Array<{ path: string; options: Record<string, unknown> }> = [];
  let confirmations = 0;
  const deps = {
    request: async (path: string, options: Record<string, unknown>) => {
      calls.push({ path, options });
      return options.method === "POST"
        ? Response.json(result, { status })
        : Response.json({ ...report, ...changes });
    },
    interactive: true,
    prompt: () => ({
      ask: async () => {
        confirmations++;
        return answer;
      },
      askSecret: async () => "sample-key",
      close: () => {},
    }),
  };
  return { deps, calls, confirmations: () => confirmations };
}

test("savings is registered with switch and undo, and JSON keeps stdout clean", async (t) => {
  const cli = new Command().option("--output <format>").option("--base-url <url>");
  registerSavings(cli);
  assert.deepEqual(
    cli.commands[0].commands.map((c) => c.name()),
    ["switch", "undo"]
  );
  assert.equal(isStdoutData(["node", "omniroute", "--output", "json", "savings"]), true);
  let output = "";
  t.mock.method(process.stdout, "write", (chunk: string) => {
    output += chunk;
    return true;
  });
  t.mock.method(globalThis, "fetch", async (url: string) => {
    assert.equal(url, "https://example.test/api/usage/cheaper-inference?range=7d");
    return Response.json(report);
  });
  await cli.parseAsync(
    ["savings", "--period", "7d", "--output", "json", "--base-url", opts.baseUrl],
    { from: "user" }
  );
  assert.deepEqual(JSON.parse(output), report);
});

test("one approval submits only the reviewed quote and key, with no retries or redirects", async () => {
  const h = harness();
  assert.equal(await runSavings("switch", opts, h.deps), 0);
  assert.equal(h.confirmations(), 1);
  assert.equal(h.calls.length, 2);
  assert.equal(h.calls[1].options.retry, false);
  assert.equal(h.calls[1].options.redirect, "error");
  assert.deepEqual(h.calls[1].options.body, {
    action: "switch",
    range: "7d",
    approved: true,
    quoteId: "q",
    apiKey: "sample-key",
  });
});

test("dry runs, refusals, stale or absent quotes, unsafe servers and scripts cannot silently switch", async () => {
  for (const [answer, change, options, tty, expected] of [
    ["no", {}, {}, true, 0],
    ["yes", {}, { dryRun: true }, true, 0],
    ["yes", { quoteId: null }, {}, true, 1],
    ["yes", {}, { baseUrl: "http://example.test" }, true, 2],
    ["yes", {}, {}, false, 2],
  ] as const) {
    const h = harness(answer, change);
    assert.equal(
      await runSavings("switch", { ...opts, ...options }, { ...h.deps, interactive: tty }),
      expected
    );
    assert.ok(h.calls.length <= 1);
  }
  const stale = harness("yes", { connected: true }, 409);
  assert.equal(await runSavings("switch", opts, stale.deps), 1);
  assert.equal(stale.calls.length, 2);
  assert.deepEqual(stale.calls[1].options.body, {
    action: "switch",
    range: "7d",
    approved: true,
    quoteId: "q",
  });
});

test("undo binds to the active route revision even without pricing or a quote", async () => {
  const h = harness("yes", { active: [route], quoteId: null });
  assert.equal(await runSavings("undo", opts, h.deps), 0);
  assert.deepEqual(h.calls[1].options.body, { action: "undo", approved: true, revision: "v1" });
});

test("savings captures stdout only in command position, skipping global options and values", () => {
  const isData = (...args: string[]) => isStdoutData(["node", "omniroute", ...args]);
  assert.equal(isData("chat", "savings"), false);
  assert.equal(isData("--context", "savings", "chat", "hello"), false);
  assert.equal(isData("--api-key", "savings", "status"), false);
  assert.equal(isData("--context", "remote", "--no-color", "--output=json", "savings"), true);
  assert.equal(isData("-q", "--timeout", "1000", "savings", "switch", "--dry-run"), true);
});

test("GET and POST have separate deadlines that remain active during JSON reads", async (t) => {
  const deadlines: AbortController[] = [];
  t.mock.method(AbortSignal, "timeout", () => {
    const controller = new AbortController();
    deadlines.push(controller);
    return controller.signal;
  });
  for (const stalledMethod of ["GET", "POST"]) {
    deadlines.length = 0;
    const h = harness();
    const request = async (path: string, options: Record<string, unknown>) => {
      const response = await h.deps.request(path, options);
      if ((options.method ?? "GET") === stalledMethod) {
        response.json = async () => {
          const deadline = deadlines.at(-1);
          assert.ok(deadline);
          assert.equal(options.signal, deadline.signal);
          deadline.abort(new DOMException("Body stalled", "TimeoutError"));
          throw new DOMException("Interrupted", "AbortError");
        };
      }
      return response;
    };
    assert.equal(await runSavings("switch", opts, { ...h.deps, request }), 124);
    assert.equal(h.calls.length, stalledMethod === "GET" ? 1 : 2);
    assert.equal(deadlines.length, h.calls.length);
    if (stalledMethod === "POST") {
      assert.notEqual(h.calls[0].options.signal, h.calls[1].options.signal);
      assert.equal(h.calls[1].options.retry, false);
    }
  }
});

test("preview prints a pinned trial link only when offered and never prompts or switches", async (t) => {
  let output = "";
  t.mock.method(process.stdout, "write", (chunk: string) => {
    output += chunk;
    return true;
  });
  const h = harness("yes", {
    freeBenchmark: { model: route.model, creditUsd: 1, url: "https://bad.example" },
  });
  assert.equal(await runSavings("preview", opts, h.deps), 0);
  assert.ok(output.includes("https://www.cheaperinference.com/agent/benchmark?model=gpt-test"));
  assert.doesNotMatch(output, /bad\.example/);
  assert.equal(h.confirmations(), 0);
  assert.equal(h.calls.length, 1);
  output = "";
  assert.equal(await runSavings("preview", opts, harness().deps), 0);
  assert.doesNotMatch(output, /agent\/benchmark/);
});
