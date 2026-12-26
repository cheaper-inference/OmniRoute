import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";

import {
  CODEX_LIVE_ENDPOINT,
  CODEX_LIVE_MODELS,
  CODEX_LIVE_MODEL,
  CODEX_LIVE_MODEL_ID,
  CODEX_LIVE_SIGNALING_ENDPOINT,
} from "../../open-sse/config/codexLiveRegistry.ts";
import { isChatSelectableModel } from "../../open-sse/services/modelEndpointPolicy.ts";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-codex-live-models-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "codex-live-catalog-test-secret";
process.env.CATALOG_BUILD_TIMEOUT_MS = "120000";
process.env.MODEL_ENDPOINT_CAPABILITY_GATE_ENABLED = "false";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection, updateProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const { createApiKey, updateApiKeyPermissions } = await import("../../src/lib/db/apiKeys.ts");
const { addCustomModel, replaceSyncedAvailableModelsForConnection } =
  await import("../../src/lib/db/models.ts");
const { normalizeCodexModelsResponse, normalizeCodexGithubCatalogResponse } =
  await import("../../src/app/api/providers/[id]/models/discovery/codex.ts");
const { normalizeDiscoveredModels } =
  await import("../../src/lib/providerModels/modelDiscovery.ts");
const { getRequestedModelEndpointMismatch } =
  await import("../../src/lib/providerModels/modelEndpointGuard.ts");
const { handleChat } = await import("../../src/sse/handlers/chat.ts");
const { getUnifiedModelsResponse } = await import("../../src/app/api/v1/models/catalog.ts");
const { GET: getDashboardCatalog } = await import("../../src/app/api/models/catalog/route.ts");
const { flattenCatalog } =
  await import("../../src/app/(dashboard)/dashboard/models/modelCatalogUtils.ts");
const { readCatalogChatModels } = await import("../../src/lib/cliTools/codexModelCatalog.ts");
const { targetSupportsEndpoint } =
  await import("../../open-sse/services/combo/endpointCapabilities.ts");
const { aiHordeImageCatalog } = await import("../../open-sse/services/aihordeImageCatalog.ts");
const { getRegisteredEndpointAdapterStatuses } =
  await import("../../src/lib/providerModels/endpointAdapterAvailability.ts");

after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

test("identifies Codex Live only in authenticated discovery and classifies legacy rows as WebRTC", async () => {
  const payload = {
    models: [{ slug: CODEX_LIVE_MODEL, supported_in_api: true }, { slug: "gpt-6.1-sol" }],
  };
  const models = normalizeCodexModelsResponse(payload);
  assert.deepEqual(models[0].supportedEndpoints, [CODEX_LIVE_ENDPOINT]);
  assert.equal(models[0].endpointCapabilitySource, "inferred");
  assert.deepEqual(models[1].supportedEndpoints, ["responses"]);
  assert.deepEqual(
    normalizeCodexGithubCatalogResponse(payload).map((model) => model.id),
    ["gpt-6.1-sol"]
  );
  assert.equal(
    normalizeCodexModelsResponse({ models: [{ slug: CODEX_LIVE_MODEL, supported_in_api: false }] })
      .length,
    0
  );

  const legacy = { id: CODEX_LIVE_MODEL, supportedEndpoints: ["chat"] };
  assert.deepEqual(normalizeDiscoveredModels([legacy], "codex")[0].supportedEndpoints, [
    CODEX_LIVE_ENDPOINT,
  ]);
  assert.equal(isChatSelectableModel("codex", legacy), false);
  assert.equal(isChatSelectableModel("openai-compatible", legacy), true);
  assert.equal(getRegisteredEndpointAdapterStatuses("codex", CODEX_LIVE_MODEL).chat, "unavailable");
  assert.equal(
    getRegisteredEndpointAdapterStatuses("codex", CODEX_LIVE_MODEL)[CODEX_LIVE_ENDPOINT],
    "available"
  );
  for (const id of [CODEX_LIVE_MODEL_ID, `cx/${CODEX_LIVE_MODEL}`, `${CODEX_LIVE_MODEL_ID}-high`]) {
    assert.equal(targetSupportsEndpoint(id, "chat"), false);
    assert.match(
      (await getRequestedModelEndpointMismatch(id, "chat")) ?? "",
      /POST \/v1\/realtime\/calls/
    );
  }
  assert.equal(await getRequestedModelEndpointMismatch(`openai/${CODEX_LIVE_MODEL}`, "chat"), null);
});

