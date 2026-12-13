import assert from "node:assert/strict";
import test from "node:test";

import {
  captureOrchestrationUsage,
  observeOrchestrationHttpSend,
  orchestrationCacheScope,
  OrchestrationLimitError,
  runWithOrchestrationCall,
  runWithOrchestrationPhase,
  runWithOrchestrationProvider,
  runWithOrchestrationRequest,
} from "../../open-sse/services/orchestrationRequest.ts";
import { getComboTrace, startComboTrace } from "../../open-sse/services/combo/decisionTrace.ts";
import { dispatchOrchestrationProvider } from "../../open-sse/handlers/chatCore/orchestrationDispatch.ts";
import { resolveReportedServiceTier } from "../../open-sse/handlers/chatCore/serviceTier.ts";
import { retainHttpResponse } from "../../open-sse/utils/providerHttpAttempts.ts";
import { createStreamFailureFinalizers } from "../../open-sse/utils/streamFailureFinalization.ts";
import { isEstimatedUsage } from "../../open-sse/utils/usageTracking.ts";
import {
  reportedFailureUsage,
  toFailureUsageAggregate,
} from "../../open-sse/handlers/chatCore/failureUsage.ts";
import { updatePricing } from "../../src/lib/db/settings/pricing.ts";
import { calculateCostDetailed, orchestrationPricing } from "../../src/lib/usage/costCalculator.ts";

const metadata = { provider: "openai", model: "test-model", connectionId: "test-account" };
const phase = { role: "planner", phase: "plan", target: "openai/test-model" } as const;

const perform = (work: () => Promise<Response>, estimate: number | null = 0.8, price = 0.2) =>
  runWithOrchestrationPhase(phase, () =>
    runWithOrchestrationCall(() =>
      runWithOrchestrationProvider(
        metadata,
        async () => estimate,
        async () => ({ costUsd: price, source: "catalog-usage" }),
        work
      )
    )
  );

function hasLimit(code: string) {
  return (error: unknown) => error instanceof OrchestrationLimitError && error.code === code;
}

test("adapter dispatch covers its first observed send and charges each subsequent send", async () => {
  let httpSends = 0;
  const send = async () => {
    httpSends++;
    return new Response(null);
  };
  await runWithOrchestrationRequest({ maxUpstreamCalls: 2 }, null, async () => {
    await perform(async () => {
      await observeOrchestrationHttpSend(metadata, send);
      return observeOrchestrationHttpSend(metadata, send);
    });
    await assert.rejects(perform(send), hasLimit("orchestration_call_limit"));
  });
  assert.equal(httpSends, 2);
});

test("parallel calls share one hard request budget", async () => {
  let count = 0;
  await runWithOrchestrationRequest({ maxUpstreamCalls: 1 }, null, async () => {
    const results = await Promise.allSettled(
      [0, 1].map(() =>
        perform(async () => {
          count++;
          return new Response(null);
        })
      )
    );
    assert.equal(results.filter((result) => result.status === "fulfilled").length, 1);
    assert.equal(results.filter((result) => result.status === "rejected").length, 1);
  });
  assert.equal(count, 1);
});

test("unpriced requests and fallback after a failed billable dispatch cannot escape the cap", async () => {
  await runWithOrchestrationRequest({ maxEstimatedCostUsd: 1 }, null, async () => {
    const unreachable = async () => assert.fail("provider dispatch must be refused");
    await assert.rejects(perform(unreachable, null), hasLimit("orchestration_price_unavailable"));
    await assert.rejects(
      perform(async () => {
        throw new Error("transport failure");
      }),
      /transport failure/
    );
    await assert.rejects(perform(unreachable), hasLimit("orchestration_cost_limit"));
  });
});

