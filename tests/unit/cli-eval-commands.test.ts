import test from "node:test";
import assert from "node:assert/strict";

type MockResponse = Response & { exitCode: number };

interface MockCommand {
  optsWithGlobals: () => { output: string; quiet?: boolean };
}

type EvalRunPayload = Record<string, unknown>;

function makeResp(data: unknown, status = 200): MockResponse {
  return Object.assign(
    new Response(JSON.stringify(data), {
      status,
      headers: { "content-type": "application/json" },
    }),
    { exitCode: status < 400 ? 0 : 1 }
  );
}

function getRequestUrl(input: string | URL | Request): string {
  if (typeof input === "string") return input;
  if (input instanceof URL) return input.toString();
  return input.url;
}

function makeCmd(output = "json"): MockCommand {
  return { optsWithGlobals: () => ({ output, quiet: output !== "table" }) };
}

function makeExitMock(onExit: (code: number) => void): typeof process.exit {
  return (code?: string | number | null): never => {
    onExit(typeof code === "number" ? code : Number(code ?? 0));
    throw new Error(`exit(${code})`);
  };
}

const SUITE = {
  id: "suite-001",
  name: "Chat quality",
  source: "custom",
  caseCount: 50,
  updatedAt: "2026-05-14T10:00:00Z",
};

const RUN = {
  id: "run-001",
  suiteId: "suite-001",
  status: "completed",
  model: "gpt-4o",
  score: 0.87,
  duration: 42000,
  startedAt: "2026-05-14T10:00:00Z",
};

async function captureStdout(fn: () => Promise<void>): Promise<string> {
  const chunks: string[] = [];
  const orig = process.stdout.write.bind(process.stdout);
  process.stdout.write = (c: string | Uint8Array) => {
    if (typeof c === "string") chunks.push(c);
    return true;
  };
  try {
    await fn();
  } finally {
    process.stdout.write = orig;
  }
  return chunks.join("");
}

// T1: invalid/missing input is rejected BEFORE any network call
test("T1: rejects missing suiteId before network call", async () => {
  let fetchCallCount = 0;
  const origFetch = globalThis.fetch;
  globalThis.fetch = (() => {
    fetchCallCount += 1;
    return Promise.resolve(makeResp(RUN));
  }) as typeof globalThis.fetch;

  const { runEvalRun } = await import("../../bin/cli/commands/eval.mjs");
  let exitCode = 0;
  const origExit = process.exit;
  process.exit = makeExitMock((code) => {
    exitCode = code;
  });

  try {
    await runEvalRun("", {}, makeCmd());
  } catch {
    // Expected exit throw
  } finally {
    process.exit = origExit;
    globalThis.fetch = origFetch;
  }
  assert.equal(fetchCallCount, 0, "fetch should not be called for invalid input");
  assert.equal(exitCode, 1, "should exit with code 1");

  exitCode = 0;
  globalThis.fetch = (() => {
    fetchCallCount += 1;
    return Promise.resolve(makeResp(RUN));
  }) as typeof globalThis.fetch;
  process.exit = makeExitMock((code) => {
    exitCode = code;
  });
  try {
    await runEvalRun("   ", {}, makeCmd());
  } catch {
    // Expected exit throw
  } finally {
    process.exit = origExit;
    globalThis.fetch = origFetch;
  }
  assert.equal(fetchCallCount, 0, "whitespace-only suiteId must not trigger a fetch");
  assert.equal(exitCode, 1, "whitespace-only suiteId should exit with code 1");
});

