import assert from "node:assert/strict";
import test from "node:test";

import {
  createRunState,
  finalizeRun,
  revokeRun,
} from "../../../../bin/cli/launch/core/pipeline/run-state.mjs";

test("finalizeRun releases the gateway after a failed revoke and reports both failures in order", async () => {
  const events: string[] = [];
  const session = {};
  const run = {
    ...createRunState((warning: string) => events.push(warning)),
    heartbeat: { stop: () => events.push("stop") },
    session,
    client: {
      async revoke(target: object) {
        assert.equal(target, session);
        events.push("revoke");
        throw new Error("offline");
      },
    },
    gateway: {
      async release() {
        events.push("release");
        throw new Error("busy");
      },
    },
  };
  await finalizeRun(run);
  await revokeRun(run);
  assert.deepEqual(events, [
    "stop",
    "revoke",
    "could not revoke the launch session: offline",
    "release",
    "gateway release failed: busy",
  ]);
});

test("finalizeRun handles failures without a message and still finishes cleanup", async () => {
  const warnings: string[] = [];
  await finalizeRun({
    ...createRunState((warning: string) => warnings.push(warning)),
    session: {},
    client: { revoke: () => Promise.reject(null) },
    gateway: { release: () => Promise.reject(undefined) },
  });
  assert.deepEqual(warnings, [
    "could not revoke the launch session: error",
    "gateway release failed: error",
  ]);
});

test("finalizeRun waits for a late orphan before releasing the gateway", async () => {
  const events: string[] = [];
  const orphan = {};
  const pending = Promise.withResolvers<{ ok: boolean; value: object }>();
  const finishing = finalizeRun({
    ...createRunState(assert.fail),
    orphanMint: pending.promise,
    client: {
      async revoke(target: object) {
        assert.equal(target, orphan);
        events.push("orphan");
      },
    },
    gateway: { release: async () => events.push("release") },
  });
  await new Promise<void>((resolve) => setImmediate(resolve));
  assert.deepEqual(events, []);
  pending.resolve({ ok: true, value: orphan });
  await finishing;
  assert.deepEqual(events, ["orphan", "release"]);
});

test("finalizeRun honors an explicit keep decision while releasing the gateway", async () => {
  const events: string[] = [];
  await finalizeRun({
    ...createRunState(assert.fail),
    session: {},
    revokeOnExit: false,
    client: { revoke: async () => events.push("revoke") },
    gateway: { release: async () => events.push("release") },
  });
  assert.deepEqual(events, ["release"]);
});

test("finalizeRun stays silent when startup stopped before gateway acquisition", async () => {
  const warnings: string[] = [];
  const run = createRunState((warning: string) => warnings.push(warning));
  await finalizeRun(run);
  assert.deepEqual(warnings, []);
  assert.equal(run.revoked, false);
});
