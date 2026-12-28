import assert from "node:assert/strict";
import test from "node:test";
import {
  getEmbeddingProvider,
  parseEmbeddingModel,
} from "../../open-sse/config/embeddingRegistry.ts";
import { getRerankProvider, parseRerankModel } from "../../open-sse/config/rerankRegistry.ts";
import {
  getSpeechProvider,
  getTranscriptionProvider,
  parseTranscriptionModel,
} from "../../open-sse/config/audioRegistry.ts";
import {
  getModerationProvider,
  parseModerationModel,
} from "../../open-sse/config/moderationRegistry.ts";
import {
  getAllSystemOneModels,
  isSystemOneBuiltinPrefix,
  resolveSystemOneTarget,
} from "../../open-sse/config/systemOneRegistry.ts";
import { isDecisionsOnlyModel } from "../../open-sse/config/decisionsProviders.ts";
import { getModelEndpointDecision } from "../../open-sse/services/modelEndpointPolicy.ts";
import { handleSystemOneProxy } from "../../open-sse/handlers/systemOne.ts";
import { handleAudioSpeech } from "../../open-sse/handlers/audioSpeech.ts";
import { evrenProvider } from "../../open-sse/config/providers/registry/evren/index.ts";

const BASE = "https://evren-llmapi.ssyz.org.tr/v1";

test.after(async () => {
  const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
  const { resetDbInstance } = await import("../../src/lib/db/core.ts");
  assert.equal(await waitForCallLogSaves(10_000), true);
  resetDbInstance();
});

test("EVREN transcription preserves the existing bare-model route", () => {
  assert.equal(parseTranscriptionModel("qwen3-asr-1.7b").provider, "cheaperinference");
  assert.equal(parseTranscriptionModel("evren/qwen3-asr-1.7b").provider, "evren");
});

test("EVREN specialty services use fixed native endpoints and Bearer auth", () => {
  const configs = [
    [getEmbeddingProvider("evren"), "embeddings", "qwen3-embedding-8b"],
    [getRerankProvider("evren"), "rerank", "qwen3-reranker-8b"],
    [getTranscriptionProvider("evren"), "audio/transcriptions", "qwen3-asr-1.7b"],
    [getSpeechProvider("evren"), "audio/speech", "voxcpm2"],
    [getModerationProvider("evren"), "moderations", "qwen3-guard-4b"],
  ] as const;
  for (const [provider, endpoint, model] of configs) {
    assert.equal(provider?.baseUrl, `${BASE}/${endpoint}`);
    assert.equal(provider?.authType, "apikey");
    assert.equal(provider?.authHeader, "bearer");
    assert.equal(provider?.models[0]?.id, model);
  }
  assert.equal(getEmbeddingProvider("evren")?.models[0]?.dimensions, 4096);
  assert.equal(getSpeechProvider("evren")?.defaultVoice, "deniz");
  assert.equal(evrenProvider.responsesBaseUrl, `${BASE}/responses`);
  assert.equal(parseEmbeddingModel("evren/qwen3-embedding-8b").provider, "evren");
  assert.equal(parseRerankModel("evren/qwen3-reranker-8b").provider, "evren");
  assert.equal(parseModerationModel("evren/qwen3-guard-4b").provider, "evren");
});

test("EVREN decisions are native and do not become chat targets", () => {
  assert.ok(isSystemOneBuiltinPrefix("evren"));
  assert.deepEqual(
    getAllSystemOneModels()
      .filter((m) => m.provider === "evren")
      .map((m) => m.id),
    ["evren/laya", "evren/clef"]
  );
  for (const id of ["laya", "clef"]) {
    assert.deepEqual(resolveSystemOneTarget(`evren/${id}`), {
      provider: "evren",
      backend: "evren",
      upstreamModel: id,
      upstreamUrl: `${BASE}/systemone`,
    });
    assert.equal(isDecisionsOnlyModel(`evren/${id}`), true);
    assert.equal(getModelEndpointDecision("evren", id, ["chat"]).chatSelectable, false);
  }
  assert.equal(resolveSystemOneTarget("evren/unknown"), null);
  assert.equal(resolveSystemOneTarget("evren/../clef"), null);
  assert.equal(isDecisionsOnlyModel("evren/deepseek-v4.1-flash"), false);
});

