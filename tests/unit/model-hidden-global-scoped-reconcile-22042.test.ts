/**
 * Regression guard for #22042: a global hide/show must not be stored next to a
 * contradicting per-modality entry.
 *
 * `PATCH /api/provider-models { isHidden: true }` (no `modality`) means "hide
 * everywhere". For a model without a `customModels` row — every imported/synced
 * row — the write lands in the compat overrides list. Before this guard the
 * merge set the legacy `isHidden` flag but left any existing
 * `hiddenModalities[modality] = false` in place, and the read rule gives the
 * scoped entry precedence (#12172), so the write was a silent no-op for the
 * catalog, the auto-combo pools and the dashboard. The response still said
 * `updated: <requested>`.
 *
 * The read rule stays as-is (a chat-scoped unhide may deliberately override a
 * legacy global hide); the contradiction is resolved where it is created.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-hidden-reconcile-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { getHiddenModelsByProvider, getModelCompatOverrides, getModelIsHidden, setModelIsHidden } =
  await import("../../src/lib/db/models.ts");
const { readCompatList, writeCompatList } = await import("../../src/lib/db/models/compat.ts");
const providerModelsRoute = await import("../../src/app/api/provider-models/route.ts");

const PROVIDER = "kilocode";
const MODEL_ID = "gryphe/mythomax-l2-13b";

type OverrideRow = {
  id: string;
  isHidden?: boolean;
  hiddenModalities?: Record<string, boolean>;
};

function patchRequest(body: Record<string, unknown>, provider: string = PROVIDER) {
  return new Request(`http://localhost/api/provider-models?provider=${provider}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

async function patchHidden(body: Record<string, unknown>, provider: string = PROVIDER) {
  const response = await providerModelsRoute.PATCH(patchRequest(body, provider));
  assert.equal(response.status, 200);
  return (await response.json()) as { updated: number; requested: number };
}

/** Seed the contradictory row an older release could leave behind. */
function seedOverride(row: OverrideRow) {
  writeCompatList(PROVIDER, [row]);
}

function storedOverride(): OverrideRow | undefined {
  return (getModelCompatOverrides(PROVIDER) as OverrideRow[]).find((row) => row.id === MODEL_ID);
}

function catalogHiddenFor(modality: string): boolean {
  return getHiddenModelsByProvider(modality).get(PROVIDER)?.has(MODEL_ID) ?? false;
}

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("premise: a stale scoped false hides the global flag from every reader", () => {
  seedOverride({ id: MODEL_ID, isHidden: true, hiddenModalities: { chat: false } });

  assert.equal(readCompatList(PROVIDER).length, 1);
  assert.equal(getModelIsHidden(PROVIDER, MODEL_ID), false);
  assert.equal(catalogHiddenFor("chat"), false);
});

test("a global hide drops the contradicting scoped entry and hides the model", async () => {
  seedOverride({ id: MODEL_ID, isHidden: true, hiddenModalities: { chat: false } });

  const body = await patchHidden({ isHidden: true, modelIds: [MODEL_ID] });

  const stored = storedOverride();
  assert.equal(stored?.isHidden, true);
  assert.equal(
    "hiddenModalities" in (stored ?? {}),
    false,
    "the scoped false must be dropped, not left to override the global flag"
  );
  assert.equal(getModelIsHidden(PROVIDER, MODEL_ID), true);
  assert.equal(catalogHiddenFor("chat"), true);
  assert.equal(body.updated, 1, "the applied-change count must report the write");
  assert.equal(body.requested, 1);
});

test("a global show drops a contradicting scoped true (mirror direction)", async () => {
  seedOverride({ id: MODEL_ID, isHidden: false, hiddenModalities: { chat: true } });
  assert.equal(getModelIsHidden(PROVIDER, MODEL_ID), true);

  const body = await patchHidden({ isHidden: false, modelIds: [MODEL_ID] });

  const stored = storedOverride();
  assert.equal(stored?.isHidden, false);
  assert.equal("hiddenModalities" in (stored ?? {}), false);
  assert.equal(getModelIsHidden(PROVIDER, MODEL_ID), false);
  assert.equal(body.updated, 1);
});

