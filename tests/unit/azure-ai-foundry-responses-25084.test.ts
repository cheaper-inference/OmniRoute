// #25084: Azure AI Foundry GPT-5.6+ / GPT-6* deployments must route to
// /openai/v1/responses and strip plaintext reasoning_text on Responses replay,
// while non-OpenAI Foundry models (DeepSeek, Kimi, Phi) stay on Chat
// Completions with plaintext reasoning_content preserved and classic Azure URLs
// stay on /openai/deployments/<model>/chat/completions.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-25084-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { clearCache } = await import("../../src/lib/semanticCache.ts");
const { clearIdempotency } = await import("../../src/lib/idempotencyLayer.ts");
const { clearInflight } = await import("../../open-sse/services/requestDedup.ts");
const { resetAll: resetAccountSemaphores } =
  await import("../../open-sse/services/accountSemaphore.ts");
const { handleChatCore, clearUpstreamProxyConfigCache } =
  await import("../../open-sse/handlers/chatCore.ts");
const { resetPayloadRulesConfigForTests } = await import("../../open-sse/services/payloadRules.ts");
const { getModelTargetFormat } = await import("../../open-sse/config/providerModels.ts");
const { resolveChatCoreTargetFormat } =
  await import("../../open-sse/handlers/chatCore/targetFormat.ts");