test("EVREN specialty models stay out of chat even when an imported row defaults to chat", () => {
  for (const [id, kind] of [
    ["qwen3-embedding-8b", "embedding"],
    ["qwen3-reranker-8b", "rerank"],
    ["qwen3-asr-1.7b", "non-chat"],
    ["voxcpm2", "non-chat"],
    ["dots-ocr", "non-chat"],
    ["deepseek-ocr-2", "non-chat"],
    ["qwen3-guard-4b", "non-chat"],
  ] as const) {
    for (const endpoints of [undefined, ["chat"]]) {
      assert.deepEqual(
        getModelEndpointDecision("evren", id, endpoints),
        {
          kind,
          chatSelectable: false,
          reason: "provider-policy",
        },
        id
      );
    }
  }
  assert.equal(
    getModelEndpointDecision("evren", "deepseek-v4.1-flash", ["chat"]).chatSelectable,
    true
  );
  assert.equal(getModelEndpointDecision("other", "qwen3-guard-4b", ["chat"]).chatSelectable, true);
});

test("EVREN System One forwards the selected model, keeps typed answers, never counts CR as USD", async () => {
  const target = resolveSystemOneTarget("evren/laya")!;
  const answer = {
    model: "laya",
    answers: { choose: { type: "choice", choice: "a", confidence: 0.9 } },
    usage: { input_tokens: 8, cost: 0.01 },
  };
  let cost: number | undefined;
  const response = await handleSystemOneProxy({
    path: "/v1/systemone",
    target,
    body: {
      state: "A simple request",
      questions: { choose: { type: "choice", choices: ["a", "b"] } },
    },
    credentials: { apiKey: "test-key" },
    fetchImpl: async (url, init) => {
      assert.equal(String(url), `${BASE}/systemone`);
      assert.equal(new Headers(init?.headers).get("authorization"), "Bearer test-key");
      assert.equal(JSON.parse(String(init?.body)).model, "laya");
      return Response.json(answer);
    },
    recordUsage: async ({ tokens }) => {
      cost = tokens.cost_usd;
      assert.equal(tokens.input_tokens, 8);
    },
  });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), answer);
  assert.equal(cost, undefined);
  assert.equal(response.headers.has("x-omniroute-response-cost"), false);
});

test("EVREN rejects malformed successful decisions without recording usage", async () => {
  for (const payload of [
    null,
    "not-json",
    { error: "temporarily unavailable" },
    { model: "laya", answers: {} },
    { model: "laya", answers: { q: { type: "choice", choice: "" } } },
    { model: "laya", answers: { q: { type: "noul", noul: 2 } } },
  ]) {
    const response = await handleSystemOneProxy({
      path: "/v1/systemone",
      target: resolveSystemOneTarget("evren/laya")!,
      body: { state: "s", questions: { q: { type: "choice", choices: ["x", "y"] } } },
      credentials: { apiKey: "test-key" },
      fetchImpl: async () => Response.json(payload),
      recordUsage: async () => assert.fail("Invalid decisions must not record successful usage"),
    });
    assert.equal(response.status, 502);
    assert.match(await response.text(), /EVREN returned no valid decision result/);
  }
});

test("EVREN preserves native calibration fields for every supported answer type", async () => {
  const answer = {
    model: "clef",
    answers: {
      q: { type: "choice", choice: "x", probabilities: { x: 0.8, y: 0.2 } },
      n: { type: "noul", noul: 0.97 },
      s: { type: "score", score: 1.4 },
    },
  };
  const response = await handleSystemOneProxy({
    path: "/v1/systemone",
    target: resolveSystemOneTarget("evren/clef")!,
    body: {
      state: "s",
      questions: {
        q: { type: "choice", choices: ["x", "y"] },
        n: { type: "noul" },
        s: { type: "score" },
      },
    },
    credentials: { apiKey: "test-key" },
    fetchImpl: async () => Response.json(answer),
  });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), answer);
});

test("EVREN speech sends its supported default voice rather than alloy", async () => {
  const original = globalThis.fetch;
  try {
    globalThis.fetch = async (url, init) => {
      assert.equal(String(url), `${BASE}/audio/speech`);
      assert.equal(new Headers(init?.headers).get("authorization"), "Bearer test-key");
      const body = JSON.parse(String(init?.body));
      assert.equal(body.model, "voxcpm2");
      assert.equal(body.voice, "deniz");
      return new Response(new Uint8Array([1, 2, 3]), { headers: { "content-type": "audio/wav" } });
    };
    const response = await handleAudioSpeech({
      body: { model: "evren/voxcpm2", input: "Merhaba" },
      credentials: { apiKey: "test-key" },
    });
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "audio/wav");
  } finally {
    globalThis.fetch = original;
  }
});

