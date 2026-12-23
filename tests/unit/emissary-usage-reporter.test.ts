import assert from "node:assert/strict";
import { AsyncLocalStorage } from "node:async_hooks";
import { after, afterEach, test, type TestContext } from "node:test";

import type { EmissaryTransport } from "../../open-sse/services/emissary/client.ts";
import type {
  AttemptUsage,
  EmissaryDecision,
  EmissaryOutcome,
  EmissaryScope,
} from "../../open-sse/services/emissary/scope.ts";

// The logger reads its level once, when it is first loaded.
process.env.APP_LOG_LEVEL = "debug";
const { currentEmissaryAttempt, currentEmissaryScope, runInEmissaryAttempt, runWithEmissaryScope } =
  await import("../../open-sse/services/emissary/scope.ts");
const { setEmissaryReportTransportForTests, toReportedUsage } =
  await import("../../open-sse/services/emissary/usageReporter.ts");
const { carryEstimatedUsageMarker, extractUsage, sanitizeProviderUsageForRequest } =
  await import("../../open-sse/utils/usageTracking.ts");
const { extractUsageFromResponse } = await import("../../open-sse/handlers/usageExtractor.ts");
const { finalizeStreamingUsage } = await import("../../open-sse/utils/finalizeStreamingUsage.ts");
const { createNativeClaudeUsageTracker } =
  await import("../../open-sse/utils/nativeClaudeUsage.ts");