const { resolveReasoningTransport, applyReasoningInputPolicy } =
  await import("../../open-sse/services/reasoningInputPolicy.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

const originalFetch = globalThis.fetch;

const FOUNDRY_URL = "https://my-resource.services.ai.azure.com/openai/v1";
const CLASSIC_URL = "https://my-resource.openai.azure.com";

const TOOL = {
  type: "function",
  function: {
    name: "get_time",
    description: "Get the current time",
    parameters: { type: "object", properties: {} },
  },
};

function noopLog() {
  return { debug() {}, info() {}, warn() {}, error() {} };
}

function responsesReply(): Response {
  return new Response(
    JSON.stringify({
      id: "resp_25084",
      object: "response",
      status: "completed",
      output: [{ type: "function_call", call_id: "call_1", name: "get_time", arguments: "{}" }],
      usage: { input_tokens: 10, output_tokens: 5, total_tokens: 15 },
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

function chatReply(): Response {
  return new Response(
    JSON.stringify({
      id: "chatcmpl_25084",
      object: "chat.completion",
      choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
      usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 },
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

type CapturedRequest = {
  url: string | null;
  body: Record<string, unknown> | null;
};

async function invokeAzureAi({
  model,
  baseUrl,
  messages,
  tools,
  reasoningEffort,
  modelInfoExtra = {},
  providerSpecificDataExtra = {},
}: {
  model: string;
  baseUrl: string;
  messages: Array<Record<string, unknown>>;
  tools?: Array<Record<string, unknown>>;
  reasoningEffort?: string;
  modelInfoExtra?: Record<string, unknown>;
  providerSpecificDataExtra?: Record<string, unknown>;
}): Promise<CapturedRequest & { result: Awaited<ReturnType<typeof handleChatCore>> }> {
  const captured: CapturedRequest = { url: null, body: null };
  globalThis.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
    captured.url = String(url);
    captured.body = init?.body ? (JSON.parse(String(init.body)) as Record<string, unknown>) : null;
    return /\/responses(?:\?|$)/.test(captured.url) ? responsesReply() : chatReply();
  }) as typeof fetch;

  const body: Record<string, unknown> = {
    model,
    messages,
    stream: false,
    ...(tools ? { tools } : {}),
    ...(reasoningEffort ? { reasoning_effort: reasoningEffort } : {}),
  };

  try {
    const result = await handleChatCore({
      body,
      modelInfo: { provider: "azure-ai", model, extendedContext: false, ...modelInfoExtra },
      credentials: {
        ["api" + "Key"]: "test-azure-key",
        providerSpecificData: { baseUrl, ...providerSpecificDataExtra },
      },
      log: noopLog(),
      clientRawRequest: {
        endpoint: "/v1/chat/completions",
        body,
        headers: new Headers({ accept: "application/json" }),
      },
      connectionId: null,
      apiKeyInfo: null,
      userAgent: "unit-test",
      isCombo: false,
      comboStrategy: null,
      onCredentialsRefreshed: null,
      onRequestSuccess: null,
    });
    return { ...captured, result };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

async function resetStorage(): Promise<void> {
  clearUpstreamProxyConfigCache();
  resetPayloadRulesConfigForTests();
  clearCache();
  clearIdempotency();
  clearInflight();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.afterEach(async () => {
  globalThis.fetch = originalFetch;
  resetAccountSemaphores();
  await resetStorage();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("#25084 getModelTargetFormat routes azure-ai GPT-5.6+ and GPT-6* chat models to openai-responses", () => {
  for (const id of [
    "gpt-6.3-astra",
    "azure-ai/gpt-6.3-astra",
    "gpt-6.1-sol",
    "gpt-6-luna",
    "gpt-5.6-terra",
    "gpt-6",
    "gpt-7",
  ]) {
    assert.equal(getModelTargetFormat("azure-ai", id), "openai-responses", id);
  }
});

test("#25084 getModelTargetFormat keeps older, non-chat, and non-OpenAI Foundry models on chat", () => {
  for (const id of [
    "gpt-5.5",
    "gpt-5.4-mini",
    "gpt-4o",
    "gpt-4.1",
    "gpt-60x",
    "gpt-6-realtime",
    "gpt-6-image",
    "gpt-6-audio",
    "gpt-6-transcribe",
    "gpt-6-tts",
    "gpt-6-search",
    "DeepSeek-V4.1-Flash-1017",
    "Kimi-K3.1-Pro",
    "Phi-4",
  ]) {
    assert.equal(getModelTargetFormat("azure-ai", id), null, id);
  }
  assert.equal(getModelTargetFormat("azure-openai", "gpt-6.3-astra"), null);
  assert.equal(getModelTargetFormat("azure", "gpt-6.3-astra"), null);
});

test("#25084 resolveChatCoreTargetFormat routes Foundry GPT-5.6+/GPT-6* to Responses and classic URLs to Chat", () => {
  for (const providerSpecificData of [
    { baseUrl: "https://my-resource.services.ai.azure.com/openai/v1" },
    { baseUrl: "https://my-resource.services.ai.azure.com" },
    { baseUrl: "https://my-resource.openai.azure.com/openai/v1" },
    {},
    undefined,
  ]) {
    const resolved = resolveChatCoreTargetFormat({
      provider: "azure-ai",
      resolvedModel: "gpt-6.3-astra",
      apiFormat: undefined,
      sourceFormat: FORMATS.OPENAI,
      customModelTargetFormat: undefined,
      providerSpecificData,
    });
    assert.equal(
      resolved.targetFormat,
      FORMATS.OPENAI_RESPONSES,
      `Foundry ${JSON.stringify(providerSpecificData)} should route to Responses`
    );
  }

  for (const baseUrl of [
    "https://my-resource.openai.azure.com",
    "https://my-resource.cognitiveservices.azure.com",
  ]) {
    for (const opts of [
      { resolvedModel: "gpt-6.3-astra", apiFormat: undefined },
      { resolvedModel: "gpt-5.6-terra", apiFormat: undefined },
      { resolvedModel: "gpt-4o", apiFormat: "responses" },
    ]) {
      const resolved = resolveChatCoreTargetFormat({
        provider: "azure-ai",
        resolvedModel: opts.resolvedModel,
        apiFormat: opts.apiFormat,
        sourceFormat: FORMATS.OPENAI,
        customModelTargetFormat: undefined,
        providerSpecificData: { baseUrl },
      });
      assert.equal(
        resolved.targetFormat,
        FORMATS.OPENAI,
        `Classic ${baseUrl} + ${JSON.stringify(opts)} must stay on Chat`
      );
    }
  }

  for (const model of ["DeepSeek-V4.1-Flash-1017", "Kimi-K3.1-Pro", "Phi-4", "gpt-5.5"]) {
    const resolved = resolveChatCoreTargetFormat({
      provider: "azure-ai",
      resolvedModel: model,
      apiFormat: undefined,
      sourceFormat: FORMATS.OPENAI,
      customModelTargetFormat: undefined,
      providerSpecificData: { baseUrl: FOUNDRY_URL },
    });
    assert.equal(resolved.targetFormat, FORMATS.OPENAI, `${model} must stay on Chat`);
  }
});

test("#25084 resolveReasoningTransport treats Azure providers as opaque only for Responses targets", () => {
  for (const provider of ["azure-ai", "azure-openai", "azure"]) {
    assert.equal(
      resolveReasoningTransport(provider, false, FORMATS.OPENAI_RESPONSES),
      "opaque",
      provider
    );
    assert.equal(resolveReasoningTransport(provider, false, FORMATS.OPENAI), "plaintext", provider);
    assert.equal(resolveReasoningTransport(provider), "plaintext", `${provider} default`);
    assert.equal(
      resolveReasoningTransport(provider, true, FORMATS.OPENAI),
      "opaque",
      `${provider} preserveEncryptedReasoning`
    );
  }
});

test("#25084 applyReasoningInputPolicy strips plaintext reasoning for Responses targets and keeps it for Chat targets on Azure", () => {
  for (const provider of ["azure-ai", "azure-openai"]) {
    const responsesStoreFalse: Record<string, unknown> = {
      store: false,
      input: [
        {
          type: "reasoning",
          content: [{ type: "reasoning_text", text: "internal scratchpad" }],
          summary: [],
        },
        {
          type: "reasoning",
          encrypted_content: "enc_opaque_blob",
          summary: [],
        },
        {
          type: "message",
          role: "assistant",
          content: [{ type: "output_text", text: "Hello" }],
        },
      ],
    };

    applyReasoningInputPolicy(responsesStoreFalse, "responses", {
      provider,
      targetFormat: FORMATS.OPENAI_RESPONSES,
      onIncompatibleReasoning: "drop",
    });

    const filteredInput = responsesStoreFalse.input as Array<Record<string, unknown>>;
    const reasoningItems = filteredInput.filter((item) => item.type === "reasoning");
    assert.equal(reasoningItems.length, 1, `${provider} should drop orphaned plaintext item`);
    assert.equal(reasoningItems[0].encrypted_content, "enc_opaque_blob");
    assert.equal(reasoningItems[0].content, undefined);

    const responsesWithoutStoreFalse: Record<string, unknown> = {
      input: [
        {
          type: "reasoning",
          content: [{ type: "reasoning_text", text: "step 1" }],
          summary: [],
        },
      ],
    };

    applyReasoningInputPolicy(responsesWithoutStoreFalse, "responses", {
      provider,
      targetFormat: FORMATS.OPENAI_RESPONSES,
      onIncompatibleReasoning: "drop",
    });

    const remainingReasoning = (
      responsesWithoutStoreFalse.input as Array<Record<string, unknown>>
    ).filter((item) => item.type === "reasoning");
    for (const item of remainingReasoning) {
      assert.equal(
        item.content,
        undefined,
        `${provider} must not forward plaintext reasoning_text content`
      );
    }

    const responsesToChatTarget: Record<string, unknown> = {
      input: [
        {
          type: "reasoning",
          content: [{ type: "reasoning_text", text: "keep for deepseek chat upstream" }],
          summary: [],
        },
      ],
    };

    applyReasoningInputPolicy(responsesToChatTarget, "responses", {
      provider,
      targetFormat: FORMATS.OPENAI,
      onIncompatibleReasoning: "drop",
    });

    const keptReasoning = (responsesToChatTarget.input as Array<Record<string, unknown>>).find(
      (item) => item.type === "reasoning"
    );
    assert.deepEqual(
      keptReasoning?.content,
      [{ type: "reasoning_text", text: "keep for deepseek chat upstream" }],
      `${provider} Responses input targeting Chat Completions must preserve plaintext reasoning_text`
    );

    const chatBody: Record<string, unknown> = {
      messages: [
        { role: "user", content: "Solve 2+2" },
        {
          role: "assistant",
          content: "4",
          reasoning_content: "Two plus two equals four.",
        },
        { role: "user", content: "Now add 1" },
      ],
    };

    applyReasoningInputPolicy(chatBody, "chat", { provider, targetFormat: FORMATS.OPENAI });

    const assistant = (chatBody.messages as Array<Record<string, unknown>>)[1];
    assert.equal(
      assistant.reasoning_content,
      "Two plus two equals four.",
      `${provider} chat must preserve plaintext reasoning_content`
    );
  }
});

test("#25084 translateRequest Chat->Responses for azure-ai strips plaintext reasoning_text", () => {
  const chatBody = {
    model: "gpt-6.3-astra",
    messages: [
      { role: "user", content: "What time is it?" },
      {
        role: "assistant",
        content: "Let me check.",
        reasoning_content: "I should call the time tool.",
      },
      { role: "user", content: "Go ahead." },
    ],
  };

  const translated = translateRequest(
    FORMATS.OPENAI,
    FORMATS.OPENAI_RESPONSES,
    "gpt-6.3-astra",
    chatBody,
    false,
    null,
    "azure-ai"
  ) as Record<string, unknown>;

  assert.ok(Array.isArray(translated.input));
  const input = translated.input as Array<Record<string, unknown>>;
  const reasoningItems = input.filter((item) => item.type === "reasoning");
  assert.equal(
    reasoningItems.length,
    0,
    "orphaned plaintext reasoning items must be dropped when store:false"
  );
});

test("#25084 handleChatCore routes azure-ai/gpt-6.3-astra to Foundry /responses without plaintext reasoning_text", async () => {
  const { url, body, result } = await invokeAzureAi({
    model: "gpt-6.3-astra",
    baseUrl: FOUNDRY_URL,
    tools: [TOOL],
    reasoningEffort: "high",
    messages: [
      { role: "user", content: "Check the time" },
      {
        role: "assistant",
        content: "Checking now.",
        reasoning_content: "Need to invoke get_time.",
      },
      { role: "user", content: "Please continue" },
    ],
  });

  assert.equal(url, `${FOUNDRY_URL}/responses`);
  assert.equal(result.success, true);
  assert.ok(body);
  assert.equal(body.messages, undefined);
  assert.ok(Array.isArray(body.input));
  assert.equal((body.tools as Array<Record<string, unknown>>)?.[0]?.name, "get_time");
  assert.equal((body.reasoning as Record<string, unknown>)?.effort, "high");

  const input = body.input as Array<Record<string, unknown>>;
  for (const item of input) {
    if (item.type === "reasoning") {
      assert.equal(item.content, undefined, "no plaintext reasoning_text may reach /responses");
    }
  }
});

test("#25084 handleChatCore keeps Foundry DeepSeek and Kimi on /chat/completions with reasoning_content preserved", async () => {
  for (const model of ["DeepSeek-V4.1-Flash-1017", "Kimi-K3.1-Pro"]) {
    const { url, body, result } = await invokeAzureAi({
      model,
      baseUrl: FOUNDRY_URL,
      tools: [TOOL],
      messages: [
        { role: "user", content: "Check the time" },
        {
          role: "assistant",
          content: null,
          reasoning_content: "Thinking before calling tool.",
          tool_calls: [
            {
              id: "call_1",
              type: "function",
              function: { name: "get_time", arguments: "{}" },
            },
          ],
        },
        { role: "tool", tool_call_id: "call_1", content: "12:00" },
        { role: "user", content: "What did it say?" },
      ],
    });

    assert.equal(url, `${FOUNDRY_URL}/chat/completions`, `${model} must use /chat/completions`);
    assert.equal(result.success, true);
    assert.ok(body);
    assert.equal(body.input, undefined);
    assert.ok(Array.isArray(body.messages));
    const messages = body.messages as Array<Record<string, unknown>>;
    const assistant = messages.find((m) => m.role === "assistant");
    assert.equal(
      assistant?.reasoning_content,
      "Thinking before calling tool.",
      `${model} must preserve reasoning_content on chat replay`
    );
  }
});

test("#25084 handleChatCore keeps classic Azure URL deployment of gpt-6.3-astra on /openai/deployments/.../chat/completions", async () => {
  const { url, body, result } = await invokeAzureAi({
    model: "gpt-6.3-astra",
    baseUrl: CLASSIC_URL,
    tools: [TOOL],
    reasoningEffort: "high",
    messages: [{ role: "user", content: "What time is it?" }],
  });

  assert.equal(
    url,
    `${CLASSIC_URL}/openai/deployments/gpt-6.3-astra/chat/completions?api-version=2024-12-01-preview`
  );
  assert.equal(result.success, true);
  assert.ok(body);
  assert.equal(body.input, undefined);
  assert.ok(Array.isArray(body.messages));
  assert.equal(
    body.reasoning_effort,
    undefined,
    "applyAzureParamRules strips reasoning_effort when tools are present on Chat Completions"
  );
});

async function invokeAzureAiResponses({
  model,
  baseUrl,
  input,
  store,
}: {
  model: string;
  baseUrl: string;
  input: Array<Record<string, unknown>>;
  store?: boolean;
}): Promise<CapturedRequest & { result: Awaited<ReturnType<typeof handleChatCore>> }> {
  const captured: CapturedRequest = { url: null, body: null };
  globalThis.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
    captured.url = String(url);
    captured.body = init?.body ? (JSON.parse(String(init.body)) as Record<string, unknown>) : null;
    return /\/responses(?:\?|$)/.test(captured.url) ? responsesReply() : chatReply();
  }) as typeof fetch;

  const body: Record<string, unknown> = {
    model,
    input,
    stream: false,
    ...(store !== undefined ? { store } : {}),
  };

  try {
    const result = await handleChatCore({
      body,
      modelInfo: { provider: "azure-ai", model, extendedContext: false },
      credentials: {
        ["api" + "Key"]: "test-azure-key",
        providerSpecificData: { baseUrl },
      },
      log: noopLog(),
      clientRawRequest: {
        endpoint: "/v1/responses",
        body,
        headers: new Headers({ accept: "application/json" }),
      },
      connectionId: null,
      apiKeyInfo: null,
      userAgent: "unit-test",
      isCombo: false,
      comboStrategy: null,
      onCredentialsRefreshed: null,
      onRequestSuccess: null,
    });
    return { ...captured, result };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test("#25084 handleChatCore preserves plaintext reasoning_content for Responses clients targeting Foundry DeepSeek and Kimi", async () => {
  for (const model of ["DeepSeek-V4.1-Flash-1017", "Kimi-K3.1-Pro"]) {
    const { url, body, result } = await invokeAzureAiResponses({
      model,
      baseUrl: FOUNDRY_URL,
      input: [
        { type: "message", role: "user", content: [{ type: "input_text", text: "Check time" }] },
        {
          type: "reasoning",
          content: [{ type: "reasoning_text", text: "Thinking before calling tool." }],
          summary: [],
        },
        { type: "function_call", call_id: "call_1", name: "get_time", arguments: "{}" },
        { type: "function_call_output", call_id: "call_1", output: "12:00" },
        {
          type: "message",
          role: "user",
          content: [{ type: "input_text", text: "What did it say?" }],
        },
      ],
    });

    assert.equal(url, `${FOUNDRY_URL}/chat/completions`, `${model} must use /chat/completions`);
    assert.equal(result.success, true);
    assert.ok(body);
    assert.ok(Array.isArray(body.messages));
    const assistant = (body.messages as Array<Record<string, unknown>>).find(
      (m) => m.role === "assistant"
    );
    assert.equal(
      assistant?.reasoning_content,
      "Thinking before calling tool.",
      `${model} must retain plaintext reasoning_content when called by a Responses client`
    );
  }
});

test("#25084 handleChatCore strips plaintext reasoning_text for Responses clients targeting Foundry gpt-6.3-astra", async () => {
  const { url, body, result } = await invokeAzureAiResponses({
    model: "gpt-6.3-astra",
    baseUrl: FOUNDRY_URL,
    store: false,
    input: [
      { type: "message", role: "user", content: [{ type: "input_text", text: "Check time" }] },
      {
        type: "reasoning",
        content: [{ type: "reasoning_text", text: "Plaintext that /responses rejects" }],
        summary: [],
      },
      {
        type: "reasoning",
        encrypted_content: "enc_opaque_blob",
        summary: [],
      },
      { type: "message", role: "user", content: [{ type: "input_text", text: "Continue" }] },
    ],
  });

  assert.equal(url, `${FOUNDRY_URL}/responses`);
  assert.equal(result.success, true);
  assert.ok(body);
  assert.ok(Array.isArray(body.input));
  const reasoningItems = (body.input as Array<Record<string, unknown>>).filter(
    (item) => item.type === "reasoning"
  );
  assert.equal(reasoningItems.length, 1);
  assert.equal(reasoningItems[0].encrypted_content, "enc_opaque_blob");
  assert.equal(reasoningItems[0].content, undefined);
});
