import assert from "node:assert/strict";
import test from "node:test";
import { runNonStreamingProviderLeg } from "../../open-sse/handlers/chatCore/nonStreamingProviderLeg.ts";
import {
  bindAgentRequestContext,
  runWithAgentRequestContext,
} from "../../open-sse/services/agentRequestContext.ts";
import {
  dispatchSharedOrchestration,
  runWithSharedAttemptCall,
} from "../../open-sse/services/sharedOrchestrationDispatch.ts";
import { readActivityUsage } from "../../src/lib/db/orchestrationActivityUsage.ts";
import {
  getPromptCacheCreationTokensOrNull,
  getPromptCacheReadTokensOrNull,
} from "../../src/lib/usage/tokenAccounting.ts";
import { baseInput } from "./_helpers/nonStreamingProviderLegFixtures.ts";

async function runClaudeLeg(cacheCounters = {}) {
  const receipts: unknown[] = [];
  const provider = "claude";
  const model = "claude-haiku-4-5";
  const transformedBody = { model, messages: [{ role: "user", content: "Say hello." }] };
  const upstream = {
    id: "msg-test",
    type: "message",
    model,
    role: "assistant",
    content: [{ type: "text", text: "Hello." }],
    stop_reason: "end_turn",
    usage: { input_tokens: 10, output_tokens: 7, ...cacheCounters },
  };
  const result = await runWithAgentRequestContext(() => {
    bindAgentRequestContext({
      profileId: "fixture-profile",
      profileRevision: 1,
      ownerMode: "native",
      scopeId: null,
      namespaceRef: "fixture-namespace",
      conversationRef: "fixture-conversation",
      actorRef: "fixture-actor",
      parentActorRef: null,
      requestId: "fixture-request",
      requestedRoute: "fixture-route",
      requestClass: "main",
      admission: null,
      activity: {
        recordAttempt(attempt) {
          if (attempt.usage) receipts.push(attempt.usage);
        },
        finishRequest() {},
      },
    });
    return runWithSharedAttemptCall(() =>
      runNonStreamingProviderLeg(
        baseInput({
          provider,
          model,
          sourceBody: transformedBody,
          translatedBody: transformedBody,
          sourceFormat: "claude",
          targetFormat: "claude",
          clientResponseFormat: "claude",
          executeProviderRequest: () =>
            dispatchSharedOrchestration(
              { provider, model },
              { estimate: async () => null, reconcile: async () => null },
              new AbortController().signal,
              async () => ({
                response: Response.json(upstream),
                url: "https://example.invalid/v1/messages",
                headers: {},
                transformedBody,
              })
            ),
        })
      )
    );
  });
  assert.equal(result.kind, "ok");
  if (result.kind !== "ok") throw new Error("Expected a successful Claude leg");
  await new Promise<void>((resolve) => setImmediate(resolve));
  assert.equal(receipts.length, 1);
  return { activity: readActivityUsage(receipts[0]), billingUsage: result.billingUsage };
}

test("Claude non-stream activity keeps missing cache counters unknown and records explicit zero", async () => {
  const missing = await runClaudeLeg();
  assert.equal(getPromptCacheReadTokensOrNull(missing.billingUsage), 0);
  assert.equal(getPromptCacheCreationTokensOrNull(missing.billingUsage), 0);
  assert.equal(missing.activity.cacheReadEvidence, "unreported");
  assert.equal(missing.activity.usage?.cacheReadTokens, null);
  assert.equal(missing.activity.usage?.cacheWriteTokens, null);

  const zero = await runClaudeLeg({ cache_read_input_tokens: 0, cache_creation_input_tokens: 0 });
  assert.equal(zero.activity.cacheReadEvidence, "zero");
  assert.equal(zero.activity.usage?.cacheReadTokens, 0);
  assert.equal(zero.activity.usage?.cacheWriteTokens, 0);
});
