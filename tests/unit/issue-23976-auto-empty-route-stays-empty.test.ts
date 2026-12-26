/**
 * #23976: an `auto` route left empty by a setting or by a key's exclusion was widened to every
 * active connection, which brought back exactly what had been taken out.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { AutoComboSpec } from "../../open-sse/services/autoCombo/virtualFactory.ts";

const FALLBACK_FLAG = "OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL";
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
const ORIGINAL_FALLBACK = process.env[FALLBACK_FLAG];
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-23976-pool-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { setExcluded } = await import("../../src/lib/db/autoCandidateOverrides.ts");
const { NOAUTH_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const { expandAutoComboCandidatePool } = await import("../../open-sse/services/combo.ts");
const { createVirtualAutoCombo } =
  await import("../../open-sse/services/autoCombo/virtualFactory.ts");
const { failClosedAutoConfig } =
  await import("../../open-sse/services/autoCombo/failClosedPool.ts");

const KEY = "key-with-an-exclusion";
const DEFAULTS = {
  // Keyless providers join `auto` on their own; keep the pool to the two accounts below.
  blockedProviders: Object.keys(NOAUTH_PROVIDERS),
  hidePaidModels: false,
  freeAccessPolicy: "off",
  modelVisibilityAllowlist: [],
  modelVisibilityDenylist: [],
};
let connectionId = "";
let pausedId = "";

const pause = (id: string, paused: boolean) =>
  providersDb.updateProviderConnection(id, {
    rateLimitedUntil: paused ? new Date(Date.now() + 600_000).toISOString() : null,
  });

async function addAccount(name: string) {
  const connection = await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name,
    apiKey: `fixture-${name}`,
    defaultModel: "gpt-4o-mini",
    isActive: true,
    testStatus: "active",
  });
  return String(connection.id);
}

/** The route the factory builds for KEY out of the accounts in the database. */
async function emptyRoute(spec?: AutoComboSpec) {
  const route = await createVirtualAutoCombo(undefined, spec, KEY, "auto");
  assert.equal(route.models.length, 0, "the route must start with nothing to serve it");
  return route;
}

async function dispatchable(route: unknown, allowedConnections: string[] | null = null) {
  const targets = await expandAutoComboCandidatePool([], route as never, allowedConnections);
  return targets.map((target) => target.modelStr);
}

test.before(async () => {
  connectionId = await addAccount("available");
  pausedId = await addAccount("paused");
});

test.beforeEach(async () => {
  delete process.env[FALLBACK_FLAG];
  await updateSettings(DEFAULTS);
  await setExcluded(KEY, "auto", connectionId, false);
  await pause(connectionId, false);
  await pause(pausedId, true);
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  if (ORIGINAL_FALLBACK === undefined) delete process.env[FALLBACK_FLAG];
  else process.env[FALLBACK_FLAG] = ORIGINAL_FALLBACK;
});

for (const [label, excludedIsPaused, limited] of [
  ["the other account is paused", false, false],
  ["both accounts are paused", true, false],
  ["the key is limited to both accounts", false, true],
] as const) {
  test(`an account excluded for the key stays out when ${label}`, async () => {
    await setExcluded(KEY, "auto", connectionId, true);
    await pause(connectionId, excludedIsPaused);
    const allowed = limited ? [connectionId, pausedId] : null;
    assert.deepEqual(await dispatchable(await emptyRoute(), allowed), []);
  });
}

test("a key without exclusions still uses the active catalog", async () => {
  await pause(connectionId, true);
  assert.ok((await dispatchable(await emptyRoute())).length > 0);
});

for (const [label, settings, closed] of [
  ["the default ToS setting", { excludeTosAvoid: true }, undefined],
  ["a denylist for other providers", { modelVisibilityDenylist: ["groq/*"] }, undefined],
  ["an allowlist with these accounts", { modelVisibilityAllowlist: ["openai/*"] }, undefined],
  ["a denylist with these accounts", { modelVisibilityDenylist: ["openai/*"] }, true],
  ["hiding paid models", { hidePaidModels: true }, true],
] as const) {
  test(`when every account is paused, ${label} ${closed ? "closes" : "leaves"} the route`, async () => {
    await pause(connectionId, true);
    await updateSettings(settings);
    assert.equal((await emptyRoute()).autoConfig.failClosedWhenEmpty, closed);
  });
}

test("the exposure allowlist closes the route", async () => {
  await updateSettings({ modelVisibilityAllowlist: ["groq/*"] });
  assert.deepEqual(await dispatchable(await emptyRoute()), []);
});

test("a paused paid account does not come back under the strict policy", async () => {
  await pause(connectionId, true);
  await updateSettings({ freeAccessPolicy: "strict" });
  assert.equal((await emptyRoute()).autoConfig.failClosedWhenEmpty, true);
});

test("a key limited to one connection is refused as well", async () => {
  await updateSettings({ hidePaidModels: true });
  assert.deepEqual(await dispatchable(await emptyRoute(), [connectionId]), []);
});

test("the full-pool fallback does not reopen a cost setting", async () => {
  process.env[FALLBACK_FLAG] = "true";
  await updateSettings({ hidePaidModels: true });
  assert.deepEqual(await dispatchable(await emptyRoute({ category: "coding", tier: "free" })), []);
});

test("a thrifty route closed by a setting keeps its rung order", () => {
  assert.deepEqual(failClosedAutoConfig({ tier: "thrifty" }, true), {
    failClosedWhenEmpty: true,
    preserveRungOrder: true,
  });
});
