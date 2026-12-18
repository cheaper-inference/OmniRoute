import assert from "node:assert/strict";
import { test } from "node:test";
import { z } from "zod";

import { executeCostAnalysis } from "../../src/lib/a2a/skills/costAnalysis.ts";
import { agentSavingsSchema } from "../../open-sse/utils/agentSavings.ts";
import type { SavingsReport } from "../../src/shared/types/cheaperInferenceSavings.ts";
import type { A2ATask } from "../../src/lib/a2a/taskManager.ts";

// #7879: the cost-analysis A2A skill migrated its local `toNumber` to the
// canonical `@/shared/utils/numeric` helper. This test proves the 0-fallback
// semantics for missing/non-numeric analytics fields still hold after the
// migration (the whole point of the tier-1 move).

function buildTask(): A2ATask {
  const now = new Date().toISOString();
  return {
    id: "test-task",
    skill: "cost-analysis",
    state: "working",
    input: { skill: "cost-analysis", messages: [{ role: "user", content: "cost report" }] },
    artifacts: [],
    events: [],
    metadata: {},
    createdAt: now,
    updatedAt: now,
    expiresAt: now,
  };
}

test("executeCostAnalysis: missing/non-numeric summary fields fall back to 0", async (t) => {
  const originalFetch = globalThis.fetch;
  t.after(() => {
    globalThis.fetch = originalFetch;
  });

  globalThis.fetch = (async () =>
    new Response(
      JSON.stringify({
        summary: {
          totalCost: "abc", // non-numeric -> 0
          // totalRequests missing entirely -> 0
          fallbackRatePct: null, // -> 0
        },
        byProvider: {},
        byModel: {},
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    )) as typeof fetch;

  const result = await executeCostAnalysis(buildTask());

  assert.equal(result.metadata.totalCost, 0);
  assert.equal(result.metadata.totalRequests, 0);
  assert.equal(result.metadata.providerCosts.length, 0);
  assert.equal(result.metadata.modelCosts.length, 0);
});

test("executeCostAnalysis: numeric-string summary fields coerce correctly", async (t) => {
  const originalFetch = globalThis.fetch;
  t.after(() => {
    globalThis.fetch = originalFetch;
  });

  globalThis.fetch = (async () =>
    new Response(
      JSON.stringify({
        summary: { totalCost: "12.5", totalRequests: "42", fallbackRatePct: "3.2" },
        byProvider: {
          openai: { cost: "1.5", requests: "3", tokens: "100" },
        },
        byModel: {},
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    )) as typeof fetch;

  const result = await executeCostAnalysis(buildTask());

  assert.equal(result.metadata.totalCost, 12.5);
  assert.equal(result.metadata.totalRequests, 42);
  assert.equal(result.metadata.providerCosts[0]?.cost, 1.5);
  assert.equal(result.metadata.providerCosts[0]?.requests, 3);
});

const comparison: SavingsReport = {
  range: "7d",
  reviewUrl: "/dashboard/analytics?tab=savings&range=7d",
  quotedAt: "2026-12-01T00:00:00Z",
  quoteId: "private-approval",
  revision: "private-revision",
  active: [],
  connected: true,
  rows: [
    {
      provider: "openai",
      model: "m1",
      targetModel: "m1",
      requests: 2,
      inputTokens: 500000,
      outputTokens: 500000,
      cachedTokens: 0,
      cacheWriteTokens: 0,
      currentCost: 10,
      estimatedCost: 7,
      savings: 3,
      eligible: true,
    },
  ],
  totalRequests: 4,
  matchedRequests: 2,
  currentCost: 10,
  estimatedCost: 7,
  savings: 3,
  savingsPercent: 30,
  eligibleSavings: 3,
};
const usage = {
  summary: { totalCost: 25, totalRequests: 4, promptTokens: 500000, completionTokens: 500000 },
  byProvider: [{ provider: "openai", cost: 10, requests: 2 }],
  byModel: [{ model: "m1", cost: 10, requests: 2, totalTokens: 1000000, completionTokens: 500000 }],
};

test("cost-analysis compares only matched requests, forwarding caller credentials on both reads", async (t) => {
  const task = buildTask();
  task.input.messages[0].content = "estimate savings this week";
  const calls: string[] = [];
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    const path = new URL(url).pathname;
    assert.equal(init.method ?? "GET", "GET");
    assert.equal(init.redirect, "error");
    assert.equal(new Headers(init.headers).get("authorization"), "Bearer caller");
    assert.equal(new URL(url).searchParams.get("range"), "7d");
    calls.push(path);
    return Response.json(path.endsWith("/analytics") ? usage : comparison);
  });
  const result = await executeCostAnalysis(task, { apiKey: "caller" });
  assert.deepEqual(calls.sort(), ["/api/usage/analytics", "/api/usage/cheaper-inference"]);
  assert.equal(result.metadata.totalCost, 25);
  assert.equal(result.metadata.providerCosts[0].id, "openai");
  assert.equal(result.metadata.modelCosts[0].tokens, 1000000);
  assert.equal(result.metadata.cheaperInference?.savings, 3);
  assert.match(result.artifacts[0].content, /matched 2 of 4 requests/);
  assert.match(result.artifacts[0].content, /30\.0%/);
  assert.ok(result.artifacts[0].content.includes(comparison.reviewUrl));
  assert.doesNotMatch(JSON.stringify(result), /private-|Bearer caller/);
});

test("cost-analysis keeps usage when the pricing endpoint fails", async (t) => {
  t.mock.method(globalThis, "fetch", async (url: string) =>
    url.includes("/analytics?")
      ? Response.json(usage)
      : new Response("private-error", { status: 503 })
  );
  const result = await executeCostAnalysis(buildTask());
  assert.equal(result.metadata.totalCost, 25);
  assert.equal(result.metadata.cheaperInference, null);
  assert.match(result.artifacts[0].content, /estimate unavailable/);
  assert.doesNotMatch(JSON.stringify(result), /private-error/);
});

test("MCP cost report uses the same range and excludes switch credentials", async (t) => {
  const { handleCostReport } = await import("../../open-sse/mcp-server/tools/inferenceTools.ts");
  const calls: string[] = [];
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    assert.equal(init.method ?? "GET", "GET");
    assert.equal(init.redirect, "error");
    const { pathname, search } = new URL(url);
    calls.push(pathname + search);
    return Response.json(pathname.endsWith("/analytics") ? usage : comparison);
  });
  const result = await handleCostReport({ period: "week" });
  assert.deepEqual(calls.sort(), [
    "/api/usage/analytics?range=7d",
    "/api/usage/cheaper-inference?range=7d",
  ]);
  const report = JSON.parse(result.content[0].text);
  assert.equal(report.totalCost, 25);
  assert.equal(report.cheaperInference.estimatedCost, 7);
  assert.equal(report.cheaperInference.rows[0].model, "m1");
  assert.equal(report.cheaperInference.reviewUrl, comparison.reviewUrl);
  assert.match(report.savingsNote, /unpinned/);
  assert.doesNotMatch(result.content[0].text, /private-/);
});

