import { test } from "node:test";
import assert from "node:assert/strict";

import {
  applyServerOwnedToolLoopIfNeeded,
  derivePostInjectionRequestIdentity,
} from "../../open-sse/handlers/chatCore/serverOwnedToolLoopWire.ts";
import type {
  NonStreamingProviderLegResult,
  ProviderLegReceipt,
} from "../../src/lib/skills/toolLoopTypes.ts";
import {
  captureOrchestrationUsage,
  runWithOrchestrationCall,
  runWithOrchestrationPhase,
  runWithOrchestrationProvider,
  runWithOrchestrationRequest,
} from "../../open-sse/services/orchestrationRequest.ts";
import { getComboTrace, startComboTrace } from "../../open-sse/services/combo/decisionTrace.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

function receipt(index: number): ProviderLegReceipt {
  return {
    index,
    connectionId: "conn-1",
    provider: "openai",
    model: "gpt-4o",
    startedAt: "2026-01-01T00:00:00.000Z",
    endedAt: "2026-01-01T00:00:01.000Z",
    latencyMs: 10,
    httpStatus: 200,
    errorType: null,
    usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 },
    serviceTier: null,
    computedCostUsd: 0.01,
    toolCalls: [],
    termination: "completed",
    clientVisible: true,
  };
}

function okLeg(overrides: Partial<NonStreamingProviderLegResult & { kind: "ok" }> = {}) {
  return {
    kind: "ok" as const,
    response: {
      choices: [
        {
          message: {
            role: "assistant",
            content: null,
            tool_calls: [
              {
                id: "call_1",
                type: "function",
                function: { name: "memory_search", arguments: '{"q":"x"}' },
              },
            ],
          },
          finish_reason: "tool_calls",
        },
      ],
    },
    responseForMemoryExtraction: {},
    providerBody: {},
    providerRequest: {},
    usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 },
    responsePayloadFormat: "openai",
    looksLikeSSE: false,
    connectionId: "conn-1",
    headers: new Headers(),
    receipt: receipt(0),
    ...overrides,
  };
}

test("flag-off skips the loop and does not resume", async () => {
  let followUps = 0;
  const result = await applyServerOwnedToolLoopIfNeeded({
    enabled: false,
    stream: false,
    isResponsesEndpoint: false,
    sourceFormat: FORMATS.OPENAI,
    initialLeg: okLeg(),
    sourceBody: { model: "gpt-4o", messages: [{ role: "user", content: "hi" }] },
    skillsModelId: "openai",
    executionContext: {
      apiKeyId: "k",
      sessionId: "s",
      requestId: "r",
      builtinToolNames: ["memory_search"],
    },
    expectedConnectionId: "conn-1",
    followUpLeg: async () => {
      followUps += 1;
      throw new Error("must not resume");
    },
    logReceipt: () => {},
  });
  assert.equal(result.kind, "skip");
  assert.equal(followUps, 0);
});

test("Responses format skips even when enabled", async () => {
  const result = await applyServerOwnedToolLoopIfNeeded({
    enabled: true,
    stream: false,
    isResponsesEndpoint: true,
    sourceFormat: FORMATS.OPENAI,
    initialLeg: okLeg(),
    sourceBody: { model: "gpt-4o", messages: [] },
    skillsModelId: "openai",
    executionContext: { apiKeyId: "k", sessionId: "s", requestId: "r" },
    expectedConnectionId: "conn-1",
    followUpLeg: async () => {
      throw new Error("must not resume");
    },
    logReceipt: () => {},
  });
  assert.equal(result.kind, "skip");
});

test("enabled Chat loop resumes once and logs receipts", async () => {
  const logged: number[] = [];
  let followUps = 0;
  const result = await applyServerOwnedToolLoopIfNeeded({
    enabled: true,
    stream: false,
    isResponsesEndpoint: false,
    sourceFormat: FORMATS.OPENAI,
    initialLeg: okLeg(),
    sourceBody: {
      model: "gpt-4o",
      messages: [{ role: "user", content: "hi" }],
    },
    skillsModelId: "openai",
    executionContext: {
      apiKeyId: "k",
      sessionId: "s",
      requestId: "r",
      builtinToolNames: ["memory_search"],
    },
    expectedConnectionId: "conn-1",
    followUpLeg: async () => {
      followUps += 1;
      return {
        kind: "ok",
        response: {
          choices: [{ message: { role: "assistant", content: "done" }, finish_reason: "stop" }],
        },
        responseForMemoryExtraction: { text: "done" },
        providerBody: { id: "2" },
        providerRequest: { messages: [] },
        usage: { prompt_tokens: 4, completion_tokens: 2, total_tokens: 6 },
        responsePayloadFormat: "openai",
        looksLikeSSE: false,
        connectionId: "conn-1",
        headers: new Headers(),
        receipt: receipt(1),
      };
    },
    logReceipt: (r) => logged.push(r.index),
    executeServerOwned: async (calls) =>
      calls.map((c) => ({ id: c.id, name: c.name, result: { hits: [] }, replayed: false })),
  });
  assert.equal(result.kind, "ok");
  if (result.kind !== "ok") return;
  assert.equal(followUps, 1);
  assert.deepEqual(logged, [0, 1]);
  assert.equal(
    (result.leg.response as { choices: Array<{ message: { content: string } }> }).choices[0].message
      .content,
    "done"
  );
  assert.equal(result.usage?.prompt_tokens, 14);
});

