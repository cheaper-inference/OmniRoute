import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import "../_setup/isolateDataDir.ts";
import { getDefaultModel, getProviderModels } from "../../open-sse/config/providerModels.ts";
import { resolveAlternateFormat } from "../../open-sse/config/providers/alternateFormats.ts";
import { REGISTRY } from "../../open-sse/config/providerRegistry.ts";
import { DefaultExecutor, getExecutor } from "../../open-sse/executors/index.ts";
import { resolveExecutionCredentials } from "../../open-sse/handlers/chatCore/executionCredentials.ts";
import { resolveChatCoreTargetFormat } from "../../open-sse/handlers/chatCore/targetFormat.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { getModelInfoCore, parseModel } from "../../open-sse/services/model.ts";
import { getTargetFormat } from "../../open-sse/services/provider.ts";
import { ALIAS_TO_PROVIDER_ID } from "../../open-sse/services/providerAlias.ts";
import {
  assertProviderFactCoverage,
  parseProviderProvenance,
} from "../../scripts/quality/providerProvenance.ts";
import { isNamedOpenAIStyleProvider } from "../../src/app/api/providers/[id]/models/discovery/providerSets.ts";
import { isValidModel } from "../../src/shared/constants/models.ts";
import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";

const API_URL = "https://api.ainestracloud.com/v1";
const API_KEY = "sk-ainestra-test-key";
const DEFAULT_MODEL = "deepseek-v4-pro";
const ROUTE_SLUG_MODEL = "glm/glm-5.2";
const SEED_IDS = [
  DEFAULT_MODEL,
  "gpt-5.6-sol",
  "gpt-5.6-terra",
  "gpt-5.6-luna",
  "glm-5.2",
  "kimi-k3",
];

test("Ainestra Cloud records public provenance and fact coverage for endpoints, terms, and seed models", () => {
  const manifest = parseProviderProvenance(
    JSON.parse(
      readFileSync(
        new URL("../../config/quality/provider-provenance.json", import.meta.url),
        "utf8"
      )
    )
  );
  assert.ok(manifest.added.some(({ providerId }) => providerId === "ainestra"));
  assertProviderFactCoverage(manifest, "ainestra", [
    { scope: "provider", field: "terms" },
    { scope: "provider", field: "baseUrl" },
    { scope: "provider", field: "modelsUrl" },
    { scope: "provider", field: "authType" },
    ...SEED_IDS.map((modelId) => ({ scope: "model", modelId, field: "id" }) as const),
  ]);
});

test("Ainestra Cloud is registered as a built-in API-key gateway with live discovery and three wire protocols", () => {
  const entry = APIKEY_PROVIDERS.ainestra;
  assert.ok(entry);
  assert.equal(entry.name, "Ainestra Cloud");
  assert.equal(entry.website, "https://ainestracloud.com");
  assert.deepEqual(entry.serviceKinds, ["llm"]);
  assert.equal(isNamedOpenAIStyleProvider("ainestra"), true);
  assert.deepEqual(
    Object.keys(ALIAS_TO_PROVIDER_ID).filter((alias) => ALIAS_TO_PROVIDER_ID[alias] === "ainestra"),
    ["ainestra"]
  );

  const reg = REGISTRY.ainestra;
  assert.ok(reg);
  assert.equal(reg.baseUrl, `${API_URL}/chat/completions`);
  assert.equal(reg.modelsUrl, `${API_URL}/models`);
  assert.equal(reg.responsesBaseUrl, `${API_URL}/responses`);
  assert.equal(reg.authType, "apikey");
  assert.equal(reg.authHeader, "bearer");
  assert.equal(reg.passthroughModels, true);
  assert.deepEqual(
    getProviderModels("ainestra").map(({ id }) => id),
    SEED_IDS
  );
  for (const model of reg.models) {
    assert.equal(model.requiresProviderPrefix, true, model.id);
  }
  assert.equal(getDefaultModel("ainestra"), DEFAULT_MODEL);
  assert.equal(isValidModel("ainestra", ROUTE_SLUG_MODEL), true);

  const responsesAlt = reg.alternateFormats?.find((alt) => alt.format === "openai-responses");
  assert.ok(responsesAlt);
  assert.equal(responsesAlt.baseUrl, `${API_URL}/responses`);
  assert.equal(responsesAlt.authHeader, "bearer");

  const anthropic = reg.alternateFormats?.find((alt) => alt.format === "claude");
  assert.ok(anthropic);
  assert.equal(anthropic.baseUrl, `${API_URL}/messages`);
  assert.equal(anthropic.authHeader, "x-api-key");
});

test("bare seed model IDs do not infer Ainestra Cloud, while explicit and multi-group prefixed IDs resolve cleanly", async () => {
  const bare = await getModelInfoCore(DEFAULT_MODEL, null);
  assert.notEqual(bare.provider, "ainestra");
  assert.ok(!("candidateProviders" in bare) || !bare.candidateProviders?.includes("ainestra"));

  assert.deepEqual(parseModel(`ainestra/${DEFAULT_MODEL}`), {
    provider: "ainestra",
    providerAlias: "ainestra",
    model: DEFAULT_MODEL,
    isAlias: false,
    extendedContext: false,
  });

  const routed = await getModelInfoCore(`ainestra/${ROUTE_SLUG_MODEL}`, null);
  assert.equal(routed.provider, "ainestra");
  assert.equal(routed.model, ROUTE_SLUG_MODEL);
});

