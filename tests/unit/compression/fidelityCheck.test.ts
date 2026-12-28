import test from "node:test";
import assert from "node:assert/strict";
import { judgeFidelityBatch } from "../../../open-sse/services/compression/eval/fidelityCheck.ts";
import type { ModelClient, ChatTurn } from "../../../open-sse/services/compression/eval/types.ts";
function fakeClient(verdictLine: string, usdPerCall: number): ModelClient {
  return {
    async complete(_m: string, _msgs: ChatTurn[]) {
      return { text: `reasoning...\nVERDICT: ${verdictLine}`, usdCost: usdPerCall };
    },
  };
}
test("returns one verdict per item under the cap", async () => {
  const client = fakeClient("SAME", 0.01);
  const items = [
    { id: "rtk", original: "hello world foo", compressed: "hello world" },
    { id: "caveman", original: "hello world foo", compressed: "hello" },
  ];
  const out = await judgeFidelityBatch(client, "judge-model", items, 1.0);
  assert.equal(out.results.length, 2);
  assert.equal(out.results[0].verdict, "same");
  assert.equal(out.capped, false);
  assert.ok(out.totalUsd > 0);
});
test("stops at the USD cap and marks the rest skippedCapped", async () => {
  const client = fakeClient("MATERIALLY_DIFFERS", 0.04);
  const items = [
    { id: "a", original: "x", compressed: "y" },
    { id: "b", original: "x", compressed: "y" },
    { id: "c", original: "x", compressed: "y" },
    { id: "d", original: "x", compressed: "y" },
  ];
  const out = await judgeFidelityBatch(client, "judge-model", items, 0.1); // 0.04*3=0.12>0.10
  assert.equal(out.capped, true);
  assert.equal(out.results.filter((r) => !r.skippedCapped).length, 3);
  assert.equal(out.results.filter((r) => r.skippedCapped).length, 1);
  assert.equal(out.results[0].verdict, "materially-differs");
});
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
test("verify route enforces auth before reading the body and sanitizes errors", () => {
  const here = dirname(fileURLToPath(import.meta.url));
  const src = readFileSync(
    join(here, "../../../src/app/api/compression/compare/verify/route.ts"),
    "utf8"
  );
  const authIdx = src.indexOf("requireManagementAuth(req)");
  const bodyIdx = src.indexOf("req.json()");
  assert.ok(authIdx > -1 && bodyIdx > -1 && authIdx < bodyIdx, "auth gate must precede body read");
  assert.match(src, /sanitizeErrorMessage/);
  assert.match(src, /judgeFidelityBatch/);
});
test("verify route uses the priced judge client so the USD cap is not inert", () => {
  const here = dirname(fileURLToPath(import.meta.url));
  const src = readFileSync(
    join(here, "../../../src/app/api/compression/compare/verify/route.ts"),
    "utf8"
  );
  // must build the cost-aware client (computes usdCost via pricing lookup)
  assert.match(src, /createPricedJudgeClient/);
  // must NOT use the bare cost-blind createExecutorModelClient (that reintroduces the inert cap)
  assert.ok(
    !/createExecutorModelClient\s*\(/.test(src),
    "route must not use the cost-blind createExecutorModelClient"
  );
});
test("a failed judge call leaves the next item eligible and incurs no reported cost", async () => {
  let calls = 0;
  const client: ModelClient = {
    async complete() {
      if (++calls === 1) throw new Error("unavailable");
      return { text: "VERDICT: SAME", usdCost: 0.02 };
    },
  };
  const items = [
    { id: "failed", original: "alpha", compressed: "a" },
    { id: "next", original: "beta", compressed: "b" },
  ];
  const result = await judgeFidelityBatch(client, "judge", items, 1);
  assert.deepEqual(result, {
    results: [
      { id: "failed", verdict: "unparseable", usdCost: 0, skippedCapped: false },
      { id: "next", verdict: "same", usdCost: 0.02, skippedCapped: false },
    ],
    totalUsd: 0.02,
    capped: false,
  });
});

test("a verdict without pricing counts as judged with zero reported cost", async () => {
  const client: ModelClient = {
    async complete() {
      return { text: "VERDICT: MATERIALLY_DIFFERS" };
    },
  };
  const result = await judgeFidelityBatch(
    client,
    "judge",
    [{ id: "unpriced", original: "one two", compressed: "one" }],
    1
  );
  assert.deepEqual(result, {
    results: [{ id: "unpriced", verdict: "materially-differs", usdCost: 0, skippedCapped: false }],
    totalUsd: 0,
    capped: false,
  });
});