test("provider error from follow-up is returned as error", async () => {
  const result = await applyServerOwnedToolLoopIfNeeded({
    enabled: true,
    stream: false,
    isResponsesEndpoint: false,
    sourceFormat: FORMATS.OPENAI,
    initialLeg: okLeg(),
    sourceBody: { model: "gpt-4o", messages: [{ role: "user", content: "hi" }] },
    skillsModelId: "openai",
    executionContext: {
      apiKeyId: "k",
      sessionId: "s",
      requestId: "r",
      builtinToolNames: ["memory_search"],
    },
    expectedConnectionId: "conn-1",
    followUpLeg: async () => ({
      kind: "error",
      result: {
        success: false,
        status: 429,
        response: new Response(null, { status: 429 }),
        error: "rate limited",
        errorCode: "rate_limited",
      },
      receipt: receipt(1),
      usage: { prompt_tokens: 1, completion_tokens: 0, total_tokens: 1 },
    }),
    logReceipt: () => {},
    executeServerOwned: async (calls) =>
      calls.map((c) => ({ id: c.id, name: c.name, result: { hits: [] }, replayed: false })),
  });
  assert.equal(result.kind, "error");
  if (result.kind !== "error") return;
  assert.equal(result.loop.errorResult?.status, 429);
});

test("derivePostInjectionRequestIdentity uses the client idempotency header", () => {
  const a = derivePostInjectionRequestIdentity({
    apiKeyId: "k",
    headers: { "idempotency-key": "tool-loop-retry-1" },
    skillRequestId: "internal-1",
    postInjectionBody: { messages: [{ role: "user", content: "hi" }] },
  });
  const b = derivePostInjectionRequestIdentity({
    apiKeyId: "k",
    headers: { "idempotency-key": "tool-loop-retry-1" },
    skillRequestId: "internal-2",
    postInjectionBody: { messages: [{ role: "user", content: "hi" }] },
  });
  const c = derivePostInjectionRequestIdentity({
    apiKeyId: "k",
    headers: { "idempotency-key": "other" },
    skillRequestId: "internal-1",
    postInjectionBody: { messages: [{ role: "user", content: "hi" }] },
  });
  assert.equal(a, b);
  assert.notEqual(a, c);
});

test("applyServerOwnedToolLoopIfNeeded accepts undefined expectedConnectionId for unmanaged leases", async () => {
  const result = await applyServerOwnedToolLoopIfNeeded({
    enabled: false,
    stream: false,
    isResponsesEndpoint: false,
    sourceFormat: FORMATS.OPENAI,
    initialLeg: okLeg(),
    sourceBody: { model: "gpt-4o", messages: [] },
    skillsModelId: "openai",
    executionContext: { apiKeyId: "k", sessionId: "s", requestId: "r" },
    expectedConnectionId: undefined,
    followUpLeg: async () => {
      throw new Error("must not resume");
    },
    logReceipt: () => {},
  });
  assert.equal(result.kind, "skip");
});

