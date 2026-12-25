import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

// A deprecated model answers until its shutdown date, so it has to stay in the catalogs as
// well: a synced list is authoritative, and an id missing from it is refused with
// model_not_found. From the shutdown date the refusal covers the vendor's own API only. A
// connection pointed at another server keeps the model.

const harness = await createChatPipelineHarness("lifecycle-served-until-shutdown");
const { buildOpenAIResponse, buildRequest, handleChat, seedConnection } = harness;
const modelsDb = await import("../../src/lib/db/models.ts");
const catalog = await import("../../src/app/api/v1/models/catalog.ts");
const providerModelsRoute = await import("../../src/app/api/providers/[id]/models/route.ts");
const syncModelsRoute = await import("../../src/app/api/providers/[id]/sync-models/route.ts");
const scheduler = await import("../../src/shared/services/modelSyncScheduler.ts");
const { getModelLifecycleDecision, __setModelLifecycleClockForTests } =
  await import("../../open-sse/services/modelLifecycle.ts");

// These tests are about the shutdown dates, so they read `Date` instead of the suite's fixed day.
__setModelLifecycleClockForTests(null);

const OWN_SERVER = "https://llm.example.com";
const MISTRAL_API = "https://api.mistral.ai";
const OPENAI_API = "https://api.openai.com";
// Mistral still serves these three; it retires Codestral on 2026-12-31, Medium 3.5 on 2027-04-30.
const DEPRECATED = ["codestral-latest", "codestral-2508", "mistral-medium-3-5"];
const MISTRAL_LISTING = ["mistral-large-4", ...DEPRECATED];
// OpenAI shut this one down on 2026-10-23.
const SHUT_DOWN = "gpt-3.5-turbo-0125";
const AFTER_CODESTRAL = "2026-12-31T00:00:00.000Z";

type UpstreamCall = { url: string; model: string };

/** Answer the vendors' endpoints, and the sync self-fetch from the real /models route. */
function fakeNetwork(listings: Record<string, string[]>): UpstreamCall[] {
  const calls: UpstreamCall[] = [];
  globalThis.fetch = async (input, init) => {
    const url = new URL(input instanceof Request ? input.url : String(input));
    if (url.pathname.includes("__readiness_probe__")) return new Response(null, { status: 404 });
    const selfFetch = url.pathname.match(/^\/api\/providers\/([^/]+)\/models$/);
    if (selfFetch) {
      return providerModelsRoute.GET(new Request(url.href, { headers: init?.headers }), {
        params: Promise.resolve({ id: selfFetch[1] }),
      });
    }
    if (url.pathname === "/v1/models" && listings[url.origin]) {
      return Response.json({ object: "list", data: listings[url.origin].map((id) => ({ id })) });
    }
    if (url.pathname === "/v1/chat/completions") {
      const { model } = JSON.parse(String(init?.body)) as { model: string };
      calls.push({ url: url.href, model });
      return buildOpenAIResponse("ok", model);
    }
    throw new Error(`Unexpected fetch: ${url.href}`);
  };
  return calls;
}

async function syncModels(connectionId: string): Promise<void> {
  const response = await syncModelsRoute.POST(
    new Request(`http://localhost/api/providers/${connectionId}/sync-models?quiet=1`, {
      method: "POST",
      headers: scheduler.buildModelSyncInternalHeaders(),
    }),
    { params: Promise.resolve({ id: connectionId }) }
  );
  assert.equal(response.status, 200, await response.clone().text());
}

async function storedIds(provider: string, connectionId: string): Promise<string[]> {
  const rows = await modelsDb.getSyncedAvailableModelsForConnection(provider, connectionId);
  return rows.map((model) => model.id).sort();
}

async function listedIds(): Promise<Set<string>> {
  const response = await catalog.getUnifiedModelsResponse(
    new Request("http://localhost/api/v1/models")
  );
  const body = (await response.json()) as { data: Array<{ id: string }> };
  return new Set(body.data.map((model) => model.id));
}

async function dashboardIds(connectionId: string): Promise<string[]> {
  const response = await providerModelsRoute.GET(
    new Request(`http://localhost/api/providers/${connectionId}/models`),
    { params: Promise.resolve({ id: connectionId }) }
  );
  const body = (await response.json()) as { models: Array<{ id: string }> };
  return body.models.map((model) => model.id);
}

