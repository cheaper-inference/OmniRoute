import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// #22071: a priority combo keeps its saved order among the targets whose known
// context limit fits the request. A known-undersized member still triggers the
// context tiering, and it still moves behind the fitting targets, but a fitting
// target with a stored context override no longer jumps ahead of an earlier
// fitting target whose limit comes from the catalog.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-priority-order-22071-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { saveModelsDevCapabilities, clearModelsDevCapabilities } =
  await import("../../src/lib/modelsDevSync.ts");
const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const { setModelContextOverride, removeModelContextOverride } =
  await import("../../src/lib/db/modelContextOverrides.ts");

test.after(() => {
  core.resetDbInstance();
  if (ORIGINAL_DATA_DIR === undefined) {
    delete process.env.DATA_DIR;
  } else {
    process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  }
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test.beforeEach(() => {
  clearModelsDevCapabilities();
});

function capabilityEntry(limitContext: number) {
  return {
    tool_call: true,
    reasoning: false,
    attachment: false,
    structured_output: true,
    temperature: true,
    modalities_input: JSON.stringify(["text"]),
    modalities_output: JSON.stringify(["text"]),
    knowledge_cutoff: null,
    release_date: null,
    last_updated: null,
    status: null,
    family: null,
    open_weights: false,
    limit_context: limitContext,
    limit_input: limitContext,
    limit_output: 4096,
    interleaved_field: null,
  };
}

// Separate providers, so one provider's state never skips another.
const CATALOG_FIT = "unit-22071-paid/opus";
const OVERRIDE_FIT = "unit-22071-free/route";
const UNDERSIZED = "unit-22071-router/auto";

function seedCatalog() {
  saveModelsDevCapabilities({
    "unit-22071-paid": { opus: capabilityEntry(1_000_000) },
    "unit-22071-free": { route: capabilityEntry(1_000_000) },
    "unit-22071-router": { auto: capabilityEntry(32_768) },
  });
  // Written by model discovery, as in the report: the row only says the window fits.
  setModelContextOverride("unit-22071-free", "route", 1_000_000, "auto:discovery");
}

async function runPriority(name: string, models: string[]) {
  const calls: string[] = [];
  const infos: string[] = [];
  const response = await handleComboChat({
    // About 40k estimated tokens: above the undersized 32k member, far below the others.
    body: { messages: [{ role: "user", content: "x".repeat(160_000) }] },
    combo: { name, strategy: "priority", models },
    handleSingleModel: async (_body: Record<string, unknown>, modelStr: string) => {
      calls.push(modelStr);
      return new Response(JSON.stringify({ choices: [{ message: { content: "ok" } }] }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    },
    log: {
      info: (...args: unknown[]) => infos.push(args.map(String).join(" ")),
      warn() {},
      error() {},
      debug() {},
    },
  });
  const tiering = infos.filter((line) => line.includes("tiering reordered targets"));
  return { status: response.status, calls, tiering };
}

test("#22071: priority tries its first fitting target before a later one with a stored override", async () => {
  seedCatalog();
  try {
    const result = await runPriority("priority-22071-saved-order", [
      CATALOG_FIT,
      OVERRIDE_FIT,
      UNDERSIZED,
    ]);
    assert.equal(result.status, 200);
    assert.deepEqual(result.calls, [CATALOG_FIT]);
    assert.deepEqual(result.tiering, [], "the saved order already fits, so nothing moves");
  } finally {
    removeModelContextOverride("unit-22071-free", "route");
  }
});

test("#22071: priority still moves an undersized head behind the fitting targets, in saved order", async () => {
  seedCatalog();
  try {
    const result = await runPriority("priority-22071-undersized-head", [
      UNDERSIZED,
      CATALOG_FIT,
      OVERRIDE_FIT,
    ]);
    assert.equal(result.status, 200);
    assert.deepEqual(result.calls, [CATALOG_FIT]);
    assert.equal(result.tiering.length, 1);
    assert.match(
      result.tiering[0],
      /context-fit tiering reordered targets to unit-22071-paid\/opus, unit-22071-free\/route, unit-22071-router\/auto/
    );
  } finally {
    removeModelContextOverride("unit-22071-free", "route");
  }
});