test("reported usage reconciles the selected attempt once and is safe to correlate", async () => {
  const invocationId = "combo-orchestration-budget-test";
  startComboTrace(invocationId, { strategy: "pipeline" });
  await runWithOrchestrationRequest(
    { maxEstimatedCostUsd: 1 },
    null,
    async () => {
      await runWithOrchestrationPhase(phase, () =>
        runWithOrchestrationCall(async () => {
          const record = captureOrchestrationUsage();
          await runWithOrchestrationProvider(
            metadata,
            async () => 0.8,
            async () => ({ costUsd: 0.2, source: "provider-reported" }),
            async () => new Response(null)
          );
          record({ input_tokens: 8, cache_read_input_tokens: 2, output_tokens: 3 }, 200);
          record({ input_tokens: 999 }, 200);
        })
      );
      await perform(async () => new Response(null), 0.5);
    },
    { invocationId, configIdentity: "role-config" }
  );
  const attempts = getComboTrace(invocationId)?.orchestrationAttempts;
  assert.equal(attempts?.length, 2);
  assert.deepEqual(attempts?.[0]?.reportedUsage, {
    input_tokens: 8,
    cache_read_input_tokens: 2,
    output_tokens: 3,
  });
  assert.equal(attempts?.[0]?.costUsd, 0.2);
  assert.equal(attempts?.[0]?.pricingSource, "provider-reported");
  assert.equal(attempts?.[1]?.pricingSource, "catalog-estimate");
  assert.notEqual(attempts?.[0]?.connectionRef, metadata.connectionId);
  assert.equal(attempts?.[1]?.reportedUsage, null);
});

test("caller cancellation is inherited and prevents further roles", async () => {
  const controller = new AbortController();
  await runWithOrchestrationRequest({}, controller.signal, async (signal) => {
    controller.abort();
    assert.equal(signal.aborted, true);
    await assert.rejects(
      async () => await perform(async () => assert.fail("canceled role dispatched")),
      hasLimit("orchestration_canceled")
    );
  });
});

test("cache scopes distinguish role and revision without exposing configuration", () => {
  function scope(configIdentity: string, role: "planner" | "reviewer") {
    return runWithOrchestrationRequest(
      {},
      null,
      () => runWithOrchestrationPhase({ ...phase, role }, orchestrationCacheScope),
      { configIdentity }
    );
  }
  assert.equal(scope("one", "planner"), scope("one", "planner"));
  assert.notEqual(scope("one", "planner"), scope("one", "reviewer"));
  assert.notEqual(scope("one", "planner"), scope("two", "planner"));
  assert.equal(orchestrationCacheScope(), null);
});

const billedModel = "gpt-5.5";
const billedUsage = { input_tokens: 0, output_tokens: 400 };

type TierFixture = {
  bodyTier?: string;
  defaultTier?: string;
  reportedTier?: string;
  exactCost?: number;
};

function dispatchPricedRole(fixture: TierFixture, send: () => void) {
  return runWithOrchestrationPhase(phase, () =>
    runWithOrchestrationCall(async () => {
      const recordUsage = captureOrchestrationUsage();
      await dispatchOrchestrationProvider(
        {
          provider: "codex",
          model: billedModel,
          body: { max_output_tokens: 400, service_tier: fixture.bodyTier },
          providerSpecificData: { requestDefaults: { serviceTier: fixture.defaultTier } },
        },
        orchestrationPricing,
        async () => {
          send();
          return new Response(null);
        }
      );
      const reportedTier = resolveReportedServiceTier("codex", {
        response: { service_tier: fixture.reportedTier },
      });
      const usage =
        fixture.exactCost === undefined
          ? billedUsage
          : { ...billedUsage, cost_usd: fixture.exactCost };
      recordUsage(usage, 200, reportedTier);
    })
  );
}

test("priority admission and reconciliation both charge the ordinary Codex price", async () => {
  await updatePricing({ codex: { [billedModel]: { input: 0, output: 1000 } } });
  let sends = 0;
  const dispatch = () => dispatchPricedRole({ bodyTier: "priority" }, () => sends++);
  const invocationId = "combo-priority-orchestration-budget";
  startComboTrace(invocationId, { strategy: "pipeline" });

  await runWithOrchestrationRequest(
    { maxEstimatedCostUsd: 1 },
    null,
    async () => {
      await dispatch();
      await assert.rejects(dispatch, hasLimit("orchestration_cost_limit"));
    },
    { invocationId }
  );

  assert.equal(sends, 1);
  const attempts = getComboTrace(invocationId)?.orchestrationAttempts;
  assert.equal(attempts?.length, 1);
  assert.equal(attempts[0].estimatedCostUsd, 1);
  assert.equal(attempts[0].costUsd, 1);
});

