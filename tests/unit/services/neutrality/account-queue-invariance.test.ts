// The per-account queue follows the registry's accountQueue declaration, never a provider name.
import assert from "node:assert/strict";
import test from "node:test";

import {
  getRegisteredProviders,
  getRegistryEntry,
} from "@omniroute/open-sse/config/providerRegistry.ts";
import {
  __setAccountQueuePoliciesForTests,
  getAccountQueuePolicy,
  resolveQueuedAccountCap,
} from "@omniroute/open-sse/services/accountQueuePolicy.ts";
import {
  acquire,
  buildAccountSemaphoreKey,
  resetAll,
} from "@omniroute/open-sse/services/accountSemaphore.ts";
import { isUnqueueableAccount } from "@omniroute/open-sse/services/combo/accountQueue.ts";
import { resolvePersistedRetryCooldown } from "@omniroute/open-sse/services/combo/persistedConnectionCooldown.ts";
import { resolveAccountSemaphoreMaxConcurrency } from "@omniroute/open-sse/handlers/chatCore/executorHelpers.ts";

const declared = "neutrality-queued-provider";
const plain = "neutrality-plain-provider";

test.beforeEach(() => {
  __setAccountQueuePoliciesForTests({
    [declared]: { maxWaitMs: 30_000, maxDepth: 20 },
    [plain]: null,
  });
});
test.afterEach(() => {
  __setAccountQueuePoliciesForTests(null);
  resetAll();
});

test("only the registry entries that declare accountQueue carry one", () => {
  const declaring = getRegisteredProviders()
    .filter((id) => getRegistryEntry(id)?.accountQueue)
    .sort();
  assert.deepEqual(declaring, ["kimi-coding", "kimi-coding-apikey"]);
  for (const id of declaring) {
    assert.deepEqual(getAccountQueuePolicy(id), { maxWaitMs: 30_000, maxDepth: 20 });
  }
  assert.equal(getAccountQueuePolicy("openai"), null);
});

test("an occupied account waits in the queue only for a provider that declares it", async () => {
  for (const provider of [declared, plain]) {
    const key = buildAccountSemaphoreKey({ provider, accountKey: "fixture-account" });
    const release = await acquire(key, { maxConcurrency: 1 });
    try {
      assert.equal(isUnqueueableAccount(provider, "fixture-account", 1), provider === plain);
    } finally {
      release();
    }
  }
});

test("a declared queue defaults an account without a saved cap to one request at a time", () => {
  assert.equal(resolveQueuedAccountCap(declared, "fixture-account", null, null), 1);
  assert.equal(resolveAccountSemaphoreMaxConcurrency({}, true, declared), 1);
  assert.equal(resolveAccountSemaphoreMaxConcurrency({}, true, plain), null);
  const saved = { maxConcurrent: 2, rateLimitMaxConcurrent: 5 };
  assert.equal(resolveAccountSemaphoreMaxConcurrency(saved, true, declared), 2);
  assert.equal(resolveAccountSemaphoreMaxConcurrency(saved, true, plain), 5);
});

test("a persisted contention cooldown is waited out only under a declared queue", async () => {
  const untilMs = Date.now() + 60_000;
  const retry = (provider: string) =>
    resolvePersistedRetryCooldown(
      { connectionId: "fixture-account", modelStr: "neutrality-fixture-model" },
      async () => ({
        id: "fixture-account",
        provider,
        isActive: true,
        testStatus: "rate_limited",
        lastErrorType: "concurrency_limited",
        errorCode: 429,
        rateLimitedUntil: new Date(untilMs).toISOString(),
      }),
      true
    );
  assert.deepEqual((await retry(declared)).cooldown, {
    reason: "concurrency_limited",
    untilMs,
  });
  assert.equal((await retry(plain)).cooldown, undefined);
});
