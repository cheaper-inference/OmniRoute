// #23107: the provider pipeline's markAccountSemaphoreBlocked hook passed an epoch
// deadline (Date.now() + 60_000) to markBlocked, which reads a number as a duration
// and adds Date.now() again. A one-minute block became a deadline decades away.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, it } from "node:test";

import {
  acquire,
  buildAccountSemaphoreKey,
  getStats,
  markBlocked,
  PIPELINE_ACCOUNT_BLOCK_MS,
  resetAll,
} from "../../open-sse/services/accountSemaphore";

afterEach(() => {
  resetAll();
});

/**
 * Milliseconds between `startedAt` and the gate's reported block deadline.
 *
 * @param key - Semaphore gate key.
 * @param startedAt - Epoch milliseconds read before the block was applied.
 * @returns The block length in milliseconds.
 */
function blockLengthMs(key: string, startedAt: number): number {
  const blockedUntil = getStats()[key]?.blockedUntil;
  assert.ok(blockedUntil, "blockedUntil should be set");
  return Date.parse(blockedUntil) - startedAt;
}

/**
 * Read a chat-core handler source file.
 *
 * @param relativePath - Path under open-sse/handlers/chatCore.
 * @returns The file contents.
 */
function readHandlerSource(relativePath: string): string {
  return fs.readFileSync(
    path.resolve(import.meta.dirname, "../../open-sse/handlers/chatCore", relativePath),
    "utf8"
  );
}

describe("account semaphore pipeline block (#23107)", () => {
  it("blocks for one minute, not until an epoch-sized deadline", () => {
    const key = buildAccountSemaphoreKey({ provider: "codex", accountKey: "fixture-account" });
    const startedAt = Date.now();

    markBlocked(key, PIPELINE_ACCOUNT_BLOCK_MS);

    const length = blockLengthMs(key, startedAt);
    assert.equal(PIPELINE_ACCOUNT_BLOCK_MS, 60_000);
    assert.ok(length >= 60_000, `block too short: ${length}ms`);
    assert.ok(length < 70_000, `block too long: ${length}ms`);
  });

  it("keeps the concurrency cap of an existing gate", async () => {
    const key = buildAccountSemaphoreKey({ provider: "codex", accountKey: "fixture-cap" });
    await acquire(key, { maxConcurrency: 3, timeoutMs: 200 });

    markBlocked(key, PIPELINE_ACCOUNT_BLOCK_MS);

    const stats = getStats()[key];
    assert.equal(stats.maxConcurrency, 3);
    assert.equal(stats.running, 1);
  });

  it("reads a number as a duration and a Date or string as an absolute deadline", () => {
    const startedAt = Date.now();
    const deadline = startedAt + 30_000;

    markBlocked("account:fixture:number", 30_000);
    markBlocked("account:fixture:date", new Date(deadline));
    markBlocked("account:fixture:string", new Date(deadline).toISOString());

    const numberLength = blockLengthMs("account:fixture:number", startedAt);
    assert.ok(numberLength >= 30_000 && numberLength < 40_000, `number: ${numberLength}ms`);
    assert.equal(blockLengthMs("account:fixture:date", startedAt), 30_000);
    assert.equal(blockLengthMs("account:fixture:string", startedAt), 30_000);
  });

  for (const file of ["streamingResponse.ts", "nonStreamingResponse.ts"]) {
    it(`${file} passes the block duration to the semaphore hook`, () => {
      const source = readHandlerSource(file);
      const calls = source.match(/markAccountSemaphoreBlocked\(key,[^)]*\)/g) ?? [];

      assert.deepEqual(calls, ["markAccountSemaphoreBlocked(key, PIPELINE_ACCOUNT_BLOCK_MS)"]);
    });
  }
});