test("orchestration pricing follows outbound defaults, reported tiers and exact provider cost", async () => {
  await updatePricing({ codex: { [billedModel]: { input: 0, output: 1000 } } });
  const fixtures = [
    { outbound: "standard", billed: "standard" },
    { bodyTier: "flex", outbound: "flex", billed: "flex" },
    { defaultTier: "priority", outbound: "priority", billed: "priority" },
    {
      defaultTier: "flex",
      bodyTier: "priority",
      reportedTier: "flex",
      outbound: "priority",
      billed: "flex",
    },
    {
      bodyTier: "priority",
      reportedTier: "flex",
      exactCost: 0.09,
      outbound: "priority",
      billed: "flex",
    },
  ];
  const invocationId = "combo-orchestration-tier-precedence";
  startComboTrace(invocationId, { strategy: "pipeline" });
  await runWithOrchestrationRequest(
    { maxEstimatedCostUsd: 10, maxUpstreamCalls: fixtures.length },
    null,
    async () => {
      for (const fixture of fixtures) await dispatchPricedRole(fixture, () => undefined);
      await assert.rejects(
        dispatchPricedRole({}, () => assert.fail("extra provider dispatch")),
        hasLimit("orchestration_call_limit")
      );
    },
    { invocationId }
  );
  const attempts = getComboTrace(invocationId)?.orchestrationAttempts;
  assert.equal(attempts?.length, fixtures.length);
  for (const [index, fixture] of fixtures.entries()) {
    const { costUsd: estimated } = await calculateCostDetailed("codex", billedModel, billedUsage, {
      serviceTier: fixture.outbound,
    });
    const usage =
      fixture.exactCost === undefined
        ? billedUsage
        : { ...billedUsage, cost_usd: fixture.exactCost };
    const { costUsd: charged } = await calculateCostDetailed("codex", billedModel, usage, {
      serviceTier: fixture.billed,
    });
    assert.equal(attempts[index].estimatedCostUsd, estimated);
    assert.equal(attempts[index].costUsd, charged);
    assert.equal(
      attempts[index].pricingSource,
      fixture.exactCost === undefined ? "catalog-usage" : "provider-reported"
    );
  }
});

const retryDestination = { ...metadata, provider: "gemini", model: "retry-model" };
const pricingBody = { messages: [{ role: "user", content: "fixture" }], max_tokens: 40 };

function withPricedDispatch(
  pricing: Parameters<typeof dispatchOrchestrationProvider>[1],
  work: () => Promise<Response>
) {
  return runWithOrchestrationPhase(phase, () =>
    runWithOrchestrationCall(async () => {
      const recordUsage = captureOrchestrationUsage();
      const response = await dispatchOrchestrationProvider(
        { ...metadata, body: pricingBody },
        pricing,
        work
      );
      recordUsage({ input_tokens: 3, output_tokens: 5 }, response.status);
    })
  );
}

test("a changed-model physical retry must fit the remaining local allowance before send", async () => {
  for (const [retryPrice, code] of [
    [0.2, "orchestration_cost_limit"],
    [null, "orchestration_price_unavailable"],
  ] as const) {
    const priced: string[] = [];
    let sends = 0;
    await runWithOrchestrationRequest({ maxEstimatedCostUsd: 0.1 }, null, async () => {
      await assert.rejects(
        withPricedDispatch(
          {
            estimate: async (provider, model) => {
              priced.push(`${provider}/${model}`);
              return model === metadata.model ? 0.02 : retryPrice;
            },
            reconcile: async () => null,
          },
          async () => {
            await observeOrchestrationHttpSend(metadata, async () => {
              sends++;
              return new Response(null, { status: 404 });
            });
            return observeOrchestrationHttpSend(retryDestination, async () => {
              sends++;
              return new Response(null);
            });
          }
        ),
        hasLimit(code)
      );
    });
    assert.equal(sends, 1);
    assert.ok(priced.includes(`${metadata.provider}/${metadata.model}`));
    assert.equal(priced.at(-1), "gemini/retry-model");
  }
});

