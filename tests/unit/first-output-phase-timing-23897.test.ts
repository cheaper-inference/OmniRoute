import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// #23897: a valid output frame must reach the client while the buffered
// empty-turn classifier is still waiting for the upstream tail, and the phase
// timings for the request/attempts must survive into the call-log row.
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-phase-timing-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.REQUIRE_API_KEY = "false";
process.env.DASHBOARD_PASSWORD = "";
process.env.INITIAL_PASSWORD = "";
delete process.env.JWT_SECRET;
if (!process.env.API_KEY_SECRET) {
  process.env.API_KEY_SECRET = `test-phase-timing-${Date.now()}`;
}
process.env.STREAM_READINESS_TIMEOUT_MS = "4000";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const callLogs = await import("../../src/lib/usage/callLogs.ts");
const { handleChat } = await import("../../src/sse/handlers/chat.ts");
const { initTranslators } = await import("../../open-sse/translator/index.ts");
const { clearInflight } = await import("../../open-sse/services/requestDedup.ts");
const { resetAllCircuitBreakers } = await import("../../src/shared/utils/circuitBreaker.ts");

const originalFetch = globalThis.fetch;
const encoder = new TextEncoder();
const decoder = new TextDecoder();

async function resetStorage() {
  clearInflight();
  await callLogs.waitForCallLogSaves(20_000);
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  resetAllCircuitBreakers();
  initTranslators();
}

async function seedGroq(name: string, apiKey: string) {
  const row = (await providersDb.createProviderConnection({
    provider: "groq",
    authType: "apikey",
    name,
    apiKey,
    isActive: true,
    testStatus: "active",
  })) as { id: string };
  return { id: row.id, apiKey };
}

function openAiChunk(delta: Record<string, unknown>, finish: string | null = null): string {
  return `data: ${JSON.stringify({
    id: "chatcmpl-phase-timing",
    object: "chat.completion.chunk",
    model: "gpt-oss-20b",
    choices: [{ index: 0, delta, finish_reason: finish }],
  })}\n\n`;
}

