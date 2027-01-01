import assert from "node:assert/strict";
import test from "node:test";
import type { ComboLike } from "../../open-sse/services/combo/types.ts";
import {
  currentAttemptConfirmedOverload,
  observeConfirmedOverload,
  runConfirmedOverloadFallback,
} from "../../open-sse/utils/confirmedOverloadFallback.ts";
import { markNoReplayResponse } from "../../open-sse/utils/noReplayResponse.ts";
import { markLocalProcessPressureResponse } from "../../open-sse/utils/localPressureResponse.ts";
import {
  dispatchComboWithOverloadFallback,
  resolveGlobalComboFallbackModel,
  shouldReturnConfirmedOverload,
} from "../../src/sse/handlers/chat/comboFallback.ts";

const primary = { kind: "model", model: "example/model-a", connectionId: "connection-a" };
const backup = { kind: "model", model: "example/model-b", connectionId: "connection-b" };
const overload = { error: { code: 503, metadata: { error_type: "provider_overloaded" } } };
const prefix = { object: "chat.completion.chunk", choices: [{ delta: { role: "assistant" } }] };
const terminal = { ...overload, choices: [{ delta: { content: "" }, finish_reason: "error" }] };

function plan(): ComboLike {
  return {
    name: "example-combo",
    strategy: "priority",
    models: [primary, backup],
    allowedProviders: ["example"],
    config: { fallbackOnlyOnConfirmedOverload: true },
  };
}

function eventStream(...events: unknown[]): Response {
  return new Response(events.map((event) => `data: ${JSON.stringify(event)}\r\n\r\n`).join(""), {
    headers: { "content-type": "text/event-stream" },
  });
}

function jsonFailure(status: number, error: Record<string, unknown> = overload.error) {
  return Response.json({ error }, { status });
}

test("chat dispatch preserves request options for both legs and only returns confirmed 503s", async () => {
  const body = { messages: [{ role: "user", content: "Example request" }] };
  const signal = new AbortController().signal;
  const admitted: unknown[] = [];
  const models: unknown[] = [];
  const apiKeyAllowedConnections = ["connection-a", "connection-b"];
  const response = await dispatchComboWithOverloadFallback(
    async (options) => {
      assert.equal(options.body, body);
      assert.equal(options.signal, signal);
      assert.equal(options.apiKeyAllowedConnections, apiKeyAllowedConnections);
      models.push(options.combo.models[0]);
      return options.handleSingleModel(
        options.body,
        (options.combo.models[0] as typeof primary).model
      );
    },
    {
      body,
      signal,
      combo: plan(),
      apiKeyAllowedConnections,
      log: { info() {}, warn() {} },
      async handleSingleModel(_body, model) {
        admitted.push(model);
        const reply = await observeConfirmedOverload(async () =>
          model === primary.model ? jsonFailure(503) : new Response("success")
        );
        assert.equal(shouldReturnConfirmedOverload(503), model === primary.model);
        assert.equal(shouldReturnConfirmedOverload(502), false);
        return reply;
      },
    }
  );
  assert.equal(await response.text(), "success");
  assert.deepEqual(models, [primary, backup]);
  assert.deepEqual(admitted, [primary.model, backup.model]);
});

test("the legacy global fallback keeps its existing eligibility gates", () => {
  const eligible = {
    response: jsonFailure(503),
    settings: { globalFallbackModel: " example/global " },
    confirmedOverloadOnly: false,
    pinnedSessionAdmissionBlocked: false,
    foregroundDispatches: [],
  };
  assert.equal(resolveGlobalComboFallbackModel(eligible), "example/global");
  assert.equal(
    resolveGlobalComboFallbackModel({ ...eligible, response: jsonFailure(502) }),
    "example/global"
  );
  assert.equal(
    resolveGlobalComboFallbackModel({
      ...eligible,
      pinnedSessionAdmissionBlocked: true,
      foregroundDispatches: [{ upstreamDispatchedAt: 0 }],
    }),
    "example/global"
  );
  for (const blocked of [
    { response: new Response("success") },
    { response: jsonFailure(429) },
    { response: markLocalProcessPressureResponse(jsonFailure(503)) },
    { response: markNoReplayResponse(jsonFailure(502)) },
    { confirmedOverloadOnly: true },
    { pinnedSessionAdmissionBlocked: true, foregroundDispatches: [{ upstreamDispatchedAt: null }] },
    { settings: { globalFallbackModel: " " } },
    { settings: { globalFallbackModel: 5 } },
    { settings: null },
  ]) {
    assert.equal(resolveGlobalComboFallbackModel({ ...eligible, ...blocked }), null);
  }
});

