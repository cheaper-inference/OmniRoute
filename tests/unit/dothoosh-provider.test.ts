import assert from "node:assert/strict";
import test from "node:test";

import { getRegistryEntry } from "../../open-sse/config/providerRegistry.ts";
import { getExecutor } from "../../open-sse/executors/index.ts";
import { resolveChatCoreTargetFormat } from "../../open-sse/handlers/chatCore/targetFormat.ts";
import { resolveExecutionCredentials } from "../../open-sse/handlers/chatCore/executionCredentials.ts";
import { resolveProviderId } from "../../src/shared/constants/providers.ts";

const HOST = "https://gateway.dothoosh.com";
const MIRROR = "https://www.dothoosh.com/gateway";

const openaiListing = {
  data: [
    {
      id: "nova-dual",
      name: "Nova",
      protocols: [{ protocol: "openai-chat-completions" }, { protocol: "openai-responses" }],
      top_provider: { context_length: 180000, max_completion_tokens: 24000 },
      architecture: { input_modalities: ["text", "image"] },
    },
    { id: "claude-chat-only", protocols: ["openai-chat-completions"] },
  ],
};
const anthropicListing = {
  data: [
    { id: "nova-dual", display_name: "Nova via Messages" },
    { id: "messages-only", display_name: "Messages Only" },
  ],
  has_more: false,
};

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { cancelPendingPostSyncReconcile } =
  await import("../../src/lib/db/models/syncedAvailableModelPersistence.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { getSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");
const { GET } = await import("../../src/app/api/providers/[id]/models/route.ts");
const { resolveDotHooshRequestModel } = await import("../../src/lib/providerModels/dothoosh.ts");
const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");

test.after(() => {
  cancelPendingPostSyncReconcile();
  resetDbInstance();
});

function listModels(id: string) {
  return GET(new Request(`http://localhost/api/providers/${id}/models?refresh=true`), {
    params: { id },
  });
}

test("registers a dynamic API-key provider under dothoosh and dh", () => {
  assert.equal(resolveProviderId("dh"), "dothoosh");
  const entry = getRegistryEntry("dothoosh");
  assert.ok(entry);
  assert.equal(entry.passthroughModels, true);
  assert.deepEqual(entry.models, []);
});

test("routes on advertised formats and uses the matching URL and authentication", async () => {
  const executor = await getExecutor("dothoosh");
  const cases = [
    ["openai", ["openai", "openai-responses"], "openai", "/v1/chat/completions"],
    ["openai", ["openai-responses"], "openai-responses", "/v1/responses"],
    ["claude", ["openai", "claude"], "claude", "/anthropic/v1/messages"],
    ["openai-responses", ["claude"], "claude", "/anthropic/v1/messages"],
  ] as const;
  for (const [sourceFormat, supportedFormats, expected, path] of cases) {
    const options = {
      provider: "dothoosh",
      resolvedModel: "nova-dual",
      apiFormat: undefined,
      sourceFormat,
      customModelTargetFormat: undefined,
      providerSpecificData: {},
      supportedFormats,
    };
    const { targetFormat } = resolveChatCoreTargetFormat(options);
    assert.equal(targetFormat, expected);
    const credentials = resolveExecutionCredentials({
      credentials: { apiKey: "fixture-key", providerSpecificData: {} },
      nativeCodexPassthrough: false,
      endpointPath: "/v1/chat/completions",
      targetFormat,
      provider: "dothoosh",
      ccSessionId: null,
    });
    const headers = new Headers(
      executor.buildHeaders(credentials, true, { "anthropic-beta": "prompt-caching-2024-07-31" })
    );
    assert.equal(executor.buildUrl("nova-dual", true, 0, credentials), HOST + path);
    assert.equal(headers.get("authorization"), expected === "claude" ? null : "Bearer fixture-key");
    assert.equal(headers.get("x-api-key"), expected === "claude" ? "fixture-key" : null);
    assert.equal(headers.get("anthropic-version"), expected === "claude" ? "2023-06-01" : null);
    assert.equal(headers.get("anthropic-beta"), null);
  }
});

