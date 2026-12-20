import assert from "node:assert/strict";
import test from "node:test";

import { buildProviderValidateRequestBody } from "@/app/(dashboard)/dashboard/providers/[id]/components/modals/providerValidateRequestBody.ts";
import { deriveConfigFromRegistryModelsUrl } from "@/app/api/providers/[id]/models/discoveryConfig.ts";
import { assembleProviderModelsHeaders } from "@/app/api/providers/[id]/models/discovery/providerModelsConfig.ts";
import { resetDbInstance } from "@/lib/db/core.ts";
import { validateProviderApiKey } from "@/lib/providers/validation.ts";
import { validateProviderApiKeySchema } from "@/shared/validation/schemas/provider.ts";

import { getProviderModels } from "../../open-sse/config/providerModels.ts";
import { getExecutor, hasSpecializedExecutor } from "../../open-sse/executors/index.ts";
import { normalizeExecutorResult } from "../../open-sse/handlers/chatCore/upstreamTimeouts.ts";
import {
  assertCatalogWave,
  assertContributionsMatch,
  assertRegistryWave,
  assertRiskNoticeWave,
} from "./_helpers/freeProviderWave.ts";

const PROVIDER = "jamaibase";
const CHAT_URL = "https://api.jamaibase.com/api/v1/chat/completions";
const MODELS_URL = "https://api.jamaibase.com/api/v1/models";
const MODEL = "ellm/meta-llama/Llama-3.1-8B-Instruct";
const PAT = "test-pat";
const PROJECT_ID = "proj_test-project";
const MESSAGES = [{ role: "user", content: "Hello" }];

test.after(resetDbInstance);

async function execute({
  projectId,
  stream = false,
}: { projectId?: string; stream?: boolean } = {}) {
  const executor = await getExecutor(PROVIDER);
  return normalizeExecutorResult(
    await executor.execute({
      model: MODEL,
      body: { model: MODEL, messages: MESSAGES, stream, response_format: { type: "json_object" } },
      stream,
      credentials: { apiKey: PAT, providerSpecificData: { projectId } },
      skipIntraRetry429: true,
    })
  ).response;
}

test("W11 registers JamAI Base's executor and verified ELLM chat model", () => {
  assertRegistryWave([
    {
      id: PROVIDER,
      alias: PROVIDER,
      chatUrl: CHAT_URL,
      modelsUrl: MODELS_URL,
      executor: "jamaibase",
      aggregator: true,
      endpoint: CHAT_URL,
    },
  ]);
  assert.equal(hasSpecializedExecutor(PROVIDER), true);
  assert.deepEqual(
    getProviderModels(PROVIDER).map(({ id }) => id),
    [MODEL]
  );
  assertRiskNoticeWave([{ id: PROVIDER, tos: "ambiguous" }]);
});

test("W11 counts the published monthly ELLM chat quota once", () => {
  assertCatalogWave([PROVIDER]);
  assertContributionsMatch([PROVIDER]);
});

for (const { projectId, stream } of [
  { projectId: PROJECT_ID, stream: true },
  { projectId: undefined, stream: false },
  { projectId: "   ", stream: false },
]) {
  test(`JamAI Base sends chat with ${JSON.stringify(projectId)} as the configured project ID`, async (t) => {
    const events = 'data: {"choices":[]}\n\ndata: [DONE]\n\n';
    const fetchMock = t.mock.method(
      globalThis,
      "fetch",
      async (..._args: Parameters<typeof fetch>) =>
        stream
          ? new Response(events, { headers: { "Content-Type": "text/event-stream" } })
          : Response.json({ choices: [] })
    );

    const response = await execute({ projectId, stream });

    assert.equal(response.status, 200);
    if (stream) {
      assert.match(response.headers.get("content-type") ?? "", /text\/event-stream/);
      assert.equal(await response.text(), events);
    } else {
      assert.deepEqual(await response.json(), { choices: [] });
    }
    assert.equal(fetchMock.mock.callCount(), 1);
    const [url, init] = fetchMock.mock.calls[0].arguments;
    assert.equal(String(url), CHAT_URL);
    assert.equal(init?.method, "POST");
    const headers = new Headers(init?.headers);
    assert.equal(headers.get("authorization"), `Bearer ${PAT}`);
    assert.equal(headers.get("x-project-id"), projectId?.trim() || null);
    assert.equal(headers.get("accept"), stream ? "text/event-stream" : "application/json");
    assert.deepEqual(JSON.parse(String(init?.body)), { model: MODEL, messages: MESSAGES, stream });
  });
}

test("JamAI Base sanitizes upstream errors and preserves retry timing", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json(
      {
        error: "rate_limited",
        message: "Too many requests",
        detail: "Internal details\nException: at /srv/jamai/billing.py",
        request_headers: { authorization: `Bearer ${PAT}` },
      },
      { status: 429, headers: { "Retry-After": "60" } }
    )
  );

  const response = await execute();
  assert.equal(response.status, 429);
  assert.equal(response.headers.get("retry-after"), "60");
  const body = await response.text();
  assert.match(JSON.parse(body).error.message, /rate|request/i);
  assert.doesNotMatch(body, /Internal details|\/srv\/jamai|request_headers|test-pat/);
});

test("JamAI Base discovers chat models using the configured project", () => {
  const config = deriveConfigFromRegistryModelsUrl(PROVIDER);
  assert.ok(config);
  assert.equal(config.url, `${MODELS_URL}?capabilities=chat`);
  const headers = new Headers(
    assembleProviderModelsHeaders(config, PAT, { providerSpecificData: { projectId: PROJECT_ID } })
  );
  assert.equal(headers.get("authorization"), `Bearer ${PAT}`);
  assert.equal(headers.get("x-project-id"), PROJECT_ID);
  assert.equal(new Headers(assembleProviderModelsHeaders(config, PAT)).has("x-project-id"), false);
  assert.deepEqual(config.parseResponse({ data: [{ id: MODEL }] }), [{ id: MODEL }]);
});

test("JamAI Base validates a PAT against the model list in the configured project", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ data: [{ id: MODEL }] })
  );

  const result = await validateProviderApiKey({
    provider: PROVIDER,
    apiKey: PAT,
    providerSpecificData: { projectId: PROJECT_ID },
  });

  assert.equal(result.valid, true);
  assert.equal(fetchMock.mock.callCount(), 1);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), MODELS_URL);
  const headers = new Headers(init?.headers);
  assert.equal(headers.get("authorization"), `Bearer ${PAT}`);
  assert.equal(headers.get("x-project-id"), PROJECT_ID);
});

test("the credential form keeps JamAI project IDs through request validation", () => {
  const formData = {
    jamaibaseProjectId: ` ${PROJECT_ID} `,
    customUserAgent: "",
    baseUrl: "",
    region: "",
    awsAccessKeyId: "",
    awsSessionToken: "",
    cx: "",
    runtimeKey: "",
    tunnelId: "",
    connectorName: "",
  };
  const body = buildProviderValidateRequestBody({
    provider: PROVIDER,
    apiKey: PAT,
    formData,
    isAwsPolly: false,
    showsRegion: false,
    defaultRegion: "",
    isChatGptWebCodex: false,
  });
  assert.equal(validateProviderApiKeySchema.parse(body).projectId, PROJECT_ID);
  assert.equal(
    validateProviderApiKeySchema.safeParse({ ...body, provider: "vertex" }).success,
    false
  );
  assert.equal(
    validateProviderApiKeySchema.safeParse({ ...body, projectId: "proj_a\r\ninvalid" }).success,
    false
  );
});
