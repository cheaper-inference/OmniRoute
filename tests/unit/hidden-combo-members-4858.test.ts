import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// Saved combo members stay stored when a model is hidden. The read APIs must
// say which members are hidden for the endpoint that would skip them, and
// showing the model again must clear that mark without rewriting the combo.

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-hidden-combo-members-"));
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const combosRoute = await import("../../src/app/api/combos/route.ts");
const comboByIdRoute = await import("../../src/app/api/combos/[id]/route.ts");
const builderRoute = await import("../../src/app/api/combos/builder/options/route.ts");

async function editorMark() {
  const mark = await import("../../src/lib/combos/hiddenComboMemberMark.ts");
  return mark;
}

type HiddenMember = { model: string; endpoint: string; stepId: string | null };

type ListedCombo = {
  id: string;
  name: string;
  models: unknown;
  hiddenMembers?: HiddenMember[];
};

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(dataDir, { recursive: true });
}

test.beforeEach(async () => {
  await resetStorage();
});

test.after(async () => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function hide(provider: string, model: string, modality?: string) {
  modelsDb.mergeModelCompatOverride(
    provider,
    model,
    modality ? { isHidden: true, modality } : { isHidden: true }
  );
}

function show(provider: string, model: string, modality?: string) {
  modelsDb.mergeModelCompatOverride(
    provider,
    model,
    modality ? { isHidden: false, modality } : { isHidden: false }
  );
}

async function storedShape(name: string) {
  const combo = (await combosDb.getCombos()).find((entry) => entry.name === name);
  return JSON.stringify({ models: combo?.models, routes: combo?.routes ?? null });
}

async function listCombos() {
  const response = await combosRoute.GET(new Request("http://localhost/api/combos"));
  assert.equal(response.status, 200);
  const body = (await response.json()) as { combos: ListedCombo[] };
  return body.combos;
}

function comboNamed(combos: ListedCombo[], name: string) {
  const combo = combos.find((entry) => entry.name === name);
  assert.ok(combo, `missing combo ${name}`);
  return combo;
}

function flagged(combo: { hiddenMembers?: HiddenMember[] }, endpoint: string) {
  return (combo.hiddenMembers ?? [])
    .filter((member) => member.endpoint === endpoint)
    .map((member) => member.model)
    .sort();
}

test("hiding a member flags it on the combo APIs and unhiding clears the flag without a rewrite", async () => {
  await combosDb.createCombo({
    name: "fallback-pool",
    models: [{ provider: "openai", model: "gpt-4o-mini" }],
  });
  await combosDb.createCombo({
    name: "routing-mix",
    models: [
      { provider: "openai", model: "shared-model" },
      { provider: "openai", model: "gpt-4o-mini" },
      { kind: "provider-wildcard", providerId: "openai", modelPattern: "*" },
      "fallback-pool",
    ],
  });
  const before = await storedShape("routing-mix");

  hide("openai", "shared-model");

  const listed = comboNamed(await listCombos(), "routing-mix");
  assert.deepEqual(flagged(listed, "chat"), ["openai/shared-model"]);
  assert.deepEqual(listed.models, JSON.parse(before).models);
  assert.equal(await storedShape("routing-mix"), before);
  assert.equal(
    (await combosDb.getCombos()).find((entry) => entry.name === "routing-mix")?.hiddenMembers,
    undefined
  );

  const byIdResponse = await comboByIdRoute.GET(
    new Request(`http://localhost/api/combos/${listed.id}`),
    { params: Promise.resolve({ id: listed.id }) }
  );
  assert.equal(byIdResponse.status, 200);
  const byId = (await byIdResponse.json()) as ListedCombo;
  assert.deepEqual(flagged(byId, "chat"), ["openai/shared-model"]);
  assert.deepEqual(byId.models, listed.models);

  const builderResponse = await builderRoute.GET(
    new Request("http://localhost/api/combos/builder/options")
  );
  assert.equal(builderResponse.status, 200);
  const builder = (await builderResponse.json()) as {
    hiddenComboRefs?: Array<{ comboName?: string; model?: string; endpoint?: string }>;
  };
  assert.deepEqual(
    (builder.hiddenComboRefs ?? [])
      .filter((ref) => ref.comboName === "routing-mix")
      .map((ref) => [ref.endpoint, ref.model])
      .sort(),
    [["chat", "openai/shared-model"]]
  );

  const { buildHiddenModelSet, isHiddenComboStep } = await editorMark();
  const hiddenForEditor = buildHiddenModelSet(builder.hiddenComboRefs, "chat");
  assert.equal(
    isHiddenComboStep({ providerId: "openai", model: "shared-model" }, hiddenForEditor),
    true
  );
  assert.equal(
    isHiddenComboStep({ providerId: "openai", model: "gpt-4o-mini" }, hiddenForEditor),
    false
  );
  assert.equal(
    isHiddenComboStep(
      { kind: "provider-wildcard", providerId: "openai", modelPattern: "*" },
      hiddenForEditor
    ),
    false
  );
  assert.equal(
    isHiddenComboStep({ kind: "combo-ref", comboName: "fallback-pool" }, hiddenForEditor),
    false
  );

  show("openai", "shared-model");

  const restored = comboNamed(await listCombos(), "routing-mix");
  assert.deepEqual(flagged(restored, "chat"), []);
  assert.equal(await storedShape("routing-mix"), before);
});

test("a modality-scoped hide flags only the combo plan for that endpoint", async () => {
  await combosDb.createCombo({
    name: "modality-mix",
    models: [{ provider: "openai", model: "shared-model" }],
    routes: {
      images: {
        strategy: "priority",
        models: [{ provider: "openai", model: "shared-model" }],
      },
    },
  });
  const before = await storedShape("modality-mix");

  hide("openai", "shared-model", "images");
  let listed = comboNamed(await listCombos(), "modality-mix");
  assert.deepEqual(flagged(listed, "chat"), []);
  assert.deepEqual(flagged(listed, "images"), ["openai/shared-model"]);
  assert.equal(await storedShape("modality-mix"), before);
  const { buildHiddenModelSet, isHiddenComboStep } = await editorMark();
  assert.equal(buildHiddenModelSet(listed.hiddenMembers, "chat").size, 0);
  assert.equal(
    isHiddenComboStep(
      { kind: "model", providerId: "openai", model: "shared-model" },
      buildHiddenModelSet(listed.hiddenMembers, "images")
    ),
    true
  );

  show("openai", "shared-model", "images");
  hide("openai", "shared-model", "chat");
  listed = comboNamed(await listCombos(), "modality-mix");
  assert.deepEqual(flagged(listed, "chat"), ["openai/shared-model"]);
  assert.deepEqual(flagged(listed, "images"), []);
  assert.equal(await storedShape("modality-mix"), before);

  show("openai", "shared-model", "chat");
  listed = comboNamed(await listCombos(), "modality-mix");
  assert.deepEqual(flagged(listed, "chat"), []);
  assert.deepEqual(flagged(listed, "images"), []);
  assert.equal(await storedShape("modality-mix"), before);
});

test("alias and provider identity follow combo dispatch visibility", async () => {
  await combosDb.createCombo({
    name: "alias-mix",
    models: [
      "github/claude-opus-4-5-20251101",
      "agy/claude-opus-5-5-high",
      "antigravity/claude-opus-5-5-high",
      "openai/gpt-4o-mini",
    ],
  });
  const before = await storedShape("alias-mix");

  hide("gh", "claude-4.5-opus");
  hide("antigravity", "claude-opus-5-5-high");
  let listed = comboNamed(await listCombos(), "alias-mix");
  assert.deepEqual(flagged(listed, "chat"), [
    "antigravity/claude-opus-5-5-high",
    "github/claude-opus-4-5-20251101",
  ]);
  assert.equal(await storedShape("alias-mix"), before);

  show("antigravity", "claude-opus-5-5-high");
  hide("agy", "claude-opus-5-5-high");
  listed = comboNamed(await listCombos(), "alias-mix");
  assert.deepEqual(flagged(listed, "chat"), [
    "agy/claude-opus-5-5-high",
    "github/claude-opus-4-5-20251101",
  ]);
  assert.equal(await storedShape("alias-mix"), before);
});

// /api/combos and /v1/models must agree on a combo's window: a hidden member
// never bounds it (getVisibleComboTargets drops the seat before the minimum).
test("the computed context length ignores a hidden member, matching /v1/models", async () => {
  const providersDb = await import("../../src/lib/db/providers.ts");
  await providersDb.createProviderConnection({
    provider: "glm",
    authType: "apikey",
    name: "hidden-member-glm",
    apiKey: "test-key",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  await combosDb.createCombo({
    name: "hidden-window",
    models: ["glm/glm-4.5", "glm/glm-5.2"], // registry windows 128000 and 1000000
  });

  const windowOf = (combo: ListedCombo) =>
    (combo as ListedCombo & { computed_context_length?: number }).computed_context_length;

  // Baseline: both seats visible, the 128k member bounds the combo.
  assert.equal(windowOf(comboNamed(await listCombos(), "hidden-window")), 128000);

  hide("glm", "glm-4.5");
  assert.equal(windowOf(comboNamed(await listCombos(), "hidden-window")), 1000000);
});
