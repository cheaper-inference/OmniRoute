import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omni-mistral-vibe-norm-"));
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core.ts");
const { getModelNormalizeToolCallId } = await import("../../src/lib/db/models.ts");
const { effectiveNormalizeForProtocol } =
  await import("../../src/app/(dashboard)/dashboard/providers/[id]/providerPageHelpers.ts");
const { deleteParamFilterConfig, getParamFilterConfig, setParamFilterConfig } =
  await import("../../src/lib/db/paramFilters.ts");
const { stripUnsupportedParams } = await import("../../open-sse/translator/paramSupport.ts");
const { openaiToOpenAIResponsesRequest } =
  await import("../../open-sse/translator/request/openai-responses/toResponses.ts");
const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");
const { sanitizeReasoningEffortForProvider } =
  await import("../../open-sse/executors/base/reasoningEffort.ts");
const { translateNonStreamingClientResponse } =
  await import("../../open-sse/handlers/chatCore/nonStreamingClientTranslate.ts");
const { stripTrailingAssistantForProvider, stripTrailingAssistantInputForProvider } =
  await import("../../open-sse/services/contextManager.ts");
const { isMistralAmbiguous401 } =
  await import("../../open-sse/services/accountFallback/mistralAmbiguousAuth.ts");
const { foldReasoningForOpenAIChat } = await import("../../open-sse/services/gpt5SamplingGuard.ts");
const { findOffendingField, detectRejectedMessageFields, detectRejectedTopLevelFields } =
  await import("../../open-sse/config/providerFieldStrips.ts");
const { applyFieldDowngradeRecovery, reapplyStrippedFields } =
  await import("../../open-sse/executors/base/fieldDowngradeRecovery.ts");
const { preserveMistralSessionIdentity, MISTRAL_BODY_SESSION_HEADER } =
  await import("../../open-sse/executors/default/mistralAffinity.ts");