test("scoped choices that agree with the global value survive", async () => {
  seedOverride({ id: MODEL_ID, isHidden: true, hiddenModalities: { chat: true } });

  await patchHidden({ isHidden: true, modelIds: [MODEL_ID] });

  const stored = storedOverride();
  assert.equal(stored?.isHidden, true);
  assert.equal(stored?.hiddenModalities?.chat, true);
});

test("a deliberate chat-scoped unhide over a legacy hide stays readable (#12172 preserved)", async () => {
  // Legacy all-modalities hide, then the dashboard's chat-scoped unhide.
  await patchHidden({ isHidden: true, modelIds: [MODEL_ID] });
  await patchHidden({ isHidden: false, modality: "chat", modelIds: [MODEL_ID] });

  const stored = storedOverride();
  assert.equal(stored?.isHidden, true, "the scoped write must not clear the legacy flag");
  assert.equal(stored?.hiddenModalities?.chat, false);
  assert.equal(getModelIsHidden(PROVIDER, MODEL_ID), false, "scoped unhide still wins on read");
});

test("a scoped write never reconciles the global flag away", async () => {
  seedOverride({ id: MODEL_ID, isHidden: true, hiddenModalities: { chat: false } });

  await patchHidden({ isHidden: true, modality: "chat", modelIds: [MODEL_ID] });

  const stored = storedOverride();
  // chat:false contradicts isHidden:true, but only a GLOBAL write may reconcile it.
  assert.equal(stored?.hiddenModalities?.chat, true);
  assert.equal(stored?.isHidden, true);
  assert.equal(getModelIsHidden(PROVIDER, MODEL_ID), true);
});

test("updated counts applied changes, so repeating a hide reports 0", async () => {
  const first = await patchHidden({ isHidden: true, modelIds: [MODEL_ID] });
  assert.equal(first.updated, 1);

  const second = await patchHidden({ isHidden: true, modelIds: [MODEL_ID] });
  assert.equal(second.updated, 0);
  assert.equal(second.requested, 1);
  assert.equal(getModelIsHidden(PROVIDER, MODEL_ID), true);
});

test("a global hide that flips a non-chat modality still reports updated 1", async () => {
  // Chat was already hidden by a scoped true; images was explicitly visible.
  // The global hide drops the contradicting images:false, so images falls back
  // to isHidden:true and flips visible -> hidden while chat stays hidden.
  seedOverride({ id: MODEL_ID, isHidden: false, hiddenModalities: { chat: true, images: false } });
  assert.equal(getModelIsHidden(PROVIDER, MODEL_ID, "chat"), true);
  assert.equal(getModelIsHidden(PROVIDER, MODEL_ID, "images"), false);

  const body = await patchHidden({ isHidden: true, modelIds: [MODEL_ID] });

  assert.equal(getModelIsHidden(PROVIDER, MODEL_ID, "chat"), true);
  assert.equal(getModelIsHidden(PROVIDER, MODEL_ID, "images"), true);
  assert.equal(body.updated, 1, "the images visibility change must be counted");
  assert.equal(body.requested, 1);
});

test("a prefixed model id on a compatible node reports the row it wrote", async () => {
  const { createProviderNode } = await import("../../src/lib/db/providers.ts");
  const provider = "local-compat-22046";
  await createProviderNode({
    id: provider,
    type: "openai-compatible",
    name: "Local",
    prefix: "local",
  });

  const body = await patchHidden({ isHidden: true, modelIds: ["local/model-a"] }, provider);

  assert.equal(getModelIsHidden(provider, "model-a"), true, "the bare row was written");
  assert.equal(body.updated, 1, "the recount must read under the stored bare id");
  assert.equal(body.requested, 1);
});

test("setModelIsHidden uses the same reconciliation (bulk/import callers)", () => {
  seedOverride({ id: MODEL_ID, isHidden: true, hiddenModalities: { chat: false } });

  setModelIsHidden(PROVIDER, MODEL_ID, true);

  const stored = storedOverride();
  assert.equal(stored?.isHidden, true);
  assert.equal("hiddenModalities" in (stored ?? {}), false);
  assert.equal(getModelIsHidden(PROVIDER, MODEL_ID), true);
});
