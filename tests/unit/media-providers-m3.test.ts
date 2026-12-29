import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";

import { EMBEDDING_PROVIDERS } from "@omniroute/open-sse/config/embeddingRegistry.ts";
import {
  FREE_MODEL_BUDGETS,
  computePublicFreeHeadline,
  computeRowSumMirror,
} from "@omniroute/open-sse/config/freeModelCatalog.ts";
import { IMAGE_PROVIDERS } from "@omniroute/open-sse/config/imageRegistryData.ts";
import { REGISTRY, getUnsupportedParams } from "@omniroute/open-sse/config/providerRegistry.ts";
import { RERANK_PROVIDERS } from "@omniroute/open-sse/config/rerankRegistry.ts";
import { DefaultExecutor } from "@omniroute/open-sse/executors/default.ts";
import { handleEmbedding } from "@omniroute/open-sse/handlers/embeddings.ts";
import { handleImageGeneration } from "@omniroute/open-sse/handlers/imageGeneration.ts";
import { handleRerank } from "@omniroute/open-sse/handlers/rerank.ts";
import { resetDbInstance } from "@/lib/db/core.ts";
import { validateProviderApiKey } from "@/lib/providers/validation.ts";
import { waitForCallLogSaves } from "@/lib/usage/callLogs.ts";
import {
  EMBEDDING_RERANK_PROVIDER_IDS,
  IMAGE_ONLY_PROVIDER_IDS,
  getProviderById,
} from "@/shared/constants/providers.ts";

import {
  assertCatalogWave,
  assertContributionsMatch,
  assertRegistryWave,
  assertRiskNoticeWave,
} from "./_helpers/freeProviderWave.ts";
import { assertMediaWave } from "./_helpers/mediaProviderWave.ts";

const apiKey = "fixture-value";
const credentials = { apiKey };
const stackDetail = "Quota exceeded\n    at run (/srv/app/index.js:10:5)";

test.after(async () => {
  await waitForCallLogSaves(10_000);
  resetDbInstance();
});

interface Call {
  url: string;
  init: RequestInit;
}

function captureFetch(t: TestContext, respond: () => Response): Call[] {
  const calls: Call[] = [];
  t.mock.method(globalThis, "fetch", async (url: string | URL, init: RequestInit = {}) => {
    calls.push({ url: String(url), init });
    return respond();
  });
  return calls;
}

const header = (call: Call, name: string) => new Headers(call.init.headers).get(name);
const sentBody = (call: Call) => JSON.parse(String(call.init.body));
const modelIds = (entry: { models: readonly { id: string }[] }) => entry.models.map(({ id }) => id);

function assertPineconeCall(call: Call, url: string) {
  assert.equal(call.url, url);
  assert.equal(header(call, "Api-Key"), apiKey);
  assert.equal(header(call, "X-Pinecone-Api-Version"), "2026-10");
  assert.equal(header(call, "Authorization"), null);
}

