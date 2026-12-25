/**
 * Google Gemini Decisions API support (`gemini-decision-1`, `gemini-decision-2`)
 * on POST /v1/systemone, GET /v1/systemone/models, and decision-only chat guards.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { useDecollidedMigrationsDir } from "./helpers/decollidedMigrationsDir.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-gemini-decisions-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET ||= "gemini-decisions-test-secret";
process.env.CATALOG_BUILD_TIMEOUT_MS = "60000";
useDecollidedMigrationsDir();
await import("../_helpers/offlineCatalogDiscovery.ts");

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection, deleteProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const { clearApiKeyCaches, createApiKey, updateApiKeyPermissions } =
  await import("../../src/lib/db/apiKeys.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { checkBudget, recordCost, setBudget } = await import("../../src/domain/costRules.ts");
const { __flushCatalogBackgroundRefreshForTest } =
  await import("../../src/app/api/v1/models/catalog.ts");
const systemOneRoute = await import("../../src/app/api/v1/systemone/route.ts");
const decisionCatalogRoute = await import("../../src/app/api/v1/systemone/models/route.ts");
const chatCompletionsRoute = await import("../../src/app/api/v1/chat/completions/handler.ts");
const responsesRoute = await import("../../src/app/api/v1/responses/route.ts");
const messagesRoute = await import("../../src/app/api/v1/messages/handler.ts");
const {
  GEMINI_DECISIONS_CONTEXT_LENGTH,
  GEMINI_DECISIONS_URL,
  isSystemOneBuiltinPrefix,
  resolveSystemOneTarget,
} = await import("../../open-sse/config/systemOneRegistry.ts");
const { isDecisionsOnlyModel } = await import("../../open-sse/config/decisionsProviders.ts");
const { buildGeminiDecisionRequest, normalizeGeminiDecisionResponse } =
  await import("../../open-sse/handlers/systemOneGemini.ts");
const { handleSystemOneProxy } = await import("../../open-sse/handlers/systemOne.ts");
const { getModelEndpointDecision, isChatSelectableModel } =
  await import("../../open-sse/services/modelEndpointPolicy.ts");
const { projectComboForEndpoint, targetSupportsEndpoint } =
  await import("../../open-sse/services/combo/endpointCapabilities.ts");
const { parseGeminiModelsList } =
  await import("../../src/lib/providerModels/geminiModelsParser.ts");
const { DEFAULT_PRICING_FRONTIER } =
  await import("../../src/shared/constants/pricing/frontier-labs.ts");
const { MODEL_SPECS } = await import("../../src/shared/constants/modelSpecs.ts");

const FULL_QUESTIONS = {
  is_damaged: {
    type: "noul",
    instructions: "Did the item arrive damaged?",
  },
  queue: {
    type: "choice",
    instructions: "Which support queue should handle this message?",
    criteria: {
      billing: "Payment, invoice, or refund questions.",
      replacements: "Damaged, missing, or wrong items.",
    },
  },
  severity: {
    type: "score",
    instructions: "How severe is this customer issue?",
    criteria: [
      "Cosmetic: appearance only.",
      "Workaround available.",
      "Fully blocked with no workaround.",
    ],
  },
};

const GEMINI_UPSTREAM_RESPONSE = {
  answers: {
    is_damaged: {
      type: "noul",
      noul: 0.99,
      confidence: 0.97,
    },
    queue: {
      type: "choice",
      choice: "replacements",
      probabilities: { billing: 0.02, replacements: 0.98 },
      confidence: 0.96,
    },
    severity: {
      type: "score",
      score: 1.85,
      legend: {
        "0": "Cosmetic: appearance only.",
        "1": "Workaround available.",
        "2": "Fully blocked with no workaround.",
      },
      probabilities: { "0": 0.0, "1": 0.15, "2": 0.85 },
      confidence: 0.91,
    },
  },
  usage: {
    totalInputTokens: 250_000,
    initialInputTokens: 250_000,
    totalCachedTokens: 0,
  },
};

const GEMINI_BACKEND_FLAG = "SYSTEMONE_GEMINI_BACKEND_ENABLED";
const originalGeminiBackendFlag = process.env[GEMINI_BACKEND_FLAG];

test.before(async () => {
  await updateSettings({ autoRoutingEnabled: false });
});

test.beforeEach(() => {
  process.env[GEMINI_BACKEND_FLAG] = "true";
});

test.after(async () => {
  if (originalGeminiBackendFlag === undefined) delete process.env[GEMINI_BACKEND_FLAG];
  else process.env[GEMINI_BACKEND_FLAG] = originalGeminiBackendFlag;
  await __flushCatalogBackgroundRefreshForTest();
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function postSystemOne(body: unknown, bearer?: string) {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (bearer) headers.Authorization = `Bearer ${bearer}`;
  return new Request("http://localhost/v1/systemone", {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });
}

async function seedGeminiConnection(name: string, apiKey: string) {
  return createProviderConnection({
    provider: "gemini",
    authType: "apikey",
    name,
    apiKey,
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
}

// ─── Registry, specs, pricing & classification ─────────────────────────────

test("registry resolves gemini-decision-1 and gemini-decision-2 (prefixed and bare) only", () => {
  assert.equal(isSystemOneBuiltinPrefix("gemini"), true);

  for (const [input, expectedModel] of [
    ["gemini/gemini-decision-1", "gemini-decision-1"],
    ["gemini/gemini-decision-2", "gemini-decision-2"],
    ["gemini-decision-1", "gemini-decision-1"],
    ["gemini-decision-2", "gemini-decision-2"],
  ] as const) {
    const target = resolveSystemOneTarget(input);
    assert.deepEqual(target, {
      backend: "gemini",
      provider: "gemini",
      upstreamModel: expectedModel,
      upstreamUrl: GEMINI_DECISIONS_URL,
    });
  }

  for (const nonDecision of ["gemini/gemini-2.5-flash", "gemini/gemini-3.8-flash", "gemini/foo"]) {
    assert.equal(resolveSystemOneTarget(nonDecision), null, nonDecision);
  }
});

test("model catalog specs, pricing, and discovery parser match Gemini Decisions contract", () => {
  for (const id of ["gemini-decision-1", "gemini-decision-2"] as const) {
    const pricing = (
      DEFAULT_PRICING_FRONTIER.gemini as Record<string, { input: number; output: number }>
    )[id];
    assert.ok(pricing, `pricing exists for ${id}`);
    assert.equal(pricing.input, 0.1);
    assert.equal(pricing.output, 0);

    const spec = MODEL_SPECS[id];
    assert.ok(spec, `spec exists for ${id}`);
    assert.equal(spec.contextWindow, GEMINI_DECISIONS_CONTEXT_LENGTH);
    assert.equal(spec.maxOutputTokens, 0);
    assert.equal(isDecisionsOnlyModel(`gemini/${id}`), true);
    assert.equal(isDecisionsOnlyModel(id), true);
    assert.equal(isChatSelectableModel("gemini", { id, supportedEndpoints: ["chat"] }), false);
    assert.deepEqual(getModelEndpointDecision("gemini", id), {
      kind: "non-chat",
      chatSelectable: false,
      reason: "provider-policy",
    });
    assert.equal(targetSupportsEndpoint(`gemini/${id}`, "chat"), false);
  }

  // Standard Gemini chat models and bare `jev` remain unaffected; jev-* / jev/* match registry.
  assert.equal(isDecisionsOnlyModel("gemini/gemini-2.5-flash"), false);
  assert.equal(isChatSelectableModel("gemini", { id: "gemini-2.5-flash" }), true);
  assert.equal(isDecisionsOnlyModel("openai/gpt-6-luna"), false);
  assert.equal(isDecisionsOnlyModel("jev"), false);
  assert.equal(isDecisionsOnlyModel("jev-latest"), true);
  assert.equal(isDecisionsOnlyModel("jev/1.13"), true);

  const parsed = parseGeminiModelsList({
    models: [
      {
        name: "models/gemini-decision-2",
        displayName: "Gemini Decision 2",
        supportedGenerationMethods: ["createDecision"],
        inputTokenLimit: 262144,
        outputTokenLimit: 0,
      },
      {
        name: "models/gemini-decision-3",
        displayName: "Future Unlisted Decision Model",
        supportedGenerationMethods: ["generateContent"],
      },
      {
        name: "models/gemini-2.5-flash",
        displayName: "Gemini 2.5 Flash",
        supportedGenerationMethods: ["generateContent"],
      },
    ],
  });
  const decisionRow = parsed.find((m) => m.id === "gemini-decision-2");
  const unlistedFutureRow = parsed.find((m) => m.id === "gemini-decision-3");
  const chatRow = parsed.find((m) => m.id === "gemini-2.5-flash");
  assert.deepEqual(decisionRow?.supportedEndpoints, ["decisions"]);
  assert.equal(decisionRow?.endpointCapabilitySource, "inferred");
  assert.deepEqual(unlistedFutureRow?.supportedEndpoints, ["chat"]);
  assert.deepEqual(chatRow?.supportedEndpoints, ["chat"]);
});

// ─── Request & response translation ────────────────────────────────────────

test("translates noul, choice, and score questions for gemini-decision-1 and gemini-decision-2", () => {
  for (const model of ["gemini-decision-1", "gemini-decision-2"] as const) {
    const built = buildGeminiDecisionRequest(model, {
      state: "The blue mug I ordered on Monday arrived cracked on Wednesday.",
      questions: FULL_QUESTIONS,
    });
    assert.ok("url" in built, "expected translated request");
    assert.equal(built.url, GEMINI_DECISIONS_URL);
    assert.deepEqual(built.body, {
      model,
      input: "The blue mug I ordered on Monday arrived cracked on Wednesday.",
      questions: FULL_QUESTIONS,
    });

    const normalized = normalizeGeminiDecisionResponse(GEMINI_UPSTREAM_RESPONSE, model);
    assert.ok(normalized);
    assert.equal(normalized.model, model);
    assert.deepEqual(normalized.answers, GEMINI_UPSTREAM_RESPONSE.answers);
    // 250,000 input tokens at $0.10 / 1M = $0.025, 0 output tokens.
    assert.deepEqual(normalized.usage, {
      input_tokens: 250_000,
      output_tokens: 0,
      cost: 0.025,
    });
  }
});

test("supports Gemini multimodal parts, structured state, choices[] shorthand, and usage variants", () => {
  const built = buildGeminiDecisionRequest("gemini-decision-2", {
    state: {
      parts: [
        { text: "Inspect this damaged package photo and PDF receipt." },
        { inline_data: { mime_type: "image/jpeg", data: "ZmFrZWltYWdl" } },
        {
          file_data: {
            file_uri: "https://generativelanguage.googleapis.com/v1beta/files/receipt123",
            mime_type: "application/pdf",
          },
        },
      ],
    },
    questions: {
      damaged: { type: "noul", question: "Is damage visible?" },
      action: { type: "choice", question: "Action?", choices: ["replace", "refund"] },
      severity: { type: "score", question: "Severity?", criteria: ["low", "high"] },
    },
  });
  assert.ok("url" in built);
  assert.deepEqual(built.body.input, [
    { type: "text", text: "Inspect this damaged package photo and PDF receipt." },
    { type: "image", mime_type: "image/jpeg", data: "ZmFrZWltYWdl" },
    {
      type: "document",
      mime_type: "application/pdf",
      uri: "https://generativelanguage.googleapis.com/v1beta/files/receipt123",
    },
  ]);

  // Typed content blocks inside state.parts are validated and preserve text-block whitespace.
  const typedBlocks = buildGeminiDecisionRequest("gemini-decision-2", {
    state: {
      parts: [
        { text: "Invoice " },
        { type: "text", text: "  line1\nline2  " },
        { type: "audio", mime_type: "audio/mp3", uri: "files/clip_01" },
        { type: "video", mime_type: "video/mp4", data: "ZmFrZXZpZGVv" },
      ],
    },
    questions: { q: { type: "noul", instructions: "ok?" } },
  });
  assert.ok("url" in typedBlocks);
  assert.deepEqual(typedBlocks.body.input, [
    { type: "text", text: "Invoice " },
    { type: "text", text: "  line1\nline2  " },
    { type: "audio", mime_type: "audio/mp3", uri: "files/clip_01" },
    { type: "video", mime_type: "video/mp4", data: "ZmFrZXZpZGVv" },
  ]);

  // Blank-only text parts are still rejected with 400.
  const blankText = buildGeminiDecisionRequest("gemini-decision-2", {
    state: { parts: [{ text: "   \n\t  " }] },
    questions: { q: { type: "noul", instructions: "ok?" } },
  });
  assert.ok("status" in blankText && blankText.status === 400);
  assert.deepEqual(built.body.questions, {
    damaged: { type: "noul", instructions: "Is damage visible?" },
    action: {
      type: "choice",
      instructions: "Action?",
      criteria: { replace: "replace", refund: "refund" },
    },
    severity: {
      type: "score",
      instructions: "Severity?",
      criteria: ["low", "high"],
    },
  });

  // Plain structured object state serializes cleanly as input JSON.
  const structured = buildGeminiDecisionRequest("gemini-decision-1", {
    state: { order_id: 42, status: "cracked" },
    questions: { damaged: { type: "noul", instructions: "Damaged?" } },
  });
  assert.ok("url" in structured);
  assert.equal(structured.body.input, JSON.stringify({ order_id: 42, status: "cracked" }));

  // Valid Google Files API resource URI with supported mime_type is accepted.
  const validFilesUri = buildGeminiDecisionRequest("gemini-decision-2", {
    state: {
      parts: [{ file_data: { file_uri: "files/receipt_123-abc", mime_type: "application/pdf" } }],
    },
    questions: { q: { type: "noul", instructions: "ok?" } },
  });
  assert.ok("url" in validFilesUri);
  assert.deepEqual(validFilesUri.body.input, [
    { type: "document", mime_type: "application/pdf", uri: "files/receipt_123-abc" },
  ]);

  // file_data without mime_type or with unsupported mime_type is rejected with 400.
  const missingMime = buildGeminiDecisionRequest("gemini-decision-2", {
    state: { parts: [{ file_data: { file_uri: "files/receipt_123-abc" } }] },
    questions: { q: { type: "noul", instructions: "ok?" } },
  });
  assert.ok("status" in missingMime && missingMime.status === 400);

  const unsupportedMime = buildGeminiDecisionRequest("gemini-decision-2", {
    state: {
      parts: [{ file_data: { file_uri: "files/archive_1", mime_type: "application/zip" } }],
    },
    questions: { q: { type: "noul", instructions: "ok?" } },
  });
  assert.ok("status" in unsupportedMime && unsupportedMime.status === 400);

  // Non-object noul criteria is rejected with 400 instead of silently dropped.
  const arrayNoulCriteria = buildGeminiDecisionRequest("gemini-decision-2", {
    state: "hi",
    questions: {
      q: { type: "noul", instructions: "Is damaged?", criteria: ["visible damage"] },
    },
  });
  assert.ok("status" in arrayNoulCriteria && arrayNoulCriteria.status === 400);

  // Caller-defined `__proto__` keys are preserved as own properties without mutating prototypes.
  const protoChoice = buildGeminiDecisionRequest(
    "gemini-decision-2",
    JSON.parse(
      '{"state":"hi","questions":{"q":{"type":"choice","instructions":"pick","criteria":{"__proto__":"first","normal":"second"}}}}'
    )
  );
  assert.ok("url" in protoChoice);
  const protoCriteria = (
    protoChoice.body.questions as Record<string, { criteria: Record<string, string> }>
  ).q.criteria;
  assert.equal(Object.hasOwn(protoCriteria, "__proto__"), true);
  assert.equal(protoCriteria["__proto__"], "first");
  assert.equal(protoCriteria.normal, "second");
  assert.equal(Object.getPrototypeOf(protoCriteria), Object.prototype);

  // Rejects unsafe non-HTTPS URI, credentialed HTTPS URI, invalid files/ URIs,
  // state with parts + extra keys, >1,000 questions, empty score levels, and
  // non-scalar choice criteria values.
  for (const badUri of [
    "http://127.0.0.1/secret.png",
    "https://user:pass@example.com/file.pdf",
    "https://user@example.com/file.pdf",
    "files/..",
    "files/../etc/passwd",
    "files/nested/path",
    "files/",
  ]) {
    const badUrl = buildGeminiDecisionRequest("gemini-decision-2", {
      state: { parts: [{ file_data: { file_uri: badUri } }] },
      questions: { q: { type: "noul", instructions: "ok?" } },
    });
    assert.ok("status" in badUrl && badUrl.status === 400, `expected 400 for ${badUri}`);
  }

  const partsWithExtraKeys = buildGeminiDecisionRequest("gemini-decision-2", {
    state: { parts: [{ text: "hello" }], metadata: { orderId: 1 } },
    questions: { q: { type: "noul", instructions: "ok?" } },
  });
  assert.ok("status" in partsWithExtraKeys && partsWithExtraKeys.status === 400);

  const singleChoice = buildGeminiDecisionRequest("gemini-decision-2", {
    state: "hi",
    questions: { q: { type: "choice", instructions: "pick", criteria: { only: "one" } } },
  });
  assert.ok("status" in singleChoice && singleChoice.status === 400);

  const objectChoiceCriterion = buildGeminiDecisionRequest("gemini-decision-2", {
    state: "hi",
    questions: {
      q: {
        type: "choice",
        instructions: "pick",
        criteria: { a: { nested: true }, b: "plain" },
      },
    },
  });
  assert.ok("status" in objectChoiceCriterion && objectChoiceCriterion.status === 400);

  const emptyScoreLevel = buildGeminiDecisionRequest("gemini-decision-2", {
    state: "hi",
    questions: {
      q: {
        type: "score",
        instructions: "rate",
        criteria: ["low", "   ", "high"],
      },
    },
  });
  assert.ok("status" in emptyScoreLevel && emptyScoreLevel.status === 400);

  const tooManyQuestions: Record<string, { type: "noul"; instructions: string }> = {};
  for (let i = 0; i < 1_001; i++) {
    tooManyQuestions[`q${i}`] = { type: "noul", instructions: "ok?" };
  }
  const overQuestionLimit = buildGeminiDecisionRequest("gemini-decision-2", {
    state: "hi",
    questions: tooManyQuestions,
  });
  assert.ok("status" in overQuestionLimit && overQuestionLimit.status === 400);

  // Snake-case usage & usageMetadata fallback normalization.
  const snakeNormalized = normalizeGeminiDecisionResponse(
    {
      answers: { damaged: { type: "noul", probability: 0.88, confidence: 0.9 } },
      usage: { total_input_tokens: 1_000_000 },
    },
    "gemini-decision-1"
  );
  assert.equal(
    snakeNormalized?.answers.damaged && (snakeNormalized.answers.damaged as { noul: number }).noul,
    0.88
  );
  assert.deepEqual(snakeNormalized?.usage, {
    input_tokens: 1_000_000,
    output_tokens: 0,
    cost: 0.1,
  });

  const metaNormalized = normalizeGeminiDecisionResponse(
    {
      answers: { damaged: { type: "noul", noul: 0.5 } },
      usageMetadata: { inputTokenCount: 500_000, outputTokenCount: 99 },
    },
    "gemini-decision-2"
  );
  assert.deepEqual(metaNormalized?.usage, {
    input_tokens: 500_000,
    output_tokens: 0,
    cost: 0.05,
  });
});

// ─── Proxy handler: auth header, errors, redaction & timeout ───────────────

test("handler sends x-goog-api-key, refuses OAuth-only creds, redacts secrets, and enforces timeouts", async () => {
  const secretKey = "AIzaSyGeminiDecisionSecretKey987654321";
  let capturedUrl = "";
  let capturedHeaders: Headers | null = null;
  let capturedBody: Record<string, unknown> | null = null;
  let capturedRedirect: RequestRedirect | undefined;

  const okRes = await handleSystemOneProxy({
    path: "/v1/systemone",
    target: resolveSystemOneTarget("gemini/gemini-decision-2")!,
    body: { model: "gemini/gemini-decision-2", state: "Cracked mug", questions: FULL_QUESTIONS },
    credentials: { apiKey: secretKey, connectionId: "gem-conn-1" },
    requestedModel: "gemini/gemini-decision-2",
    fetchImpl: async (url, init) => {
      capturedUrl = String(url);
      capturedHeaders = new Headers(init?.headers);
      capturedBody = JSON.parse(String(init?.body)) as Record<string, unknown>;
      capturedRedirect = init?.redirect;
      return Response.json(GEMINI_UPSTREAM_RESPONSE);
    },
  });

  assert.equal(okRes.status, 200);
  assert.equal(capturedUrl, GEMINI_DECISIONS_URL);
  assert.equal(capturedRedirect, "error", "Gemini Decisions must reject upstream redirects");
  assert.equal(capturedHeaders!.get("x-goog-api-key"), secretKey);
  assert.equal(capturedHeaders!.get("authorization"), null, "must not send Bearer header");
  assert.equal(capturedBody!.model, "gemini-decision-2");
  assert.equal(capturedBody!.input, "Cracked mug");

  const okJson = (await okRes.json()) as {
    model: string;
    answers: typeof GEMINI_UPSTREAM_RESPONSE.answers;
    usage: { input_tokens: number; output_tokens: number; cost: number };
  };
  assert.equal(okJson.model, "gemini-decision-2");
  assert.deepEqual(okJson.answers, GEMINI_UPSTREAM_RESPONSE.answers);
  assert.deepEqual(okJson.usage, { input_tokens: 250_000, output_tokens: 0, cost: 0.025 });

  // OAuth-only credentials are rejected without touching upstream.
  let oauthCalled = false;
  const oauthRes = await handleSystemOneProxy({
    path: "/v1/systemone",
    target: resolveSystemOneTarget("gemini/gemini-decision-1")!,
    body: { state: "Cracked mug", questions: FULL_QUESTIONS },
    credentials: { accessToken: "ya29.oauth-only-token", connectionId: "gem-oauth" },
    fetchImpl: async () => {
      oauthCalled = true;
      return Response.json(GEMINI_UPSTREAM_RESPONSE);
    },
  });
  assert.equal(oauthRes.status, 401);
  assert.equal(oauthCalled, false);

  // Upstream HTTP errors propagate status and redact the connection API key.
  for (const upstreamStatus of [400, 401, 429, 503]) {
    const errRes = await handleSystemOneProxy({
      path: "/v1/systemone",
      target: resolveSystemOneTarget("gemini/gemini-decision-2")!,
      body: { state: "Cracked mug", questions: FULL_QUESTIONS },
      credentials: { apiKey: secretKey, connectionId: "gem-conn-1" },
      fetchImpl: async () =>
        new Response(
          JSON.stringify({
            error: { code: upstreamStatus, message: `Upstream error for key ${secretKey}` },
          }),
          { status: upstreamStatus, headers: { "Content-Type": "application/json" } }
        ),
    });
    assert.equal(errRes.status, upstreamStatus);
    const errText = await errRes.text();
    assert.ok(!errText.includes(secretKey), "API key must be redacted from error response");
    assert.match(errText, /\[redacted\]/);
  }

  // Malformed 200 without answers, empty answers, or incomplete answers return 502 with zero usage.
  for (const invalidPayload of [
    { unexpected: true },
    { answers: {} },
    { answers: { is_damaged: GEMINI_UPSTREAM_RESPONSE.answers.is_damaged } },
  ]) {
    let invalidUsageRecorded = false;
    const bad200 = await handleSystemOneProxy({
      path: "/v1/systemone",
      target: resolveSystemOneTarget("gemini/gemini-decision-2")!,
      body: { state: "Cracked mug", questions: FULL_QUESTIONS },
      credentials: { apiKey: secretKey },
      recordUsage: async () => {
        invalidUsageRecorded = true;
      },
      fetchImpl: async () => Response.json(invalidPayload),
    });
    assert.equal(bad200.status, 502);
    assert.equal(invalidUsageRecorded, false);
  }

  // Policy-blocked responses carrying prompt_feedback.block_reason return 422 with zero usage.
  let blockedUsageRecorded = false;
  const blockedRes = await handleSystemOneProxy({
    path: "/v1/systemone",
    target: resolveSystemOneTarget("gemini/gemini-decision-2")!,
    body: { state: "Blocked content", questions: FULL_QUESTIONS },
    credentials: { apiKey: secretKey },
    recordUsage: async () => {
      blockedUsageRecorded = true;
    },
    fetchImpl: async () =>
      Response.json({
        answers: {},
        prompt_feedback: { block_reason: "SAFETY" },
      }),
  });
  assert.equal(blockedRes.status, 422);
  assert.match(await blockedRes.text(), /SAFETY/);
  assert.equal(blockedUsageRecorded, false);

  // Non-abort transport errors return 500 and redact the connection API key.
  let transportUsageRecorded = false;
  const transportErrRes = await handleSystemOneProxy({
    path: "/v1/systemone",
    target: resolveSystemOneTarget("gemini/gemini-decision-2")!,
    body: { state: "Cracked mug", questions: FULL_QUESTIONS },
    credentials: { apiKey: secretKey, connectionId: "gem-conn-1" },
    recordUsage: async () => {
      transportUsageRecorded = true;
    },
    fetchImpl: async () => {
      throw new Error(`connect ECONNREFUSED using ${secretKey}`);
    },
  });
  assert.equal(transportErrRes.status, 500);
  const transportErrText = await transportErrRes.text();
  assert.ok(
    !transportErrText.includes(secretKey),
    "API key must be redacted from transport errors"
  );
  assert.match(transportErrText, /\[redacted\]/);
  assert.equal(transportUsageRecorded, false);

  // Timeout aborts in-flight fetch, returns 504, and does not record usage.
  let aborted = false;
  let timeoutUsageRecorded = false;
  const timeoutRes = await handleSystemOneProxy({
    path: "/v1/systemone",
    target: resolveSystemOneTarget("gemini/gemini-decision-2")!,
    body: { state: "Cracked mug", questions: FULL_QUESTIONS },
    credentials: { apiKey: secretKey },
    timeoutMs: 25,
    recordUsage: async () => {
      timeoutUsageRecorded = true;
    },
    fetchImpl: async (_url, init) =>
      new Promise<Response>((_resolve, reject) => {
        const keepAlive = setTimeout(() => {}, 5_000);
        const onAbort = () => {
          clearTimeout(keepAlive);
          aborted = true;
          reject(init?.signal?.reason ?? new DOMException("Aborted", "AbortError"));
        };
        if (init?.signal?.aborted) onAbort();
        else init?.signal?.addEventListener("abort", onAbort, { once: true });
      }),
  });
  assert.equal(aborted, true);
  assert.equal(timeoutRes.status, 504);
  assert.equal(timeoutUsageRecorded, false);
  assert.match(await timeoutRes.text(), /timed out/i);

  // Timeout while reading response body also returns 504 without recording usage.
  let bodyTimeoutUsageRecorded = false;
  const bodyTimeoutRes = await handleSystemOneProxy({
    path: "/v1/systemone",
    target: resolveSystemOneTarget("gemini/gemini-decision-2")!,
    body: { state: "Cracked mug", questions: FULL_QUESTIONS },
    credentials: { apiKey: secretKey },
    timeoutMs: 25,
    recordUsage: async () => {
      bodyTimeoutUsageRecorded = true;
    },
    fetchImpl: async (_url, init) =>
      ({
        ok: true,
        status: 200,
        text: () =>
          new Promise<string>((_resolve, reject) => {
            const keepAlive = setTimeout(() => {}, 5_000);
            const onAbort = () => {
              clearTimeout(keepAlive);
              reject(init?.signal?.reason ?? new DOMException("Aborted", "AbortError"));
            };
            if (init?.signal?.aborted) onAbort();
            else init?.signal?.addEventListener("abort", onAbort, { once: true });
          }),
      }) as unknown as Response,
  });
  assert.equal(bodyTimeoutRes.status, 504);
  assert.equal(bodyTimeoutUsageRecorded, false);
  assert.match(await bodyTimeoutRes.text(), /timed out/i);

  // Plain AbortError on non-Gemini backends without a timeout signal keeps HTTP 500.
  const otherBackendAbort = await handleSystemOneProxy({
    path: "/v1/systemone",
    target: resolveSystemOneTarget("typesafe/jev-latest")!,
    body: { state: "Cracked mug", questions: FULL_QUESTIONS },
    credentials: { apiKey: "ts-key-123" },
    fetchImpl: async () => {
      throw new DOMException("The operation was aborted", "AbortError");
    },
  });
  assert.equal(otherBackendAbort.status, 500);
});

test("SYSTEMONE_GEMINI_BACKEND_ENABLED defaults off: catalog hides models and POST returns 400", async (t) => {
  delete process.env[GEMINI_BACKEND_FLAG];
  const conn = await seedGeminiConnection("gemini-flag-off-conn", "AIzaSyGeminiFlagOffKey123");
  t.after(async () => {
    await deleteProviderConnection(String(conn.id));
  });

  const openKey = await createApiKey("gemini-flag-off-key", "machine-gem-dec");
  clearApiKeyCaches();

  for (const [routePath, getHandler] of [
    ["/v1/systemone/models", decisionCatalogRoute.GET],
    ["/v1/systemone", systemOneRoute.GET],
  ] as const) {
    const res = await getHandler(
      new Request(`http://localhost${routePath}`, {
        headers: { Authorization: `Bearer ${openKey.key}` },
      })
    );
    assert.equal(res.status, 200, await res.clone().text());
    const payload = (await res.json()) as { data: Array<{ id: string }> };
    assert.equal(
      payload.data.some((m) => m.id.startsWith("gemini/gemini-decision-")),
      false,
      `flag off must omit Gemini Decisions models from ${routePath}`
    );
  }

  const fetchMock = t.mock.method(globalThis, "fetch", async () => {
    throw new Error(
      "Upstream fetch must not be called while SYSTEMONE_GEMINI_BACKEND_ENABLED is off"
    );
  });
  for (const model of [
    "gemini/gemini-decision-1",
    "gemini/gemini-decision-2",
    "gemini-decision-2",
  ]) {
    const res = await systemOneRoute.POST(
      postSystemOne({ model, state: "Cracked mug", questions: FULL_QUESTIONS }, openKey.key)
    );
    assert.equal(res.status, 400, `expected 400 for ${model} when flag is off`);
    assert.match(await res.text(), /SYSTEMONE_GEMINI_BACKEND_ENABLED/);
  }
  assert.equal(fetchMock.mock.callCount(), 0);
});

// ─── Route-level: scope, allowlist, budget, env isolation, catalog & chat guard ─

test("route and catalog enforce no ambient env fallback when no stored Gemini connection exists", async (t) => {
  const prevGeminiEnv = process.env.GEMINI_API_KEY;
  process.env.GEMINI_API_KEY = "AIzaSyAmbientEnvVarMustNeverBeUsed";
  t.after(() => {
    if (prevGeminiEnv === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = prevGeminiEnv;
  });

  const openKey = await createApiKey("gemini-no-conn-key", "machine-gem-dec");
  clearApiKeyCaches();

  // B1: Catalog must not advertise gemini/gemini-decision-1|2 when only GEMINI_API_KEY env var is set.
  const catalogRes = await decisionCatalogRoute.GET(
    new Request("http://localhost/v1/systemone/models", {
      headers: { Authorization: `Bearer ${openKey.key}` },
    })
  );
  assert.equal(catalogRes.status, 200, await catalogRes.clone().text());
  const catalogPayload = (await catalogRes.json()) as { data: Array<{ id: string }> };
  assert.equal(
    catalogPayload.data.some((m) => m.id.startsWith("gemini/gemini-decision-")),
    false,
    "env-only GEMINI_API_KEY must not advertise Gemini Decisions models"
  );

  const fetchMock = t.mock.method(globalThis, "fetch", async () =>
    Response.json(GEMINI_UPSTREAM_RESPONSE)
  );
  const res = await systemOneRoute.POST(
    postSystemOne(
      { model: "gemini/gemini-decision-2", state: "Cracked mug", questions: FULL_QUESTIONS },
      openKey.key
    )
  );
  assert.equal(res.status, 400);
  assert.match(await res.text(), /No active credentials for provider: gemini/);
  assert.equal(fetchMock.mock.callCount(), 0);
});

test("route deterministically selects stored API-key connection in a mixed OAuth + API-key Gemini pool", async (t) => {
  // Higher-priority OAuth row would be picked first if credential selection did not restrict to apikey connections.
  const oauthConn = await createProviderConnection({
    provider: "gemini",
    authType: "oauth",
    name: "gemini-oauth-priority-1",
    accessToken: "ya29.oauth-must-not-be-selected",
    priority: 1,
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  const apiKeyConn = await createProviderConnection({
    provider: "gemini",
    authType: "apikey",
    name: "gemini-apikey-priority-5",
    apiKey: "AIzaSyGeminiMixedPoolApiKey_777",
    priority: 5,
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  t.after(async () => {
    await deleteProviderConnection(String(oauthConn.id));
    await deleteProviderConnection(String(apiKeyConn.id));
  });

  const openKey = await createApiKey("gemini-mixed-pool-key", "machine-gem-dec");
  clearApiKeyCaches();

  const seenApiKeys: string[] = [];
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async (_url: RequestInfo | URL, init: RequestInit = {}) => {
      seenApiKeys.push(new Headers(init.headers).get("x-goog-api-key") ?? "");
      return Response.json(GEMINI_UPSTREAM_RESPONSE);
    }
  );

  for (let i = 0; i < 3; i++) {
    const res = await systemOneRoute.POST(
      postSystemOne(
        { model: "gemini/gemini-decision-2", state: "Cracked mug", questions: FULL_QUESTIONS },
        openKey.key
      )
    );
    assert.equal(res.status, 200, await res.clone().text());
  }
  assert.equal(fetchMock.mock.callCount(), 3);
  assert.deepEqual(seenApiKeys, [
    "AIzaSyGeminiMixedPoolApiKey_777",
    "AIzaSyGeminiMixedPoolApiKey_777",
    "AIzaSyGeminiMixedPoolApiKey_777",
  ]);

  // Removing the API-key connection leaves only OAuth, which returns 400 without touching upstream.
  await deleteProviderConnection(String(apiKeyConn.id));
  const oauthOnlyCatalogRes = await decisionCatalogRoute.GET(
    new Request("http://localhost/v1/systemone/models", {
      headers: { Authorization: `Bearer ${openKey.key}` },
    })
  );
  assert.equal(oauthOnlyCatalogRes.status, 200, await oauthOnlyCatalogRes.clone().text());
  const oauthOnlyCatalog = (await oauthOnlyCatalogRes.json()) as { data: Array<{ id: string }> };
  assert.equal(
    oauthOnlyCatalog.data.some((m) => m.id.startsWith("gemini/gemini-decision-")),
    false,
    "OAuth-only Gemini connection must not advertise Gemini Decisions models"
  );

  const oauthOnlyRes = await systemOneRoute.POST(
    postSystemOne(
      { model: "gemini/gemini-decision-2", state: "Cracked mug", questions: FULL_QUESTIONS },
      openKey.key
    )
  );
  assert.equal(oauthOnlyRes.status, 400);
  assert.match(await oauthOnlyRes.text(), /No active credentials for provider: gemini/);
  assert.equal(fetchMock.mock.callCount(), 3);

  // Adding back a stored API-key connection restores catalog advertisement.
  const restoredApiKeyConn = await seedGeminiConnection(
    "gemini-apikey-restored",
    "AIzaSyGeminiRestoredApiKey_888"
  );
  t.after(async () => {
    await deleteProviderConnection(String(restoredApiKeyConn.id));
  });
  const restoredCatalogRes = await decisionCatalogRoute.GET(
    new Request("http://localhost/v1/systemone/models", {
      headers: { Authorization: `Bearer ${openKey.key}` },
    })
  );
  assert.equal(restoredCatalogRes.status, 200, await restoredCatalogRes.clone().text());
  const restoredCatalog = (await restoredCatalogRes.json()) as { data: Array<{ id: string }> };
  for (const expectedId of ["gemini/gemini-decision-1", "gemini/gemini-decision-2"]) {
    assert.ok(
      restoredCatalog.data.some((m) => m.id === expectedId),
      `expected ${expectedId} to be advertised once an API-key Gemini connection exists`
    );
  }
});

test("route enforces connection scope, model allowlist, endpoint category, and budget before upstream", async (t) => {
  const connB = await seedGeminiConnection("gemini-dec-B", "AIzaSyGeminiKeyB_000000000");
  const connA = await seedGeminiConnection("gemini-dec-A", "AIzaSyGeminiKeyA_111111111");
  t.after(async () => {
    await deleteProviderConnection(String(connA.id));
    await deleteProviderConnection(String(connB.id));
  });

  const scopedKey = await createApiKey("gemini-scoped-A", "machine-gem-dec", [], {
    allowedConnections: [String(connA.id)],
    allowedModels: ["gemini/gemini-decision-2"],
  });
  const disjointKey = await createApiKey("gemini-disjoint", "machine-gem-dec", [], {
    allowedConnections: ["00000000-0000-4000-8000-00000000dead"],
  });
  const modelRestrictedKey = await createApiKey("gemini-model-blocked", "machine-gem-dec", [], {
    allowedModels: ["typesafe/*"],
  });
  const chatOnlyKey = await createApiKey("gemini-chat-only", "machine-gem-dec");
  await updateApiKeyPermissions(chatOnlyKey.id, { allowedEndpoints: ["chat"] });

  const overBudgetKey = await createApiKey("gemini-over-budget", "machine-gem-dec", [], {
    allowedConnections: [String(connA.id)],
  });
  setBudget(overBudgetKey.id, { dailyLimitUsd: 0.01 });
  recordCost(overBudgetKey.id, 0.02);

  const trackedBudgetKey = await createApiKey("gemini-tracked-budget", "machine-gem-dec", [], {
    allowedConnections: [String(connA.id)],
  });
  setBudget(trackedBudgetKey.id, { dailyLimitUsd: 1.0 });
  clearApiKeyCaches();

  const seenKeys: string[] = [];
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async (_url: RequestInfo | URL, init: RequestInit = {}) => {
      seenKeys.push(new Headers(init.headers).get("x-goog-api-key") ?? "");
      return Response.json(GEMINI_UPSTREAM_RESPONSE);
    }
  );

  // Scoped key hits only connA (including when passing bare `gemini-decision-2`).
  for (const model of ["gemini/gemini-decision-2", "gemini-decision-2"]) {
    const res = await systemOneRoute.POST(
      postSystemOne({ model, state: "Cracked mug", questions: FULL_QUESTIONS }, scopedKey.key)
    );
    assert.equal(res.status, 200, await res.clone().text());
  }
  assert.deepEqual(seenKeys, ["AIzaSyGeminiKeyA_111111111", "AIzaSyGeminiKeyA_111111111"]);

  // Disjoint connection scope, model allowlist, endpoint category, and exceeded budget all block before upstream.
  const callsBeforeRejections = fetchMock.mock.callCount();

  const disjointRes = await systemOneRoute.POST(
    postSystemOne(
      { model: "gemini/gemini-decision-2", state: "Cracked mug", questions: FULL_QUESTIONS },
      disjointKey.key
    )
  );
  assert.equal(disjointRes.status, 403);

  const modelBlockedRes = await systemOneRoute.POST(
    postSystemOne(
      { model: "gemini-decision-2", state: "Cracked mug", questions: FULL_QUESTIONS },
      modelRestrictedKey.key
    )
  );
  assert.equal(modelBlockedRes.status, 403);

  const endpointBlockedRes = await systemOneRoute.POST(
    postSystemOne(
      { model: "gemini/gemini-decision-2", state: "Cracked mug", questions: FULL_QUESTIONS },
      chatOnlyKey.key
    )
  );
  assert.equal(endpointBlockedRes.status, 403);

  const budgetBlockedRes = await systemOneRoute.POST(
    postSystemOne(
      { model: "gemini/gemini-decision-2", state: "Cracked mug", questions: FULL_QUESTIONS },
      overBudgetKey.key
    )
  );
  assert.equal(budgetBlockedRes.status, 429);
  assert.equal(
    fetchMock.mock.callCount(),
    callsBeforeRejections,
    "policy, scope, and budget rejections must occur before upstream dispatch"
  );

  // Successful request accrues input-only cost ($0.025) to the key's budget.
  const trackedRes = await systemOneRoute.POST(
    postSystemOne(
      { model: "gemini/gemini-decision-1", state: "Cracked mug", questions: FULL_QUESTIONS },
      trackedBudgetKey.key
    )
  );
  assert.equal(trackedRes.status, 200, await trackedRes.clone().text());
  const budgetAfter = checkBudget(trackedBudgetKey.id);
  assert.ok(
    Math.abs(budgetAfter.dailyUsed - 0.025) < 1e-9,
    `expected $0.025 recorded against key budget, got ${budgetAfter.dailyUsed}`
  );
});

test("GET /v1/systemone/models and GET /v1/systemone advertise gemini-decision-1 and gemini-decision-2", async (t) => {
  const conn = await seedGeminiConnection("gemini-catalog-conn", "AIzaSyGeminiCatalogKey123");
  t.after(async () => {
    await deleteProviderConnection(String(conn.id));
  });

  const key = await createApiKey("gemini-catalog-key", "machine-gem-dec", [], {
    allowedConnections: [String(conn.id)],
    allowedModels: ["gemini/gemini-decision-1", "gemini/gemini-decision-2"],
  });
  clearApiKeyCaches();

  const headers = { Authorization: `Bearer ${key.key}` };
  for (const [routePath, getHandler] of [
    ["/v1/systemone/models", decisionCatalogRoute.GET],
    ["/v1/systemone", systemOneRoute.GET],
  ] as const) {
    const res = await getHandler(new Request(`http://localhost${routePath}`, { headers }));
    assert.equal(res.status, 200, await res.clone().text());
    const payload = (await res.json()) as {
      data: Array<{
        id: string;
        type?: string;
        api_format?: string;
        supported_endpoints?: string[];
        context_length?: number;
        max_output_tokens?: number;
      }>;
    };
    for (const expectedId of ["gemini/gemini-decision-1", "gemini/gemini-decision-2"]) {
      const row = payload.data.find((m) => m.id === expectedId);
      assert.ok(row, `${expectedId} missing from ${routePath}`);
      assert.equal(row.type, "decisions");
      assert.equal(row.api_format, "systemone");
      assert.deepEqual(row.supported_endpoints, ["decisions"]);
      assert.equal(row.context_length, GEMINI_DECISIONS_CONTEXT_LENGTH);
      assert.equal(row.max_output_tokens, undefined);
    }
  }
});

test("catalog scopes Gemini Decisions to eligible stored API-key connections and caller key scope", async (t) => {
  const oauthConn = await createProviderConnection({
    provider: "gemini",
    authType: "oauth",
    name: "gemini-catalog-oauth",
    accessToken: "ya29.catalog-oauth-token",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  const apiKeyConn = await createProviderConnection({
    provider: "gemini",
    authType: "apikey",
    name: "gemini-catalog-apikey-excluded-d2",
    apiKey: "AIzaSyGeminiExcludedD2Key999",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { excludedModels: ["gemini-decision-2"] },
  });
  t.after(async () => {
    await deleteProviderConnection(String(oauthConn.id));
    await deleteProviderConnection(String(apiKeyConn.id));
  });

  const openKey = await createApiKey("gemini-cat-open", "machine-gem-dec");
  const oauthScopedKey = await createApiKey("gemini-cat-oauth-scoped", "machine-gem-dec", [], {
    allowedConnections: [String(oauthConn.id)],
  });
  const apiKeyScopedKey = await createApiKey("gemini-cat-apikey-scoped", "machine-gem-dec", [], {
    allowedConnections: [String(apiKeyConn.id)],
  });
  clearApiKeyCaches();

  // Deployment-wide & API-key-scoped listings exclude gemini-decision-2 even though OAuth permits it.
  for (const key of [openKey.key, apiKeyScopedKey.key]) {
    const res = await decisionCatalogRoute.GET(
      new Request("http://localhost/v1/systemone/models", {
        headers: { Authorization: `Bearer ${key}` },
      })
    );
    assert.equal(res.status, 200, await res.clone().text());
    const payload = (await res.json()) as { data: Array<{ id: string }> };
    const ids = payload.data.map((m) => m.id);
    assert.equal(ids.includes("gemini/gemini-decision-1"), true);
    assert.equal(
      ids.includes("gemini/gemini-decision-2"),
      false,
      "OAuth connection must not make an API-key-excluded decision model appear"
    );
  }

  // A key scoped only to the Gemini OAuth connection sees no Gemini Decisions models at all.
  const oauthScopedRes = await decisionCatalogRoute.GET(
    new Request("http://localhost/v1/systemone/models", {
      headers: { Authorization: `Bearer ${oauthScopedKey.key}` },
    })
  );
  assert.equal(oauthScopedRes.status, 200, await oauthScopedRes.clone().text());
  const oauthScopedPayload = (await oauthScopedRes.json()) as { data: Array<{ id: string }> };
  assert.equal(
    oauthScopedPayload.data.some((m) => m.id.startsWith("gemini/gemini-decision-")),
    false,
    "key scoped only to OAuth Gemini connection must not see Gemini Decisions models"
  );
});

test("POST /v1/chat/completions, /v1/responses, and /v1/messages reject decision-only models fast with 400", async (t) => {
  const conn = await seedGeminiConnection("gemini-chat-guard-conn", "AIzaSyGeminiGuardKey456");
  t.after(async () => {
    await deleteProviderConnection(String(conn.id));
  });
  const key = await createApiKey("gemini-chat-guard-key", "machine-gem-dec");
  clearApiKeyCaches();

  const fetchMock = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Upstream fetch must not be called for decision-only models on chat");
  });

  const endpoints = [
    {
      pathname: "/v1/chat/completions",
      post: chatCompletionsRoute.POST,
      makeBody: (model: string) => ({ model, messages: [{ role: "user", content: "Hello" }] }),
    },
    {
      pathname: "/v1/responses",
      post: responsesRoute.POST,
      makeBody: (model: string) => ({ model, input: "Hello" }),
    },
    {
      pathname: "/v1/messages",
      post: messagesRoute.POST,
      makeBody: (model: string) => ({
        model,
        max_tokens: 16,
        messages: [{ role: "user", content: "Hello" }],
      }),
    },
  ] as const;

  for (const endpoint of endpoints) {
    for (const model of [
      "gemini/gemini-decision-1",
      "gemini/gemini-decision-2",
      "gemini-decision-1",
      "gemini-decision-2",
      "jev-latest",
      "jev-1.14.0",
      "typesafe/jev-1.14.0",
      "subq/subq-snap-preview",
      "nace/drex-max-v1.2",
    ]) {
      const res = await endpoint.post(
        new Request(`http://localhost${endpoint.pathname}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${key.key}`,
          },
          body: JSON.stringify(endpoint.makeBody(model)),
        }),
        {} as never
      );
      assert.equal(res.status, 400, `expected 400 for ${model} on ${endpoint.pathname}`);
      const body = await res.text();
      assert.match(body, /decision-only/i);
      assert.ok(
        body.includes(endpoint.pathname),
        `expected ${endpoint.pathname} in rejection body: ${body}`
      );
      assert.match(body, /\/v1\/systemone/);
    }
  }
  assert.equal(fetchMock.mock.callCount(), 0);
});

test("chat combos drop typesafe/, subq/, nace/, bare jev-*, and gemini decision-only targets", () => {
  for (const decisionTarget of [
    "typesafe/jev-1.14.0",
    "jev-latest",
    "subq/subq-snap-preview",
    "nace/drex-max-v1.2",
    "gemini/gemini-decision-1",
    "gemini/gemini-decision-2",
  ]) {
    assert.equal(
      targetSupportsEndpoint(decisionTarget, "chat"),
      false,
      `expected ${decisionTarget} to be excluded from chat combos`
    );
  }

  const projected = projectComboForEndpoint(
    {
      name: "mixed-decisions-chat",
      models: [
        "typesafe/jev-1.14.0",
        "jev-latest",
        "subq/subq-snap-preview",
        "nace/drex-max-v1.2",
        "gemini/gemini-decision-2",
        "gemini/gemini-2.5-flash",
      ],
    },
    [],
    "chat"
  );
  assert.deepEqual(
    projected.combo.models.map((step) =>
      typeof step === "string" ? step : (step as { model?: string }).model
    ),
    ["gemini/gemini-2.5-flash"]
  );
});