for (const [costs, expected] of [
  [[0, 17155], 17155],
  [[7, 13], 20],
  [[0, 0], 0],
  [[undefined, 17155], null],
  [[17155, undefined], null],
  [[-1, 17155], null],
  [[Infinity, 1], null],
] as const) {
  test(`buyer costs aggregate only complete receipts: ${JSON.stringify(costs)}`, async () => {
    const logged: number[] = [];
    let followUps = 0;
    const result = await applyServerOwnedToolLoopIfNeeded({
      enabled: true,
      stream: false,
      isResponsesEndpoint: false,
      sourceFormat: FORMATS.OPENAI,
      initialLeg: okLeg({
        buyerCostMicro: costs[0],
        receipt: { ...receipt(0), buyerCostMicro: costs[0] },
      }),
      sourceBody: {
        model: "gpt-4o",
        messages: [{ role: "user", content: "hi" }],
      },
      skillsModelId: "openai",
      executionContext: {
        apiKeyId: "k",
        sessionId: "s",
        requestId: "r",
        builtinToolNames: ["memory_search"],
      },
      expectedConnectionId: "conn-1",
      followUpLeg: async () => {
        followUps += 1;
        return {
          kind: "ok",
          response: {
            choices: [{ message: { role: "assistant", content: "done" }, finish_reason: "stop" }],
          },
          responseForMemoryExtraction: { text: "done" },
          providerBody: { id: "2" },
          providerRequest: { messages: [] },
          usage: { prompt_tokens: 4, completion_tokens: 2, total_tokens: 6 },
          responsePayloadFormat: "openai",
          looksLikeSSE: false,
          connectionId: "conn-1",
          headers: new Headers(),
          buyerCostMicro: costs[1],
          receipt: { ...receipt(1), buyerCostMicro: costs[1] },
        };
      },
      logReceipt: (r) => logged.push(r.index),
      executeServerOwned: async (calls) =>
        calls.map((c) => ({ id: c.id, name: c.name, result: { hits: [] }, replayed: false })),
    });
    assert.equal(result.kind, "ok");
    if (result.kind !== "ok") return;
    assert.equal(result.leg.buyerCostMicro, expected);
    assert.equal(followUps, 1);
    assert.deepEqual(logged, [0, 1]);
    assert.equal(
      (result.leg.response as { choices: Array<{ message: { content: string } }> }).choices[0]
        .message.content,
      "done"
    );
    assert.equal(result.usage?.prompt_tokens, 14);
  });
}

for (const failed of [false, true]) {
  test(
    "role accounting isolates the initial leg from a " +
      (failed ? "failed" : "successful") +
      " tool follow-up",
    async () => {
      const invocationId = "loop-legs-" + failed;
      startComboTrace(invocationId, { strategy: "pipeline" });
      const phase = { role: "executor", phase: "execute", target: "openai/gpt-4o" } as const;
      const send = (status: number) =>
        runWithOrchestrationProvider(
          { provider: "openai", model: "gpt-4o", connectionId: "conn-1" },
          async () => 0.8,
          async (_destination, usage) => ({
            costUsd: Number(usage.cost_usd),
            source: "provider-reported",
          }),
          async () => new Response(null, { status })
        );
      await runWithOrchestrationRequest(
        { maxEstimatedCostUsd: 1 },
        null,
        () =>
          runWithOrchestrationPhase(phase, () =>
            runWithOrchestrationCall(async () => {
              const recordFailure = captureOrchestrationUsage();
              const initialLeg = okLeg({
                upstreamResponse: await send(200),
                billingUsage: { prompt_tokens: 10, completion_tokens: 5, cost_usd: 0.1 },
              });
              const result = await applyServerOwnedToolLoopIfNeeded({
                enabled: true,
                stream: false,
                isResponsesEndpoint: false,
                sourceFormat: FORMATS.OPENAI,
                initialLeg,
                sourceBody: { model: "gpt-4o", messages: [{ role: "user", content: "hi" }] },
                skillsModelId: "openai",
                executionContext: {
                  apiKeyId: "k",
                  sessionId: "s",
                  requestId: "r",
                  builtinToolNames: ["memory_search"],
                },
                expectedConnectionId: "conn-1",
                followUpLeg: async () => {
                  const response = await send(failed ? 429 : 200);
                  if (failed)
                    return {
                      kind: "error",
                      result: { success: false, status: 429, response, error: "rate limited" },
                      receipt: { ...receipt(1), httpStatus: 429, usage: null },
                      usage: null,
                    };
                  const usage = { prompt_tokens: 4, completion_tokens: 2, total_tokens: 6 };
                  return okLeg({
                    upstreamResponse: response,
                    response: {
                      choices: [
                        { message: { role: "assistant", content: "done" }, finish_reason: "stop" },
                      ],
                    },
                    usage,
                    billingUsage: { ...usage, cost_usd: 0.2 },
                    receipt: { ...receipt(1), usage },
                  });
                },
                logReceipt: () => {},
                executeServerOwned: async (calls) =>
                  calls.map((c) => ({
                    id: c.id,
                    name: c.name,
                    result: { hits: [] },
                    replayed: false,
                  })),
              });
              assert.equal(result.kind, failed ? "error" : "ok");
              if (result.kind === "error") recordFailure(result.loop.cumulativeUsage, 429);
              if (result.kind === "ok") assert.equal(result.usage?.prompt_tokens, 14);
            })
          ),
        { invocationId, configIdentity: "tool-loop" }
      );
      const attempts = getComboTrace(invocationId)?.orchestrationAttempts;
      assert.deepEqual(
        attempts?.map((attempt) => [
          attempt.status,
          attempt.reportedUsage?.prompt_tokens,
          attempt.costUsd,
        ]),
        [[200, 10, 0.1], failed ? [429, undefined, null] : [200, 4, 0.2]]
      );
    }
  );
}