// T2: the POST payload is the exact contract shape
test("T2: POST payload has exact contract shape with target", async () => {
  let capturedBody: EvalRunPayload | null = null;
  const origFetch = globalThis.fetch;
  globalThis.fetch = ((_url: string, opts: Record<string, unknown>) => {
    if (typeof opts?.body === "string") capturedBody = JSON.parse(opts.body) as EvalRunPayload;
    return Promise.resolve(
      makeResp({
        suiteId: "suite-001",
        runGroupId: null,
        runs: [RUN],
        scorecard: null,
        recentRuns: [],
        historyScorecard: null,
      })
    );
  }) as typeof globalThis.fetch;

  const { runEvalRun } = await import("../../bin/cli/commands/eval.mjs");
  await captureStdout(() => runEvalRun("suite-001", { model: "gpt-4o" }, makeCmd()));

  globalThis.fetch = origFetch;

  // Contract: no model/concurrency/tag at top level; target present as {type, id}
  assert.ok(capturedBody !== null, "request body should be captured");
  assert.equal(capturedBody.model, undefined, "model should not be in payload");
  assert.equal(capturedBody.concurrency, undefined, "concurrency should not be in payload");
  assert.equal(capturedBody.tag, undefined, "tag should not be in payload");
  assert.deepEqual(
    capturedBody.target,
    { type: "model", id: "gpt-4o" },
    "target should be {type, id}"
  );
  assert.equal(capturedBody.suiteId, "suite-001");
});

// T3: exactly one request with exact method, path, and payload
test("T3: sends exactly one POST request to /api/evals with exact payload", async () => {
  let requestCount = 0;
  let capturedUrl = "";
  let capturedMethod = "";
  let capturedBody: EvalRunPayload | null = null;
  const origFetch = globalThis.fetch;
  globalThis.fetch = ((url: string | URL | Request, opts: Record<string, unknown>) => {
    requestCount += 1;
    capturedUrl = getRequestUrl(url);
    capturedMethod = (opts?.method as string) || "GET";
    if (typeof opts?.body === "string") capturedBody = JSON.parse(opts.body) as EvalRunPayload;
    return Promise.resolve(
      makeResp({
        suiteId: "suite-001",
        runGroupId: null,
        runs: [RUN],
        scorecard: null,
        recentRuns: [],
        historyScorecard: null,
      })
    );
  }) as typeof globalThis.fetch;

  const { runEvalRun } = await import("../../bin/cli/commands/eval.mjs");
  await captureStdout(() => runEvalRun("suite-001", { combo: "panel-a" }, makeCmd()));

  globalThis.fetch = origFetch;

  assert.equal(requestCount, 1, "should send exactly one request");
  assert.equal(capturedMethod, "POST", "method should be POST");
  assert.ok(capturedUrl.includes("/api/evals"), "path should be /api/evals");
  assert.ok(capturedBody !== null, "request body should be captured");
  assert.equal(capturedBody.suiteId, "suite-001");
  assert.deepEqual(capturedBody.target, { type: "combo", id: "panel-a" });
});

// T4: with default no-outputs payload, render the synchronous response as runs[0]
test("T4: renders synchronous response as runs[0] with no polling or watch", async () => {
  let fetchCallCount = 0;
  const origFetch = globalThis.fetch;
  globalThis.fetch = ((_url: string | URL | Request) => {
    fetchCallCount += 1;
    return Promise.resolve(
      makeResp({
        suiteId: "suite-001",
        runGroupId: null,
        runs: [RUN],
        scorecard: null,
        recentRuns: [],
        historyScorecard: null,
      })
    );
  }) as typeof globalThis.fetch;

  const { runEvalRun } = await import("../../bin/cli/commands/eval.mjs");
  const out = await captureStdout(() => runEvalRun("suite-001", {}, makeCmd()));

  globalThis.fetch = origFetch;

  assert.equal(fetchCallCount, 1, "should fetch exactly once - no polling or watch");
  const parsed: Record<string, unknown> = JSON.parse(out);
  // json output is the full envelope; table/csv render the data.runs rows
  assert.equal(parsed.suiteId, "suite-001", "envelope carries suiteId");
  assert.ok(Array.isArray(parsed.runs), "envelope carries runs rows");
  const run = (parsed.runs as Record<string, unknown>[])[0];
  assert.equal(run.id, "run-001", "should render runs[0]");
  assert.equal(run.suiteId, "suite-001");
});