test("M3 registers its media endpoints, models and free quotas", () => {
  assertMediaWave([
    {
      id: "pinecone",
      alias: "pinecone",
      collection: "APIKEY_PROVIDERS",
      endpoints: {
        embedding: { url: "https://api.pinecone.io/embed", authHeader: "api-key" },
        rerank: { url: "https://api.pinecone.io/rerank", authHeader: "api-key" },
      },
      hasFree: true,
      quota: [
        { kind: "embedding", amount: 5_000_000, unit: "tokens", period: "month" },
        { kind: "rerank", amount: 500, unit: "requests", period: "month" },
      ],
    },
    {
      id: "contextual-ai",
      alias: "contextual-ai",
      collection: "APIKEY_PROVIDERS",
      endpoints: {
        rerank: { url: "https://api.contextual.ai/v1/rerank", authHeader: "bearer" },
      },
      hasFree: true,
      quota: [{ kind: "rerank", amount: 25, unit: "usd", period: "once" }],
    },
    {
      id: "lumenfall",
      alias: "lumenfall",
      collection: "APIKEY_PROVIDERS",
      endpoints: {
        image: {
          url: "https://api.lumenfall.ai/openai/v1/images/generations",
          authHeader: "bearer",
          format: "openai",
        },
      },
      hasFree: true,
      quota: [
        { kind: "image", amount: 0, unit: "images", period: "uncapped" },
        { kind: "image", amount: 1, unit: "usd", period: "once" },
      ],
    },
  ]);
  assert.deepEqual(modelIds(EMBEDDING_PROVIDERS.pinecone), [
    "llama-text-embed-v2",
    "multilingual-e5-large",
  ]);
  assert.deepEqual(modelIds(RERANK_PROVIDERS.pinecone), ["bge-reranker-v2-m3"]);
  assert.deepEqual(modelIds(RERANK_PROVIDERS["contextual-ai"]), [
    "ctxl-rerank-v2-instruct-multilingual",
    "ctxl-rerank-v2-instruct-multilingual-mini",
    "ctxl-rerank-v1-instruct",
  ]);
  assert.deepEqual(modelIds(IMAGE_PROVIDERS.lumenfall), ["flux.1-schnell-fp8", "flux.1-schnell"]);
  for (const id of ["pinecone", "contextual-ai"]) assert.ok(EMBEDDING_RERANK_PROVIDER_IDS.has(id));
  assert.ok(IMAGE_ONLY_PROVIDER_IDS.has("lumenfall"));
  assert.match(getProviderById("pinecone")?.freeNote ?? "", /per model/i);
  assert.match(getProviderById("contextual-ai")?.freeNote ?? "", /one-time.*improve/i);
  assert.match(getProviderById("lumenfall")?.freeNote ?? "", /indefinitely.*train/i);
});

test("Pinecone embeddings use its own request shape and answer in OpenAI format", async (t) => {
  const calls = captureFetch(t, () =>
    Response.json({
      model: "llama-text-embed-v2",
      vector_type: "dense",
      data: [
        { values: [0.5, 0.25], vector_type: "dense" },
        { values: [1, -1], vector_type: "dense" },
      ],
      usage: { total_tokens: 3 },
    })
  );
  const result = await handleEmbedding({
    body: {
      model: "pinecone/llama-text-embed-v2",
      input: ["first", "second"],
      dimensions: 512,
      input_type: "query",
    },
    credentials,
  });
  assertPineconeCall(calls[0], "https://api.pinecone.io/embed");
  assert.equal(calls[0].init.redirect, "error");
  assert.deepEqual(sentBody(calls[0]), {
    model: "llama-text-embed-v2",
    inputs: [{ text: "first" }, { text: "second" }],
    parameters: { input_type: "query", dimension: 512 },
  });
  assert.deepEqual(result.data, {
    object: "list",
    data: [
      { object: "embedding", index: 0, embedding: [0.5, 0.25] },
      { object: "embedding", index: 1, embedding: [1, -1] },
    ],
    model: "pinecone/llama-text-embed-v2",
    usage: { prompt_tokens: 3, total_tokens: 3 },
  });
});

test("Pinecone defaults to passages and never sends a dimension to the fixed-width model", async (t) => {
  const calls = captureFetch(t, () =>
    Response.json({ data: [{ values: [0.5] }], usage: { total_tokens: 1 } })
  );
  const embed = (extra: Record<string, unknown>) =>
    handleEmbedding({
      body: { model: "pinecone/multilingual-e5-large", input: "text", ...extra },
      credentials,
    });
  assert.equal((await embed({ dimensions: 1024, input_type: "other" })).success, true);
  assert.deepEqual(sentBody(calls[0]), {
    model: "multilingual-e5-large",
    inputs: [{ text: "text" }],
    parameters: { input_type: "passage" },
  });
  for (const extra of [{ dimensions: 512 }, { input: [1, 2, 3] }]) {
    const rejected = await embed(extra);
    assert.equal(rejected.success, false);
    assert.equal(rejected.status, 400);
  }
  assert.equal(calls.length, 1);
});

