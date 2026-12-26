import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(
  path.join(process.env.DATA_DIR || os.tmpdir(), "omniroute-wandb-flash-prefix-")
);
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const { getModelInfoCore } = await import("../../open-sse/services/model.ts");
const { wandbProvider } = await import("../../open-sse/config/providers/registry/wandb/index.ts");
const { runcrateProvider } =
  await import("../../open-sse/config/providers/registry/runcrate/index.ts");

const FLASH_ID = "deepseek-ai/DeepSeek-V4.1-Flash";
const QWEN_ID = "Qwen/Qwen4-35B-A3B";

type ModelInfo = {
  provider: string | null;
  model: string;
  failoverTargets?: string[];
  errorType?: string;
};

async function activateProvider(provider: string, syncedModelIds: string[] = []) {
  const connection = await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: `${provider}-prefix-test`,
    apiKey: ["sk", provider, "prefix-test"].join("-"),
    isActive: true,
  });
  assert.ok(connection?.id, `${provider} connection must be created`);
  if (syncedModelIds.length > 0) {
    await modelsDb.replaceSyncedAvailableModelsForConnection(
      provider,
      String(connection.id),
      syncedModelIds.map((id) => ({ id, name: id, supportedEndpoints: ["chat"] }))
    );
  }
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

test("the wandb catalog marks only the DeepSeek V4.1 Flash entry as prefix-only", () => {
  const flagged = wandbProvider.models.filter((model) => model.requiresProviderPrefix);
  assert.deepEqual(
    flagged.map((model) => model.id),
    [FLASH_ID]
  );
  assert.equal(flagged[0].name, FLASH_ID);
  assert.deepEqual(
    wandbProvider.models.map((model) => model.id),
    [
      "openai/gpt-oss-120b",
      "deepseek-ai/DeepSeek-V3.1",
      QWEN_ID,
      FLASH_ID,
      "Qwen/Qwen3-Coder-480B-A35B-Instruct",
    ]
  );
  assert.ok(
    runcrateProvider.models.some((model) => model.id === FLASH_ID && !model.requiresProviderPrefix),
    "runcrate keeps serving the bare id"
  );
});

test("with wandb and runcrate active, the bare Flash id resolves to runcrate and not wandb", async () => {
  await activateProvider("wandb");
  await activateProvider("runcrate");

  const info = (await getModelInfoCore(FLASH_ID, null)) as ModelInfo;

  assert.equal(info.provider, "runcrate");
  assert.equal(info.model, FLASH_ID);
  assert.equal(info.errorType, undefined);
  assert.equal(
    (info.failoverTargets ?? []).some((target) => target.startsWith("wandb/")),
    false,
    "wandb is not a failover target for the bare id"
  );
});

test("a wandb synced catalog that lists the Flash id does not bring wandb back for the bare id", async () => {
  await activateProvider("wandb", [FLASH_ID, QWEN_ID]);
  await activateProvider("runcrate");

  const info = (await getModelInfoCore(FLASH_ID, null)) as ModelInfo;

  assert.equal(info.provider, "runcrate");
  assert.equal(
    (info.failoverTargets ?? []).some((target) => target.startsWith("wandb/")),
    false
  );

  const prefixed = await getModelInfoCore(`wandb/${FLASH_ID}`, null);
  assert.equal(prefixed.provider, "wandb");
  assert.equal(prefixed.model, FLASH_ID);
});

test("with only wandb active, the bare Flash id does not resolve to wandb", async () => {
  await activateProvider("wandb");

  const info = (await getModelInfoCore(FLASH_ID, null)) as ModelInfo;

  assert.notEqual(info.provider, "wandb");
  assert.equal(
    (info.failoverTargets ?? []).some((target) => target.startsWith("wandb/")),
    false
  );
});

test("the explicit wandb prefix still routes the Flash id to wandb", async () => {
  await activateProvider("wandb");
  await activateProvider("runcrate");

  const info = (await getModelInfoCore(`wandb/${FLASH_ID}`, null)) as ModelInfo;

  assert.equal(info.provider, "wandb");
  assert.equal(info.model, FLASH_ID);
});

test("the other wandb entries keep resolving without a prefix", async () => {
  await activateProvider("wandb");

  const info = (await getModelInfoCore(QWEN_ID, null)) as ModelInfo;

  assert.equal(info.provider, "wandb");
  assert.equal(info.model, QWEN_ID);
  assert.equal(info.errorType, undefined);
  assert.equal(
    wandbProvider.models.find((model) => model.id === QWEN_ID)?.requiresProviderPrefix,
    undefined
  );
});
