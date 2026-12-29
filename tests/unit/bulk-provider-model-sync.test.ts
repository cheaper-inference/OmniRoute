import assert from "node:assert/strict";
import test from "node:test";
import { setTimeout as delay } from "node:timers/promises";

import { resetDbInstance } from "../../src/lib/db/core.ts";
import {
  getSyncedAvailableModelsForConnection,
  replaceSyncedAvailableModelsForConnection,
} from "../../src/lib/db/models.ts";
import { createProviderConnection } from "../../src/lib/db/providers.ts";
import { updateSettings } from "../../src/lib/db/settings.ts";
import { buildModelSyncInternalHeaders } from "../../src/shared/services/modelSyncScheduler.ts";
import { GET as getModels } from "../../src/app/api/providers/[id]/models/route.ts";
import { POST as syncConnection } from "../../src/app/api/providers/[id]/sync-models/route.ts";

test.after(resetDbInstance);

async function connect(provider: string, host: string, isActive = true) {
  const connection = await createProviderConnection({
    provider,
    authType: "apikey",
    name: host,
    isActive,
    apiKey: `test-key-${host}`,
    providerSpecificData: { baseUrl: `https://${host}/v1` },
  });
  assert.ok(typeof connection?.id === "string");
  return connection.id;
}

function batchRequest(providers: unknown) {
  return new Request("http://localhost/api/providers/sync-models", {
    method: "POST",
    body: JSON.stringify({ providers }),
  });
}

test("a manual batch updates a healthy provider and preserves the failed provider's catalog", async (t) => {
  const { POST } = await import("../../src/app/api/providers/sync-models/route.ts");
  await updateSettings({ requireLogin: false });
  const healthy = "openai-compatible-bulk-healthy";
  const failing = "openai-compatible-bulk-failing";
  const requestedHosts: string[] = [];
  t.mock.method(globalThis, "fetch", async (input: URL | Request | string, init?: RequestInit) => {
    const url = new URL(input instanceof Request ? input.url : input);
    if (url.pathname.includes("__readiness_probe__")) return new Response(null, { status: 404 });
    const self = url.pathname.match(/^\/api\/providers\/([^/]+)\/models$/);
    if (self) {
      return getModels(new Request(url, { headers: init?.headers }), {
        params: Promise.resolve({ id: decodeURIComponent(self[1]) }),
      });
    }
    requestedHosts.push(url.hostname);
    return Response.json({ data: url.hostname === "healthy.example.com" ? [{ id: "new" }] : [] });
  });

  const healthyId = await connect(healthy, "healthy.example.com");
  const failingId = await connect(failing, "failing.example.com");
  const previousModels = [{ id: "previous", name: "Previous model" }];
  await replaceSyncedAvailableModelsForConnection(healthy, healthyId, previousModels);
  await replaceSyncedAvailableModelsForConnection(failing, failingId, previousModels);
  await connect(healthy, "inactive.example.com", false);
  await connect("openai-compatible-bulk-unselected", "unselected.example.com");

  const response = await POST(batchRequest([healthy, failing, healthy]));

  assert.equal(response.status, 200);
  const { results } = await response.json();
  assert.deepEqual(results, [
    { provider: healthy, synced: 1, failed: 0 },
    { provider: failing, synced: 0, failed: 1 },
  ]);
  assert.deepEqual(requestedHosts.sort(), ["failing.example.com", "healthy.example.com"]);
  assert.deepEqual(
    (await getSyncedAvailableModelsForConnection(healthy, healthyId)).map(({ id }) => id),
    ["new"]
  );
  assert.deepEqual(
    (await getSyncedAvailableModelsForConnection(failing, failingId)).map(({ id }) => id),
    ["previous"]
  );
});

test("bulk model sync requires management auth and a non-empty provider selection", async () => {
  const { POST } = await import("../../src/app/api/providers/sync-models/route.ts");
  await updateSettings({ requireLogin: true, password: "configured-password-hash" });
  assert.equal((await POST(batchRequest(["openai"]))).status, 401);
  await updateSettings({ requireLogin: false });
  assert.equal((await POST(batchRequest([" "]))).status, 400);
});

test("a manual batch waits for a scheduled sync writing the same provider", async (t) => {
  const { POST } = await import("../../src/app/api/providers/sync-models/route.ts");
  await updateSettings({ requireLogin: false });
  const provider = "openai-compatible-bulk-concurrent";
  const id = await connect(provider, "concurrent.example.com");
  const firstStarted = Promise.withResolvers<void>();
  const secondStarted = Promise.withResolvers<boolean>();
  const releaseFirst = Promise.withResolvers<void>();
  let calls = 0;

  t.mock.method(globalThis, "fetch", async (input: URL | Request | string) => {
    const url = new URL(input instanceof Request ? input.url : input);
    if (url.pathname.includes("__readiness_probe__")) return new Response(null, { status: 404 });
    assert.equal(url.pathname, `/api/providers/${id}/models`);
    const sequence = ++calls;
    if (sequence === 1) {
      firstStarted.resolve();
      await releaseFirst.promise;
    } else {
      secondStarted.resolve(true);
    }
    return Response.json({ source: "api", models: [{ id: `model-${sequence}` }] });
  });

  const scheduled = syncConnection(
    new Request(`http://localhost/api/providers/${id}/sync-models`, {
      method: "POST",
      headers: buildModelSyncInternalHeaders(),
    }),
    { params: Promise.resolve({ id }) }
  );
  await Promise.race([firstStarted.promise, scheduled]);
  const batch = POST(batchRequest([provider]));
  const overlapped = await Promise.race([secondStarted.promise, delay(150, false)]);
  releaseFirst.resolve();
  assert.equal((await scheduled).status, 200);
  assert.equal((await batch).status, 200);
  assert.equal(calls, 2);
  assert.equal(overlapped, false);
  assert.deepEqual(
    (await getSyncedAvailableModelsForConnection(provider, id)).map((row) => row.id),
    ["model-2"]
  );
});
