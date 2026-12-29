// Guard model-failure scope and in-memory lockout in open-sse/services/accountFallback.ts.
import assert from "node:assert/strict";
import test from "node:test";

import {
  classifyLockoutReason,
  classifyLockoutScope,
  clearModelLock,
  getProviderProfile,
  hasPerModelFailureScope,
  hasPerModelQuota,
  isModelLocked,
  recordModelLockoutFailure,
} from "@omniroute/open-sse/services/accountFallback.ts";

import { SPONSOR_PROVIDER_IDS, SPONSOR_RESILIENCE_PEERS } from "./_invariance.ts";

const model = "neutrality-lockout-model";
const failures = [
  { status: 403, error: "Forbidden for this route" },
  { status: 404, error: "Model not found" },
  { status: 429, error: "Too many requests" },
  { status: 503, error: "Service unavailable" },
];

for (const id of SPONSOR_PROVIDER_IDS) {
  const peer = SPONSOR_RESILIENCE_PEERS[id];
  test(`${id} and ${peer} assign identical model lockout scope and backoff`, (t) => {
    t.mock.timers.enable({ apis: ["Date"], now: Date.UTC(2026, 6, 31, 12) });
    assert.equal(
      hasPerModelQuota(id, model),
      hasPerModelQuota(peer, model),
      "registry model scope"
    );
    for (const { status, error } of failures) {
      const connection = `neutrality-model-${id}-${status}`;
      t.after(() => {
        clearModelLock(id, connection, model);
        clearModelLock(peer, connection, model);
      });
      assert.equal(
        hasPerModelFailureScope(id, model, undefined, status, error),
        hasPerModelFailureScope(peer, model, undefined, status, error),
        `${status} model-failure scope`
      );

      const reason = classifyLockoutReason(status, error);
      const scope = classifyLockoutScope(status, error);
      const recordFailure = (provider: string) =>
        recordModelLockoutFailure(
          provider,
          connection,
          model,
          reason,
          status,
          2_000,
          getProviderProfile(provider),
          { scope }
        );

      const sponsoredLock = recordFailure(id);
      assert.ok(isModelLocked(id, connection, model), `${status} sponsor model lock`);
      assert.ok(!isModelLocked(peer, connection, model), `${status} peer lock is independent`);
      assert.deepEqual(sponsoredLock, recordFailure(peer), `${status} first failure`);
      assert.ok(isModelLocked(peer, connection, model), `${status} peer model lock`);
      const repeat = recordFailure(id);
      assert.equal(repeat.failureCount, 2, `${status} repeated failure count`);
      assert.deepEqual(repeat, recordFailure(peer), `${status} repeated failure`);

      for (const provider of [id, peer]) {
        assert.equal(
          isModelLocked(provider, connection, `${model}-sibling`),
          false,
          `${provider} ${status} sibling model`
        );
        assert.equal(
          isModelLocked(provider, `${connection}-sibling`, model),
          false,
          `${provider} ${status} sibling connection`
        );
      }
    }
  });
}