const { emissaryHost } = await import("../../src/lib/emissary/host.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

const unhandled: unknown[] = [];
const onUnhandled = (reason: unknown) => unhandled.push(reason);
process.on("unhandledRejection", onUnhandled);

afterEach(() => setEmissaryReportTransportForTests(null));
after(() => {
  process.off("unhandledRejection", onUnhandled);
  resetDbInstance();
});

const shape = (i: number, o: number, r = 0, w = 0) => ({
  input_tokens: i,
  output_tokens: o,
  cache_read_input_tokens: r,
  cache_creation_input_tokens: w,
});
const evidence = (input: string, output: string) => ({
  input: { source: input },
  output: { source: output },
  cacheRead: { source: "unknown" },
  cacheCreation: { source: "unknown" },
});

// ─── Conversion ─────────────────────────────────────────────────────────

for (const [name, usage, expected] of [
  [
    "anthropic, normalized (prompt includes both caches)",
    {
      prompt_tokens: 1000,
      completion_tokens: 50,
      cache_read_input_tokens: 700,
      cache_creation_input_tokens: 200,
    },
    shape(100, 50, 700, 200),
  ],
  [
    "anthropic, raw (disjoint)",
    {
      input_tokens: 100,
      output_tokens: 50,
      cache_read_input_tokens: 700,
      cache_creation_input_tokens: 200,
    },
    shape(100, 50, 700, 200),
  ],
  [
    "openai chat",
    {
      prompt_tokens: 1000,
      completion_tokens: 80,
      prompt_tokens_details: { cached_tokens: 600 },
      completion_tokens_details: { reasoning_tokens: 30 },
    },
    shape(400, 80, 600),
  ],
  [
    "openai responses",
    { input_tokens: 1000, output_tokens: 80, input_tokens_details: { cached_tokens: 600 } },
    shape(400, 80, 600),
  ],
  [
    "gemini",
    {
      promptTokenCount: 100,
      candidatesTokenCount: 10,
      prompt_tokens: 100,
      completion_tokens: 10,
      cached_tokens: 40,
    },
    shape(60, 10, 40),
  ],
  [
    "cache write kept outside the prompt",
    {
      prompt_tokens: 800,
      completion_tokens: 5,
      prompt_tokens_details: {
        cached_tokens: 700,
        cache_creation_tokens: 200,
        cache_creation_in_prompt: false,
      },
    },
    shape(100, 5, 700, 200),
  ],
  [
    "fully cached",
    {
      prompt_tokens: 700,
      completion_tokens: 5,
      prompt_tokens_details: { cached_tokens: 700 },
    },
    shape(0, 5, 700),
  ],
  [
    "both prompt_tokens and input_tokens are the same total, not two",
    {
      prompt_tokens: 1000,
      input_tokens: 1000,
      completion_tokens: 5,
      output_tokens: 5,
      cache_read_input_tokens: 700,
      cached_tokens: 700,
    },
    shape(300, 5, 700),
  ],
  [
    "more cached than prompted",
    { prompt_tokens: 5, completion_tokens: 1, cached_tokens: 9 },
    shape(0, 1, 9),
  ],
  ["a real zero output", { prompt_tokens: 10, completion_tokens: 0 }, shape(10, 0)],
  ["fractions", { prompt_tokens: 10.4, completion_tokens: 2.6 }, shape(10, 3)],
  ["empty", {}, null],
  ["null", null, null],
  ["not an object", "10", null],
  ["zeros", { prompt_tokens: 0, completion_tokens: 0 }, null],
  ["estimated", { prompt_tokens: 10, completion_tokens: 5, estimated: true }, null],
  [
    "only the input estimated",
    { prompt_tokens: 10, completion_tokens: 5, usage_evidence: evidence("estimated", "reported") },
    null,
  ],
  [
    "only the output estimated",
    { prompt_tokens: 10, completion_tokens: 5, usage_evidence: evidence("reported", "estimated") },
    null,
  ],
  [
    "reported on both sides",
    { prompt_tokens: 10, completion_tokens: 5, usage_evidence: evidence("reported", "reported") },
    shape(10, 5),
  ],
  [
    "output only (Review Focus 4)",
    { prompt_tokens: 0, completion_tokens: 12, total_tokens: 12 },
    null,
  ],
  ["input only", { prompt_tokens: 12 }, null],
  ["negative input", { prompt_tokens: -10, completion_tokens: 5 }, null],
  [
    "negative input beside another field",
    { prompt_tokens: -1, input_tokens: 9, output_tokens: 5 },
    null,
  ],
  ["NaN input", { prompt_tokens: Number.NaN, completion_tokens: 5 }, null],
  ["infinite input", { prompt_tokens: Number.POSITIVE_INFINITY, completion_tokens: 5 }, null],
  ["text input", { prompt_tokens: "10", completion_tokens: 5 }, null],
  ["negative output", { prompt_tokens: 10, completion_tokens: -5 }, null],
  [
    "bad cache counts are absent, and don't change the input",
    {
      prompt_tokens: 100,
      completion_tokens: 5,
      cache_read_input_tokens: -40,
      cache_creation_input_tokens: -20,
    },
    shape(100, 5),
  ],
  [
    "bad cache counts are absent, raw anthropic",
    {
      input_tokens: 100,
      output_tokens: 5,
      cache_read_input_tokens: Number.NaN,
      cache_creation_input_tokens: -20,
    },
    shape(100, 5),
  ],
  [
    "bad nested cache counts are absent",
    {
      prompt_tokens: 100,
      completion_tokens: 5,
      prompt_tokens_details: { cached_tokens: "many", cache_creation_tokens: -20 },
    },
    shape(100, 5),
  ],
] as const) {
  test(`usage: ${name}`, () =>
    assert.deepEqual(toReportedUsage(usage, "anthropic", emissaryHost), expected));
}

test("a provider on the no-counts list never converts", () =>
  assert.equal(
    toReportedUsage({ prompt_tokens: 9, completion_tokens: 9 }, "kiro", emissaryHost),
    null
  ));

test("never sends prompt_tokens", () =>
  assert.equal(
    "prompt_tokens" in
      toReportedUsage({ prompt_tokens: 5, completion_tokens: 1 }, "openai", emissaryHost)!,
    false
  ));

test("estimates made by OmniRoute's own helpers are recognized", () => {
  const marked = carryEstimatedUsageMarker(
    { estimated: true, prompt_tokens: 10, completion_tokens: 5 },
    { prompt_tokens: 10, completion_tokens: 5 }
  );
  // An implausible provider count is replaced by an estimate of the request.
  const repaired = sanitizeProviderUsageForRequest(
    { prompt_tokens: 900_000, completion_tokens: 5 },
    { messages: [{ role: "user", content: "hi" }] },
    "openai"
  );
  for (const usage of [marked, repaired]) {
    assert.equal(toReportedUsage(usage, "openai", emissaryHost), null);
  }
});

/** What a stream hands over: the extracted usage, finalized without any observed content. */
const streamed = (chunk: Parameters<typeof extractUsage>[0]) =>
  finalizeStreamingUsage(extractUsage(chunk), {}, 0);

function claudeStream(...events: unknown[]) {
  const tracker = createNativeClaudeUsageTracker({});
  for (const event of events) tracker.observe(event);
  return tracker.getUsage(0);
}

const message = (usage: Record<string, unknown>) => ({ type: "message", usage });
const messageStart = (usage: Record<string, unknown>) => ({
  type: "message_start",
  message: { usage },
});
const claudeUsage = {
  input_tokens: 100,
  output_tokens: 5,
  cache_read_input_tokens: 700,
  cache_creation_input_tokens: 200,
};
const chatUsage = {
  prompt_tokens: 1000,
  completion_tokens: 80,
  prompt_tokens_details: { cached_tokens: 600 },
};
const responsesUsage = {
  input_tokens: 1000,
  output_tokens: 80,
  input_tokens_details: { cached_tokens: 600 },
};
const geminiUsage = {
  promptTokenCount: 100,
  candidatesTokenCount: 10,
  cachedContentTokenCount: 40,
};
const thoughtsOnly = { promptTokenCount: 10, thoughtsTokenCount: 50 };

// The extractors write 0 for a count the provider left out.
for (const [name, usage, expected] of [
  [
    "openai without completion_tokens",
    extractUsageFromResponse({ usage: { prompt_tokens: 10 } }, "openai"),
    null,
  ],
  [
    "openai with null completion_tokens",
    extractUsageFromResponse({ usage: { prompt_tokens: 10, completion_tokens: null } }, "openai"),
    null,
  ],
  [
    "anthropic without output_tokens",
    extractUsageFromResponse(message({ input_tokens: 10 }), "anthropic"),
    null,
  ],
  [
    "anthropic without input_tokens",
    extractUsageFromResponse(
      message({ output_tokens: 5, cache_read_input_tokens: 700 }),
      "anthropic"
    ),
    null,
  ],
  ["openai stream without output", streamed({ usage: { prompt_tokens: 10 } }), null],
  ["gemini stream without output", streamed({ usageMetadata: { promptTokenCount: 10 } }), null],
  ["claude stream without output", streamed(messageStart({ input_tokens: 10 })), null],
  [
    "native claude stream without output",
    claudeStream(messageStart({ input_tokens: 10, output_tokens: 1 })),
    null,
  ],
  [
    "gemini with only thought tokens",
    extractUsageFromResponse({ usageMetadata: thoughtsOnly }, "gemini"),
    shape(10, 50),
  ],
  [
    "gemini stream with only thought tokens",
    streamed({ usageMetadata: thoughtsOnly }),
    shape(10, 50),
  ],
  ["openai", extractUsageFromResponse({ usage: chatUsage }, "openai"), shape(400, 80, 600)],
  ["openai stream", streamed({ usage: chatUsage }), shape(400, 80, 600)],
  [
    "openai with a real zero output",
    extractUsageFromResponse({ usage: { prompt_tokens: 10, completion_tokens: 0 } }, "openai"),
    shape(10, 0),
  ],
  ["responses", extractUsageFromResponse({ usage: responsesUsage }, "openai"), shape(400, 80, 600)],
  [
    "responses stream",
    streamed({ type: "response.completed", response: { usage: responsesUsage } }),
    shape(400, 80, 600),
  ],
  ["gemini", extractUsageFromResponse({ usageMetadata: geminiUsage }, "gemini"), shape(60, 10, 40)],
  ["gemini stream", streamed({ usageMetadata: geminiUsage }), shape(60, 10, 40)],
  [
    "anthropic",
    extractUsageFromResponse(message(claudeUsage), "anthropic"),
    shape(100, 5, 700, 200),
  ],
  [
    "native claude stream",
    claudeStream(messageStart({ ...claudeUsage, output_tokens: 1 }), {
      type: "message_delta",
      usage: { output_tokens: 5 },
    }),
    shape(100, 5, 700, 200),
  ],
] as const) {
  test(`extracted usage: ${name}`, () =>
    assert.deepEqual(toReportedUsage(usage, "openai", emissaryHost), expected));
}

test("converting doesn't change the recorded usage", () => {
  const usage = { prompt_tokens: 100, completion_tokens: 5, cache_read_input_tokens: -40 };
  toReportedUsage(usage, "anthropic", emissaryHost);
  assert.deepEqual(usage, {
    prompt_tokens: 100,
    completion_tokens: 5,
    cache_read_input_tokens: -40,
  });
});

// ─── Scope ──────────────────────────────────────────────────────────────

const HAIKU = "anthropic/claude-haiku-5-5";
const good: AttemptUsage = {
  usage: { prompt_tokens: 10, completion_tokens: 2 },
  status: 200,
  provider: "anthropic",
};
const usageUrl = (id: string) => `https://emissary.test/v1/route/${id}/usage`;

const decision = (over: Partial<EmissaryDecision> = {}): EmissaryDecision => ({
  decisionId: "rd_1",
  reason: "routed",
  comboName: "c",
  endpoint: { baseUrl: "https://emissary.test", apiKey: "secret-key" },
  reportable: true,
  candidates: [{ label: "claude-haiku-5.5", confidence: null, effort: "low" }],
  labelByModel: new Map([[HAIKU, "claude-haiku-5.5"]]),
  effortByModel: new Map([[HAIKU, "low"]]),
  ...over,
});

type Call = { url: string; key: string; body: Record<string, unknown>; timeoutMs: number };

/** Records each report; the answers are used in order, then the last one repeats. */
function captureReports(...answers: (number | Error)[]): Call[] {
  const calls: Call[] = [];
  const transport: EmissaryTransport = async (url, init) => {
    calls.push({
      url,
      key: init.headers.Authorization,
      body: JSON.parse(init.body ?? ""),
      timeoutMs: init.timeoutMs,
    });
    const answer = answers[Math.min(calls.length, answers.length) - 1] ?? 202;
    if (answer instanceof Error) throw answer;
    return new Response(null, { status: answer });
  };
  setEmissaryReportTransportForTests(transport);
  return calls;
}

/** Lets background work that needs no timer finish. */
const settle = () => new Promise((resolve) => setImmediate(resolve));

/** A scope in which combo `c` has decided. */
function decided<T>(
  over: Partial<EmissaryDecision>,
  run: (scope: EmissaryScope) => T | Promise<T>
): Promise<T> {
  return runWithEmissaryScope(emissaryHost, async () => {
    const scope = currentEmissaryScope()!;
    const made = decision(over);
    await scope.decideOnce(made.comboName, async () => made);
    return run(scope);
  });
}

function captureLogs(t: TestContext) {
  const lines: { warn: string[]; debug: string[] } = { warn: [], debug: [] };
  t.mock.method(console, "warn", (line: unknown) => lines.warn.push(String(line)));
  t.mock.method(console, "debug", (line: unknown) => lines.debug.push(String(line)));
  return lines;
}

test("the scope is per request and shared on re-entry", () => {
  assert.equal(currentEmissaryScope(), null);
  const otherHost = { ...emissaryHost };
  runWithEmissaryScope(emissaryHost, () => {
    const scope = currentEmissaryScope();
    assert.equal(scope?.host, emissaryHost);
    runWithEmissaryScope(otherHost, () => assert.equal(currentEmissaryScope(), scope));
    assert.equal(currentEmissaryScope(), scope);
  });
  assert.equal(currentEmissaryScope(), null);
  runWithEmissaryScope(otherHost, () => assert.equal(currentEmissaryScope()?.host, otherHost));
});

test("one decision per request", async () => {
  await runWithEmissaryScope(emissaryHost, async () => {
    const scope = currentEmissaryScope()!;
    assert.equal(scope.beginAttempt("c", HAIKU), null, "nothing is decided yet");
    let decides = 0;
    const decide = async () => {
      decides += 1;
      await settle();
      return decision();
    };
    const [first, second] = await Promise.all([
      scope.decideOnce("c", decide),
      scope.decideOnce("c", decide),
    ]);
    const third = await scope.decideOnce("c", decide);
    assert.equal(decides, 1);
    assert.equal(first, second);
    assert.equal(first, third);

    const other = await scope.decideOnce("other", decide);
    assert.deepEqual(other, { fallback: "decided_upstream" });
    assert.equal(decides, 1);
    assert.equal(scope.beginAttempt("other", HAIKU), null);
    assert.ok(scope.beginAttempt("c", HAIKU));
  });
});

test("another combo decides after a fallback", async () => {
  await runWithEmissaryScope(emissaryHost, async () => {
    const scope = currentEmissaryScope()!;
    const failed: EmissaryOutcome = { fallback: "unauthorized", status: 401 };
    assert.equal(await scope.decideOnce("a", async () => failed), failed);
    assert.equal(scope.beginAttempt("a", HAIKU), null);
    // The failed combo doesn't ask again, the next one does.
    assert.equal(await scope.decideOnce("a", async () => decision({ comboName: "a" })), failed);
    const made = decision({ comboName: "b" });
    assert.equal(await scope.decideOnce("b", async () => made), made);
    assert.ok(scope.beginAttempt("b", HAIKU));
    assert.equal(scope.beginAttempt("a", HAIKU), null);
  });
});

test("once Emissary is unreachable, the request's other combos don't ask", async () => {
  const outages: EmissaryOutcome[] = [
    { fallback: "timeout" },
    { fallback: "network_error" },
    { fallback: "http_5xx", status: 503 },
  ];
  for (const outage of outages) {
    await runWithEmissaryScope(emissaryHost, async () => {
      const scope = currentEmissaryScope()!;
      const asked: string[] = [];
      const ask = (comboName: string) =>
        scope.decideOnce(comboName, async () => {
          asked.push(comboName);
          return outage;
        });
      assert.deepEqual(await Promise.all([ask("a"), ask("b"), ask("c")]), [outage, outage, outage]);
      assert.deepEqual(asked, ["a"]);
    });
  }
});

test("a combo that asks while another is deciding waits for it", async () => {
  for (const firstOutcome of [decision({ comboName: "a" }), { fallback: "aborted" } as const]) {
    await runWithEmissaryScope(emissaryHost, async () => {
      const scope = currentEmissaryScope()!;
      const started: string[] = [];
      let release = () => {};
      const gate = new Promise<void>((resolve) => (release = resolve));
      const a = scope.decideOnce("a", async () => {
        started.push("a");
        await gate;
        return firstOutcome;
      });
      const decideAs = (comboName: string) =>
        scope.decideOnce(comboName, async () => {
          started.push(comboName);
          return decision({ comboName, decisionId: `rd_${comboName}` });
        });
      const waiting = [decideAs("b"), decideAs("c")];
      await settle();
      assert.deepEqual(started, ["a"]);
      release();
      const [b, c] = await Promise.all(waiting);
      assert.equal(await a, firstOutcome);
      if ("fallback" in firstOutcome) {
        assert.equal((b as EmissaryDecision).decisionId, "rd_b");
        assert.deepEqual(started, ["a", "b"]);
      } else {
        assert.deepEqual(b, { fallback: "decided_upstream" });
        assert.deepEqual(started, ["a"]);
      }
      assert.deepEqual(c, { fallback: "decided_upstream" });
    });
  }
});

test("a decide that throws is a fallback", async () => {
  await runWithEmissaryScope(emissaryHost, async () => {
    const scope = currentEmissaryScope()!;
    const rejecting = await scope.decideOnce("a", () => Promise.reject(new Error("boom")));
    assert.deepEqual(rejecting, { fallback: "invalid_response" });
    const throwing = await scope.decideOnce("b", () => {
      throw new Error("boom");
    });
    assert.deepEqual(throwing, { fallback: "invalid_response" });
    assert.ok("decisionId" in (await scope.decideOnce("c", async () => decision())));
  });
});

test("the attempt is carried to the code that serves it", async () => {
  await decided({}, async (scope) => {
    assert.equal(currentEmissaryAttempt(), null);
    const attempt = scope.beginAttempt("c", HAIKU);
    await runInEmissaryAttempt(attempt, async () => {
      await settle();
      assert.equal(currentEmissaryAttempt(), attempt);
      // A nested combo without a decision must not record into the outer attempt.
      runInEmissaryAttempt(null, () => assert.equal(currentEmissaryAttempt(), null));
    });
    assert.equal(attempt?.effort, "low");
    assert.equal(scope.beginAttempt("c", "openai/gpt-5.2")?.effort, null);
  });
});

test("reports once, whichever comes first", async () => {
  for (const order of ["record", "accept"]) {
    const calls = captureReports();
    await decided({}, async (scope) => {
      const attempt = scope.beginAttempt("c", HAIKU)!;
      const steps = [() => attempt.recordUsage(good), () => attempt.accept()];
      if (order === "accept") steps.reverse();
      assert.equal(steps[0](), undefined);
      await settle();
      assert.equal(calls.length, 0, "one of the two isn't enough");
      assert.equal(steps[1](), undefined);
      await settle();
      assert.deepEqual(calls, [
        {
          url: usageUrl("rd_1"),
          key: "Bearer secret-key",
          body: { model: "claude-haiku-5.5", usage: shape(10, 2), status: 200 },
          timeoutMs: 5000,
        },
      ]);

      attempt.recordUsage(good);
      attempt.accept();
      const second = scope.beginAttempt("c", HAIKU)!;
      second.recordUsage(good);
      second.accept();
      await settle();
      assert.equal(calls.length, 1);
    });
  }
});

test("two attempts finishing together send one report", async () => {
  const calls = captureReports();
  await decided({}, async (scope) => {
    const attempts = [scope.beginAttempt("c", HAIKU)!, scope.beginAttempt("c", HAIKU)!];
    for (const attempt of attempts) attempt.accept();
    for (const attempt of attempts) attempt.recordUsage(good);
    await settle();
    assert.equal(calls.length, 1);
  });
});

test("a hedge accepted just after the winner is never reported", async () => {
  const calls = captureReports();
  await decided({}, async (scope) => {
    const [winner, loser] = [scope.beginAttempt("c", HAIKU)!, scope.beginAttempt("c", HAIKU)!];
    winner.accept();
    loser.accept();
    // The winner still streams when the loser's short answer is complete.
    loser.recordUsage({ ...good, usage: { prompt_tokens: 99, completion_tokens: 9 } });
    winner.recordUsage(good);
    await settle();
    assert.deepEqual(
      calls.map(({ body }) => body.usage),
      [shape(10, 2)]
    );
  });
});

test("a retry ignores what the attempt before it still records", async () => {
  const calls = captureReports();
  await decided({}, async (scope) => {
    const first = scope.beginAttempt("c", HAIKU)!;
    const retry = scope.beginAttempt("c", HAIKU)!;
    retry.accept();
    first.recordUsage({ ...good, usage: { prompt_tokens: 99, completion_tokens: 9 } });
    await settle();
    assert.equal(calls.length, 0);
    retry.recordUsage(good);
    await settle();
    assert.deepEqual(
      calls.map(({ body }) => body.usage),
      [shape(10, 2)]
    );
  });
});

test("requests at the same time report their own decision", async () => {
  const calls = captureReports();
  const serve = (id: string, tokens: number, first: Promise<void>, done: () => void) =>
    decided({ decisionId: id }, async (scope) => {
      const attempt = scope.beginAttempt("c", HAIKU)!;
      attempt.accept();
      await first;
      attempt.recordUsage({
        ...good,
        usage: { prompt_tokens: tokens, completion_tokens: 1 },
      });
      done();
    });
  let secondDone = () => {};
  const afterSecond = new Promise<void>((resolve) => (secondDone = resolve));
  await Promise.all([
    serve("rd_a", 11, afterSecond, () => {}),
    serve("rd_b", 22, Promise.resolve(), secondDone),
  ]);
  await settle();
  assert.deepEqual(
    calls.map(({ url, body }) => [url, body.usage]),
    [
      [usageUrl("rd_b"), shape(22, 1)],
      [usageUrl("rd_a"), shape(11, 1)],
    ]
  );
});

test("not reported", async (t) => {
  const lines = captureLogs(t);
  const cases: [string, Partial<EmissaryDecision>, AttemptUsage | null, boolean][] = [
    ["recorded but never accepted", {}, good, false],
    ["accepted but never recorded", {}, null, true],
    ["status 500", {}, { ...good, status: 500 }, true],
    ["interrupted", {}, { ...good, interrupted: true }, true],
    ["usage missing", {}, { ...good, usage: null }, true],
    [
      "usage estimated",
      {},
      { ...good, usage: { ...(good.usage as object), estimated: true } },
      true,
    ],
    ["provider without counts", {}, { ...good, provider: "kiro" }, true],
    ["decision not reportable", { reportable: false }, good, true],
    [
      "decision not reportable, usage missing",
      { reportable: false },
      { ...good, usage: null },
      true,
    ],
  ];
  for (const [name, over, record, accepted] of cases) {
    const calls = captureReports();
    const comboName = `not-reported: ${name}`;
    lines.warn.length = 0;
    await decided({ comboName, ...over }, async (scope) => {
      const attempt = scope.beginAttempt(comboName, HAIKU)!;
      if (accepted) attempt.accept();
      if (record) attempt.recordUsage(record);
      await settle();
    });
    assert.equal(calls.length, 0, name);
    const warns = ["usage missing", "usage estimated", "provider without counts"].includes(name);
    assert.equal(lines.warn.length, warns ? 1 : 0, name);
  }
});

test("missing usage leaves the report to a later attempt", async (t) => {
  const lines = captureLogs(t);
  const calls = captureReports();
  await decided({ comboName: "later" }, async (scope) => {
    for (const usage of [{}, good.usage, {}]) {
      const attempt = scope.beginAttempt("later", HAIKU)!;
      attempt.recordUsage({ ...good, usage });
      attempt.accept();
    }
    await settle();
    assert.equal(calls.length, 1);
    assert.equal(lines.warn.length, 1);
  });
});

test("a failed try inside an attempt doesn't stand in for the one that served", async (t) => {
  const lines = captureLogs(t);
  const calls = captureReports();
  await decided({}, async (scope) => {
    // Another account of the same model takes over within one attempt.
    const attempt = scope.beginAttempt("c", HAIKU)!;
    attempt.recordUsage({ ...good, usage: null, status: 502 });
    attempt.recordUsage({ ...good, usage: { prompt_tokens: 99, completion_tokens: 9 } });
    attempt.recordUsage(good);
    attempt.accept();
    await settle();
    assert.deepEqual(
      calls.map(({ body }) => body.usage),
      [shape(10, 2)]
    );
    assert.deepEqual(lines.warn, []);
  });
});

test("labels", async () => {
  const cases: [string, string | null | undefined, string][] = [
    [HAIKU, undefined, "claude-haiku-5.5"],
    [HAIKU, null, "claude-haiku-5.5"],
    ["openai/gpt-5.2", undefined, "openai/gpt-5.2"],
    [HAIKU, "anthropic/claude-sonnet-5", "anthropic/claude-sonnet-5"],
    [HAIKU, "anthropic/claude-opus-5-5", "claude-opus-5.5"],
    // The mapping can name the provider by its alias; the model that served is spelled out.
    [HAIKU, "codex/gpt-5.5", "gpt-5.5"],
  ];
  const labelByModel = new Map([
    [HAIKU, "claude-haiku-5.5"],
    ["anthropic/claude-opus-5-5", "claude-opus-5.5"],
    ["cx/gpt-5.5", "gpt-5.5"],
  ]);
  for (const [modelStr, servedModel, expected] of cases) {
    const calls = captureReports();
    await decided({ labelByModel }, async (scope) => {
      const attempt = scope.beginAttempt("c", modelStr)!;
      attempt.recordUsage({ ...good, servedModel });
      attempt.accept();
      await settle();
    });
    assert.deepEqual(
      calls.map(({ body }) => body.model),
      [expected]
    );
  }
});

test("missing usage warns only on a clean success", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: 1_000_000 });
  const lines = captureLogs(t);
  const calls = captureReports();
  const serve = (comboName: string, record: Partial<AttemptUsage>, accepted = true) =>
    decided({ comboName }, (scope) => {
      const attempt = scope.beginAttempt(comboName, HAIKU)!;
      attempt.recordUsage({ ...good, usage: {}, ...record });
      if (accepted) attempt.accept();
    });

  await serve("warns", { interrupted: true });
  await serve("warns", { status: 499 });
  await serve("warns", { status: 500 });
  await serve("warns", {}, false);
  assert.deepEqual(lines.warn, []);

  await serve("warns", {});
  assert.equal(lines.warn.length, 1);
  assert.match(
    lines.warn[0],
    /anthropic\/claude-haiku-5-5 returned no token counts; usage not reported to Emissary/
  );
  assert.match(lines.warn[0], /rd_1/);

  t.mock.timers.setTime(1_000_000 + 59_999);
  await serve("warns", {});
  assert.equal(lines.warn.length, 1, "at most one per minute");
  await serve("warns too", {});
  assert.equal(lines.warn.length, 2, "another combo has its own limit");
  await serve("warns", { servedModel: "anthropic/claude-sonnet-5" });
  assert.equal(lines.warn.length, 3, "another model has its own limit");
  assert.match(lines.warn[2], /anthropic\/claude-sonnet-5 returned/);

  t.mock.timers.setTime(1_000_000 + 60_000);
  await serve("warns", {});
  assert.equal(lines.warn.length, 4);
  await settle();
  assert.equal(calls.length, 0);
});

