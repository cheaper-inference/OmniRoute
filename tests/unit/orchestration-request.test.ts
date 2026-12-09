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
