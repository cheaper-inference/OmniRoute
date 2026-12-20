/**
 * Regression suite for issue #22620:
 * Command Code vision support for DeepSeek V4.1 Flash, SubQ Savant 1.4
 * (including `:free` variants), double `cmd/cmd/` prefixes, Responses API
 * `input_image` projection on `/alpha/generate` CLI fallback, and Vision Bridge
 * native passthrough.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cmd-code-vision-22620-"));
const previousDataDir = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { getResolvedModelCapabilities } = await import("../../src/lib/modelCapabilities.ts");
const { VisionBridgeGuardrail } = await import("../../src/lib/guardrails/visionBridge.ts");
const { resetGuardrailsForTests } = await import("../../src/lib/guardrails/registry.ts");
const core = await import("../../src/lib/db/core.ts");

import type { GuardrailContext } from "../../src/lib/guardrails/base.ts";
import type { VisionModelConfig } from "../../src/lib/guardrails/visionBridgeHelpers.ts";

const originalFetch = globalThis.fetch;
const SAMPLE_DATA_URI = "data:image/png;base64,iVBORw0KGgo=";

type CapturedCall = {
  url: string;
  headers: Record<string, string>;
  body: Record<string, unknown>;
};

function installCliFallbackFetch(cliStatus: 200 | 403 = 200): CapturedCall[] {
  const calls: CapturedCall[] = [];
  globalThis.fetch = async (url, init: RequestInit = {}) => {
    const urlStr = String(url);
    const headers = (init.headers ?? {}) as Record<string, string>;
    const body = JSON.parse(String(init.body ?? "{}")) as Record<string, unknown>;
    calls.push({ url: urlStr, headers, body });

    if (urlStr.includes("/provider/v1/")) {
      return new Response(
        JSON.stringify({ error: { message: "upgrade_required", code: "upgrade_required" } }),
        { status: 403, headers: { "Content-Type": "application/json" } }
      );
    }

    if (urlStr.includes("/alpha/generate")) {
      if (cliStatus === 403) {
        return new Response("Model unavailable on this plan", { status: 403 });
      }
      const cliSse =
        'data: {"type":"text-delta","text":"I can see the image."}\n\n' +
        'data: {"type":"finish","finishReason":"stop","usage":{"inputTokens":10,"outputTokens":5,"totalTokens":15}}\n\n';
      return new Response(cliSse, {
        status: 200,
        headers: { "Content-Type": "text/event-stream" },
      });
    }

    return new Response("Not found", { status: 404 });
  };
  return calls;
}

function getCliUserMessageContent(calls: CapturedCall[]): unknown {
  const cliCall = calls.find((c) => c.url.includes("/alpha/generate"));
  assert.ok(cliCall, "expected fallback call to /alpha/generate");
  const params = cliCall.body.params as { messages: Array<{ role: string; content: unknown }> };
  const userMsg = params.messages.find((m) => m.role === "user");
  assert.ok(userMsg, "expected user message in CLI params.messages");
  return userMsg.content;
}

function getCliWireModel(calls: CapturedCall[]): string {
  const cliCall = calls.find((c) => c.url.includes("/alpha/generate"));
  assert.ok(cliCall, "expected fallback call to /alpha/generate");
  return (cliCall.body.params as { model: string }).model;
}

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  resetGuardrailsForTests({ registerDefaults: false });
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (previousDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previousDataDir;
});

// ── 1. Capability resolution (Command Code doc-verified vision matrix) ───────

test("#22620: Command Code vision models resolve supportsVision: true", () => {
  const visionModels = [
    "cmd/deepseek/deepseek-v4.1-flash",
    "cmd/deepseek/deepseek-v4.1-flash-fast",
    "cmd/deepseek/deepseek-v4.1-flash-ultrafast",
    "cmd/subquadratic/subq-savant-1.4",
    "cmd/subquadratic/subq-savant-1.4:free",
    "cmd/xiaomi/mimo-v2.6-flash",
    "cmd/xiaomi/mimo-v2.6-pro",
    "cmd/claude-opus-5",
    "cmd/claude-fable-5",
    "cmd/gpt-6-sol",
    "cmd/moonshotai/Kimi-K3.1-Pro",
    "cmd/zai-org/GLM-5.4",
    "cmd/z-ai/glm-5.3-flash",
    "cmd/minimax/minimax-m4",
    "cmd/Qwen/Qwen4-Max",
    "cmd/stepfun/Step-5",
    "cmd/tencent/hy4",
    "cmd/thinkingmachines/inkling",
    "cmd/meta/muse-spark-1.2",
    "cmd/xai/grok-4.7",
  ];

  for (const modelId of visionModels) {
    const caps = getResolvedModelCapabilities(modelId);
    assert.equal(caps.provider, "command-code", `${modelId} provider`);
    assert.equal(caps.supportsVision, true, `${modelId} must resolve supportsVision: true`);
  }

  const freeSubq = getResolvedModelCapabilities("cmd/subquadratic/subq-savant-1.4:free");
  assert.equal(freeSubq.contextWindow, 4194304, ":free variant inherits base contextWindow");
});

test("#22620: double cmd/cmd/ prefix resolves Command Code vision capabilities cleanly", () => {
  for (const [input, expectedModel] of [
    ["cmd/cmd/deepseek/deepseek-v4.1-flash", "deepseek/deepseek-v4.1-flash"],
    ["command-code/cmd/subquadratic/subq-savant-1.4:free", "subquadratic/subq-savant-1.4:free"],
  ] as const) {
    const caps = getResolvedModelCapabilities(input);
    assert.equal(caps.provider, "command-code", input);
    assert.equal(caps.model, expectedModel, input);
    assert.equal(caps.supportsVision, true, `${input} must resolve supportsVision: true`);
  }
});

test("#22620: own-prefix stripping of string model ids is limited to Command Code", () => {
  // The object form has always stripped the provider's own prefix (#14642);
  // the string form keeps its pre-existing parseModel behavior for every other
  // provider and only strips repeated prefixes on Command Code wire ids.
  const codexObject = getResolvedModelCapabilities({ provider: "codex", model: "cx/gpt-6-sol" });
  assert.equal(codexObject.model, "gpt-6-sol");

  const codexString = getResolvedModelCapabilities("codex/cx/gpt-6-sol");
  assert.equal(codexString.provider, "codex");
  assert.equal(
    codexString.model,
    "cx/gpt-6-sol",
    "a non-Command-Code string id must not have its remaining prefix stripped"
  );

  const commandCodeString = getResolvedModelCapabilities("cmd/cmd/claude-opus-5");
  assert.equal(commandCodeString.provider, "command-code");
  assert.equal(commandCodeString.model, "claude-opus-5");
});

test("#22620: confirmed text-only Command Code models resolve supportsVision: false", () => {
  const textOnlyModels = [
    "cmd/deepseek/deepseek-v4-pro",
    "cmd/deepseek/deepseek-v4-flash",
    "cmd/deepseek/deepseek-v4-flash-fast",
    "cmd/gpt-5.3-codex",
    "cmd/stepfun/Step-3.5-Flash",
    "cmd/Qwen/Qwen3.6-Max-Preview",
    "cmd/Qwen/Qwen3.7-Max",
    "cmd/zai-org/GLM-5.3",
    "cmd/tencent/hy4-preview",
    "cmd/recursive/flint-v1.1:free",
  ];

  for (const modelId of textOnlyModels) {
    const caps = getResolvedModelCapabilities(modelId);
    assert.equal(caps.provider, "command-code", modelId);
    assert.equal(caps.supportsVision, false, `${modelId} is text-only per Command Code docs`);
  }

  // Scope guard (#17289): Command Code fix must not globalize DeepSeek V4.1 Flash to other gateways.
  assert.notEqual(
    getResolvedModelCapabilities("codearts/deepseek-v4.1-flash").supportsVision,
    true
  );
});

// ── 2. /alpha/generate CLI fallback preserves images for CC vision models ────

test("#22620: /alpha/generate preserves images and propagates model access errors", async () => {
  const cases = [
    ["deepseek/deepseek-v4.1-flash", "deepseek/deepseek-v4.1-flash"],
    ["deepseek/deepseek-v4.1-flash-fast", "deepseek/deepseek-v4.1-flash-fast"],
    // A plan can deny access even when the model accepts images.
    ["deepseek/deepseek-v4.1-flash-ultrafast", "deepseek/deepseek-v4.1-flash-ultrafast", 403],
    ["cmd/cmd/deepseek/deepseek-v4.1-flash", "deepseek/deepseek-v4.1-flash"],
    ["subquadratic/subq-savant-1.4", "subquadratic/subq-savant-1.4"],
    ["subquadratic/subq-savant-1.4:free", "subquadratic/subq-savant-1.4:free"],
    ["xiaomi/mimo-v2.6-flash", "xiaomi/mimo-v2.6-flash"],
  ] as const;

  for (const [model, expectedWireModel, cliStatus = 200] of cases) {
    const calls = installCliFallbackFetch(cliStatus);
    const { response } = await (
      await getExecutor("command-code")
    ).execute({
      model,
      stream: false,
      credentials: { apiKey: "cc_go_plan_key" },
      body: {
        model,
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: "Hello! Describe this image?" },
              { type: "image_url", image_url: { url: SAMPLE_DATA_URI } },
            ],
          },
        ],
      },
    });

    assert.equal(response.status, cliStatus, `${model} fallback response status`);
    if (cliStatus === 403) {
      assert.equal(await response.text(), "Model unavailable on this plan");
    }
    assert.equal(calls.length, 2, `${model} probed /provider/v1 then fell back to /alpha/generate`);
    assert.equal(calls[0].body.model, expectedWireModel, `${model} flat wire model`);
    assert.equal(getCliWireModel(calls), expectedWireModel, `${model} CLI wire model`);
    assert.deepEqual(
      getCliUserMessageContent(calls),
      [
        { type: "text", text: "Hello! Describe this image?" },
        { type: "image", image: SAMPLE_DATA_URI },
      ],
      `${model} must preserve image parts on /alpha/generate fallback`
    );
  }
});

test("#22620: /alpha/generate preserves Anthropic source image blocks for deepseek-v4.1-flash", async () => {
  const calls = installCliFallbackFetch();
  const { response } = await (
    await getExecutor("command-code")
  ).execute({
    model: "deepseek/deepseek-v4.1-flash",
    stream: false,
    credentials: { apiKey: "cc_go_plan_key" },
    body: {
      model: "deepseek/deepseek-v4.1-flash",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: "Inspect these images" },
            {
              type: "image",
              source: { type: "base64", media_type: "image/png", data: "iVBORw0KGgo=" },
            },
            {
              type: "image",
              source: { type: "url", url: "https://example.com/ref.png" },
            },
          ],
        },
      ],
    },
  });

  assert.equal(response.status, 200);
  assert.deepEqual(getCliUserMessageContent(calls), [
    { type: "text", text: "Inspect these images" },
    { type: "image", image: SAMPLE_DATA_URI },
    { type: "image", image: "https://example.com/ref.png" },
  ]);
});

test("#22620: /alpha/generate preserves Responses API input_text + input_image parts", async () => {
  const calls = installCliFallbackFetch();
  const { response } = await (
    await getExecutor("command-code")
  ).execute({
    model: "deepseek/deepseek-v4.1-flash",
    stream: false,
    credentials: { apiKey: "cc_go_plan_key" },
    body: {
      model: "deepseek/deepseek-v4.1-flash",
      input: [
        {
          type: "message",
          role: "user",
          content: [
            { type: "input_text", text: "Describe both images" },
            { type: "input_image", image_url: SAMPLE_DATA_URI },
            { type: "input_image", image_url: { url: "https://example.com/photo.png" } },
          ],
        },
      ],
    },
  });

  assert.equal(response.status, 200);
  assert.equal(calls.length, 2);
  assert.ok(calls[0].url.includes("/provider/v1/responses"));
  assert.deepEqual(getCliUserMessageContent(calls), [
    { type: "text", text: "Describe both images" },
    { type: "image", image: SAMPLE_DATA_URI },
    { type: "image", image: "https://example.com/photo.png" },
  ]);
});

test("#22620: /alpha/generate rejects image parts for confirmed text-only Command Code models", async () => {
  const textOnlyCases = [
    "deepseek/deepseek-v4-pro",
    "deepseek/deepseek-v4-flash",
    "gpt-5.3-codex",
    "stepfun/Step-3.5-Flash",
    "Qwen/Qwen3.6-Max-Preview",
  ];

  for (const model of textOnlyCases) {
    const calls = installCliFallbackFetch();
    const { response } = await (
      await getExecutor("command-code")
    ).execute({
      model,
      stream: false,
      credentials: { apiKey: "cc_go_plan_key" },
      body: {
        model,
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: "Text only prompt" },
              { type: "image_url", image_url: { url: SAMPLE_DATA_URI } },
            ],
          },
        ],
      },
    });

    assert.equal(response.status, 400, `${model} must reject images on /alpha/generate`);
    assert.match(
      String(((await response.json()) as { error?: { message?: string } }).error?.message),
      /does not support image input/,
      `${model} is text-only and must reject images on /alpha/generate`
    );
    assert.equal(
      calls.filter((c) => c.url.includes("/alpha/generate")).length,
      0,
      `${model} must not send a stripped prompt to /alpha/generate`
    );
  }
});

test("#22620: /alpha/generate keeps ordinary text requests for text-only models valid", async () => {
  const calls = installCliFallbackFetch();
  const { response } = await (
    await getExecutor("command-code")
  ).execute({
    model: "deepseek/deepseek-v4-pro",
    stream: false,
    credentials: { apiKey: "cc_go_plan_key" },
    body: {
      model: "deepseek/deepseek-v4-pro",
      messages: [
        { role: "system", content: "Be brief" },
        {
          role: "user",
          content: [
            { type: "text", text: "First line" },
            { type: "text", text: "Second line" },
          ],
        },
      ],
    },
  });

  assert.equal(response.status, 200);
  assert.equal(getCliUserMessageContent(calls), "First line\nSecond line");
});

test("#22620: /alpha/generate projects system and assistant image parts as text instead of rejecting", async () => {
  const calls = installCliFallbackFetch();
  const { response } = await (
    await getExecutor("command-code")
  ).execute({
    model: "deepseek/deepseek-v4.1-flash",
    stream: false,
    credentials: { apiKey: "cc_go_plan_key" },
    body: {
      model: "deepseek/deepseek-v4.1-flash",
      messages: [
        {
          role: "system",
          content: [
            { type: "text", text: "Be brief" },
            { type: "image_url", image_url: { url: SAMPLE_DATA_URI } },
          ],
        },
        {
          role: "assistant",
          content: [
            { type: "text", text: "Earlier answer" },
            { type: "image_url", image_url: { url: SAMPLE_DATA_URI } },
          ],
        },
        {
          role: "user",
          content: [
            { type: "text", text: "What is in this image?" },
            { type: "image_url", image_url: { url: SAMPLE_DATA_URI } },
          ],
        },
      ],
    },
  });

  assert.equal(response.status, 200, "stray system/assistant images must not fail the request");
  const cliCall = calls.find((c) => c.url.includes("/alpha/generate"));
  assert.ok(cliCall, "expected fallback call to /alpha/generate");
  const params = cliCall.body.params as {
    system: string;
    messages: Array<{ role: string; content: unknown }>;
  };
  assert.equal(params.system, "Be brief");
  const assistant = params.messages.find((m) => m.role === "assistant");
  assert.deepEqual(assistant?.content, [{ type: "text", text: "Earlier answer" }]);
  assert.deepEqual(getCliUserMessageContent(calls), [
    { type: "text", text: "What is in this image?" },
    { type: "image", image: SAMPLE_DATA_URI },
  ]);
});

test("#22620: double-prefixed Claude model still routes to /provider/v1/messages", async () => {
  const calls: CapturedCall[] = [];
  globalThis.fetch = async (url, init: RequestInit = {}) => {
    calls.push({
      url: String(url),
      headers: (init.headers ?? {}) as Record<string, string>,
      body: JSON.parse(String(init.body ?? "{}")) as Record<string, unknown>,
    });
    return new Response("{}", { status: 200, headers: { "Content-Type": "application/json" } });
  };

  await (
    await getExecutor("command-code")
  ).execute({
    model: "cmd/cmd/claude-opus-5",
    stream: false,
    credentials: { apiKey: "cc_test_key" },
    body: {
      model: "cmd/cmd/claude-opus-5",
      messages: [{ role: "user", content: "hi" }],
    },
  });

  assert.equal(calls.length, 1);
  assert.ok(calls[0].url.endsWith("/provider/v1/messages"), `got ${calls[0].url}`);
  assert.ok(calls[0].headers["anthropic-version"], "anthropic-version header must be set");
  assert.equal(calls[0].body.model, "claude-opus-5");
});

// ── 3. VisionBridgeGuardrail respects updated Command Code vision flags ──────

test("#22620: VisionBridgeGuardrail passes Command Code vision models through without calling vision API", async () => {
  let visionCalls = 0;
  const guardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => ({
        visionBridgeEnabled: true,
        visionBridgeModel: "openai/gpt-4o-mini",
        visionBridgePrompt: "Describe this image concisely.",
        visionBridgeTimeout: 30000,
        visionBridgeMaxImages: 10,
      }),
      hasUsableCredentials: async () => false,
      callVisionModel: async (_imageDataUri: string, _config: VisionModelConfig) => {
        visionCalls++;
        return "Described by bridge";
      },
    },
  });

  for (const model of [
    "cmd/deepseek/deepseek-v4.1-flash",
    "cmd/cmd/deepseek/deepseek-v4.1-flash",
    "cmd/subquadratic/subq-savant-1.4",
    "cmd/subquadratic/subq-savant-1.4:free",
    "cmd/xiaomi/mimo-v2.6-flash",
  ]) {
    const payload = {
      model,
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: "What is in this image?" },
            { type: "image_url", image_url: { url: SAMPLE_DATA_URI } },
          ],
        },
      ],
    };
    const ctx: GuardrailContext = { model, log: console };
    const result = await guardrail.preCall(payload, ctx);
    assert.equal(result.block, false, model);
    assert.equal(result.modifiedPayload, undefined, `${model} must pass through unmodified`);
  }
  assert.equal(visionCalls, 0, "native Command Code vision models must not trigger Vision Bridge");

  // Confirmed text-only sibling SHOULD still engage Vision Bridge describe.
  const textOnlyPayload = {
    model: "cmd/deepseek/deepseek-v4-flash",
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: "What is in this image?" },
          { type: "image_url", image_url: { url: SAMPLE_DATA_URI } },
        ],
      },
    ],
  };
  const textOnlyResult = await guardrail.preCall(textOnlyPayload, {
    model: "cmd/deepseek/deepseek-v4-flash",
    log: console,
  });
  assert.equal(textOnlyResult.block, false);
  assert.equal(visionCalls, 1, "text-only cmd/deepseek/deepseek-v4-flash should use Vision Bridge");
  assert.ok(
    textOnlyResult.modifiedPayload,
    "text-only model payload should be rewritten by bridge"
  );
});