test("Pinecone embeddings reject a short batch and hide upstream internals", async (t) => {
  let respond = () => Response.json({ data: [{ values: [0.5] }] });
  captureFetch(t, () => respond());
  const embed = () =>
    handleEmbedding({
      body: { model: "pinecone/llama-text-embed-v2", input: ["first", "second"] },
      credentials,
    });
  assert.equal((await embed()).status, 502);
  respond = () =>
    Response.json(
      { status: 429, error: { code: "RESOURCE_EXHAUSTED", message: stackDetail } },
      { status: 429 }
    );
  const limited = await embed();
  assert.equal(limited.status, 429);
  assert.equal(limited.error, "Quota exceeded");
});

const documents = ["alpha", { text: "beta" }];

test("Pinecone rerank sends document objects and maps score to relevance_score", async (t) => {
  const calls = captureFetch(t, () =>
    Response.json({
      model: "bge-reranker-v2-m3",
      data: [
        { index: 1, score: 0.93 },
        { index: 0, score: 0.12 },
      ],
      usage: { rerank_units: 1 },
    })
  );
  const response = await handleRerank({
    model: "pinecone/bge-reranker-v2-m3",
    query: "question",
    documents,
    top_n: 2,
    return_documents: undefined,
    credentials,
  });
  assertPineconeCall(calls[0], "https://api.pinecone.io/rerank");
  assert.equal(calls[0].init.redirect, "error");
  assert.deepEqual(sentBody(calls[0]), {
    model: "bge-reranker-v2-m3",
    query: "question",
    documents: [{ text: "alpha" }, { text: "beta" }],
    top_n: 2,
    return_documents: false,
  });
  assert.equal(response.status, 200);
  const { results, meta } = await response.json();
  assert.deepEqual(results, [
    { index: 1, relevance_score: 0.93, document: { text: "beta" } },
    { index: 0, relevance_score: 0.12, document: { text: "alpha" } },
  ]);
  assert.equal(meta.billed_units.search_units, 1);
});

test("Contextual AI rerank receives only the fields its schema accepts", async (t) => {
  const calls = captureFetch(t, () =>
    Response.json({ results: [{ index: 1, relevance_score: 0.91 }] })
  );
  const response = await handleRerank({
    model: "contextual-ai/ctxl-rerank-v2-instruct-multilingual",
    query: "question",
    documents,
    top_n: 1,
    return_documents: true,
    credentials,
  });
  assert.equal(calls[0].url, "https://api.contextual.ai/v1/rerank");
  assert.equal(header(calls[0], "Authorization"), `Bearer ${apiKey}`);
  assert.equal(calls[0].init.redirect, "error");
  assert.deepEqual(sentBody(calls[0]), {
    model: "ctxl-rerank-v2-instruct-multilingual",
    query: "question",
    documents: ["alpha", "beta"],
    top_n: 1,
  });
  const { results, meta } = await response.json();
  assert.deepEqual(results, [{ index: 1, relevance_score: 0.91, document: { text: "beta" } }]);
  assert.equal(meta.billed_units.search_units, 1);
});

test("Lumenfall images use its OpenAI route and hide upstream internals", async (t) => {
  let respond = () => Response.json({ created: 1, data: [{ url: "https://example.com/a.png" }] });
  const calls = captureFetch(t, () => respond());
  const generate = () =>
    handleImageGeneration({
      body: { model: "lumenfall/flux.1-schnell-fp8", prompt: "a boat", size: "1024x1024" },
      credentials,
      log: null,
    });
  assert.equal((await generate()).success, true);
  assert.equal(calls[0].url, "https://api.lumenfall.ai/openai/v1/images/generations");
  assert.equal(header(calls[0], "Authorization"), `Bearer ${apiKey}`);
  assert.equal(calls[0].init.redirect, "error");
  assert.deepEqual(sentBody(calls[0]), {
    model: "flux.1-schnell-fp8",
    prompt: "a boat",
    size: "1024x1024",
  });
  respond = () =>
    Response.json({ error: { message: stackDetail, code: "RATE_LIMITED" } }, { status: 429 });
  const limited = await generate();
  assert.equal(limited.status, 429);
  assert.equal(limited.error, "Quota exceeded");
});

