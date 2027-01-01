import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type {
  AutoComboSpec,
  PreparedVirtualAutoComboInputs,
} from "../../open-sse/services/autoCombo/virtualFactory.ts";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-auto-constrained-pool-"));
const originalDataDir = process.env.DATA_DIR;
const fallbackFlag = "OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL";
const originalFallback = process.env[fallbackFlag];
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const { createVirtualAutoComboFromPrepared } =
  await import("../../open-sse/services/autoCombo/virtualFactory.ts");
const { expandAutoComboCandidatePool } = await import("../../open-sse/services/combo.ts");

let connectionId: string;
let prepared: PreparedVirtualAutoComboInputs;

test.before(async () => {
  const connection = await providers.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "Paid test connection",
    apiKey: "sk-test-paid",
    defaultModel: "gpt-4o-mini",
  });
  connectionId = connection.id as string;
  const paidCandidate = {
    provider: "openai",
    connectionId,
    model: "gpt-4o-mini",
    modelStr: "openai/gpt-4o-mini",
    costPer1MTokens: 1,
    resolvedSupportsVision: false,
    resolvedReasoning: false,
    resolvedSupportsThinking: false,
  };
  prepared = { regularCandidates: [paidCandidate], familyCandidates: [paidCandidate] };
});

test.beforeEach(() => {
  delete process.env[fallbackFlag];
});
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
  if (originalFallback === undefined) delete process.env[fallbackFlag];
  else process.env[fallbackFlag] = originalFallback;
});

const lanes: AutoComboSpec[] = [
  { family: "claude-opus" },
  { family: "claude-sonnet" },
  { family: "claude-haiku" },
  { family: "gpt-sol" },
  { family: "gpt", tier: "free" },
  { family: "gpt", tier: "subscription" },
  { category: "coding", tier: "free" },
  { category: "vision", tier: "free" },
  { category: "reasoning", tier: "free" },
];

for (const spec of lanes) {
  const label = [spec.family ?? spec.category, spec.tier].filter(Boolean).join(":");
  for (const scope of ["unrestricted", "restricted"] as const) {
    test(`empty ${label} does not reintroduce the paid connection (${scope})`, async () => {
      const virtual = await createVirtualAutoComboFromPrepared(prepared, undefined, spec);
      assert.deepEqual(virtual.models, []);
      const expanded = await expandAutoComboCandidatePool(
        [],
        virtual,
        scope === "restricted" ? [connectionId] : null
      );
      assert.deepEqual(expanded, []);
    });
  }
}

test("a constrained lane with no prepared candidates remains empty during later expansion", async () => {
  const empty = { regularCandidates: [], familyCandidates: [] };
  for (const spec of lanes) {
    const virtual = await createVirtualAutoComboFromPrepared(empty, undefined, spec);
    assert.deepEqual(await expandAutoComboCandidatePool([], virtual), []);
    assert.deepEqual(await expandAutoComboCandidatePool([], virtual, [connectionId]), []);
  }
});

test("legacy opt-in broadens category/tier filters but not an explicit model family", async () => {
  process.env[fallbackFlag] = "true";
  const free = await createVirtualAutoComboFromPrepared(prepared, undefined, {
    category: "coding",
    tier: "free",
  });
  assert.ok(free.models.some((model) => model.model === "openai/gpt-4o-mini"));
  for (const spec of [{ family: "claude-opus" }, { family: "gpt", tier: "free" }] as const) {
    const family = await createVirtualAutoComboFromPrepared(prepared, undefined, spec);
    assert.deepEqual(family.models, []);
    assert.deepEqual(await expandAutoComboCandidatePool([], family), []);
  }
});

test("a family with a tier it can meet keeps its models and takes the weights of the tier", async () => {
  const build = (spec: AutoComboSpec) =>
    createVirtualAutoComboFromPrepared(prepared, undefined, spec);
  const [family, cheapFamily, cheapCategory] = await Promise.all([
    build({ family: "gpt" }),
    build({ family: "gpt", tier: "cheap" }),
    build({ category: "chat", tier: "cheap" }),
  ]);
  assert.deepEqual(
    cheapFamily.models.map(({ model }) => model),
    ["openai/gpt-4o-mini"]
  );
  assert.deepEqual(cheapFamily.autoConfig.weights, cheapCategory.autoConfig.weights);
  assert.notDeepEqual(cheapFamily.autoConfig.weights, family.autoConfig.weights);
});

test("unfiltered fast auto retains broad active-catalog expansion", async () => {
  const empty = { regularCandidates: [], familyCandidates: [] };
  const fast = await createVirtualAutoComboFromPrepared(empty, "fast", {
    category: "coding",
    tier: "fast",
  });
  const broad = await expandAutoComboCandidatePool([], fast);
  assert.ok(broad.some((target) => target.provider === "openai"));
  const restricted = await expandAutoComboCandidatePool([], fast, [connectionId]);
  assert.ok(restricted.some((target) => target.connectionId === connectionId));
});