/** Serves one request and returns after the first send was tried. */
async function serveOne() {
  await decided({}, (scope) => {
    const attempt = scope.beginAttempt("c", HAIKU)!;
    attempt.recordUsage(good);
    attempt.accept();
  });
  await settle();
}

test("sending: retries after 0.5 s and 1 s", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const calls = captureReports(503, 503, 202);
  await serveOne();
  assert.equal(calls.length, 1);
  for (const [ms, expected] of [
    [499, 1],
    [1, 2],
    [999, 2],
    [1, 3],
    [60_000, 3],
  ]) {
    t.mock.timers.tick(ms);
    await settle();
    assert.equal(calls.length, expected, `after another ${ms} ms`);
  }
  for (const { url, body } of calls)
    assert.deepEqual(
      { url, body },
      {
        url: usageUrl("rd_1"),
        body: calls[0].body,
      }
    );
});

test("sending: only timeouts, network errors and 5xx are retried", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const lines = captureLogs(t);
  const timeout = Object.assign(new Error("secret text"), { code: "TIMEOUT" });
  for (const [answer, expected] of [
    [400, 1],
    [401, 1],
    [404, 1],
    [429, 1],
    [500, 3],
    [new Error("secret text"), 3],
    [timeout, 3],
  ] as const) {
    const calls = captureReports(answer);
    lines.debug.length = 0;
    await serveOne();
    for (const ms of [500, 1000, 60_000]) {
      t.mock.timers.tick(ms);
      await settle();
    }
    assert.equal(calls.length, expected, String(answer));
    assert.equal(lines.debug.length, 1, String(answer));
    assert.match(lines.debug[0], /rd_1/);
    assert.doesNotMatch(lines.debug[0], /secret|emissary\.test|Bearer/);
  }
  assert.deepEqual(lines.warn, []);
  assert.deepEqual(unhandled, []);
});

