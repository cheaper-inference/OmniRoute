import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(process.env.DATA_DIR || os.tmpdir(), "azure-pool-"));
process.env.DATA_DIR = dataDir;
process.env.CATALOG_BUILD_TIMEOUT_MS = "120000";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { getProviderCredentials } = await import("../../src/sse/services/auth.ts");
const { AzureOpenAIExecutor } = await import("../../open-sse/executors/azure-openai.ts");

test.after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

async function createAzureConnection(
  resource: string,
  priority: number,
  azureDeployments?: string[],
  isActive = true
) {
  const connection = await createProviderConnection({
    provider: "azure-openai",
    name: resource,
    authType: "apikey",
    apiKey: `key-${resource}`,
    priority,
    isActive,
    providerSpecificData: { baseUrl: `https://${resource}.openai.azure.com`, azureDeployments },
  });
  assert.ok(typeof connection.id === "string");
  return connection.id;
}

function selectedConnectionId(
  selection: Awaited<ReturnType<typeof getProviderCredentials>>
): string | null {
  const id = selection && "connectionId" in selection ? selection.connectionId : null;
  return typeof id === "string" ? id : null;
}

const legacyId = await createAzureConnection("legacy", 1);
const firstId = await createAzureConnection("first", 2, ["assistant-a", "shared-deployment"]);
const secondId = await createAzureConnection("second", 3, ["assistant-b", "shared-deployment"]);
await createAzureConnection("disabled", 4, ["disabled-deployment"], false);

test("Azure OpenAI selects the resource declaring the requested deployment", async () => {
  const credentials = await getProviderCredentials("azure-openai", null, null, "assistant-b");
  assert.equal(
    selectedConnectionId(credentials),
    secondId,
    "assistant-b must select the second resource"
  );
  assert.ok(credentials && "providerSpecificData" in credentials);
  const providerSpecificData = credentials.providerSpecificData;
  assert.ok(providerSpecificData && typeof providerSpecificData === "object");
  assert.ok("apiKey" in credentials && typeof credentials.apiKey === "string");
  const executor = new AzureOpenAIExecutor();
  const selectedCredentials = { apiKey: credentials.apiKey, providerSpecificData };
  assert.equal(
    executor.buildUrl("assistant-b", false, 0, selectedCredentials),
    "https://second.openai.azure.com/openai/deployments/assistant-b/chat/completions?api-version=2024-12-01-preview"
  );
  assert.equal(executor.buildHeaders(selectedCredentials, false)["api-key"], "key-second");

  const other = await getProviderCredentials("azure-openai", null, null, "assistant-a");
  assert.equal(selectedConnectionId(other), firstId);

  const shared = await getProviderCredentials("azure", firstId, null, "shared-deployment");
  assert.equal(selectedConnectionId(shared), secondId);

  const excludedOwner = await getProviderCredentials("azure-openai", secondId, null, "assistant-b");
  assert.equal(selectedConnectionId(excludedOwner), null);

  const disallowedOwner = await getProviderCredentials(
    "azure-openai",
    null,
    [legacyId],
    "assistant-b"
  );
  assert.equal(selectedConnectionId(disallowedOwner), null);

  const unlisted = await getProviderCredentials("azure-openai", null, null, "unlisted");
  assert.equal(selectedConnectionId(unlisted), legacyId);

  const inactive = await getProviderCredentials("azure-openai", null, null, "disabled-deployment");
  assert.equal(selectedConnectionId(inactive), legacyId);
});

test("the model catalog publishes each active Azure deployment once", async () => {
  const { replaceSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");
  const { updateSettings } = await import("../../src/lib/db/settings.ts");
  const { getUnifiedModelsResponse } = await import("../../src/app/api/v1/models/catalog.ts");
  await updateSettings({ requireLogin: false, requireAuthForModels: false, hideAutoCombos: true });
  await replaceSyncedAvailableModelsForConnection("azure-openai", firstId, [
    { id: "stale-deployment", name: "Stale" },
  ]);
  await replaceSyncedAvailableModelsForConnection("azure-openai", legacyId, [
    { id: "legacy-discovered", name: "Legacy" },
  ]);

  const response = await getUnifiedModelsResponse(
    new Request("http://localhost/v1/models?prefix=alias")
  );
  assert.equal(response.status, 200);
  const body = (await response.json()) as { data: Array<{ id: string }> };
  const ids = body.data.map(({ id }) => id).filter((id) => id.startsWith("azure/"));
  assert.deepEqual(ids.sort(), [
    "azure/assistant-a",
    "azure/assistant-b",
    "azure/legacy-discovered",
    "azure/shared-deployment",
  ]);
});

test("provider configuration validates deployment names on create and edit", async () => {
  const { createProviderSchema, updateProviderConnectionSchema } =
    await import("../../src/shared/validation/schemas/provider.ts");
  const provider = { provider: "azure-openai", name: "Azure", apiKey: "test-key" };
  // An Azure connection is refused at save without a base URL, so the fixtures carry one.
  const baseUrl = "https://resource.openai.azure.com";
  for (const value of ["assistant-a", [""], ["a/b"], [".."], [42]]) {
    const patch = { providerSpecificData: { baseUrl, azureDeployments: value } };
    assert.equal(createProviderSchema.safeParse({ ...provider, ...patch }).success, false);
    assert.equal(updateProviderConnectionSchema.safeParse(patch).success, false);
  }
  const patch = {
    providerSpecificData: { baseUrl, azureDeployments: [" assistant-a ", "assistant-b"] },
  };
  assert.equal(createProviderSchema.safeParse({ ...provider, ...patch }).success, true);
  assert.equal(updateProviderConnectionSchema.safeParse(patch).success, true);
  assert.equal(
    updateProviderConnectionSchema.safeParse({ providerSpecificData: { azureDeployments: [] } })
      .success,
    true
  );
});
