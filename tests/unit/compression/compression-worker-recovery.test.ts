import assert from "node:assert/strict";
import test from "node:test";

import { CompressionWorkerError } from "../../../open-sse/services/compression/compressionWorkerPool.ts";
import { __resetCompressionFailOpenNotifierForTests } from "../../../open-sse/services/compression/failOpenNotifier.ts";
import { shouldRetryCompressionInProcess } from "../../../open-sse/services/compression/workerFailureRecovery.ts";

test("pool failures retain their retry decision without a second fail-open notice", (t) => {
  __resetCompressionFailOpenNotifierForTests();
  t.after(__resetCompressionFailOpenNotifierForTests);
  const warn = t.mock.method(console, "warn", () => {});
  const timeout = new CompressionWorkerError("timeout", false);
  const startup = new CompressionWorkerError("worker unavailable", true);
  assert.equal(shouldRetryCompressionInProcess(timeout), false);
  assert.equal(shouldRetryCompressionInProcess(startup), true);
  assert.equal(warn.mock.callCount(), 0);
});

test("failures before pool creation allow local retry and notify once per distinct detail", (t) => {
  __resetCompressionFailOpenNotifierForTests();
  t.after(__resetCompressionFailOpenNotifierForTests);
  const notices: string[] = [];
  t.mock.method(console, "warn", (message: string) => notices.push(message));
  const missing = new Error("worker module unavailable");
  assert.equal(shouldRetryCompressionInProcess(missing), true);
  assert.equal(shouldRetryCompressionInProcess(missing), true);
  assert.equal(shouldRetryCompressionInProcess("worker initialization failed"), true);
  assert.equal(notices.length, 2);
  assert.match(notices[0], /worker module unavailable/);
  assert.match(notices[1], /worker initialization failed/);
});