function harness(
  first: Response,
  options: {
    combo?: ComboLike;
    rejectBackup?: boolean;
    skipPrimary?: boolean;
    signal?: AbortSignal;
    backupReply?: Response;
    afterObserved?: () => void;
  } = {}
) {
  const evaluated: ComboLike[] = [];
  const sent: unknown[] = [];
  const markers: boolean[] = [];
  const response = runConfirmedOverloadFallback(
    options.combo ?? plan(),
    async (leg) => {
      evaluated.push(leg);
      const step = leg.models[0];
      if (step === backup && options.rejectBackup) return jsonFailure(403);
      if (step === primary && options.skipPrimary) return jsonFailure(503);
      const send = async () => {
        sent.push(step);
        return step === primary ? first : (options.backupReply ?? new Response("success"));
      };
      const response = await observeConfirmedOverload(send);
      markers.push(currentAttemptConfirmedOverload());
      if (step === primary) options.afterObserved?.();
      return response;
    },
    options.signal
  );
  return { response, evaluated, sent, markers };
}

for (const [label, typed] of [
  ["HTTP JSON", () => jsonFailure(503)],
  ["HTTP 200 SSE before output", () => eventStream(prefix, terminal)],
] as const) {
  test(`one backup dispatch after confirmed overload (${label})`, async () => {
    const h = harness(typed());
    assert.equal(await (await h.response).text(), "success");
    assert.deepEqual(h.sent, [primary, backup]);
    assert.deepEqual(h.markers, [true, false]);
    for (const [index, leg] of h.evaluated.entries()) {
      assert.deepEqual(leg.models, [index === 0 ? primary : backup]);
      assert.deepEqual(leg.allowedProviders, ["example"]);
      assert.deepEqual(leg.config?.shadowRouting, { enabled: false });
      assert.equal(leg.config?.hedging, false);
      assert.equal(leg.config?.maxRetries, 0);
    }
    assert.equal(currentAttemptConfirmedOverload(), false);
  });
}

const noFallback = [
  [
    "generic Bad Gateway even if error prose mentions overload",
    () => jsonFailure(502, { message: "provider_overloaded" }),
  ],
  ["untyped HTTP 503", () => jsonFailure(503, { code: 503 })],
  ["contradictory HTTP 502 and overload metadata", () => jsonFailure(502)],
  ["access or guardrail refusal", () => jsonFailure(403)],
  ["budget rejection", () => jsonFailure(402)],
  ["rate limit", () => jsonFailure(429, { code: 429, type: "rate_limit" })],
  [
    "partial JSON output",
    () =>
      Response.json({
        ...overload,
        choices: [{ message: { role: "assistant", content: "partial" } }],
      }),
  ],
  [
    "text already emitted",
    () =>
      eventStream(
        { object: "chat.completion.chunk", choices: [{ delta: { content: "partial" } }] },
        terminal
      ),
  ],
  [
    "reasoning already emitted",
    () =>
      eventStream(
        { object: "chat.completion.chunk", choices: [{ delta: { reasoning: "partial" } }] },
        terminal
      ),
  ],
  [
    "tool call already started",
    () =>
      eventStream(
        { object: "chat.completion.chunk", choices: [{ delta: { tool_calls: [{ index: 0 }] } }] },
        terminal
      ),
  ],
  ["unknown SSE frame before error", () => eventStream({ event: "unknown" }, terminal)],
  ["error frame also carrying output", () => eventStream({ ...terminal, text: "partial" })],
] as const;

for (const [label, makeResponse] of noFallback) {
  test(`returns the original failure without fallback: ${label}`, async () => {
    const first = makeResponse();
    const h = harness(first);
    assert.equal(await h.response, first);
    assert.deepEqual(h.sent, [primary]);
    assert.deepEqual(h.markers, [false]);
  });
}