test("EVREN OCR transforms Mistral-style document input into native image and maps text", async () => {
  const { handleOcr } = await import("../../open-sse/handlers/ocr.ts");
  const image = "data:image/png;base64,aGVsbG8=";
  for (const model of ["dots-ocr", "deepseek-ocr-2"]) {
    const response = await handleOcr({
      body: { model: `evren/${model}`, document: { type: "image_url", image_url: image } },
      credentials: { apiKey: "test-key" },
      fetchImpl: async (url, init) => {
        assert.equal(String(url), `${BASE}/ocr`);
        assert.equal(new Headers(init?.headers).get("authorization"), "Bearer test-key");
        assert.deepEqual(JSON.parse(String(init?.body)), { model, image });
        return Response.json({ model, text: "Merhaba" });
      },
    });
    assert.equal(response.status, 200);
    assert.deepEqual((await response.json()).pages, [{ index: 0, markdown: "Merhaba" }]);
  }
  for (const document of [
    "https://example.com/image.png",
    "data:application/pdf;base64,aGVsbG8=",
  ]) {
    const response = await handleOcr({
      body: { model: "evren/dots-ocr", document },
      credentials: { apiKey: "test-key" },
      fetchImpl: async () => {
        assert.fail("Unsupported source must not be dispatched");
      },
    });
    assert.equal(response.status, 400);
  }
});

test("EVREN quota preserves account-wide daily and rolling token counters, no invented credits", async () => {
  const { formatEvrenUsage } = await import("../../open-sse/services/usage/evren.ts");
  const result = formatEvrenUsage({
    daily_limit_tokens: 25_000_000,
    daily_remaining_tokens: 20_000_000,
    daily_reset_at: "2030-01-01T00:00:00Z",
    cap: 500_000,
    used_tokens: 100_000,
    reset_at: "2030-01-01T00:01:00Z",
    remaining_cr: "123",
    concurrency_limit: 32,
    concurrent_requests: 32,
  });
  assert.equal(result.quotas?.daily.used, 5_000_000);
  assert.equal(result.quotas?.daily.remainingPercentage, 80);
  assert.equal(result.quotas?.daily.resetAt, "2030-01-01T00:00:00.000Z");
  assert.equal(result.quotas?.session.remaining, 400_000);
  assert.equal(result.quotas?.concurrency?.displayOnly, true);
  assert.equal(Object.hasOwn(result.quotas ?? {}, "credits"), false);
  assert.equal(formatEvrenUsage({ remaining_cr: 0 }).quotas, undefined);
  assert.equal(
    formatEvrenUsage({ daily_limit_tokens: 1000, daily_remaining_tokens: 0 }).quotas?.daily
      .displayOnly,
    true
  );
  assert.equal(
    formatEvrenUsage({ daily_limit_tokens: 1000, daily_remaining_tokens: 1001 }).quotas,
    undefined
  );
});

test("EVREN concurrency-only quota remains visible but cannot affect routing", async () => {
  const { formatEvrenUsage } = await import("../../open-sse/services/usage/evren.ts");
  const { convertUsageToQuotaInfo } =
    await import("../../open-sse/services/genericQuotaFetcher.ts");
  const usage = formatEvrenUsage({ concurrency_limit: 8, concurrent_requests: 8 });
  assert.equal(usage.quotas?.concurrency.displayOnly, true);
  assert.equal(usage.quotas?.concurrency.used, 8);
  assert.equal(convertUsageToQuotaInfo(usage, { provider: "evren" }), null);
});

test("EVREN read-only quota fetch is registered and uses Bearer auth, no inference", async () => {
  const { getEvrenUsage } = await import("../../open-sse/services/usage/evren.ts");
  const { USAGE_FETCHER_PROVIDERS } =
    await import("../../open-sse/services/usage/fetcherProviders.ts");
  assert.ok(USAGE_FETCHER_PROVIDERS.includes("evren"));
  const original = globalThis.fetch;
  try {
    globalThis.fetch = async (url, init) => {
      assert.equal(String(url), `${BASE}/quota`);
      assert.equal(init?.method ?? "GET", "GET");
      assert.equal(new Headers(init?.headers).get("authorization"), "Bearer test-key");
      return Response.json({
        daily_limit_tokens: 1000,
        daily_remaining_tokens: 0,
        daily_reset_at: "2030-01-01T00:00:00Z",
      });
    };
    assert.equal((await getEvrenUsage("test-key")).quotas?.daily.remaining, 0);
  } finally {
    globalThis.fetch = original;
  }
});