const { resolveVibeThinkingLevel } =
  await import("../../open-sse/executors/mistral-vibe/shared.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// ──────────────────────────────────────────────────────────────────────────────
// 1. Provider-ID parity: mistral vs mistral-vibe
// ──────────────────────────────────────────────────────────────────────────────

test("mistral-vibe parity: stripUnsupportedParams applies Mistral Chat normalization", () => {
  const body: Record<string, unknown> = {
    model: "mistral-small-latest",
    messages: [{ role: "user", content: "hi" }],
    seed: 42,
    max_completion_tokens: 128,
    user: "u-1",
    logit_bias: { "1": 1 },
    store: false,
    verbosity: "low",
    service_tier: "flex",
    temperature: 2.0,
  };

  stripUnsupportedParams("mistral-vibe", "mistral-small-latest", body);

  assert.equal(body.random_seed, 42);
  assert.equal(body.max_tokens, 128);
  assert.equal(body.service_tier, "standard_only");
  assert.equal(body.temperature, 1.5);
  for (const key of ["seed", "max_completion_tokens", "user", "logit_bias", "store", "verbosity"]) {
    assert.equal(key in body, false, `expected ${key} to be stripped for mistral-vibe`);
  }
});

test("mistral-vibe parity: DefaultExecutor strips reasoning_content & client_metadata, renames seed, routes Responses URL, and sets x-affinity", async () => {
  const executor = new DefaultExecutor("mistral-vibe");

  assert.equal(
    executor.buildUrl("mistral-large-4", false, 0, {
      apiKey: "k",
      providerSpecificData: { _omnirouteForceResponsesUpstream: true },
    }),
    "https://api.mistral.ai/v1/responses"
  );
  assert.equal(
    executor.buildUrl("mistral-large-4", false, 0, {
      apiKey: "k",
      providerSpecificData: { baseUrl: "https://custom.mistral.example/v1" },
    }),
    "https://custom.mistral.example/v1/chat/completions"
  );

  const originalMsg = {
    role: "assistant",
    content: "ok",
    reasoning_content: "internal thought",
  };
  const out = (await executor.transformRequest(
    "mistral-small-latest",
    {
      model: "mistral-small-latest",
      messages: [{ role: "user", content: "hi" }, originalMsg],
      seed: 9,
      client_metadata: { source: "cli" },
    },
    false,
    { apiKey: "k" }
  )) as Record<string, unknown>;

  assert.equal("client_metadata" in out, false);
  assert.equal(out.random_seed, 9);
  assert.equal("seed" in out, false);
  const outMessages = out.messages as Record<string, unknown>[];
  assert.equal("reasoning_content" in outMessages[1], false);
  // Original message object must not be mutated (combo fallback reuses it).
  assert.equal(originalMsg.reasoning_content, "internal thought");

  // x-affinity header parity
  const clientHeaders: Record<string, string> = {};
  preserveMistralSessionIdentity(clientHeaders, {
    provider: "mistral-vibe",
    body: { metadata: { session_id: "vibe-sess-1" } },
  });
  assert.equal(clientHeaders[MISTRAL_BODY_SESSION_HEADER], "vibe-sess-1");
  const builtHeaders = executor.buildHeaders(
    { apiKey: "k", connectionId: "conn-vibe" },
    false,
    clientHeaders,
    "mistral-large-4"
  );
  assert.match(builtHeaders["x-affinity"] ?? "", /^[0-9a-f]{32}$/);
});

test("mistral-vibe parity: sanitizeReasoningEffortForProvider strips reasoning_effort on non-reasoning Mistral models", () => {
  for (const model of ["devstral-2512", "mistral-large-latest", "codestral-latest"]) {
    const res = sanitizeReasoningEffortForProvider(
      { model, reasoning_effort: "high", messages: [] },
      "mistral-vibe",
      model,
      null
    ) as Record<string, unknown>;
    assert.equal(res.reasoning_effort, undefined, `${model} must strip reasoning_effort`);
  }

  for (const model of ["mistral-vibe-cli-latest", "mistral-large-4", "mistral-5-flash"]) {
    const res = sanitizeReasoningEffortForProvider(
      { model, reasoning_effort: "high", messages: [] },
      "mistral-vibe",
      model,
      null
    ) as Record<string, unknown>;
    assert.equal(res.reasoning_effort, "high", `${model} must keep reasoning_effort`);
  }
});

test("mistral-vibe parity: non-streaming array content completion is normalized", () => {
  const responseBody: Record<string, unknown> = {
    id: "cmpl-1",
    object: "chat.completion",
    model: "mistral-large-4",
    choices: [
      {
        index: 0,
        finish_reason: "stop",
        message: {
          role: "assistant",
          content: [
            { type: "thinking", thinking: [{ type: "text", text: "step 1" }] },
            { type: "text", text: "final answer" },
          ],
        },
      },
    ],
  };

  const result = translateNonStreamingClientResponse({
    responseBody,
    responsePayloadFormat: FORMATS.OPENAI,
    clientResponseFormat: FORMATS.OPENAI,
    provider: "mistral-vibe",
    model: "mistral-large-4",
    requestBody: { model: "mistral-large-4", messages: [{ role: "user", content: "hi" }] },
    phase: "final",
  } as never);

  const msg = (result.response as { choices: Array<{ message: Record<string, unknown> }> })
    .choices[0].message;
  assert.equal(msg.content, "final answer");
  assert.equal(msg.reasoning_content, "step 1");
});

test("mistral-vibe parity: trailing plain-text assistant turn is stripped for Chat and Responses input", () => {
  const msgs = [
    { role: "user", content: "hi" },
    { role: "assistant", content: "prefill" },
  ];
  const stripped = stripTrailingAssistantForProvider(msgs, "mistral-vibe");
  assert.equal(stripped.length, 1);
  assert.equal(stripped[0].role, "user");

  const input = [
    { role: "user", content: [{ type: "input_text", text: "hi" }] },
    { type: "reasoning", summary: [] },
    { type: "message", role: "assistant", content: [{ type: "output_text", text: "prefill" }] },
  ];
  const strippedInput = stripTrailingAssistantInputForProvider(input, "mistral-vibe");
  assert.equal(strippedInput.length, 1);
  assert.equal(strippedInput[0].role, "user");
});

test("mistral-vibe parity: isMistralAmbiguous401 treats bare 401 identically to mistral", () => {
  assert.equal(isMistralAmbiguous401("mistral-vibe", '{"detail":"Unauthorized"}'), true);
  assert.equal(isMistralAmbiguous401("mistral-vibe", "Invalid API key"), false);
  assert.equal(isMistralAmbiguous401("openai", '{"detail":"Unauthorized"}'), false);
});

test("mistral-vibe parity: foldReasoningForOpenAIChat folds reasoning object for mistral and mistral-vibe Chat only", () => {
  for (const provider of ["mistral", "mistral-vibe"]) {
    const body = {
      model: "mistral-large-4",
      reasoning: { effort: "high" },
      messages: [{ role: "user", content: "hi" }],
    };
    const folded = foldReasoningForOpenAIChat(body, provider, FORMATS.OPENAI);
    assert.equal(folded.reasoning_effort, "high", provider);
    assert.equal("reasoning" in folded, false, provider);

    // Explicit reasoning_effort wins over reasoning.effort
    const explicit = {
      model: "mistral-large-4",
      reasoning_effort: "low",
      reasoning: { effort: "high" },
      messages: [],
    };
    const foldedExplicit = foldReasoningForOpenAIChat(explicit, provider, FORMATS.OPENAI);
    assert.equal(foldedExplicit.reasoning_effort, "low", provider);
    assert.equal("reasoning" in foldedExplicit, false, provider);

    // Responses target keeps reasoning untouched
    const respBody = { model: "labs-leanstral-1-5-1", reasoning: { effort: "high" }, input: [] };
    assert.equal(
      foldReasoningForOpenAIChat(respBody, provider, FORMATS.OPENAI_RESPONSES),
      respBody,
      provider
    );
  }
});

// ──────────────────────────────────────────────────────────────────────────────
// 2. Proactive Mistral Chat normalization (paramSupport.ts)
// ──────────────────────────────────────────────────────────────────────────────

test("proactive Mistral Chat normalization: folds top-level reasoning -> reasoning_effort and deletes reasoning", () => {
  for (const provider of ["mistral", "mistral-vibe"]) {
    const body: Record<string, unknown> = {
      model: "mistral-large-4",
      messages: [{ role: "user", content: "hi" }],
      reasoning: { effort: "medium", summary: "auto" },
    };
    stripUnsupportedParams(provider, "mistral-large-4", body);
    assert.equal(body.reasoning_effort, "medium", provider);
    assert.equal("reasoning" in body, false, provider);

    // Explicit reasoning_effort is preserved when both are present
    const withBoth: Record<string, unknown> = {
      model: "mistral-large-4",
      messages: [{ role: "user", content: "hi" }],
      reasoning_effort: "low",
      reasoning: { effort: "high" },
    };
    stripUnsupportedParams(provider, "mistral-large-4", withBoth);
    assert.equal(withBoth.reasoning_effort, "low", provider);
    assert.equal("reasoning" in withBoth, false, provider);

    // Reasoning object without effort string is still deleted
    const withoutEffort: Record<string, unknown> = {
      model: "mistral-large-4",
      messages: [{ role: "user", content: "hi" }],
      reasoning: { summary: "auto" },
    };
    stripUnsupportedParams(provider, "mistral-large-4", withoutEffort);
    assert.equal("reasoning" in withoutEffort, false, provider);
    assert.equal("reasoning_effort" in withoutEffort, false, provider);

    // Responses body (no messages) is left untouched
    const responsesBody: Record<string, unknown> = {
      model: "labs-leanstral-1-5-1",
      input: [],
      reasoning: { effort: "high" },
    };
    stripUnsupportedParams(provider, "labs-leanstral-1-5-1", responsesBody);
    assert.deepEqual(responsesBody.reasoning, { effort: "high" }, provider);
  }
});

test("Mistral Chat normalization: temperature and top_p go out on every model, Large 4 and Mistral 5 included", () => {
  const models = [
    "mistral-5-flash",
    "mistral-5-flash-latest",
    "mistral-5-nano-2603",
    "mistral-large-4",
    "mistral-large-4-latest",
    "mistral-vibe/mistral-large-4",
    "mistral/mistral-5-flash",
    "mistral-small-latest",
    "mistral-large-latest",
  ];

  for (const provider of ["mistral", "mistral-vibe"]) {
    for (const model of models) {
      for (const [temperature, sent] of [
        [0.7, 0.7],
        [1, 1],
        [1.8, 1.5],
      ]) {
        const body: Record<string, unknown> = {
          model,
          messages: [{ role: "user", content: "hi" }],
          temperature,
          top_p: 0.9,
          reasoning_effort: "high",
        };
        stripUnsupportedParams(provider, model, body);
        assert.equal(body.temperature, sent, `${provider}/${model} sends temperature ${sent}`);
        assert.equal(body.top_p, 0.9, `${provider}/${model} sends top_p`);
        assert.equal(body.reasoning_effort, "high");
      }
    }
  }
});

test("proactive Mistral Chat normalization: strips extra_content from messages[*] and messages[*].tool_calls[*] immutably", () => {
  for (const provider of ["mistral", "mistral-vibe"]) {
    const toolCall = {
      id: "call_1",
      type: "function",
      function: { name: "search", arguments: "{}" },
      extra_content: { google: { thought_signature: "sig-abc" } },
    };
    const assistantMsg = {
      role: "assistant",
      content: null,
      extra_content: { google: { thought_signature: "msg-sig" } },
      tool_calls: [toolCall],
    };
    const body: Record<string, unknown> = {
      model: "mistral-large-4",
      messages: [{ role: "user", content: "find it" }, assistantMsg],
    };

    stripUnsupportedParams(provider, "mistral-large-4", body);

    const messages = body.messages as Array<Record<string, unknown>>;
    assert.equal("extra_content" in messages[1], false, `${provider} strips message extra_content`);
    const cleanedCalls = messages[1].tool_calls as Array<Record<string, unknown>>;
    assert.equal(
      "extra_content" in cleanedCalls[0],
      false,
      `${provider} strips tool_calls[*].extra_content`
    );
    assert.equal(cleanedCalls[0].id, "call_1");
    assert.deepEqual(cleanedCalls[0].function, { name: "search", arguments: "{}" });

    // Caller's original objects remain untouched for cross-provider combo fallback
    assert.deepEqual(assistantMsg.extra_content, { google: { thought_signature: "msg-sig" } });
    assert.deepEqual(toolCall.extra_content, { google: { thought_signature: "sig-abc" } });
  }
});

// ──────────────────────────────────────────────────────────────────────────────
// 3. Reactive 400/422 recovery fixes
// ──────────────────────────────────────────────────────────────────────────────

test("findOffendingField: Mistral temperature/top_p refusals strip sampling param instead of reasoning_effort", () => {
  const tempControlled = JSON.stringify({
    object: "error",
    message: "temperature is controlled by reasoning_effort for this model; omit it or use 1.0.",
    type: "invalid_request_invalid_args",
    param: null,
    code: "3051",
    raw_status_code: 400,
  });
  assert.equal(findOffendingField(tempControlled), "temperature");
  assert.equal(
    findOffendingField(
      "temperature is controlled by reasoning_effort for this model; omit it or use 1.0."
    ),
    "temperature"
  );

  const topPControlled = JSON.stringify({
    object: "error",
    message: "top_p is controlled by reasoning_effort for this model; omit it or use 1.0.",
    type: "invalid_request_invalid_args",
    param: null,
    code: "3051",
    raw_status_code: 400,
  });
  assert.equal(findOffendingField(topPControlled), "top_p");

  const code3051TopP = JSON.stringify({
    object: "error",
    message: "top_p cannot be set for this model",
    type: "invalid_request_invalid_args",
    code: "3051",
    raw_status_code: 400,
  });
  assert.equal(findOffendingField(code3051TopP), "top_p");

  // Unrelated 3051 (top_k) and genuine reasoning_effort refusal keep their existing behavior
  const code3051TopK = JSON.stringify({
    object: "error",
    message: "top_k sampling is not enabled for this model",
    type: "invalid_request_invalid_args",
    code: "3051",
    raw_status_code: 400,
  });
  assert.equal(findOffendingField(code3051TopK), "top_k");
  assert.equal(findOffendingField("Unsupported parameter: reasoning_effort"), "reasoning_effort");
});

test("applyFieldDowngradeRecovery: temperature and top_p refused together both leave, and nothing else", async () => {
  const refusal = (message: string) =>
    new Response(
      JSON.stringify({ object: "error", message, param: null, code: "3051", raw_status_code: 400 }),
      { status: 400 }
    );
  const wordings: Record<string, (named: string[]) => string> = {
    "one param per answer": ([first]) =>
      `${first} is controlled by reasoning_effort for this model; omit it or use 1.0.`,
    "every refused param": (named) =>
      `${named.join(" and ")} are controlled by reasoning_effort for this model; omit them or use 1.0.`,
    "always both params": () =>
      "temperature and top_p are controlled by reasoning_effort for this model; omit them or use 1.0.",
    "always both, one sentence each": () =>
      "temperature is controlled by reasoning_effort for this model. top_p is controlled by reasoning_effort for this model.",
  };

  for (const [wording, text] of Object.entries(wordings)) {
    for (const sampling of [
      { temperature: 0.7, top_p: 0.9 },
      { temperature: 0.7 },
      { top_p: 0.9 },
    ]) {
      const answer = (sent: Record<string, unknown>) => {
        const refused = ["temperature", "top_p"].filter((field) => sent[field] !== undefined);
        return refused.length > 0 ? refusal(text(refused)) : new Response("{}", { status: 200 });
      };
      const body: Record<string, unknown> = {
        model: "mistral-large-4",
        messages: [{ role: "user", content: "hi" }],
        reasoning_effort: "high",
        max_tokens: 50,
        ...sampling,
      };
      const response = await applyFieldDowngradeRecovery({
        response: answer(body),
        url: "https://api.mistral.ai/v1/chat/completions",
        provider: "mistral",
        model: "mistral-large-4",
        body,
        fetchOptions: { method: "POST" },
        fetchFn: async (_url, init) => answer(JSON.parse(String(init.body))),
        serializeBody: (v) => JSON.stringify(v),
        strippedFields: new Set<string>(),
        log: null,
      });
      const label = `${wording}, ${Object.keys(sampling).join(" + ")}`;
      assert.equal(response.status, 200, label);
      assert.deepEqual(
        body,
        {
          model: "mistral-large-4",
          messages: [{ role: "user", content: "hi" }],
          reasoning_effort: "high",
          max_tokens: 50,
        },
        label
      );
    }
  }
});

test("applyFieldDowngradeRecovery: drops temperature (not reasoning_effort) on Mistral 400 sampling refusal", async () => {
  const sent: Record<string, unknown>[] = [];
  const err400 = JSON.stringify({
    object: "error",
    message: "temperature is controlled by reasoning_effort for this model; omit it or use 1.0.",
    type: "invalid_request_invalid_args",
    param: null,
    code: "3051",
    raw_status_code: 400,
  });

  const body: Record<string, unknown> = {
    model: "mistral-5-flash",
    messages: [{ role: "user", content: "hi" }],
    temperature: 0.7,
    reasoning_effort: "high",
  };
  const response = await applyFieldDowngradeRecovery({
    response: new Response(err400, { status: 400 }),
    url: "https://api.mistral.ai/v1/chat/completions",
    provider: "mistral-vibe",
    model: "mistral-5-flash",
    body,
    fetchOptions: { method: "POST" },
    fetchFn: async (_url, init) => {
      sent.push(JSON.parse(String(init.body)));
      return new Response("{}", { status: 200 });
    },
    serializeBody: (v) => JSON.stringify(v),
    strippedFields: new Set<string>(),
    log: null,
  });

  assert.equal(response.status, 200);
  assert.equal(sent.length, 1);
  assert.equal("temperature" in sent[0], false);
  assert.equal(sent[0].reasoning_effort, "high");
});

test("nested tool_calls 422 recovery: detectRejectedMessageFields, applyFieldDowngradeRecovery, and reapplyStrippedFields strip tool_calls[*].extra_content", async () => {
  const mistral422 = JSON.stringify({
    object: "error",
    message: {
      detail: [
        {
          type: "extra_forbidden",
          loc: ["body", "messages", 2, "assistant", "tool_calls", 0, "extra_content"],
          msg: "Extra inputs are not permitted",
          input: { google: { thought_signature: "sig" } },
        },
      ],
    },
    type: "invalid_request_error",
    raw_status_code: 422,
  });

  assert.deepEqual(detectRejectedMessageFields(mistral422, { structuredOnly: true }), [
    "extra_content",
  ]);

  // Semantic tool_calls fields and nested function.* paths must never be returned
  const protectedLocs = JSON.stringify({
    detail: [
      {
        type: "extra_forbidden",
        loc: ["body", "messages", 2, "assistant", "tool_calls", 0, "id"],
      },
      {
        type: "extra_forbidden",
        loc: ["body", "messages", 2, "assistant", "tool_calls", 0, "type"],
      },
      {
        type: "extra_forbidden",
        loc: ["body", "messages", 2, "assistant", "tool_calls", 0, "function"],
      },
      {
        type: "extra_forbidden",
        loc: ["body", "messages", 2, "assistant", "tool_calls", 0, "function", "strict"],
      },
    ],
  });
  assert.deepEqual(detectRejectedMessageFields(protectedLocs, { structuredOnly: true }), []);

  const originalToolCall = {
    id: "call_1",
    type: "function",
    function: { name: "lookup", arguments: "{}" },
    extra_content: { google: { thought_signature: "sig" } },
  };
  const originalAssistant = {
    role: "assistant",
    content: null,
    extra_content: { google: { thought_signature: "msg-sig" } },
    tool_calls: [originalToolCall],
  };
  const body: Record<string, unknown> = {
    model: "mistral-large-4",
    messages: [
      { role: "system", content: "sys" },
      { role: "user", content: "go" },
      originalAssistant,
    ],
  };
  const strippedFields = new Set<string>();
  const sent: Record<string, unknown>[] = [];

  const response = await applyFieldDowngradeRecovery({
    response: new Response(mistral422, { status: 422 }),
    url: "https://api.mistral.ai/v1/chat/completions",
    provider: "mistral-vibe",
    model: "mistral-large-4",
    body,
    fetchOptions: { method: "POST" },
    fetchFn: async (_url, init) => {
      sent.push(JSON.parse(String(init.body)));
      return new Response("{}", { status: 200 });
    },
    serializeBody: (v) => JSON.stringify(v),
    strippedFields,
    log: null,
  });

  assert.equal(response.status, 200);
  assert.equal(sent.length, 1);
  assert.equal(strippedFields.has("messages.*.extra_content"), true);

  const retriedMessages = sent[0].messages as Array<Record<string, unknown>>;
  assert.equal("extra_content" in retriedMessages[2], false);
  const retriedCalls = retriedMessages[2].tool_calls as Array<Record<string, unknown>>;
  assert.equal("extra_content" in retriedCalls[0], false);
  assert.equal(retriedCalls[0].id, "call_1");

  // Original caller objects must remain unmutated
  assert.deepEqual(originalToolCall.extra_content, { google: { thought_signature: "sig" } });
  assert.deepEqual(originalAssistant.extra_content, { google: { thought_signature: "msg-sig" } });

  // reapplyStrippedFields must also strip both message and tool_calls[*] properties immutably
  const rebuiltBody: Record<string, unknown> = {
    model: "mistral-large-4",
    messages: [originalAssistant],
  };
  reapplyStrippedFields(rebuiltBody, strippedFields);
  const rebuiltMessages = rebuiltBody.messages as Array<Record<string, unknown>>;
  assert.equal("extra_content" in rebuiltMessages[0], false);
  assert.equal(
    "extra_content" in (rebuiltMessages[0].tool_calls as Array<Record<string, unknown>>)[0],
    false
  );
  assert.deepEqual(originalToolCall.extra_content, { google: { thought_signature: "sig" } });
});

test("flat-JSON 422 error envelope: detectRejectedTopLevelFields and applyFieldDowngradeRecovery strip rejected top-level param", async () => {
  const flat422 = JSON.stringify({
    object: "error",
    message: "reasoning: Extra inputs are not permitted",
    param: "reasoning",
    raw_status_code: 422,
  });
  assert.deepEqual(detectRejectedTopLevelFields(flat422), ["reasoning"]);

  // Semantic fields and malformed param names are never returned
  for (const rejected of [
    {
      object: "error",
      message: "messages: Extra inputs are not permitted",
      param: "messages",
      raw_status_code: 422,
    },
    {
      object: "error",
      message: "model: Extra inputs are not permitted",
      param: "model",
      raw_status_code: 422,
    },
    {
      object: "error",
      message: "tools: Extra inputs are not permitted",
      param: "tools",
      raw_status_code: 422,
    },
    {
      object: "error",
      message: "badParam: Extra inputs are not permitted",
      param: "badParam",
      raw_status_code: 422,
    },
    {
      object: "error",
      message: "max_tokens must be <= 4096",
      param: "max_tokens",
      raw_status_code: 422,
    },
  ]) {
    assert.deepEqual(detectRejectedTopLevelFields(JSON.stringify(rejected)), []);
  }

  // End-to-end 422 recovery on flat-JSON envelope
  const sent: Record<string, unknown>[] = [];
  const body: Record<string, unknown> = {
    model: "mistral-large-4",
    messages: [{ role: "user", content: "hi" }],
    reasoning: { effort: "high" },
  };
  const response = await applyFieldDowngradeRecovery({
    response: new Response(flat422, { status: 422 }),
    url: "https://api.mistral.ai/v1/chat/completions",
    provider: "mistral-vibe",
    model: "mistral-large-4",
    body,
    fetchOptions: { method: "POST" },
    fetchFn: async (_url, init) => {
      sent.push(JSON.parse(String(init.body)));
      return new Response("{}", { status: 200 });
    },
    serializeBody: (v) => JSON.stringify(v),
    strippedFields: new Set<string>(),
    log: null,
  });

  assert.equal(response.status, 200);
  assert.equal(sent.length, 1);
  assert.equal("reasoning" in sent[0], false);
});

test("flat-JSON 422 on service_tier: an enum refusal drops the field and a 256 KB error text is read quickly", () => {
  const refusal = (message: string) =>
    JSON.stringify({ object: "error", message, param: "service_tier", raw_status_code: 422 });

  assert.deepEqual(detectRejectedTopLevelFields(refusal("Invalid service_tier value: flex")), [
    "service_tier",
  ]);

  const long = refusal("invalid ".repeat(32 * 1024));
  const startedAt = performance.now();
  assert.deepEqual(detectRejectedTopLevelFields(long), []);
  assert.ok(performance.now() - startedAt < 1000);
});

// ──────────────────────────────────────────────────────────────────────────────
// 4. Disabled/minimal reasoning_effort strip on mistral-5-* and mistral-large-4*
// ──────────────────────────────────────────────────────────────────────────────

test("mistral-5-* and mistral-large-4*: stripUnsupportedParams sends low for a disabled/minimal effort, which these models refuse", () => {
  const models = [
    "mistral-5-nano",
    "mistral-5-flash",
    "mistral-5-pro",
    "mistral-large-4",
    "mistral-large-4-latest",
    "mistral-vibe/mistral-5-nano",
  ];
  const rejectedEfforts = ["none", "off", "minimal", "NONE", "Off", " Minimal "];

  for (const provider of ["mistral", "mistral-vibe"]) {
    for (const model of models) {
      for (const effort of rejectedEfforts) {
        const direct: Record<string, unknown> = {
          model,
          messages: [{ role: "user", content: "hi" }],
          reasoning_effort: effort,
        };
        stripUnsupportedParams(provider, model, direct);
        assert.equal(
          direct.reasoning_effort,
          "low",
          `${provider}/${model} must send low for reasoning_effort=${JSON.stringify(effort)}`
        );

        const nested: Record<string, unknown> = {
          model,
          messages: [{ role: "user", content: "hi" }],
          reasoning: { effort },
        };
        stripUnsupportedParams(provider, model, nested);
        assert.equal("reasoning" in nested, false);
        assert.equal(
          nested.reasoning_effort,
          "low",
          `${provider}/${model} must send low for reasoning.effort=${JSON.stringify(effort)}`
        );
      }

      // reasoning: { enabled: false } (with or without normalized reasoning_effort: "none")
      const disabledFlag: Record<string, unknown> = {
        model,
        messages: [{ role: "user", content: "hi" }],
        reasoning: { enabled: false },
      };
      stripUnsupportedParams(provider, model, disabledFlag);
      assert.equal("reasoning" in disabledFlag, false);
      assert.equal("reasoning_effort" in disabledFlag, false);

      const disabledBoth: Record<string, unknown> = {
        model,
        messages: [{ role: "user", content: "hi" }],
        reasoning: { enabled: false, effort: "none" },
        reasoning_effort: "none",
      };
      stripUnsupportedParams(provider, model, disabledBoth);
      assert.equal("reasoning" in disabledBoth, false);
      assert.equal(disabledBoth.reasoning_effort, "low");

      // Active reasoning efforts are preserved
      for (const active of ["low", "medium", "high"]) {
        const kept: Record<string, unknown> = {
          model,
          messages: [{ role: "user", content: "hi" }],
          reasoning_effort: active,
        };
        stripUnsupportedParams(provider, model, kept);
        assert.equal(kept.reasoning_effort, active, `${provider}/${model} keeps ${active}`);

        const foldedActive: Record<string, unknown> = {
          model,
          messages: [{ role: "user", content: "hi" }],
          reasoning: { effort: active },
        };
        stripUnsupportedParams(provider, model, foldedActive);
        assert.equal("reasoning" in foldedActive, false);
        assert.equal(foldedActive.reasoning_effort, active);
      }
    }
  }
});

test("mistral-5-* and mistral-large-4*: sanitizeReasoningEffortForProvider and foldReasoningForOpenAIChat send low for a disabled/minimal effort and keep active effort", () => {
  for (const provider of ["mistral", "mistral-vibe"]) {
    for (const model of ["mistral-5-nano", "mistral-5-flash", "mistral-large-4"]) {
      for (const effort of ["none", "off", "minimal", "NONE"]) {
        const sanitizedDirect = sanitizeReasoningEffortForProvider(
          { model, messages: [], reasoning_effort: effort },
          provider,
          model,
          null
        ) as Record<string, unknown>;
        assert.equal(
          sanitizedDirect.reasoning_effort,
          "low",
          `sanitizeReasoningEffortForProvider ${provider}/${model} sends low for ${effort}`
        );
        // The Vibe CLI transport reads its thinking level from this body.
        assert.equal(resolveVibeThinkingLevel(sanitizedDirect), "low");

        const sanitizedNested = sanitizeReasoningEffortForProvider(
          { model, messages: [], reasoning: { effort } },
          provider,
          model,
          null
        ) as Record<string, unknown>;
        assert.deepEqual(sanitizedNested.reasoning, { effort: "low" });
        assert.equal("reasoning_effort" in sanitizedNested, false);

        const folded = foldReasoningForOpenAIChat(
          { model, messages: [], reasoning: { effort } },
          provider,
          FORMATS.OPENAI
        );
        assert.equal("reasoning" in folded, false);
        assert.equal(
          (folded as Record<string, unknown>).reasoning_effort,
          "low",
          `foldReasoningForOpenAIChat ${provider}/${model} sends low for ${effort}`
        );
      }

      const foldedDisabled = foldReasoningForOpenAIChat(
        {
          model,
          messages: [],
          reasoning: { enabled: false, effort: "none" },
          reasoning_effort: "none",
        },
        provider,
        FORMATS.OPENAI
      );
      assert.equal("reasoning" in foldedDisabled, false);
      assert.equal(foldedDisabled.reasoning_effort, "low");

      // Active reasoning_effort survives both paths
      const sanitizedActive = sanitizeReasoningEffortForProvider(
        { model, messages: [], reasoning_effort: "high" },
        provider,
        model,
        null
      ) as Record<string, unknown>;
      assert.equal(sanitizedActive.reasoning_effort, "high");

      const foldedActive = foldReasoningForOpenAIChat(
        { model, messages: [], reasoning: { effort: "medium" } },
        provider,
        FORMATS.OPENAI
      );
      assert.equal("reasoning" in foldedActive, false);
      assert.equal(foldedActive.reasoning_effort, "medium");
    }
  }
});

test("models that can stop thinking get none for off, and keep none and minimal as sent", () => {
  for (const provider of ["mistral", "mistral-vibe"]) {
    const model = "mistral-medium-3-5";
    for (const [sent, expected] of [
      ["off", "none"],
      ["none", "none"],
      ["minimal", "minimal"],
    ]) {
      const direct = sanitizeReasoningEffortForProvider(
        { model, messages: [], reasoning_effort: sent },
        provider,
        model,
        null
      ) as Record<string, unknown>;
      assert.equal(direct.reasoning_effort, expected, `${provider} reasoning_effort ${sent}`);

      const nested: Record<string, unknown> = {
        model,
        messages: [{ role: "user", content: "hi" }],
        reasoning: { effort: sent },
      };
      stripUnsupportedParams(provider, model, nested);
      assert.equal(nested.reasoning_effort, expected, `${provider} reasoning.effort ${sent}`);
    }
  }
});

test("a dashboard filter that blocks reasoning also blocks the effort inside the object", () => {
  const model = "mistral-large-4";
  const filters = [
    { block: ["reasoning"], allow: [] },
    { block: [], allow: [], models: { [model]: { block: ["reasoning"] } } },
  ];
  const request = (extra: Record<string, unknown>): Record<string, unknown> => ({
    model,
    messages: [{ role: "user", content: "hi" }],
    ...extra,
  });
  for (const provider of ["mistral", "mistral-vibe"]) {
    try {
      for (const filter of filters) {
        setParamFilterConfig(provider, filter);
        const blocked = request({ reasoning: { effort: "high" } });
        stripUnsupportedParams(provider, model, blocked);
        assert.equal("reasoning" in blocked, false, provider);
        assert.equal("reasoning_effort" in blocked, false, provider);

        // The filter names `reasoning` only: an effort sent in its own field still goes out.
        const own = request({ reasoning: { effort: "high" }, reasoning_effort: "medium" });
        stripUnsupportedParams(provider, model, own);
        assert.equal("reasoning" in own, false, provider);
        assert.equal(own.reasoning_effort, "medium", provider);
      }
    } finally {
      deleteParamFilterConfig(provider);
    }
  }
});

// ──────────────────────────────────────────────────────────────────────────────
// 5. Non-Mistral regression guards (OpenAI folding + HTTP 400 auto-learn)
// ──────────────────────────────────────────────────────────────────────────────

test("foldReasoningForOpenAIChat preserves OpenAI reasoning.effort even when reasoning.enabled is false", () => {
  const body = {
    model: "gpt-6",
    messages: [{ role: "user", content: "hi" }],
    reasoning: { enabled: false, effort: "none" },
  };
  const folded = foldReasoningForOpenAIChat(body, "openai", FORMATS.OPENAI);
  assert.equal("reasoning" in folded, false);
  assert.equal(folded.reasoning_effort, "none");
});

test("findOffendingField does not hijack generic sampling 400s or value-range errors", () => {
  assert.equal(
    findOffendingField("Unsupported parameter: temperature is not supported with this model"),
    null
  );
  assert.equal(findOffendingField("temperature is not allowed to exceed 1"), null);
});

test("HTTP 400 flat/nested unsupported-parameter envelopes preserve auto-learn persistence", async () => {
  const provider = "openai-compatible-autolearn-400-guard";
  setParamFilterConfig(provider, { block: [], allow: [], autoLearn: true });

  const cases: Array<{ field: string; value: unknown; errBody: string }> = [
    {
      field: "reasoning",
      value: { effort: "low" },
      errBody: JSON.stringify({
        error: { message: "Unsupported parameter: reasoning", param: "reasoning" },
      }),
    },
    {
      field: "temperature",
      value: 0.7,
      errBody: JSON.stringify({
        error: {
          message: "Unsupported parameter: temperature is not supported with this model",
        },
      }),
    },
  ];

  for (const { field, value, errBody } of cases) {
    const sent: Record<string, unknown>[] = [];
    const response = await applyFieldDowngradeRecovery({
      response: new Response(errBody, { status: 400 }),
      url: "https://gateway.example/v1/chat/completions",
      provider,
      model: "m-guard",
      body: { model: "m-guard", messages: [{ role: "user", content: "hi" }], [field]: value },
      fetchOptions: { method: "POST" },
      fetchFn: async (_url, init) => {
        sent.push(JSON.parse(String(init.body)));
        return new Response("{}", { status: 200 });
      },
      serializeBody: (v) => JSON.stringify(v),
      strippedFields: new Set<string>(),
      log: null,
    });
    assert.equal(response.status, 200);
    assert.equal(sent.length, 1);
    assert.equal(field in sent[0], false);
  }

  const learned = getParamFilterConfig(provider)?.models?.["m-guard"]?.block ?? [];
  assert.ok(learned.includes("reasoning"), "HTTP 400 flat envelope must persist reasoning");
  assert.ok(
    learned.includes("temperature"),
    "HTTP 400 generic temperature must persist temperature"
  );
});

test("mistral-vibe parity: null reasoning_effort folds reasoning.effort, Responses stays effort-only, and default tool_call ID normalization is enabled", () => {
  // 1. reasoning_effort: null treated as unset when folding reasoning.effort
  const withNull: Record<string, unknown> = {
    model: "mistral-large-4",
    messages: [{ role: "user", content: "hi" }],
    reasoning_effort: null,
    reasoning: { effort: "high" },
  };
  stripUnsupportedParams("mistral-vibe", "mistral-large-4", withNull);
  assert.equal(withNull.reasoning_effort, "high");
  assert.equal("reasoning" in withNull, false);

  // Non-null reasoning_effort still wins over reasoning.effort
  const withExplicit: Record<string, unknown> = {
    model: "mistral-large-4",
    messages: [{ role: "user", content: "hi" }],
    reasoning_effort: "low",
    reasoning: { effort: "high" },
  };
  stripUnsupportedParams("mistral-vibe", "mistral-large-4", withExplicit);
  assert.equal(withExplicit.reasoning_effort, "low");
  assert.equal("reasoning" in withExplicit, false);

  // 2. Chat -> Responses translation for mistral-vibe keeps effort-only reasoning (no summary/include)
  const translated = openaiToOpenAIResponsesRequest(
    "labs-leanstral-1-5-1",
    {
      model: "labs-leanstral-1-5-1",
      messages: [{ role: "user", content: "hi" }],
      reasoning_effort: "high",
      stream: false,
    },
    false,
    { _provider: "mistral-vibe" }
  ) as Record<string, unknown>;
  assert.deepEqual(translated.reasoning, { effort: "high" });
  assert.equal("include" in translated, false);

  // 3. Default tool-call ID normalization matches mistral in both DB query and dashboard helper
  assert.equal(getModelNormalizeToolCallId("mistral-vibe", "mistral-large-4"), true);
  assert.equal(
    effectiveNormalizeForProtocol(
      "mistral-large-4",
      "openai",
      new Map(),
      new Map(),
      "mistral-vibe"
    ),
    true
  );
});
