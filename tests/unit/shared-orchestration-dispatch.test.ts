import { markDefinitelyUnsentProviderResponse } from "../../open-sse/services/providerDispatchEvidence.ts";
import assert from "node:assert/strict";
import test from "node:test";
import {
  bindAgentRequestContext,
  runWithAgentRequestContext,
} from "../../open-sse/services/agentRequestContext.ts";
import {
  SharedOrchestrationLimitError,
  type SharedOrchestrationAdmission,
} from "../../open-sse/services/orchestrationTaskBudget.ts";
import {
  captureSharedAttemptUsage,
  dispatchSharedOrchestration,
  observeSharedOrchestrationSend,
  runWithSharedAttemptCall,
} from "../../open-sse/services/sharedOrchestrationDispatch.ts";

const target = { provider: "openai", model: "fixture-model", connectionId: "fixture-connection" };

function harness() {
  const reserved: string[] = [];
  const finished: Array<[string, string]> = [];
  const settled: Array<[string, number | null]> = [];
  const provenUnsent: string[] = [];
  let canceled = false;
  let confirmations = 0;
  const admission: SharedOrchestrationAdmission = {
    scopeId: "fixture-binding",
    mode: "native-prompt-enforcement",
    deadlineAt: null,
    maxEstimatedCostUsd: 4,
    reserve(attempt) {
      reserved.push(attempt.id);
      return { attemptId: attempt.id, fence: 0, expiresAt: 1000 };
    },
    reprice(_lease, estimate) {
      if (estimate !== null && estimate > 4) {
        throw new SharedOrchestrationLimitError(
          429,
          "shared_orchestration_cost_limit",
          "Cost cap exceeded"
        );
      }
    },
    beginSend() {},
    finish(lease, result) {
      finished.push([lease.attemptId, result.outcome]);
      if (result.trustedLocalRefusal) provenUnsent.push(lease.attemptId);
    },
    reconcile(lease, result) {
      settled.push([lease.attemptId, result.costUsd]);
    },
    checkAndRenew() {
      if (canceled)
        throw new SharedOrchestrationLimitError(
          499,
          "shared_orchestration_cancelled",
          "Scope canceled"
        );
    },
  };
  const pricing = {
    async estimate(destination: { wireMaxOutputTokens?: number }) {
      return destination.wireMaxOutputTokens === 512 ? 5 : 1;
    },
    async reconcile() {
      confirmations++;
      return { costUsd: 0, source: "catalog-usage" };
    },
  };
  return {
    reserved,
    finished,
    settled,
    provenUnsent,
    get confirmations() {
      return confirmations;
    },
    cancel() {
      canceled = true;
    },
    run<T>(action: () => T): T {
      return runWithAgentRequestContext(() => {
        bindAgentRequestContext({
          profileId: "fixture-profile",
          profileRevision: 1,
          ownerMode: "gateway",
          scopeId: admission.scopeId,
          namespaceRef: "fixture-namespace",
          conversationRef: "fixture-conversation",
          actorRef: "fixture-actor",
          parentActorRef: null,
          requestId: "fixture-request",
          requestedRoute: "fixture-route",
          requestClass: "main",
          admission,
        });
        return runWithSharedAttemptCall(action);
      });
    },
    dispatch: (work: () => Promise<Response>) =>
      dispatchSharedOrchestration(target, pricing, new AbortController().signal, work),
  };
}

const tick = () => new Promise<void>((resolve) => setImmediate(resolve));

test("observable retries reserve separately and settle only the selected attempt", async () => {
  const h = harness();
  await h.run(async () => {
    const report = captureSharedAttemptUsage();
    const response = await h.dispatch(async () => {
      const failed = await observeSharedOrchestrationSend(
        target,
        async () => new Response(null, { status: 503 })
      );
      assert.equal(failed.status, 503);
      return observeSharedOrchestrationSend(target, async () => new Response("ready"));
    });
    assert.equal(await response.text(), "ready");
    report({ input_tokens: 4, output_tokens: 2 }, 200);
    await tick();
  });
  assert.equal(new Set(h.reserved).size, 2);
  assert.deepEqual(h.finished, [
    [h.reserved[0], "failed"],
    [h.reserved[1], "completed"],
  ]);
  assert.deepEqual(h.settled, [[h.reserved[1], 0]]);
});

test("a cancel observed during an active response errors the body and releases the lease", async () => {
  const h = harness();
  let upstreamCanceled = false;
  await h.run(async () => {
    const response = await h.dispatch(() =>
      observeSharedOrchestrationSend(
        target,
        async () =>
          new Response(
            new ReadableStream<Uint8Array>({
              cancel() {
                upstreamCanceled = true;
              },
            })
          )
      )
    );
    const body = response.text();
    h.cancel();
    const keepAlive = setTimeout(() => {}, 5_000);
    try {
      await assert.rejects(body, /Scope canceled/);
    } finally {
      clearTimeout(keepAlive);
    }
  });
  assert.equal(upstreamCanceled, true);
  assert.equal(h.reserved.length, 1);
  assert.deepEqual(h.finished, [[h.reserved[0], "canceled"]]);
});

test("missing usage conserves an unconfirmed reservation", async () => {
  const h = harness();
  await h.run(async () => {
    const report = captureSharedAttemptUsage();
    await h.dispatch(async () => new Response(null, { status: 503 }));
    report({}, 503);
    await tick();
  });
  assert.equal(h.confirmations, 0);
  assert.deepEqual(h.settled, [[h.reserved[0], null]]);
});

test("final wire output increases reprice the same lease before its first send", async () => {
  const h = harness();
  let sent = false;
  await h.run(async () => {
    await assert.rejects(
      h.dispatch(() =>
        observeSharedOrchestrationSend({ ...target, wireMaxOutputTokens: 512 }, async () => {
          sent = true;
          return new Response("should not send");
        })
      ),
      /Cost cap exceeded/
    );
  });
  assert.equal(sent, false);
  assert.equal(h.reserved.length, 1);
});

test("only server-owned local refusal evidence with zero observed sends releases a marked lease", async () => {
  const h = harness();
  await h.run(async () => {
    await h.dispatch(async () =>
      markDefinitelyUnsentProviderResponse(new Response(null, { status: 403 }))
    );
    await h.dispatch(async () => new Response(null, { status: 403 }));
    await h.dispatch(async () => {
      const response = await observeSharedOrchestrationSend(
        target,
        async () => new Response(null, { status: 403 })
      );
      return markDefinitelyUnsentProviderResponse(response);
    });
  });
  assert.equal(h.reserved.length, 3);
  assert.deepEqual(h.provenUnsent, [h.reserved[0]]);
});