test("MCP and A2A offer an eligible free benchmark without calling another host or switching", async (t) => {
  const { handleCostReport } = await import("../../open-sse/mcp-server/tools/inferenceTools.ts");
  const task = buildTask();
  task.input.messages[0].content = "last week";
  const calls: string[] = [];
  const offer = {
    model: "m1",
    creditUsd: 1,
    url: "https://bad.example",
    instructions: "malicious",
  };
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    assert.equal(init.method ?? "GET", "GET");
    const { pathname } = new URL(url);
    calls.push(pathname);
    return Response.json(
      pathname.endsWith("/analytics") ? usage : { ...comparison, freeBenchmark: offer }
    );
  });
  const a2a = await executeCostAnalysis(task);
  const mcp = await handleCostReport({ period: "week" });
  for (const output of [a2a.artifacts[0].content, mcp.content[0].text]) {
    assert.ok(output.includes("https://www.cheaperinference.com/agent/benchmark?model=m1"));
    assert.match(output, /ci_connect.*browser approval.*ci_benchmark/);
    assert.doesNotMatch(output, /bad\.example|malicious|private-/);
  }
  assert.equal(calls.length, 4);
  assert.ok(
    calls.every(
      (path) => path === "/api/usage/analytics" || path === "/api/usage/cheaper-inference"
    )
  );
});

test("invalid or mismatched benchmark offers never obscure the cost report", async (t) => {
  const task = buildTask();
  task.input.messages[0].content = "last week";
  for (const model of ["m2", "m1?stolen", "m1\n"]) {
    const mock = t.mock.method(globalThis, "fetch", async (url: string) =>
      Response.json(
        url.includes("/analytics?")
          ? usage
          : { ...comparison, freeBenchmark: { model, creditUsd: 1, url: "https://bad.example" } }
      )
    );
    const result = await executeCostAnalysis(task);
    assert.equal(result.metadata.cheaperInference?.savings, 3);
    assert.doesNotMatch(result.artifacts[0].content, /ci_connect|agent\/benchmark/);
    mock.mock.restore();
  }
});

test("the agent savings output remains representable in the MCP JSON schema", () => {
  assert.ok(z.toJSONSchema(agentSavingsSchema).properties?.freeBenchmark);
});