test("discovers both keyed listings and keeps an incomplete refresh out of the connection inventory", async (t) => {
  const first = await createProviderConnection({
    provider: "dothoosh",
    authType: "apikey",
    name: "first",
    apiKey: "fixture-first",
  });
  const other = await createProviderConnection({
    provider: "dothoosh",
    authType: "apikey",
    name: "other",
    apiKey: "fixture-other",
  });
  assert.ok(typeof first.id === "string" && typeof other.id === "string");
  let failAnthropic = false;
  let otherChatOnly = false;
  const calls: Array<[string, string | null, string | null, string | null]> = [];
  t.mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) => {
    const headers = new Headers(init?.headers);
    calls.push([
      String(url),
      headers.get("authorization"),
      headers.get("x-api-key"),
      headers.get("anthropic-version"),
    ]);
    if (String(url) === HOST + "/v1/models") {
      return Response.json(
        otherChatOnly
          ? { data: [{ id: "nova-dual", architecture: { input_modalities: ["text"] } }] }
          : openaiListing
      );
    }
    if (String(url) === HOST + "/anthropic/v1/models") {
      if (otherChatOnly) return Response.json({ data: [{ id: "other-messages-only" }] });
      return failAnthropic ? new Response(null, { status: 503 }) : Response.json(anthropicListing);
    }
    assert.fail(`Unexpected catalog URL ${url}`);
  });

  const initial = await listModels(first.id);
  const initialBody = await initial.json();
  assert.equal(initial.status, 200);
  assert.equal(initialBody.source, "api");
  assert.deepEqual(calls.sort(), [
    [HOST + "/anthropic/v1/models", null, "fixture-first", "2023-06-01"],
    [HOST + "/v1/models", "Bearer fixture-first", null, null],
  ]);
  const persisted = await getSyncedAvailableModelsForConnection("dothoosh", first.id);
  const nova = persisted.find((row) => row.id === "nova-dual");
  assert.deepEqual(nova, {
    id: "nova-dual",
    name: "Nova",
    source: "imported",
    targetFormat: "openai-responses",
    supportedFormats: ["openai", "openai-responses", "claude"],
    supportedEndpoints: ["chat", "responses"],
    endpointCapabilitySource: "declared",
    contextWindow: 180000,
    outputTokenLimit: 24000,
    supportsVision: true,
  });

  cancelPendingPostSyncReconcile();
  failAnthropic = true;
  const partial = await (await listModels(first.id)).json();
  assert.equal(partial.degraded, true);
  assert.ok(partial.models.some((row: { id: string }) => row.id === "messages-only"));
  assert.deepEqual(await getSyncedAvailableModelsForConnection("dothoosh", first.id), persisted);
  const isolated = await (await listModels(other.id)).json();
  assert.equal(isolated.degraded, true);
  assert.ok(isolated.models.some((row: { id: string }) => row.id === "nova-dual"));
  assert.ok(!isolated.models.some((row: { id: string }) => row.id === "messages-only"));
  assert.deepEqual(await getSyncedAvailableModelsForConnection("dothoosh", other.id), []);
  assert.deepEqual(calls.slice(-2).sort(), [
    [HOST + "/anthropic/v1/models", null, "fixture-other", "2023-06-01"],
    [HOST + "/v1/models", "Bearer fixture-other", null, null],
  ]);

  otherChatOnly = true;
  assert.equal((await (await listModels(other.id)).json()).source, "api");
  const otherModel = await resolveDotHooshRequestModel("nova-dual", other.id);
  assert.deepEqual(otherModel?.supportedFormats, ["openai"]);
  assert.equal(otherModel?.supportsVision, false);
  assert.deepEqual(await resolveDotHooshRequestModel("nova-dual", first.id), nova);
});

test("lists public suggestions without credentials and keeps the last good copy per listing", async (t) => {
  let refreshing = false;
  t.mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) => {
    const headers = new Headers(init?.headers);
    assert.equal(headers.get("authorization"), null);
    assert.equal(headers.get("x-api-key"), null);
    if (String(url) === MIRROR + "/v1/models") {
      return Response.json(refreshing ? { data: [{ id: "new-chat-id" }] } : openaiListing);
    }
    if (String(url) === MIRROR + "/anthropic/v1/models") {
      return Response.json(refreshing ? { ...anthropicListing, has_more: true } : anthropicListing);
    }
    assert.fail(`Unexpected mirror URL ${url}`);
  });

  const initial = await listModels("dothoosh");
  assert.equal(initial.status, 200);
  const initialBody = await initial.json();
  assert.ok(initialBody.models.some((row: { id: string }) => row.id === "messages-only"));
  refreshing = true;
  const partial = await (await listModels("dh")).json();
  assert.equal(partial.degraded, true);
  assert.deepEqual(partial.models.map((row: { id: string }) => row.id).sort(), [
    "messages-only",
    "new-chat-id",
    "nova-dual",
  ]);
});

test("validates the key against an authenticated inference endpoint", async (t) => {
  const calls: string[] = [];
  t.mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) => {
    calls.push(String(url));
    if (String(url) === HOST + "/v1/models") return Response.json(openaiListing);
    if (String(url) === HOST + "/anthropic/v1/models") return Response.json(anthropicListing);
    assert.equal(init?.method, "POST");
    assert.equal(new Headers(init?.headers).get("authorization"), "Bearer invalid-fixture");
    return new Response(null, { status: 401 });
  });
  const result = await validateProviderApiKey({ provider: "dh", apiKey: "invalid-fixture" });
  assert.equal(result.valid, false);
  assert.equal(result.error, "Invalid API key");
  assert.ok(calls.includes(HOST + "/v1/chat/completions"));
});