test("estimation and deferred reconciliation use the selected physical retry destination", async () => {
  const otherDestination = { ...metadata, model: "later-unselected" };
  const estimated: Array<{ provider: string; model: string; output: number | null }> = [];
  const reconciled: Array<{ provider: string; model: string }> = [];
  const invocationId = "combo-local-selected-retry";
  startComboTrace(invocationId, { strategy: "pipeline" });

  await runWithOrchestrationRequest(
    { maxEstimatedCostUsd: 0.5, maxUpstreamCalls: 3 },
    null,
    () =>
      withPricedDispatch(
        {
          estimate: async (provider, model, _body, output) => {
            estimated.push({ provider, model, output });
            return model === retryDestination.model ? 0.2 : 0.02;
          },
          reconcile: async (provider, model) => {
            reconciled.push({ provider, model });
            return { costUsd: 0.18, source: "provider-reported" };
          },
        },
        async () => {
          await observeOrchestrationHttpSend(
            metadata,
            async () => new Response(null, { status: 404 })
          );
          const physical = { ...retryDestination, wireMaxOutputTokens: 200 };
          const selected = await observeOrchestrationHttpSend(
            physical,
            async () => new Response("selected")
          );
          await observeOrchestrationHttpSend(
            otherDestination,
            async () => new Response(null, { status: 404 })
          );
          const rewrapped = new Response(selected.body, { status: selected.status });
          retainHttpResponse(selected, rewrapped);
          return rewrapped;
        }
      ),
    { invocationId }
  );

  assert.ok(
    estimated.some(
      ({ provider, model, output }) =>
        provider === retryDestination.provider && model === retryDestination.model && output === 200
    )
  );
  assert.deepEqual(reconciled, [{ provider: "gemini", model: "retry-model" }]);
  assert.deepEqual(
    getComboTrace(invocationId)?.orchestrationAttempts?.map(
      ({ provider, model, estimatedCostUsd, costUsd, status }) => [
        provider,
        model,
        estimatedCostUsd,
        costUsd,
        status,
      ]
    ),
    [
      ["openai", "test-model", 0.02, null, 404],
      ["gemini", "retry-model", 0.2, 0.18, 200],
      ["openai", "later-unselected", 0.02, null, 404],
    ]
  );
});

test("a different first wire destination replaces the adapter reservation and reuses its call", async () => {
  const invocationId = "combo-local-first-reprice";
  startComboTrace(invocationId, { strategy: "pipeline" });
  let sends = 0;
  await runWithOrchestrationRequest(
    { maxEstimatedCostUsd: 0.08, maxUpstreamCalls: 1 },
    null,
    () =>
      withPricedDispatch(
        {
          estimate: async (_provider, model) => (model === metadata.model ? 0.02 : 0.07),
          reconcile: async () => null,
        },
        async () => {
          const response = await observeOrchestrationHttpSend(retryDestination, async () => {
            sends++;
            return new Response(null);
          });
          await assert.rejects(
            observeOrchestrationHttpSend(retryDestination, async () =>
              assert.fail("a rejected second call must not send")
            ),
            hasLimit("orchestration_call_limit")
          );
          return response;
        }
      ),
    { invocationId }
  );
  assert.equal(sends, 1);
  assert.deepEqual(
    getComboTrace(invocationId)?.orchestrationAttempts?.map(
      ({ provider, model, estimatedCostUsd }) => [provider, model, estimatedCostUsd]
    ),
    [["gemini", "retry-model", 0.07]]
  );
});

test("parallel first-send repricing shares one local cost allowance", async () => {
  let sends = 0;
  const pricing = {
    estimate: async (_provider: string, model: string) => (model === metadata.model ? 0.02 : 0.07),
    reconcile: async () => null,
  };
  await runWithOrchestrationRequest({ maxEstimatedCostUsd: 0.12 }, null, async () => {
    const work = () =>
      withPricedDispatch(pricing, () =>
        observeOrchestrationHttpSend(retryDestination, async () => {
          sends++;
          return new Response(null);
        })
      );
    const settled = await Promise.allSettled([work(), work()]);
    assert.equal(settled.filter(({ status }) => status === "fulfilled").length, 1);
    const rejected = settled.find((result) => result.status === "rejected");
    assert.ok(hasLimit("orchestration_cost_limit")(rejected?.reason));
  });
  assert.equal(sends, 1);
});

