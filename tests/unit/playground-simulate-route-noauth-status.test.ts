import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-playground-noauth-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const { POST } = await import("../../src/app/api/playground/simulate-route/route.ts");

const HORDE_MODEL = "aihorde/koboldcpp/Llama-3.2-3B-Instruct";
const OVH_MODEL = "ovh/Meta-Llama-3_3-70B-Instruct";

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function simulateModel(model: string) {
  const combo = await combosDb.createCombo({
    name: "single-target combo",
    strategy: "priority",
    models: [{ kind: "model", model }],
  });
  const response = await POST(
    new Request("http://localhost/api/playground/simulate-route", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ comboId: combo.id }),
    })
  );

  assert.equal(response.status, 200);
  const body: { targets: Array<{ status: string }>; warnings: string[] } = await response.json();
  assert.equal(body.targets.length, 1);
  return { status: body.targets[0].status, warnings: body.warnings };
}

test("an AI Horde target is available without a saved connection", async () => {
  const { status, warnings } = await simulateModel(HORDE_MODEL);

  assert.equal(status, "available");
  assert.ok(warnings.every((warning) => !warning.includes("not configured")));
});

test("a blocked AI Horde target is disabled without a saved connection", async () => {
  await settingsDb.updateSettings({ blockedProviders: ["aihorde"] });

  const { status, warnings } = await simulateModel(HORDE_MODEL);

  assert.equal(status, "error");
  assert.deepEqual(warnings, ['Provider "aihorde" is disabled.']);
});

test("an OVH target can use a saved connection for ovhcloud", async () => {
  await providersDb.createProviderConnection({
    provider: "ovhcloud",
    authType: "apikey",
    name: "OVHcloud connection",
  });

  const { status, warnings } = await simulateModel(OVH_MODEL);

  assert.equal(status, "available");
  assert.ok(warnings.every((warning) => !warning.includes("not configured")));
});

test("an OVH target prefers an active connection over an inactive one with higher priority", async () => {
  await providersDb.createProviderConnection({
    provider: "ovhcloud",
    authType: "apikey",
    name: "Inactive OVHcloud connection",
    priority: 1,
    isActive: false,
  });
  await providersDb.createProviderConnection({
    provider: "ovhcloud",
    authType: "apikey",
    name: "Active OVHcloud connection",
    priority: 2,
    isActive: true,
  });

  const { status, warnings } = await simulateModel(OVH_MODEL);

  assert.equal(status, "available");
  assert.ok(warnings.every((warning) => !warning.includes("is inactive")));
});

test("an OVH target reports an inactive provider when its only connection is inactive", async () => {
  await providersDb.createProviderConnection({
    provider: "ovhcloud",
    authType: "apikey",
    name: "Inactive OVHcloud connection",
    priority: 1,
    isActive: false,
  });

  const { status, warnings } = await simulateModel(OVH_MODEL);

  assert.equal(status, "error");
  assert.deepEqual(warnings, ['Provider "ovh" is inactive.']);
});

test("an OpenAI target still warns when it has no saved connection", async () => {
  const { status, warnings } = await simulateModel("openai/gpt-4o-mini");

  assert.equal(status, "unknown");
  assert.deepEqual(warnings, ['Provider "openai" not configured — will likely fail.']);
});