async function chat(model: string): Promise<{ status: number; code?: string }> {
  const response = await handleChat(
    buildRequest({ body: { model, messages: [{ role: "user", content: "hi" }], stream: false } })
  );
  const body = (await response.json()) as { error?: { code?: string } };
  return { status: response.status, code: body.error?.code };
}

test.beforeEach(async () => {
  await harness.resetStorage();
  syncModelsRoute.__resetLoopbackReadinessForTests();
  catalog.__resetCatalogBuilderRunsForTest();
});

test.after(async () => {
  await harness.cleanup();
});

test("a synced catalog keeps deprecated models, and they answer", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-12-20T12:00:00.000Z") });
  const connection = await seedConnection("mistral");
  const calls = fakeNetwork({ [MISTRAL_API]: MISTRAL_LISTING });

  await syncModels(connection.id);

  assert.deepEqual(await storedIds("mistral", connection.id), [...MISTRAL_LISTING].sort());
  for (const model of DEPRECATED) {
    assert.deepEqual(await chat(`mistral/${model}`), { status: 200, code: undefined }, model);
  }
  assert.deepEqual(
    calls.map((call) => call.model),
    DEPRECATED
  );
});

test("models an earlier sync dropped come back on the next one", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-12-20T12:00:00.000Z") });
  const connection = await seedConnection("mistral");
  fakeNetwork({ [MISTRAL_API]: MISTRAL_LISTING });
  await modelsDb.replaceSyncedAvailableModelsForConnection("mistral", connection.id, [
    { id: "mistral-large-4", name: "Mistral Large 4", source: "imported" },
  ]);
  assert.equal((await chat("mistral/codestral-latest")).code, "model_not_found");

  await syncModels(connection.id);

  assert.equal((await chat("mistral/codestral-latest")).status, 200);
});

test("the catalogs and the request drop a model together on its shutdown date", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-12-20T12:00:00.000Z") });
  const connection = await seedConnection("mistral");
  fakeNetwork({ [MISTRAL_API]: MISTRAL_LISTING });
  await syncModels(connection.id);

  // Two minutes apart, so the second /v1/models read is past the catalog cache.
  t.mock.timers.setTime(Date.parse(AFTER_CODESTRAL) - 120_000);
  assert.ok((await listedIds()).has("mistral/codestral-latest"));
  assert.ok((await dashboardIds(connection.id)).includes("codestral-latest"));
  assert.equal((await chat("mistral/codestral-latest")).status, 200);

  t.mock.timers.setTime(Date.parse(AFTER_CODESTRAL));
  const listed = await listedIds();
  assert.equal(listed.has("mistral/codestral-latest"), false);
  assert.ok(listed.has("mistral/mistral-medium-3-5"), "retires later, still served");
  assert.equal((await dashboardIds(connection.id)).includes("codestral-latest"), false);
  assert.deepEqual(await chat("mistral/codestral-latest"), { status: 410, code: "model_shutdown" });
});

test("image, speech and transcription models leave /v1/models on their shutdown date", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-11-30T00:00:00.000Z") });
  await seedConnection("openai");
  const media = ["gpt-image-1.5", "tts-1", "gpt-image-2", "whisper-1"];
  const listedOn = async (day: string) => {
    t.mock.timers.setTime(Date.parse(day));
    const listed = await listedIds();
    return media.filter((id) => listed.has(`openai/${id}`));
  };

  assert.deepEqual(await listedOn("2026-11-30"), media);
  assert.deepEqual(await listedOn("2026-12-01"), ["tts-1", "gpt-image-2", "whisper-1"]);
  assert.deepEqual(await listedOn("2027-01-06"), ["gpt-image-2", "whisper-1"]);
  assert.deepEqual(await listedOn("2027-02-10"), ["whisper-1"]);
  assert.deepEqual(await listedOn("2027-02-26"), []);
});

for (const [where, baseUrl, listedAfter] of [
  ["OpenAI", undefined, false],
  ["its own server", `${OWN_SERVER}/v1`, true],
] as const) {
  test(`a model listed only by a saved alias ${listedAfter ? "stays" : "leaves"} on its shutdown date, on ${where}`, async (t) => {
    t.mock.timers.enable({ apis: ["Date"], now: Date.parse("2027-01-13T23:58:00.000Z") });
    await seedConnection("openai", baseUrl ? { providerSpecificData: { baseUrl } } : {});
    await modelsDb.setModelAlias("fast", "openai/gpt-4o-2024-08-06");
    assert.ok((await listedIds()).has("openai/gpt-4o-2024-08-06"));

    t.mock.timers.setTime(Date.parse("2027-01-14T00:00:00.000Z"));

    assert.equal((await listedIds()).has("openai/gpt-4o-2024-08-06"), listedAfter);
  });
}

