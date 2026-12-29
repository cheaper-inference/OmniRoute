import assert from "node:assert/strict";
import test from "node:test";

import { probeEchoTargets, probeEchoTargetsInParallel } from "../../src/lib/proxyEchoTarget.ts";

test("sequential attempts preserve the final non-Error rejection by identity", async () => {
  const last = { reason: "second" };
  let attempts = 0;
  await assert.rejects(
    probeEchoTargets(
      async () => {
        attempts++;
        throw attempts === 1 ? new Error("first") : last;
      },
      5000,
      {}
    ),
    (reason: unknown) => reason === last
  );
  assert.equal(attempts, 2);
});

test("parallel attempts use target order even when the first target rejects last", async () => {
  const first = Promise.withResolvers<never>();
  const last = { reason: "second" };
  let attempts = 0;
  const result = probeEchoTargetsInParallel(
    () => {
      attempts++;
      return attempts === 1 ? first.promise : Promise.reject(last);
    },
    5000,
    {}
  );
  first.reject(new Error("first"));
  await assert.rejects(result, (reason: unknown) => reason === last);
  assert.equal(attempts, 2);
});