test("disabled by default, including for a typed upstream overload", async () => {
  for (const config of [undefined, { fallbackOnlyOnConfirmedOverload: false }]) {
    const combo = { ...plan(), config };
    const h = harness(jsonFailure(503), { combo });
    assert.equal((await h.response).status, 503);
    assert.deepEqual(h.evaluated, [combo]);
    assert.deepEqual(h.markers, [false]);
  }
});

test("a skipped primary never triggers fallback, and an ineligible backup never dispatches", async () => {
  const skipped = harness(jsonFailure(503), { skipPrimary: true });
  assert.equal((await skipped.response).status, 503);
  assert.equal(skipped.evaluated.length, 1);
  assert.deepEqual(skipped.sent, []);

  const denied = harness(jsonFailure(503), { rejectBackup: true });
  assert.equal((await denied.response).status, 403);
  assert.equal(denied.evaluated.length, 2);
  assert.deepEqual(denied.sent, [primary]);
});

test("a failed backup cannot trigger another leg", async () => {
  const h = harness(jsonFailure(503), { backupReply: jsonFailure(503) });
  assert.equal((await h.response).status, 503);
  assert.deepEqual(h.sent, [primary, backup]);
});

test("when a target is dispatched again, only its latest response counts", async () => {
  const overloadLast = [jsonFailure(429), jsonFailure(503)];
  const overloadFirst = [jsonFailure(503), jsonFailure(503, { code: 503 })];
  for (const [replies, status] of [
    [overloadLast, 200],
    [overloadFirst, 503],
  ] as const) {
    const legs: unknown[] = [];
    const response = await runConfirmedOverloadFallback(plan(), async (leg) => {
      legs.push(leg.models[0]);
      if (leg.models[0] === backup) return new Response("success");
      await observeConfirmedOverload(async () => replies[0]);
      return observeConfirmedOverload(async () => replies[1]);
    });
    assert.equal(response.status, status);
    assert.deepEqual(legs, status === 200 ? [primary, backup] : [primary]);
  }
});

test("the existing no-replay policy still wins over a typed overload", async () => {
  const first = markNoReplayResponse(jsonFailure(503));
  const h = harness(first);
  assert.equal(await h.response, first);
  assert.deepEqual(h.sent, [primary]);
});

test("invalid plans are rejected without dispatch", async () => {
  for (const combo of [
    { ...plan(), strategy: "weighted" },
    { ...plan(), models: [primary] },
    { ...plan(), models: [primary, { kind: "combo-ref", comboName: "another-combo" }] },
  ]) {
    const h = harness(jsonFailure(503), { combo });
    assert.equal((await h.response).status, 400);
    assert.deepEqual(h.sent, []);
  }
});

test("a structured SSE error can be split across chunks", async () => {
  const encode = (text: string) => new TextEncoder().encode(text);
  const event = `data: ${JSON.stringify(terminal)}\r\n\r\n`;
  const first = new Response(
    new ReadableStream({
      start(controller) {
        controller.enqueue(encode(event.slice(0, 27)));
        controller.enqueue(encode(event.slice(27)));
        controller.close();
      },
    }),
    { headers: { "content-type": "text/event-stream" } }
  );
  const h = harness(first);
  assert.equal((await h.response).status, 200);
  assert.deepEqual(h.sent, [primary, backup]);
});

test("a cancel between attempts never sends the backup", async () => {
  const controller = new AbortController();
  const h = harness(eventStream(prefix, terminal), {
    signal: controller.signal,
    afterObserved: () => controller.abort(),
  });
  assert.equal((await h.response).status, 503);
  assert.deepEqual(h.sent, [primary]);
});

test("concurrent combo requests cannot share overload evidence", async () => {
  const a = harness(eventStream(terminal));
  const b = harness(jsonFailure(503, { code: 503 }));
  const results = await Promise.all([a.response, b.response]);
  assert.deepEqual(
    results.map((result) => result.status),
    [200, 503]
  );
  assert.deepEqual(a.sent, [primary, backup]);
  assert.deepEqual(b.sent, [primary]);
});
