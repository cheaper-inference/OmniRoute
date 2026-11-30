import test from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { CompressionWorkerPool } from "../../open-sse/services/compression/compressionWorkerPool.ts";

class FakeWorker extends EventEmitter {
  postMessage(_job: unknown) {}
  ref() {}
  unref() {}
  async terminate() {
    return 0;
  }
}

function nonRetryable(error: unknown): boolean {
  return (error as { retryInProcess?: boolean }).retryInProcess === false;
}

test("asynchronous missing module latches pool and releases queued bodies", async () => {
  let spawned = 0;
  const worker = new FakeWorker();
  const pool = new CompressionWorkerPool({
    size: 1,
    workerFactory: () => {
      spawned++;
      return worker as never;
    },
  });
  const first = pool.run({ messages: [] }, "lite");
  const pending = pool.run({ messages: [] }, "lite");
  worker.emit(
    "error",
    Object.assign(new Error("Cannot find module"), { code: "MODULE_NOT_FOUND" })
  );
  await assert.rejects(first, nonRetryable);
  await assert.rejects(pending, nonRetryable);
  for (let i = 0; i < 40; i++) {
    await assert.rejects(pool.run({ messages: [] }, "lite"), nonRetryable);
  }
  assert.equal(spawned, 1);
  await pool.close();
});

test("synchronous missing module latches pool once", async () => {
  let spawned = 0;
  const pool = new CompressionWorkerPool({
    workerFactory: () => {
      spawned++;
      throw Object.assign(new Error("worker module unavailable"), { code: "ERR_MODULE_NOT_FOUND" });
    },
  });
  await assert.rejects(pool.run({ messages: [] }, "lite"), nonRetryable);
  await assert.rejects(pool.run({ messages: [] }, "lite"), nonRetryable);
  assert.equal(spawned, 1);
  await pool.close();
});