test("prepared model rewrites govern admission and reconciliation before any observed HTTP send", async () => {
  const invocationId = "combo-rewritten-codex";
  startComboTrace(invocationId, { strategy: "pipeline" });
  const events: string[] = [];
  const dispatch = (requested: string, prepared: string) =>
    runWithOrchestrationPhase(phase, () =>
      runWithOrchestrationCall(async () => {
        const usage = captureOrchestrationUsage();
        await dispatchOrchestrationProvider(
          {
            provider: "codex",
            model: requested,
            body: { model: prepared, service_tier: "priority" },
          },
          {
            estimate: async (_provider, model, _body, _bound, tier) => {
              events.push("estimate " + model + " " + tier);
              return model === "expensive" ? 1.2 : 0.1;
            },
            reconcile: async (_provider, model, _usage, tier) => {
              events.push("reconcile " + model + " " + tier);
              return { costUsd: 0.05, source: "catalog-usage" };
            },
          },
          async () => {
            events.push("sent");
            return new Response(null);
          }
        );
        usage({ input_tokens: 12, output_tokens: 3 }, 200);
      })
    );
  await runWithOrchestrationRequest(
    { maxEstimatedCostUsd: 1 },
    null,
    async () => {
      await assert.rejects(dispatch("cheap", "expensive"), hasLimit("orchestration_cost_limit"));
      await dispatch("expensive", "cheap");
    },
    { invocationId }
  );
  assert.deepEqual(events, [
    "estimate expensive priority",
    "estimate cheap priority",
    "sent",
    "reconcile cheap priority",
  ]);
  assert.deepEqual(
    getComboTrace(invocationId)?.orchestrationAttempts?.map((a) => a.model),
    ["cheap"]
  );
});

for (const source of ["legacy", "mixed", "reported"] as const) {
  test(`failed stream with ${source} counters keeps history separate from provider usage`, async () => {
    const invocationId = "failed-role-" + source;
    startComboTrace(invocationId, { strategy: "pipeline" });
    const partial = {
      prompt_tokens: 12,
      completion_tokens: 4,
      total_tokens: 16,
      ...(source === "legacy"
        ? { estimated: true as const }
        : {
            usage_evidence: {
              input: { source: "reported" },
              output: { source: source === "mixed" ? "estimated" : "reported" },
              cacheRead: { source: "unknown" },
              cacheCreation: { source: "unknown" },
            } as const,
          }),
    };
    let persisted = 0;
    await runWithOrchestrationRequest(
      { maxEstimatedCostUsd: 1 },
      null,
      async () => {
        await runWithOrchestrationPhase(phase, () =>
          runWithOrchestrationCall(async () => {
            const record = captureOrchestrationUsage();
            await runWithOrchestrationProvider(
              metadata,
              async () => 0.8,
              async () => ({ costUsd: 0.1, source: "catalog-usage" }),
              async () => new Response(null)
            );
            createStreamFailureFinalizers({
              isFailureCompletionRecorded: () => false,
              readPartialUsage: () => partial,
              onStreamComplete: ({ partialUsage, status }) =>
                record(isEstimatedUsage(partialUsage) ? null : partialUsage, status),
              persistFailureUsage: (status, _code, aggregate) => {
                persisted++;
                assert.equal(aggregate?.completion_tokens, 4);
                record(reportedFailureUsage(aggregate), status);
              },
            }).onPipelineStreamError({ message: "terminated", statusCode: 502 });
          })
        );
        const retry = () => perform(async () => new Response(null), 0.5);
        if (source === "reported") await retry();
        else await assert.rejects(retry, hasLimit("orchestration_cost_limit"));
      },
      { invocationId }
    );
    assert.equal(persisted, 1);
    const attempt = getComboTrace(invocationId)?.orchestrationAttempts?.[0];
    assert.equal(attempt?.status, 502);
    assert.equal(attempt?.costUsd, source === "reported" ? 0.1 : null);
    assert.equal(attempt?.reportedUsage?.completion_tokens, source === "reported" ? 4 : undefined);
    assert.equal(isEstimatedUsage(toFailureUsageAggregate(partial)), source !== "reported");
  });
}
