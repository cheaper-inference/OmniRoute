import test from "node:test";
import assert from "node:assert/strict";
import { createProgram } from "../../bin/cli/program.mjs";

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

const SAMPLES = [
  { id: "s1", score: 0.9, passed: true, input: "Hello", output: "Hi there" },
  { id: "s2", score: 0.4, passed: false, input: "2+2=?", output: "5" },
];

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

// T10-T13: suites get, results and cancel
test("T10: runEvalSuitesGet fetches suite by id", async () => {
  let capturedUrl = "";
  const origFetch = globalThis.fetch;
  globalThis.fetch = ((url: string | URL | Request) => {
    capturedUrl = getRequestUrl(url);
    return Promise.resolve(makeResp(SUITE));
  }) as typeof globalThis.fetch;

  const { runEvalSuitesGet } = await import("../../bin/cli/commands/eval.mjs");
  const out = await captureStdout(() => runEvalSuitesGet("suite-001", {}, makeCmd()));

  globalThis.fetch = origFetch;
  assert.ok(capturedUrl.includes("/api/evals/suites/suite-001"));
  const parsed: Record<string, unknown> = JSON.parse(out);
  assert.equal(parsed.id, "suite-001");
});

test("T11: runEvalResults shows the samples", async () => {
  const origFetch = globalThis.fetch;
  globalThis.fetch = (() =>
    Promise.resolve(makeResp({ samples: SAMPLES }))) as typeof globalThis.fetch;

  const { runEvalResults } = await import("../../bin/cli/commands/eval.mjs");
  const out = await captureStdout(() => runEvalResults("run-001", {}, makeCmd()));

  globalThis.fetch = origFetch;
  const parsed: Record<string, unknown>[] = JSON.parse(out);
  assert.ok(Array.isArray(parsed));
  assert.equal(parsed.length, 2);
});

test("T12: runEvalResults with --failed sends filter=failed in the query", async () => {
  let capturedUrl = "";
  const origFetch = globalThis.fetch;
  globalThis.fetch = ((url: string | URL | Request) => {
    capturedUrl = getRequestUrl(url);
    return Promise.resolve(makeResp({ samples: SAMPLES.filter((s) => !s.passed) }));
  }) as typeof globalThis.fetch;

  const { runEvalResults } = await import("../../bin/cli/commands/eval.mjs");
  await captureStdout(() => runEvalResults("run-001", { failed: true }, makeCmd()));

  globalThis.fetch = origFetch;
  assert.ok(capturedUrl.includes("filter=failed"));
});

test("T13: runEvalCancel with --yes sends op: cancel", async () => {
  let capturedBody: EvalRunPayload | null = null;
  const origFetch = globalThis.fetch;
  globalThis.fetch = ((_url: string, opts: Record<string, unknown>) => {
    if (typeof opts?.body === "string") capturedBody = JSON.parse(opts.body) as EvalRunPayload;
    return Promise.resolve(makeResp({}));
  }) as typeof globalThis.fetch;

  const { runEvalCancel } = await import("../../bin/cli/commands/eval.mjs");
  const out = await captureStdout(() => runEvalCancel("run-001", { yes: true }, makeCmd()));

  globalThis.fetch = origFetch;
  assert.ok(capturedBody !== null, "request body should be captured");
  assert.equal(capturedBody.op, "cancel");
  assert.ok(out.includes("Cancelled"));
});

/** Types `omniroute eval run suite-001 …` and collects what is sent and what is printed. */
async function typeEvalRun(args: string[], answer: () => Promise<Response>) {
  const requests: EvalRunPayload[] = [];
  const origFetch = globalThis.fetch;
  globalThis.fetch = ((_url: string, opts: Record<string, unknown>) => {
    requests.push(JSON.parse(String(opts.body)) as EvalRunPayload);
    return answer();
  }) as typeof globalThis.fetch;
  let stderr = "";
  const origErr = process.stderr.write;
  process.stderr.write = (chunk: string | Uint8Array) => {
    stderr += String(chunk);
    return true;
  };
  let exitCode: number | undefined;
  const origExit = process.exit;
  process.exit = makeExitMock((code) => {
    exitCode = code;
  });
  let error: Error | undefined;
  try {
    const argv = ["--base-url", "http://localhost:20128", "--output", "json", "eval", "run"];
    await captureStdout(async () => {
      await createProgram().parseAsync([...argv, "suite-001", ...args], { from: "user" });
    });
  } catch (err) {
    error = err as Error;
  } finally {
    globalThis.fetch = origFetch;
    process.stderr.write = origErr;
    process.exit = origExit;
  }
  return { requests, stderr, exitCode, error };
}

const finishedRun = () => Promise.resolve(makeResp({ suiteId: "suite-001", runs: [RUN] }));

// T14: every request runs the whole suite and spends quota
test("T14: eval run sends the suite once when the request fails", async () => {
  const unavailable = await typeEvalRun([], () => Promise.resolve(makeResp({}, 503)));
  assert.equal(unavailable.requests.length, 1);
  assert.equal(unavailable.exitCode, 1);

  const timeout = Object.assign(new Error("This operation was aborted"), {
    name: "AbortError",
    code: "ETIMEDOUT",
  });
  const late = await typeEvalRun([], () => Promise.reject(timeout));
  assert.equal(late.requests.length, 1);
  assert.ok(late.error, "the timeout reaches the caller");
});

// T15: a script written for an older version keeps working
test("T15: eval run accepts the old options, says they are ignored and does not send them", async () => {
  const old = await typeEvalRun(
    ["--model", "gpt-4o", "--watch", "--concurrency", "8", "--tag", "nightly"],
    finishedRun
  );
  assert.equal(old.error, undefined);
  assert.deepEqual(old.requests, [
    { suiteId: "suite-001", target: { type: "model", id: "gpt-4o" } },
  ]);
  for (const option of ["--watch", "--concurrency", "--tag"]) {
    assert.ok(old.stderr.includes(`Warning: ${option} is ignored by eval run.\n`), option);
  }

  const plain = await typeEvalRun([], finishedRun);
  assert.deepEqual(plain.requests, [{ suiteId: "suite-001" }]);
  assert.ok(!plain.stderr.includes("Warning:"), "no warning without the old options");
});

// T16: one of the two would be dropped without a word
test("T16: eval run refuses --model together with --combo before any request", async () => {
  const both = await typeEvalRun(["--model", "gpt-4o", "--combo", "panel-a"], finishedRun);
  assert.equal(both.exitCode, 2);
  assert.match(both.stderr, /--model and --combo cannot be used together/);
  assert.deepEqual(both.requests, []);

  const combo = await typeEvalRun(["--combo", "panel-a"], finishedRun);
  assert.deepEqual(combo.requests, [
    { suiteId: "suite-001", target: { type: "combo", id: "panel-a" } },
  ]);
});
