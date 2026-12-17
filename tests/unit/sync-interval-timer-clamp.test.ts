import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-sync-interval-clamp-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");

const libDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../src/lib");
const MAX_TIMER_DELAY_MS = 2_147_483_647;
// 30 days in seconds: above 2^31-1 ms, which Node arms as a 1ms timer.
const THIRTY_DAYS_IN_SECONDS = String(30 * 24 * 60 * 60);

async function importFresh(file: string) {
  return import(`${pathToFileURL(path.join(libDir, file)).href}?case=${Date.now()}-${Math.random()}`);
}

test.after(() => {
  delete process.env.PRICING_SYNC_INTERVAL;
  delete process.env.MODELS_DEV_SYNC_INTERVAL;
  delete process.env.ARENA_ELO_SYNC_INTERVAL;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a PRICING_SYNC_INTERVAL past the timer range is clamped, not turned into a 1ms loop", async () => {
  process.env.PRICING_SYNC_INTERVAL = THIRTY_DAYS_IN_SECONDS;
  const pricingSync = await importFresh("pricingSync.ts");
  assert.equal(pricingSync.getSyncStatus().intervalMs, MAX_TIMER_DELAY_MS);
});

test("a MODELS_DEV_SYNC_INTERVAL past the timer range is clamped, not turned into a 1ms loop", async () => {
  process.env.MODELS_DEV_SYNC_INTERVAL = THIRTY_DAYS_IN_SECONDS;
  const modelsDevSync = await importFresh("modelsDevSync.ts");
  assert.equal(modelsDevSync.getSyncStatus().intervalMs, MAX_TIMER_DELAY_MS);
});

test("an ARENA_ELO_SYNC_INTERVAL past the timer range is clamped, not turned into a 1ms loop", async () => {
  process.env.ARENA_ELO_SYNC_INTERVAL = THIRTY_DAYS_IN_SECONDS;
  const arenaEloSync = await importFresh("arenaEloSync.ts");
  assert.equal(arenaEloSync.getArenaEloSyncStatus().intervalMs, MAX_TIMER_DELAY_MS);
});
