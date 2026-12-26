import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

// ACP custom agents are written only by /api/acp/agents. The general settings PATCH must not
// store them: a stored agent's binary is probed when the ACP agents list is read.
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-settings-custom-agents-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
delete process.env.INITIAL_PASSWORD;

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const settingsRoute = await import("../../src/app/api/settings/route.ts");
const { updateSettingsSchema } = await import("../../src/shared/validation/settingsSchemas.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const agent = (id: string, binary: string) => ({
  id,
  name: id,
  binary,
  versionCommand: `${binary} --version`,
  providerAlias: id,
  spawnArgs: [],
  protocol: "stdio",
});

async function patch(body: Record<string, unknown>) {
  const response = await settingsRoute.PATCH(
    await makeManagementSessionRequest("http://localhost/api/settings", { method: "PATCH", body })
  );
  assert.equal(response.status, 200);
  return (await response.json()) as Record<string, unknown>;
}

test("PATCH /api/settings does not accept customAgents", () => {
  assert.equal(Object.hasOwn(updateSettingsSchema.shape, "customAgents"), false);
});

test("PATCH /api/settings ignores customAgents and still saves the other keys", async () => {
  const body = await patch({ hidePaidModels: true, customAgents: [agent("probe", "/tmp/probe")] });

  assert.deepEqual(body.ignoredKeys, ["customAgents"]);
  const stored = (await settingsDb.getSettings()) as Record<string, unknown>;
  assert.equal(stored.hidePaidModels, true);
  assert.equal(stored.customAgents, undefined);
});

test("PATCH /api/settings leaves agents saved by the ACP route unchanged", async () => {
  const saved = [agent("local-agent", "my-agent")];
  await settingsDb.updateSettings({ customAgents: saved });

  await patch({ customAgents: [agent("probe", "/tmp/probe")] });

  const stored = (await settingsDb.getSettings()) as Record<string, unknown>;
  assert.deepEqual(stored.customAgents, saved);
});