function postToolRequest() {
  const nonce = `phase-timing-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return new Request("http://localhost/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "text/event-stream" },
    body: JSON.stringify({
      model: "groq/openai/gpt-oss-20b",
      messages: [
        { role: "user", content: `What is the weather? ${nonce}` },
        {
          role: "assistant",
          content: null,
          tool_calls: [
            { id: "call_1", type: "function", function: { name: "get_weather", arguments: "{}" } },
          ],
        },
        { role: "tool", tool_call_id: "call_1", content: "sunny" },
      ],
      max_tokens: 64,
      stream: true,
      temperature: 0,
    }),
  });
}

function stubFetch(dispatches: string[], handler: (callIndex: number) => Response) {
  globalThis.fetch = (async (_url: unknown, init: { headers?: unknown }) => {
    const headers = new Headers((init?.headers ?? {}) as HeadersInit);
    const auth = headers.get("authorization") ?? "";
    const callIndex = dispatches.length;
    dispatches.push(auth);
    return handler(callIndex);
  }) as typeof fetch;
}

async function findTimedRow(provider: string) {
  await callLogs.waitForCallLogSaves(20_000);
  const rows = await callLogs.getCallLogs({ limit: 20 });
  return rows.find(
    (row) =>
      row.provider === provider &&
      row.requestType !== "upstream_http_attempt" &&
      row.phaseTiming !== null &&
      row.phaseTiming !== undefined
  );
}

test.beforeEach(async () => {
  globalThis.fetch = originalFetch;
  await resetStorage();
});

test.afterEach(async () => {
  globalThis.fetch = originalFetch;
  await resetStorage();
});

test.after(async () => {
  globalThis.fetch = originalFetch;
  await callLogs.closeCallLogSaves();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("client receives a valid output frame before the buffered classifier completes and the response is not retried", async () => {
  const connection = await seedGroq("phase-output-a", "sk-phase-a");
  const dispatches: string[] = [];
  let releaseGate!: () => void;
  const gate = new Promise<void>((resolve) => {
    releaseGate = resolve;
  });
  stubFetch(dispatches, () => {
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(
          encoder.encode(openAiChunk({ role: "assistant", content: "Usable answer first. " }))
        );
        void gate.then(() => {
          controller.enqueue(encoder.encode(openAiChunk({ content: "Final answer." })));
          controller.enqueue(encoder.encode(openAiChunk({}, "stop")));
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        });
      },
    });
    return new Response(stream, {
      status: 200,
      headers: { "Content-Type": "text/event-stream" },
    });
  });

  let reader: ReadableStreamDefaultReader<Uint8Array> | null = null;
  try {
    const response = await handleChat(postToolRequest());
    assert.equal(response.status, 200);
    assert.ok(response.body);
    reader = response.body.getReader();
    const first = await Promise.race([
      reader.read(),
      new Promise<never>((_, reject) => {
        setTimeout(
          () =>
            reject(
              new Error(
                "client did not receive the buffered output frame before the upstream tail completed"
              )
            ),
          1500
        );
      }),
    ]);
    const firstText = decoder.decode(first.value);
    assert.match(firstText, /"content":"Usable answer first\./);
    assert.equal(dispatches.length, 1, "no retry after the usable frame was forwarded");
    releaseGate();
    let rest = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      rest += decoder.decode(value, { stream: true });
    }
    assert.match(rest, /Final answer/);
    assert.equal(dispatches.length, 1, "the response must not be retried after output");
  } finally {
    releaseGate();
    await reader?.cancel().catch(() => undefined);
  }

  const row = await findTimedRow("groq");
  assert.ok(row, "the logical call-log row must expose phaseTiming");
  const timing = row.phaseTiming;
  assert.ok(timing);
  assert.equal(timing.version, 1);
  assert.ok(timing.acceptedAt <= timing.targetSelectedAt);
  assert.equal(timing.targetSelectionMs, timing.targetSelectedAt - timing.acceptedAt);
  assert.equal(typeof timing.firstUpstreamByteAt, "number");
  assert.equal(typeof timing.firstParsedOutputAt, "number");
  assert.equal(typeof timing.firstForwardedAt, "number");
  assert.equal(typeof timing.firstForwardedOutputAt, "number");
  assert.ok(timing.firstUpstreamByteAt! <= timing.firstParsedOutputAt!);
  assert.ok(timing.firstParsedOutputAt! <= timing.firstForwardedAt!);
  assert.ok(timing.firstForwardedAt! <= timing.firstForwardedOutputAt!);
  assert.equal(timing.classifierRuns.length, 1);
  assert.equal(timing.classifierRuns[0].verdict, "pass");
  assert.ok(timing.classifierRuns[0].endedAt <= timing.firstForwardedAt!);
  assert.equal(timing.retryDecisions.length, 0);
  const selected = row.upstreamHttp?.send;
  assert.ok(selected, "the call log joins the selected upstream attempt");
  const attempt = timing.attempts.find((entry) => entry.attemptId === selected.id);
  assert.ok(attempt, "the attempts array matches the upstream HTTP send id");
  assert.equal(attempt.attemptOrdinal, selected.ordinal);
  assert.equal(attempt.groupId, row.upstreamHttp?.groupId);
  assert.equal(attempt.connectionId, connection.id);
  assert.equal(attempt.startedAt, selected.startedAt);
  assert.equal(attempt.endedAt, selected.endedAt);
  assert.ok(attempt.startedAt! <= timing.firstUpstreamByteAt!);
  assert.equal(attempt.firstUpstreamByteAt, timing.firstUpstreamByteAt);
  assert.equal(attempt.firstForwardedOutputAt, timing.firstForwardedOutputAt);
  const serialized = JSON.stringify(timing);
  assert.doesNotMatch(serialized, /Usable answer|Final answer|What is the weather/);
});

test("genuinely empty completed response still retries and records classifier and retry decision phases", async () => {
  const first = await seedGroq("phase-empty-a", "sk-phase-empty-a");
  const second = await seedGroq("phase-empty-b", "sk-phase-empty-b");
  const dispatches: string[] = [];
  stubFetch(dispatches, (callIndex) => {
    if (callIndex === 0) {
      return new Response(openAiChunk({}, "stop") + "data: [DONE]\n\n", {
        status: 200,
        headers: { "Content-Type": "text/event-stream" },
      });
    }
    return new Response(
      openAiChunk({ role: "assistant", content: "served-after-empty" }) +
        openAiChunk({}, "stop") +
        "data: [DONE]\n\n",
      { status: 200, headers: { "Content-Type": "text/event-stream" } }
    );
  });

  const response = await handleChat(postToolRequest());
  const bodyText = await response.text();
  assert.equal(dispatches.length, 2, "the genuinely empty response must still be retried");
  assert.notEqual(dispatches[1], dispatches[0], "the retry rotates to the second connection");
  assert.match(bodyText, /served-after-empty/);

  const row = await findTimedRow("groq");
  assert.ok(row, "the logical call-log row must expose phaseTiming");
  assert.equal(row.connectionId, second.id);
  const timing = row.phaseTiming;
  assert.ok(timing);
  assert.equal(timing.classifierRuns.length, 2);
  assert.deepEqual(
    timing.classifierRuns.map((run) => run.verdict),
    ["retry", "pass"]
  );
  assert.equal(timing.classifierRuns[0].connectionId, first.id);
  assert.equal(timing.classifierRuns[1].connectionId, second.id);
  assert.equal(timing.retryDecisions.length, 1);
  const decision = timing.retryDecisions[0];
  assert.equal(decision.retry, 1);
  assert.equal(decision.connectionId, second.id);
  assert.equal(typeof decision.dispatchedAt, "number");
  assert.equal(typeof decision.dispatchDelayMs, "number");
  assert.equal(decision.dispatchDelayMs, decision.dispatchedAt! - decision.decidedAt);
  assert.ok(decision.dispatchDelayMs! >= 0);
  assert.ok(decision.decidedAt >= timing.classifierRuns[0].endedAt);
  assert.ok(decision.dispatchedAt! >= decision.decidedAt);
  assert.ok(decision.dispatchedAt! <= timing.firstForwardedAt!);
  const firstAttempt = timing.attempts.find((entry) => entry.attemptOrdinal === 1);
  const secondAttempt = timing.attempts.find((entry) => entry.attemptOrdinal === 2);
  assert.ok(
    firstAttempt && secondAttempt,
    `both upstream attempts are timed: ${JSON.stringify(timing.attempts)}`
  );
  assert.equal(typeof firstAttempt.firstUpstreamByteAt, "number");
  assert.equal(firstAttempt.firstForwardedAt, null);
  assert.equal(secondAttempt.connectionId, second.id);
  assert.equal(decision.dispatchedAt, secondAttempt.startedAt);
  assert.equal(typeof secondAttempt.startedAt, "number");
  assert.equal(typeof secondAttempt.endedAt, "number");
  assert.ok(secondAttempt.startedAt! <= secondAttempt.firstUpstreamByteAt!);
  assert.equal(typeof secondAttempt.firstForwardedOutputAt, "number");
  assert.equal(secondAttempt.firstForwardedOutputAt, timing.firstForwardedOutputAt);
});

test("a fallback attempt measures target selection from the previous attempt end", async () => {
  await seedGroq("phase-fallback-a", "sk-phase-fallback-a");
  await seedGroq("phase-fallback-b", "sk-phase-fallback-b");
  const dispatches: string[] = [];
  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
  stubFetch(dispatches, async (callIndex) => {
    if (callIndex === 0) {
      await sleep(250);
      return new Response(JSON.stringify({ error: { message: "upstream unavailable" } }), {
        status: 502,
        headers: { "Content-Type": "application/json" },
      });
    }
    return new Response(
      openAiChunk({ role: "assistant", content: "Fallback answer." }) +
        openAiChunk({}, "stop") +
        "data: [DONE]\n\n",
      { status: 200, headers: { "Content-Type": "text/event-stream" } }
    );
  });

  const response = await handleChat(postToolRequest());
  const bodyText = await response.text();
  assert.equal(dispatches.length, 2, bodyText);
  assert.match(bodyText, /Fallback answer/);

  await callLogs.waitForCallLogSaves(20_000);
  const rows = await callLogs.getCallLogs({ limit: 20 });
  const timed = rows
    .filter(
      (row) =>
        row.provider === "groq" &&
        row.requestType !== "upstream_http_attempt" &&
        row.phaseTiming !== null &&
        row.phaseTiming !== undefined
    )
    .sort((a, b) => a.phaseTiming!.targetSelectedAt - b.phaseTiming!.targetSelectedAt);
  assert.ok(timed.length >= 2, `both logical attempts must expose timing: ${timed.length}`);
  const first = timed[0];
  const fallback = timed[timed.length - 1].phaseTiming!;
  const attemptSpread = fallback.targetSelectedAt - first.phaseTiming!.targetSelectedAt;
  assert.ok(attemptSpread >= 250, `the failed attempt elapsed at least 250ms: ${attemptSpread}`);
  const failedAttemptDuration = first.upstreamHttp?.send.durationMs;
  assert.ok(
    typeof failedAttemptDuration === "number" && failedAttemptDuration >= 240,
    `the failed upstream send must record its elapsed duration: ${failedAttemptDuration}`
  );
  const fallbackElapsedFromAccept = fallback.targetSelectedAt - fallback.acceptedAt;
  assert.ok(
    fallbackElapsedFromAccept - fallback.targetSelectionMs >= failedAttemptDuration,
    `fallback targetSelectionMs must exclude the prior attempt's ${failedAttemptDuration}ms: elapsed=${fallbackElapsedFromAccept} selection=${fallback.targetSelectionMs}`
  );
  assert.ok(
    fallback.targetSelectionMs < fallbackElapsedFromAccept - 200,
    `fallback targetSelectionMs must not include the prior attempt: ${fallback.targetSelectionMs}`
  );
});