test("Ainestra Cloud sends Chat Completions requests with Bearer auth and preserves multi-group route_slug model IDs", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ choices: [] })
  );
  const executor = await getExecutor("ainestra");
  assert.ok(executor instanceof DefaultExecutor);

  const result = await executor.execute({
    model: ROUTE_SLUG_MODEL,
    body: { model: ROUTE_SLUG_MODEL, messages: [{ role: "user", content: "Hello" }] },
    stream: false,
    credentials: { apiKey: API_KEY },
  });

  assert.equal(result.response.status, 200);
  assert.deepEqual(await result.response.json(), { choices: [] });
  assert.equal(fetchMock.mock.callCount(), 1);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), `${API_URL}/chat/completions`);
  assert.equal(init?.method, "POST");
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${API_KEY}`);
  assert.equal(JSON.parse(String(init?.body)).model, ROUTE_SLUG_MODEL);
});

test("Ainestra Cloud preserves upstream 401 authentication errors verbatim", async (t) => {
  const error = {
    error: { message: "Invalid API key.", type: "authentication_error", code: "401" },
  };
  const fetchMock = t.mock.method(globalThis, "fetch", async () =>
    Response.json(error, { status: 401 })
  );
  const executor = await getExecutor("ainestra");

  const { response } = await executor.execute({
    model: DEFAULT_MODEL,
    body: { model: DEFAULT_MODEL, messages: [{ role: "user", content: "Hello" }] },
    stream: false,
    credentials: { apiKey: API_KEY },
  });

  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), error);
  assert.equal(fetchMock.mock.callCount(), 1);
});

test("Ainestra Cloud routes Responses-format requests (including custom models with apiFormat: responses) to /v1/responses", async (t) => {
  const customModel = "custom-responses-model";
  const resolved = resolveExecutionCredentials({
    provider: "ainestra",
    credentials: { apiKey: API_KEY },
    targetFormat: FORMATS.OPENAI_RESPONSES,
    modelInfo: { provider: "ainestra", model: customModel, apiFormat: "responses" },
  });
  assert.equal(resolved.providerSpecificData?._omnirouteForceResponsesUpstream, true);

  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ id: "resp_1", output: [] })
  );
  const executor = await getExecutor("ainestra");
  assert.ok(executor instanceof DefaultExecutor);

  const result = await executor.execute({
    model: customModel,
    body: { model: customModel, input: "Hello" },
    stream: false,
    credentials: resolved,
  });

  assert.equal(result.response.status, 200);
  assert.equal(fetchMock.mock.callCount(), 1);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), `${API_URL}/responses`);
  assert.equal(init?.method, "POST");
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${API_KEY}`);
});

test("Ainestra Cloud declares openai-responses as a connection-level alternate format for wire translation and routing", async (t) => {
  const connectionData = { targetFormat: "openai-responses" };
  assert.equal(getTargetFormat("ainestra", null), "openai");
  assert.equal(getTargetFormat("ainestra", connectionData), "openai-responses");
  assert.equal(getTargetFormat("ainestra", { targetFormat: "claude" }), "claude");

  const resolvedAlt = resolveAlternateFormat(REGISTRY.ainestra, connectionData);
  assert.equal(resolvedAlt?.format, "openai-responses");
  assert.equal(resolvedAlt?.baseUrl, `${API_URL}/responses`);
  assert.equal(resolvedAlt?.authHeader, "bearer");

  const chatCoreTarget = resolveChatCoreTargetFormat({
    provider: "ainestra",
    resolvedModel: DEFAULT_MODEL,
    apiFormat: undefined,
    sourceFormat: FORMATS.OPENAI,
    customModelTargetFormat: undefined,
    providerSpecificData: connectionData,
  });
  assert.equal(chatCoreTarget.alias, "ainestra");
  assert.equal(chatCoreTarget.targetFormat, FORMATS.OPENAI_RESPONSES);

  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ id: "resp_conn_1", output: [] })
  );
  const executor = await getExecutor("ainestra");
  assert.ok(executor instanceof DefaultExecutor);

  const result = await executor.execute({
    model: DEFAULT_MODEL,
    body: { model: DEFAULT_MODEL, input: "Hello" },
    stream: false,
    credentials: {
      apiKey: API_KEY,
      providerSpecificData: connectionData,
    },
  });

  assert.equal(result.response.status, 200);
  assert.equal(fetchMock.mock.callCount(), 1);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), `${API_URL}/responses`);
  assert.equal(init?.method, "POST");
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${API_KEY}`);
});

test("Ainestra Cloud routes Anthropic-compatible alternate connections to /v1/messages with x-api-key auth", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ id: "msg_1", type: "message", content: [] })
  );
  const executor = await getExecutor("ainestra");
  assert.ok(executor instanceof DefaultExecutor);

  const result = await executor.execute({
    model: "claude-fable-5",
    body: { model: "claude-fable-5", max_tokens: 64, messages: [{ role: "user", content: "Hi" }] },
    stream: false,
    credentials: {
      apiKey: API_KEY,
      providerSpecificData: { targetFormat: "claude" },
    },
  });

  assert.equal(result.response.status, 200);
  assert.equal(fetchMock.mock.callCount(), 1);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), `${API_URL}/messages`);
  assert.equal(init?.method, "POST");
  const headers = new Headers(init?.headers);
  assert.equal(headers.get("x-api-key"), API_KEY);
  assert.ok(headers.get("anthropic-version"));
  assert.equal(headers.get("authorization"), null);
});