test("sending: a report that never answers is given 5 s", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const signals: AbortSignal[] = [];
  setEmissaryReportTransportForTests((_url, init) => {
    signals.push(init.signal);
    return new Promise(() => {});
  });
  await serveOne();
  t.mock.timers.tick(4999);
  assert.equal(signals[0].aborted, false);
  t.mock.timers.tick(1);
  assert.equal(signals[0].aborted, true);
  await settle();
  t.mock.timers.tick(500);
  await settle();
  assert.equal(signals.length, 2);
});

test("sending: a pending retry doesn't keep the process alive", async (t) => {
  const waits: NodeJS.Timeout[] = [];
  const realSetTimeout = globalThis.setTimeout;
  t.mock.method(globalThis, "setTimeout", (callback: () => void, ms?: number) => {
    const timer = realSetTimeout(callback, ms);
    if (ms === 500) waits.push(timer);
    return timer;
  });
  captureReports(503);
  await serveOne();
  assert.equal(waits.length, 1);
  assert.equal(waits[0].hasRef(), false);
  clearTimeout(waits[0]);
});

test("the report doesn't inherit the context of the provider call", async () => {
  // Such as the provider connection's proxy, which must not see Emissary's key.
  const providerContext = new AsyncLocalStorage<string>();
  const seen: (string | undefined)[] = [];
  setEmissaryReportTransportForTests(async () => {
    seen.push(providerContext.getStore());
    return new Response(null, { status: 202 });
  });
  await decided({}, async (scope) => {
    const attempt = scope.beginAttempt("c", HAIKU)!;
    attempt.accept();
    providerContext.run("provider proxy", () => attempt.recordUsage(good));
    await settle();
  });
  assert.deepEqual(seen, [undefined]);
});

test("accept and recordUsage never throw", async (t) => {
  const lines = captureLogs(t);
  const calls = captureReports();
  const host = {
    ...emissaryHost,
    reportsUsage: () => {
      throw new Error("secret text");
    },
  };
  await runWithEmissaryScope(host, async () => {
    const scope = currentEmissaryScope()!;
    await scope.decideOnce("c", async () => decision());
    const attempt = scope.beginAttempt("c", HAIKU)!;
    attempt.accept();
    attempt.recordUsage(good);
    await settle();
  });
  assert.equal(calls.length, 0);
  assert.equal(lines.warn.length, 1);
  assert.match(lines.warn[0], /internal_error/);
  assert.doesNotMatch(lines.warn[0], /secret/);
});