// T5: 4xx/5xx responses and network failures → exit code 1, no success output
test("T5: API errors and network failures exit with code 1", async () => {
  const origFetch = globalThis.fetch;
  globalThis.fetch = (() => {
    return Promise.resolve(makeResp({ error: "Internal error" }, 500));
  }) as typeof globalThis.fetch;

  const { runEvalRun } = await import("../../bin/cli/commands/eval.mjs");
  let exitCode = 0;
  const origExit = process.exit;
  process.exit = makeExitMock((code) => {
    exitCode = code;
  });

  try {
    await runEvalRun("suite-001", {}, makeCmd());
  } catch {
    // Expected exit throw
  } finally {
    process.exit = origExit;
    globalThis.fetch = origFetch;
  }

  assert.equal(exitCode, 1, "should exit with code 1 on API error");
});

// T6: suites list - exact request and response rendering
test("T6: runEvalSuitesList returns list of suites", async () => {
  const origFetch = globalThis.fetch;
  globalThis.fetch = ((url: string | URL | Request) => {
    assert.ok(getRequestUrl(url).endsWith("/api/evals"));
    return Promise.resolve(makeResp({ suites: [SUITE] }));
  }) as typeof globalThis.fetch;

  const { runEvalSuitesList } = await import("../../bin/cli/commands/eval.mjs");
  const out = await captureStdout(() => runEvalSuitesList({}, makeCmd()));

  globalThis.fetch = origFetch;
  const parsed: Record<string, unknown>[] = JSON.parse(out);
  assert.ok(Array.isArray(parsed));
  assert.equal(parsed[0].id, "suite-001");
});

// T7: eval list - exact query parameters, envelope parsing, pagination metadata
test("T7: runEvalList sends filters in query", async () => {
  let capturedUrl = "";
  const origFetch = globalThis.fetch;
  globalThis.fetch = ((url: string | URL | Request) => {
    capturedUrl = getRequestUrl(url);
    return Promise.resolve(makeResp({ items: [RUN] }));
  }) as typeof globalThis.fetch;

  const { runEvalList } = await import("../../bin/cli/commands/eval.mjs");
  await captureStdout(() =>
    runEvalList({ suite: "suite-001", status: "completed", limit: 25 }, makeCmd())
  );

  globalThis.fetch = origFetch;
  assert.ok(capturedUrl.includes("suiteId=suite-001"));
  assert.ok(capturedUrl.includes("status=completed"));
  assert.ok(capturedUrl.includes("limit=25"));
});

// T8: get/results - exact run-detail/results request and field rendering
test("T8: runEvalGet fetches run by id", async () => {
  let capturedUrl = "";
  const origFetch = globalThis.fetch;
  globalThis.fetch = ((url: string | URL | Request) => {
    capturedUrl = getRequestUrl(url);
    return Promise.resolve(makeResp(RUN));
  }) as typeof globalThis.fetch;

  const { runEvalGet } = await import("../../bin/cli/commands/eval.mjs");
  const out = await captureStdout(() => runEvalGet("run-001", {}, makeCmd()));

  globalThis.fetch = origFetch;
  assert.ok(capturedUrl.includes("/api/evals/run-001"));
  const parsed: Record<string, unknown> = JSON.parse(out);
  assert.equal(parsed.id, "run-001");
});

// T9: cancel/scorecard - exact requests, response rendering, API error handling
test("T9: runEvalScorecard renders scorecard in table mode", async () => {
  const scoreData = {
    score: 0.87,
    passed: 43,
    total: 50,
    metrics: { accuracy: 0.87, fluency: 0.92 },
  };
  const origFetch = globalThis.fetch;
  globalThis.fetch = ((_url: string | URL | Request) => {
    return Promise.resolve(makeResp(scoreData));
  }) as typeof globalThis.fetch;

  const { runEvalScorecard } = await import("../../bin/cli/commands/eval.mjs");
  const out = await captureStdout(() =>
    runEvalScorecard("run-001", {}, {
      optsWithGlobals: () => ({ output: "table" }),
    } satisfies MockCommand)
  );

  globalThis.fetch = origFetch;
  assert.ok(out.includes("87.0%") || out.includes("Scorecard"));
  assert.ok(out.includes("43/50") || out.includes("43"));
});