test("rejects a WebRTC signaling model at the normal chat entry point", async () => {
  const request = new Request("http://localhost/v1/chat/completions", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      model: CODEX_LIVE_MODEL_ID,
      messages: [{ role: "user", content: "local test" }],
    }),
  });
  const response = await handleChat(request);
  assert.equal(response.status, 400);
  const body = (await response.json()) as { error?: { message?: string } };
  assert.match(body.error?.message ?? "", /POST \/v1\/realtime\/calls/);
});

type CatalogRow = { id: string; type?: string; [key: string]: unknown };

async function liveRows(key?: string, prefix = "alias"): Promise<CatalogRow[]> {
  const response = await getUnifiedModelsResponse(
    new Request(`http://localhost/v1/models?prefix=${prefix}`, {
      headers: key ? { authorization: `Bearer ${key}` } : {},
    })
  );
  assert.equal(response.status, 200);
  const body = (await response.json()) as { data: CatalogRow[] };
  assert.equal(
    readCatalogChatModels(body).some(({ id }) =>
      CODEX_LIVE_MODELS.some((model) => id.includes(model))
    ),
    false
  );
  return body.data.filter((model) => CODEX_LIVE_MODELS.some((id) => model.id.endsWith(id)));
}

test("publishes the canonical signaling descriptor only for known or explicitly configured accounts", async (t) => {
  t.mock.method(aiHordeImageCatalog, "ensureFresh", async () => {});
  const makeConnection = (name: string, authMethod?: string) =>
    createProviderConnection({
      provider: "codex",
      authType: "oauth",
      name,
      accessToken: `fixture-${name}`,
      isActive: true,
      testStatus: "active",
      providerSpecificData: { chatgptAccountId: name, authMethod },
    });
  const primary = await makeConnection("advertising");
  const secondary = await makeConnection("other");
  assert.ok(primary?.id);
  assert.ok(secondary?.id);

  const text = { id: "gpt-6.1-sol", name: "GPT-6.1 Sol", source: "imported" };
  await replaceSyncedAvailableModelsForConnection("codex", secondary.id, [text]);
  assert.deepEqual(await liveRows(), []);

  await replaceSyncedAvailableModelsForConnection("codex", primary.id, [
    text,
    {
      id: CODEX_LIVE_MODEL,
      name: "Codex Live (fixture)",
      source: "imported",
      supportedEndpoints: ["responses"],
    },
  ]);

  for (const prefix of ["alias", "canonical", "both"]) {
    const rows = await liveRows(undefined, prefix);
    assert.equal(rows.length, 1);
    assert.equal(rows[0].id, CODEX_LIVE_MODEL_ID);
    assert.equal(rows[0].type, "realtime");
    assert.equal(rows[0].api_format, CODEX_LIVE_ENDPOINT);
    assert.deepEqual(rows[0].supported_endpoints, [CODEX_LIVE_ENDPOINT]);
    assert.deepEqual(rows[0].endpoint, CODEX_LIVE_SIGNALING_ENDPOINT);
  }

  const accountKey = await createApiKey("wrong account", "machine", [], {
    allowedConnections: [secondary.id],
  });
  assert.deepEqual(await liveRows(accountKey.key), []);

  const next = "gpt-live-1.2-codex";
  await replaceSyncedAvailableModelsForConnection("codex", secondary.id, [
    text,
    { ...text, id: next, name: "Live 1.2" },
  ]);
  assert.deepEqual((await liveRows()).map((row) => row.id).sort(), [
    CODEX_LIVE_MODEL_ID,
    "codex/" + next,
  ]);
  assert.deepEqual(
    (await liveRows(accountKey.key)).map((row) => row.id),
    ["codex/" + next]
  );
  await updateApiKeyPermissions(accountKey.id, { blockedModels: ["codex/" + next] });
  assert.deepEqual(await liveRows(accountKey.key), []);
  await replaceSyncedAvailableModelsForConnection("codex", secondary.id, [text]);

  const allowedKey = await createApiKey("right account", "machine", [], {
    allowedConnections: [primary.id],
  });
  await updateApiKeyPermissions(allowedKey.id, { allowedEndpoints: ["chat"] });
  assert.deepEqual(await liveRows(allowedKey.key), []);
  await updateApiKeyPermissions(allowedKey.id, { allowedEndpoints: ["realtime"] });
  assert.equal((await liveRows(allowedKey.key)).length, 1);
  await updateApiKeyPermissions(allowedKey.id, { allowedEndpoints: ["chat"] });
  assert.deepEqual(await liveRows(allowedKey.key), []);
  await updateApiKeyPermissions(allowedKey.id, { allowedEndpoints: ["realtime"] });
  await updateApiKeyPermissions(allowedKey.id, { blockedModels: [CODEX_LIVE_MODEL_ID] });
  assert.deepEqual(await liveRows(allowedKey.key), []);

  await updateProviderConnection(primary.id, {
    providerSpecificData: { excludedModels: [CODEX_LIVE_MODEL_ID] },
  });
  assert.deepEqual(await liveRows(), []);
  await updateProviderConnection(primary.id, { isActive: false });
  assert.deepEqual(await liveRows(), []);

  const pat = await makeConnection("pat", "personal_access_token");
  assert.ok(pat?.id);
  await replaceSyncedAvailableModelsForConnection("codex", pat.id, [
    { ...text, id: CODEX_LIVE_MODEL },
  ]);
  assert.deepEqual(await liveRows(), []);

  await addCustomModel("codex", CODEX_LIVE_MODEL, "Native Codex Live (configured)");
  const patKey = await createApiKey("PAT only", "machine", [], {
    allowedConnections: [pat.id],
  });
  assert.deepEqual(await liveRows(patKey.key), []);
  const [custom] = await liveRows();
  assert.equal(custom.id, CODEX_LIVE_MODEL_ID);
  assert.deepEqual(custom.endpoint, CODEX_LIVE_SIGNALING_ENDPOINT);
  assert.equal(custom.custom, true);

  const response = await getDashboardCatalog(new Request("http://localhost/api/models/catalog"));
  assert.equal(response.status, 200);
  const grouped = (await response.json()) as { catalog: unknown };
  assert.deepEqual(
    flattenCatalog(grouped.catalog).find((model) => model.id === CODEX_LIVE_MODEL_ID)?.endpoint,
    CODEX_LIVE_SIGNALING_ENDPOINT
  );
});

test("discovery keeps both Live versions separate and never offers them for text", async () => {
  const next = "gpt-live-1.2-codex";
  const payload = { models: [{ slug: CODEX_LIVE_MODEL }, { slug: "cx/" + next }] };
  const rows = normalizeCodexModelsResponse(payload);
  assert.deepEqual(
    rows.map(({ id }) => id),
    [CODEX_LIVE_MODEL, next]
  );
  assert.deepEqual(normalizeCodexGithubCatalogResponse(payload), []);
  assert.deepEqual(rows[1].supportedEndpoints, [CODEX_LIVE_ENDPOINT]);
  for (const id of ["cx/" + next, "codex/" + next, "codex/" + next + "-high"]) {
    assert.equal(targetSupportsEndpoint(id, "chat"), false);
    assert.ok(
      (await getRequestedModelEndpointMismatch(id, "chat"))?.includes("?model=codex/" + next)
    );
  }
});
