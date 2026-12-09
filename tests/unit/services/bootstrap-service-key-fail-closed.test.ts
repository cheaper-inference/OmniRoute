/**
 * bootstrapEmbeddedServices must not supervise a service whose API key cannot be
 * loaded. The key is the service's own credential (9router API key, Mux auth token,
 * Dario admin token, ...): starting the service with a fixed fallback string would hand
 * it a credential anyone can guess. The service is skipped instead; the on-demand
 * /api/services/<name>/* path then surfaces the key error to the operator.
 */
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ORIGINAL_STORAGE_KEY = process.env.STORAGE_ENCRYPTION_KEY;
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
// Own database directory: another test file may share the inherited DATA_DIR.
const TEST_DATA_DIR = fs.mkdtempSync(
  path.join(process.env.DATA_DIR || os.tmpdir(), "bootstrap-service-key-")
);
process.env.DATA_DIR = TEST_DATA_DIR;
// Without a storage key an encrypted column cannot be decrypted, which is the
// degraded state this test needs.
delete process.env.STORAGE_ENCRYPTION_KEY;

const core = await import("../../../src/lib/db/core.ts");
const { upsertVersionManagerTool } = await import("../../../src/lib/db/versionManager.ts");
const { getServiceModels, saveServiceModels } =
  await import("../../../src/lib/db/serviceModels.ts");
const { getSupervisor, unregisterSupervisor } =
  await import("../../../src/lib/services/registry.ts");
const { bootstrapEmbeddedServices } = await import("../../../src/lib/services/bootstrap.ts");
const { ServiceSupervisor } = await import("../../../src/lib/services/ServiceSupervisor.ts");

before(() => {
  core.resetDbInstance();
});

after(() => {
  unregisterSupervisor("mux");
  unregisterSupervisor("9router");
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  if (ORIGINAL_STORAGE_KEY === undefined) delete process.env.STORAGE_ENCRYPTION_KEY;
  else process.env.STORAGE_ENCRYPTION_KEY = ORIGINAL_STORAGE_KEY;
});

test("a service whose stored key cannot be decrypted is not supervised", async () => {
  // Installed, not auto-started, with an encrypted key that cannot be read back.
  await upsertVersionManagerTool({
    tool: "mux",
    status: "installed",
    autoStart: false,
    apiKey: "enc:v1:00:00:00",
  });
  // A healthy service next to it keeps working.
  await upsertVersionManagerTool({ tool: "9router", status: "installed", autoStart: false });

  await bootstrapEmbeddedServices();

  assert.equal(getSupervisor("mux"), null, "mux must not run with a fallback credential");
  assert.notEqual(getSupervisor("9router"), null, "services with a readable key still register");
});

test("installed services auto-start only in the standard edition", async (t) => {
  const originalEdition = process.env.OMNIROUTE_STORE_EDITION;
  t.after(() => {
    unregisterSupervisor("llmlingua");
    if (originalEdition === undefined) delete process.env.OMNIROUTE_STORE_EDITION;
    else process.env.OMNIROUTE_STORE_EDITION = originalEdition;
  });

  const start = t.mock.method(
    ServiceSupervisor.prototype,
    "start",
    async function (this: InstanceType<typeof ServiceSupervisor>) {
      return this.getStatus();
    }
  );
  const info = t.mock.method(console, "info", () => {});
  await upsertVersionManagerTool({ tool: "llmlingua", status: "installed", autoStart: true });
  saveServiceModels("llmlingua", [{ id: "persisted-model" }]);
  saveServiceModels("mux", [{ id: "model-with-unreadable-service-key" }]);

  process.env.OMNIROUTE_STORE_EDITION = "1";
  await bootstrapEmbeddedServices();
  await bootstrapEmbeddedServices();
  assert.equal(start.mock.callCount(), 0);
  assert.deepEqual(getServiceModels("llmlingua"), [{ id: "persisted-model", available: false }]);
  assert.deepEqual(getServiceModels("mux"), [
    { id: "model-with-unreadable-service-key", available: false },
  ]);
  assert.equal(
    info.mock.calls.filter(({ arguments: args }) =>
      args.includes("[Services] Auto-start is disabled in the Microsoft Store edition.")
    ).length,
    1
  );

  unregisterSupervisor("llmlingua");
  saveServiceModels("llmlingua", [{ id: "persisted-model" }]);
  delete process.env.OMNIROUTE_STORE_EDITION;
  await bootstrapEmbeddedServices();
  assert.equal(start.mock.callCount(), 1);
  assert.deepEqual(
    getServiceModels("llmlingua"),
    [{ id: "persisted-model", available: true }],
    "standard-edition bootstrap must not mark stored models as unavailable"
  );
});