test("an openai connection on its own server keeps a model OpenAI shut down", async () => {
  const connection = await seedConnection("openai", {
    providerSpecificData: { baseUrl: `${OWN_SERVER}/v1` },
  });
  const calls = fakeNetwork({ [OWN_SERVER]: [SHUT_DOWN, "gpt-5.6-terra"] });

  await syncModels(connection.id);

  assert.deepEqual(await storedIds("openai", connection.id), [SHUT_DOWN, "gpt-5.6-terra"]);
  assert.ok((await listedIds()).has(`openai/${SHUT_DOWN}`));
  assert.ok((await dashboardIds(connection.id)).includes(SHUT_DOWN));
  assert.equal((await chat(`openai/${SHUT_DOWN}`)).status, 200);
  assert.deepEqual(calls, [{ url: `${OWN_SERVER}/v1/chat/completions`, model: SHUT_DOWN }]);
});

for (const provider of ["mistral", "codestral"]) {
  test(`a ${provider} connection on its own server keeps Codestral after its shutdown`, async (t) => {
    t.mock.timers.enable({ apis: ["Date"], now: Date.parse(AFTER_CODESTRAL) });
    await seedConnection(provider, { providerSpecificData: { baseUrl: `${OWN_SERVER}/v1` } });
    const calls = fakeNetwork({});

    assert.ok((await listedIds()).has(`${provider}/codestral-latest`));
    assert.equal((await chat(`${provider}/codestral-latest`)).status, 200);
    assert.deepEqual(calls, [
      { url: `${OWN_SERVER}/v1/chat/completions`, model: "codestral-latest" },
    ]);
  });
}

test("with one connection on OpenAI and one on its own server, the second one answers", async () => {
  const onVendor = await seedConnection("openai", { name: "vendor", priority: 1 });
  const onOwnServer = await seedConnection("openai", {
    name: "own-server",
    priority: 2,
    providerSpecificData: { baseUrl: `${OWN_SERVER}/v1` },
  });
  const calls = fakeNetwork({
    [OPENAI_API]: ["gpt-5.6-terra"],
    [OWN_SERVER]: [SHUT_DOWN, "gpt-5.6-terra"],
  });
  await syncModels(onVendor.id);
  await syncModels(onOwnServer.id);

  assert.ok((await listedIds()).has(`openai/${SHUT_DOWN}`));
  assert.equal((await chat(`openai/${SHUT_DOWN}`)).status, 200);
  assert.deepEqual(calls, [{ url: `${OWN_SERVER}/v1/chat/completions`, model: SHUT_DOWN }]);
});

test("only a base URL outside the vendor's domain lifts the shutdown", () => {
  const actionAt = (baseUrl: unknown) =>
    getModelLifecycleDecision("openai", SHUT_DOWN, "2027-01-01", baseUrl).action;

  for (const vendor of [
    undefined,
    null,
    "",
    "  ",
    "https://api.openai.com/v1",
    "https://API.OpenAI.com/v1/chat/completions",
    "https://eu.api.openai.com/v1",
  ]) {
    assert.equal(actionAt(vendor), "reject", String(vendor));
  }
  for (const other of [
    "https://llm.example.com/v1",
    "http://localhost:11434/v1",
    "https://my-resource.openai.azure.com/openai/v1",
    "https://api.openai.com.example.com/v1",
    "https://notopenai.com/v1",
    "https://api.openai.com@llm.example.com/v1",
    "not a url",
  ]) {
    assert.equal(actionAt(other), "allow", other);
  }
});

test("a base URL does not revive an id the vendor snapshot retired everywhere (#11625)", () => {
  const decision = getModelLifecycleDecision(
    "openai",
    "gpt-5.2-codex",
    "2027-01-01",
    `${OWN_SERVER}/v1`
  );

  assert.equal(decision.action, "reject");
  assert.equal(decision.source, "config/quality/model-lifecycle.json");
});
