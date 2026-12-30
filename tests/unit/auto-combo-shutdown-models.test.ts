/**
 * The auto pool dropped only the ids that the lifecycle snapshot marks as retired. A model past the
 * shutdown date of its vendor stayed in it, was picked, and the request was refused before it left.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import type { ResolvedComboTarget } from "../../open-sse/services/combo/types.ts";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "auto-shutdown-models-"));
process.env.DATA_DIR = dataDir;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { buildAutoCandidates } = await import("../../open-sse/services/combo.ts");
const { __setModelLifecycleClockForTests } =
  await import("../../open-sse/services/modelLifecycle.ts");
const { setCustomAliases } = await import("../../open-sse/services/modelDeprecation.ts");

const SHUT_DOWN = "o3-mini"; // OpenAI, 2026-10-23
const RUNNING = "gpt-6.2-sol";

const at = (day: string) => __setModelLifecycleClockForTests(() => Date.parse(day));

test.beforeEach(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
  fs.mkdirSync(dataDir, { recursive: true });
  setCustomAliases({});
  at("2026-12-30");
});

test.after(() => {
  __setModelLifecycleClockForTests(null);
  setCustomAliases({});
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

function seed(provider: string, baseUrl?: string) {
  return createProviderConnection({
    provider,
    name: `${provider} ${baseUrl ?? "vendor"}`,
    authType: "apikey",
    apiKey: `sk-test-${baseUrl ? "custom" : "vendor"}`,
    isActive: true,
    testStatus: "active",
    ...(baseUrl ? { providerSpecificData: { baseUrl } } : {}),
  });
}

function target(provider: string, model: string): ResolvedComboTarget {
  const modelStr = `${provider}/${model}`;
  return {
    kind: "model",
    provider,
    providerId: provider,
    modelStr,
    stepId: modelStr,
    executionKey: modelStr,
    connectionId: null,
    weight: 1,
    label: null,
  };
}

async function pool(...targets: ResolvedComboTarget[]) {
  const candidates = await buildAutoCandidates(targets, "auto");
  return [...new Set(candidates.map((candidate) => candidate.model))].sort();
}

test("auto leaves out a model past its shutdown date", async () => {
  await seed("openai");
  assert.deepEqual(await pool(target("openai", SHUT_DOWN), target("openai", RUNNING)), [RUNNING]);
});

test("auto still offers the model until that date", async () => {
  await seed("openai");
  at("2026-10-22");
  assert.deepEqual(await pool(target("openai", SHUT_DOWN), target("openai", RUNNING)), [
    RUNNING,
    SHUT_DOWN,
  ]);
});

test("the date of the vendor does not bind a reseller of the same id", async () => {
  await seed("openai");
  await seed("openrouter");
  assert.deepEqual(await pool(target("openrouter", SHUT_DOWN), target("openai", RUNNING)), [
    RUNNING,
    SHUT_DOWN,
  ]);
});

test("nor an account of the vendor that points to another server", async () => {
  await seed("openai", "https://llm.example.com/v1");
  assert.deepEqual(await pool(target("openai", SHUT_DOWN), target("openai", RUNNING)), [
    RUNNING,
    SHUT_DOWN,
  ]);
});

test("nor a model the user points to a running one with an alias", async () => {
  await seed("openai");
  setCustomAliases({ [SHUT_DOWN]: RUNNING });
  assert.deepEqual(await pool(target("openai", SHUT_DOWN), target("openai", RUNNING)), [
    RUNNING,
    SHUT_DOWN,
  ]);
});

test("an alias to a shut down model leaves the pool with it", async () => {
  await seed("openai");
  setCustomAliases({ "my-model": SHUT_DOWN });
  assert.deepEqual(await pool(target("openai", "my-model"), target("openai", RUNNING)), [RUNNING]);
});

test("a pool with only shut down models keeps them, so the client reads what to use instead", async () => {
  await seed("openai");
  assert.deepEqual(await pool(target("openai", SHUT_DOWN)), [SHUT_DOWN]);
});