test("Moondream is a vision chat provider without tools or stop sequences", () => {
  assertRegistryWave([
    {
      id: "moondream",
      alias: "moondream",
      chatUrl: "https://api.moondream.ai/v1/chat/completions",
      modelsUrl: "https://api.moondream.ai/v1/models",
      executor: "default",
      aggregator: false,
      endpoint: "https://api.moondream.ai/v1/chat/completions",
    },
  ]);
  assert.deepEqual(modelIds(REGISTRY.moondream), ["moondream3.1-9B-A2B", "moondream3-preview"]);
  // Moondream publishes one context size, for the Moondream 3 family.
  assert.deepEqual(
    REGISTRY.moondream.models.map(({ contextLength }) => contextLength),
    [32_000, 32_000]
  );
  for (const model of REGISTRY.moondream.models) {
    assert.equal(model.supportsVision, true, model.id);
    assert.equal(model.toolCalling, false, model.id);
    for (const param of ["stop", "tools", "tool_choice"]) {
      assert.ok(
        getUnsupportedParams("moondream", model.id).includes(param),
        `${model.id} ${param}`
      );
    }
  }
  assert.deepEqual(getProviderById("moondream")?.serviceKinds, ["llm", "imageToText"]);
  assertRiskNoticeWave([{ id: "moondream", tos: "caution" }]);
});

test("Moondream gets the output limit under the only name it documents", () => {
  const model = "moondream3.1-9B-A2B";
  const sent = new DefaultExecutor("moondream").transformRequest(
    model,
    { model, messages: [{ role: "user", content: "a boat" }], max_tokens: 64 },
    false,
    credentials
  ) as Record<string, unknown>;
  assert.equal(sent.max_completion_tokens, 64);
  assert.ok(!("max_tokens" in sent));
});

test("Moondream's monthly dollar credit adds a catalog row but no tokens", () => {
  assertCatalogWave(["moondream"]);
  assertContributionsMatch(["moondream"]);
  const without = FREE_MODEL_BUDGETS.filter(({ provider }) => provider !== "moondream");
  assert.equal(FREE_MODEL_BUDGETS.length - without.length, 1);
  const headline = (entries?: typeof FREE_MODEL_BUDGETS) => {
    const {
      modelCount: _count,
      perModel: _rows,
      ...figures
    } = computePublicFreeHeadline({
      entries,
    });
    return figures;
  };
  assert.deepEqual(headline(), headline(without));
  assert.deepEqual(computeRowSumMirror(), computeRowSumMirror({ entries: without }));
});

for (const [provider, url, name, value] of [
  ["pinecone", "https://api.pinecone.io/models", "Api-Key", apiKey],
  ["lumenfall", "https://api.lumenfall.ai/v1/balance", "Authorization", `Bearer ${apiKey}`],
  ["moondream", "https://api.moondream.ai/v1/models", "Authorization", `Bearer ${apiKey}`],
]) {
  test(`${provider} validates the key with a read that spends no credit`, async (t) => {
    let status = 200;
    const calls = captureFetch(t, () => Response.json({}, { status }));
    assert.equal((await validateProviderApiKey({ provider, apiKey })).valid, true);
    status = 401;
    const rejected = await validateProviderApiKey({ provider, apiKey });
    assert.equal(rejected.valid, false);
    assert.equal(rejected.error, "Invalid API key");
    assert.equal(calls.length, 2);
    for (const call of calls) {
      assert.equal(call.url, url);
      assert.equal(call.init.method, "GET");
      assert.equal(header(call, name), value);
    }
  });
}

test("Contextual AI reports unsupported key validation without a billable call", async (t) => {
  const calls = captureFetch(t, () => Response.json({}));
  const result = await validateProviderApiKey({ provider: "contextual-ai", apiKey });
  assert.equal(result.valid, false);
  assert.equal(result.unsupported, true);
  assert.equal(calls.length, 0);
});
