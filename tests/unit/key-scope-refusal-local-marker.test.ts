/**
 * The 403 for a connection scope that hides every account of a provider is decided here,
 * before any upstream call, so it must not lock the model for other keys. #24162 recognised it
 * by the public code `blocked_by_key_policy`, which a provider can also send in a 403 of its
 * own. These tests pin the local marker as the only proof: our refusal leaves the model
 * routable, a provider 403 with the same code locks it like any other 403, and the copies made
 * on the way out keep the marker.
 *
 * Harness mirrors tests/unit/model-lockout-403-scope.test.ts (temp DATA_DIR, real
 * handleComboChat with a mocked handleSingleModel).
 */
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { ComboLike, ComboLogger } from "../../open-sse/services/combo/types.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omr-key-scope-marker-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { seedDataDirFromTemplate } = await import("../_setup/dbTemplate.ts");
const core = await import("../../src/lib/db/core.ts");
seedDataDirFromTemplate(core, TEST_DATA_DIR);
const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const { isModelLocked, getAllModelLockouts, clearAllModelLockouts } =
  await import("../../open-sse/services/accountFallback.ts");
const { shouldSkipConnDisable } = await import("../../open-sse/services/combo/comboPredicates.ts");
const { keyScopeBlockedResponse } = await import("../../open-sse/services/comboKeyScope.ts");
const { isLocalModelPolicyResponse } =
  await import("../../open-sse/services/resolvedModelAccess.ts");
const { createRuntimeUnitOutcomes, recordRuntimeUnitFailure, withRuntimeUnitOutcomes } =
  await import("../../open-sse/services/combo/runtimeUnitOutcomes.ts");
const { handleNoCredentials } = await import("../../src/sse/handlers/chatHelpers.ts");
const { withSelectedConnectionHeader } =
  await import("../../src/sse/handlers/chat/selectedConnectionHeader.ts");

const MODEL = "gpt-5.6-luna";
const NEXT = "gpt-5.6-sol";
const SENTINEL = {
  blockedByKeyPolicy: true,
  blockedCount: 2,
  connectionRestrictionSources: ["api_key_allowlist"],
};
const SETTINGS = {
  modelLockout: {
    enabled: true,
    errorCodes: [403, 429, 502],
    baseCooldownMs: 120_000,
    maxCooldownMs: 1_800_000,
    maxBackoffSteps: 10,
    useExponentialBackoff: true,
  },
};
const FLAT_CONFIG = { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 };
const noop = () => {};
const quietLog = { info: noop, warn: noop, error: noop, debug: noop } as unknown as ComboLogger;

beforeEach(() => clearAllModelLockouts());

test.after(() => {
  clearAllModelLockouts();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function chatRefusal(): Response {
  return handleNoCredentials(SENTINEL, null, "codex", MODEL, null, null, undefined, true);
}

function mediaRefusal(): Response {
  return keyScopeBlockedResponse("codex", SENTINEL);
}

/** A 403 that came from the provider, with our public code in its body. */
function providerRefusal(): Response {
  return Response.json(
    { error: { message: "Blocked by the provider", code: "blocked_by_key_policy" } },
    { status: 403 }
  );
}

function run(combo: ComboLike, respond: () => Response, allCombos: ComboLike[] = []) {
  return handleComboChat({
    body: {},
    combo,
    handleSingleModel: async () => respond(),
    isModelAvailable: async () => true,
    log: quietLog,
    settings: SETTINGS,
    allCombos,
  });
}

function flatCombo(name: string, models: string[]): ComboLike {
  return { name, strategy: "priority", models, config: FLAT_CONFIG };
}

/** Parent whose first unit is a combo of its own, so the parent runs the nested unit loop. */
function nestedCombos(name: string): { parent: ComboLike; all: ComboLike[] } {
  const child = flatCombo(`${name}-child`, [`codex/${MODEL}`]);
  const parent: ComboLike = {
    name: `${name}-parent`,
    strategy: "priority",
    models: [{ kind: "combo-ref", comboName: child.name }, `codex/${NEXT}`],
    config: { ...FLAT_CONFIG, nestedComboMode: "execute" },
  };
  return { parent, all: [parent, child] };
}

for (const [label, refuse] of [
  ["chat refusal", chatRefusal],
  ["media refusal", mediaRefusal],
] as const) {
  test(`${label}: carries the local marker`, () => {
    const refusal = refuse();
    assert.equal(refusal.status, 403);
    assert.equal(isLocalModelPolicyResponse(refusal), true);
  });

  test(`${label}: leaves the model routable, as the last target and with one behind it`, async () => {
    const last = await run(flatCombo(`${label}-last`, [`codex/${MODEL}`]), refuse);
    assert.equal(last.status, 403);
    const followed = await run(
      flatCombo(`${label}-followed`, [`codex/${MODEL}`, `codex/${NEXT}`]),
      refuse
    );
    assert.equal(followed.status, 403);
    assert.deepEqual(getAllModelLockouts(), []);
  });

  test(`${label}: leaves every model routable in a nested combo`, async () => {
    const { parent, all } = nestedCombos(label);
    const failed = await run(parent, refuse, all);
    assert.equal(failed.status, 403);
    assert.deepEqual(getAllModelLockouts(), []);
  });
}

test("provider 403 with the same public code locks the model as the last target", async () => {
  await run(flatCombo("provider-last", [`codex/${MODEL}`]), providerRefusal);
  assert.equal(isModelLocked("codex", "", MODEL), true);
});

test("provider 403 with the same public code locks the model with a target behind it", async () => {
  await run(flatCombo("provider-followed", [`codex/${MODEL}`, `codex/${NEXT}`]), providerRefusal);
  assert.equal(isModelLocked("codex", "", MODEL), true);
});

test("provider 403 with the same public code locks the model inside a nested combo", async () => {
  const { parent, all } = nestedCombos("provider-nested");
  await run(parent, providerRefusal, all);
  assert.equal(isModelLocked("codex", "", MODEL), true);
});

test("provider 403 with the same public code counts against the account", () => {
  const result = {
    status: 403,
    response: providerRefusal(),
    errorCode: "blocked_by_key_policy",
    error: "Blocked by the provider",
  };
  assert.equal(shouldSkipConnDisable(result, false, false, "codex"), false);
});

for (const [label, build, expected] of [
  ["local refusal", mediaRefusal, true],
  ["provider refusal", providerRefusal, false],
] as const) {
  test(`${label}: the copy made for read-only headers reports marker=${expected}`, () => {
    const original = build();
    Object.defineProperty(original.headers, "set", {
      value: () => {
        throw new TypeError("immutable headers");
      },
    });
    const copy = withSelectedConnectionHeader(original, "conn-1");
    assert.notEqual(copy, original, "read-only headers must produce a copy");
    assert.equal(isLocalModelPolicyResponse(copy), expected);
  });

  test(`${label}: the joined message of a nested combo reports marker=${expected}`, async () => {
    const terminal = build();
    const outcomes = createRuntimeUnitOutcomes();
    const first = Response.json({ error: { message: "upstream down" } }, { status: 502 });
    await recordRuntimeUnitFailure(outcomes, "unit-1", "openai/first", first, null);
    await recordRuntimeUnitFailure(outcomes, "unit-2", `codex/${MODEL}`, terminal, null);
    const joined = await withRuntimeUnitOutcomes(terminal, outcomes);
    assert.notEqual(joined, terminal, "two failed units must rebuild the response");
    assert.equal(isLocalModelPolicyResponse(joined), expected);
  });
}