test("EVREN System One handles documented Laya options and Clef images", async () => {
  for (const [id, fields] of [
    ["laya", { lang: "tr", min_confidence: 0.5, max_len: 8192 }],
    ["clef", { images: ["data:image/png;base64,aGVsbG8="] }],
  ] as const) {
    const response = await handleSystemOneProxy({
      path: "/v1/systemone",
      target: resolveSystemOneTarget(`evren/${id}`)!,
      body: { state: "s", questions: { q: { type: "choice" } }, ...fields, unexpected: "omit" },
      credentials: { apiKey: "test-key" },
      fetchImpl: async (_url, init) => {
        assert.deepEqual(JSON.parse(String(init?.body)), {
          model: id,
          state: "s",
          questions: { q: { type: "choice" } },
          ...fields,
        });
        return Response.json({ model: id, answers: { q: { type: "choice", choice: "a" } } });
      },
    });
    assert.equal(response.status, 200);
  }
  const blocked = await handleSystemOneProxy({
    path: "/v1/systemone",
    target: resolveSystemOneTarget("evren/clef")!,
    body: { state: "s", questions: { q: {} }, images: ["https://example.com/image.png"] },
    credentials: { apiKey: "test-key" },
    fetchImpl: async () => {
      assert.fail("Remote URL must not be forwarded");
    },
  });
  assert.equal(blocked.status, 400);
});

test("EVREN embeddings, rerank, moderation and transcription dispatch native model IDs", async () => {
  const { handleEmbedding } = await import("../../open-sse/handlers/embeddings.ts");
  const { handleRerank } = await import("../../open-sse/handlers/rerank.ts");
  const { handleModeration } = await import("../../open-sse/handlers/moderations.ts");
  const { handleAudioTranscription } =
    await import("../../open-sse/handlers/audioTranscription.ts");
  const seen: string[] = [];
  const original = globalThis.fetch;
  try {
    globalThis.fetch = async (url, init) => {
      assert.equal(new Headers(init?.headers).get("authorization"), "Bearer test-key");
      const path = String(url).slice(BASE.length);
      seen.push(path);
      if (path === "/audio/transcriptions") {
        assert.match(new TextDecoder().decode(init?.body as Uint8Array), /qwen3-asr-1\.7b/);
        return Response.json({ text: "Merhaba" });
      }
      const body = JSON.parse(String(init?.body));
      switch (path) {
        case "/embeddings":
          assert.equal(body.model, "qwen3-embedding-8b");
          return Response.json({
            object: "list",
            data: [{ object: "embedding", index: 0, embedding: [0.1, 0.2] }],
            model: body.model,
            usage: { prompt_tokens: 1, total_tokens: 1 },
          });
        case "/rerank":
          assert.equal(body.model, "qwen3-reranker-8b");
          assert.equal(body.query, "hello");
          return Response.json({ results: [{ index: 0, relevance_score: 0.9 }] });
        case "/moderations":
          assert.equal(body.model, "qwen3-guard-4b");
          return Response.json({ model: body.model, results: [{ flagged: false }] });
        default:
          assert.fail("Unexpected EVREN endpoint");
      }
    };
    const credentials = { apiKey: "test-key" };
    const embedding = await handleEmbedding({
      body: { model: "evren/qwen3-embedding-8b", input: "hello" },
      credentials,
      log: null,
    });
    assert.equal(embedding.success, true);
    const rerank = await handleRerank({
      model: "evren/qwen3-reranker-8b",
      query: "hello",
      documents: ["hello"],
      credentials,
    });
    assert.equal(rerank.status, 200);
    const guard = await handleModeration({
      body: { model: "evren/qwen3-guard-4b", input: "hello" },
      credentials,
    });
    assert.equal(guard.status, 200);
    const formData = new FormData();
    formData.append("model", "evren/qwen3-asr-1.7b");
    formData.append("file", new File(["abc"], "clip.wav", { type: "audio/wav" }));
    formData.append("language", "tr");
    const stt = await handleAudioTranscription({ formData, credentials });
    assert.equal(stt.status, 200);
    assert.deepEqual(seen, ["/embeddings", "/rerank", "/moderations", "/audio/transcriptions"]);
  } finally {
    globalThis.fetch = original;
  }
});
