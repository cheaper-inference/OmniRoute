import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ag-helium-claude-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-ag-helium-claude-secret";

const { ANTIGRAVITY_DEFAULT_SYSTEM } = await import("../../open-sse/config/constants.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { getRequestTranslator } = await import("../../open-sse/translator/registry.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { openaiToAntigravityRequest } =
  await import("../../open-sse/translator/request/openai-to-gemini.ts");
const { claudeToAntigravityRequest } =
  await import("../../open-sse/translator/request/claude-to-gemini.ts");
const {
  buildGeminiThoughtSignatureKey,
  clearGeminiThoughtSignatures,
  storeGeminiThoughtSignature,
} = await import("../../open-sse/services/geminiThoughtSignatureStore.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

type Envelope = {
  project: string;
  model?: string;
  reasoning_effort?: unknown;
  request: {
    systemInstruction?: { role?: string; parts?: Array<{ text?: string }> };
    contents?: Array<{ role: string; parts: Array<Record<string, unknown>> }>;
    generationConfig?: Record<string, unknown>;
    safetySettings?: unknown;
    toolConfig?: { functionCallingConfig?: { mode?: string } };
  };
};

function withEnv(key: string, value: string | undefined, fn: () => void) {
  const previous = process.env[key];
  if (value === undefined) delete process.env[key];
  else process.env[key] = value;
  try {
    fn();
  } finally {
    if (previous === undefined) delete process.env[key];
    else process.env[key] = previous;
  }
}

test.beforeEach(() => {
  clearGeminiThoughtSignatures();
});

test.after(() => {
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("Item A: openaiToAntigravityRequest treats gemini-helium-high as thinking Gemini (context mode)", () => {
  const body = {
    model: "gemini-helium-high",
    messages: [
      { role: "user", content: "Check weather" },
      {
        role: "assistant",
        content: "",
        tool_calls: [
          {
            id: "call_unsigned_helium",
            type: "function",
            function: { name: "get_weather", arguments: '{"city":"Paris"}' },
          },
        ],
      },
      { role: "tool", tool_call_id: "call_unsigned_helium", content: "sunny" },
      { role: "user", content: "Thanks" },
    ],
  };

  withEnv("ANTIGRAVITY_ALLOW_SIGNATURE_BYPASS", undefined, () => {
    const env = openaiToAntigravityRequest("gemini-helium-high", body, false, {
      projectId: "proj-test",
      _signatureNamespace: "ns-helium-a",
    }) as Envelope;
    const serialized = JSON.stringify(env.request.contents);
    assert.ok(!serialized.includes("skip_thought_signature_validator"), serialized);
    assert.ok(serialized.includes("previous_tool_result_context"), serialized);
  });

  withEnv("ANTIGRAVITY_ALLOW_SIGNATURE_BYPASS", "1", () => {
    const env = openaiToAntigravityRequest("gemini-helium-high", body, false, {
      projectId: "proj-test",
      _signatureNamespace: "ns-helium-b",
    }) as Envelope;
    const parts = (env.request.contents ?? []).flatMap((c) => c.parts);
    const fcPart = parts.find((p) => "functionCall" in p);
    assert.equal(fcPart?.thoughtSignature, "skip_thought_signature_validator");
  });
});

test("Item B: FORMATS.CLAUDE -> FORMATS.ANTIGRAVITY uses direct claudeToAntigravityRequest", () => {
  assert.equal(
    getRequestTranslator(FORMATS.CLAUDE, FORMATS.ANTIGRAVITY),
    claudeToAntigravityRequest
  );
});

test("Item B: direct Claude -> Antigravity preserves thinkingLevel, stopSequences, system relocation, and cached thoughtSignature for Helium/Gemini 4", () => {
  const ns = "ns-claude-ag-helium";
  storeGeminiThoughtSignature(buildGeminiThoughtSignatureKey(ns, "tu_signed"), "SIG_HELIUM_1");

  const body = {
    model: "gemini-helium-high",
    max_tokens: 4096,
    stop_sequences: ["DONE", "STOP"],
    system: [{ type: "text", text: "You are a concise assistant." }],
    output_config: { effort: "xhigh" },
    tools: [
      {
        name: "lookup",
        description: "Look up data",
        input_schema: { type: "object", properties: { q: { type: "string" } } },
      },
    ],
    messages: [
      { role: "user", content: "Look up alpha" },
      {
        role: "assistant",
        content: [{ type: "tool_use", id: "tu_signed", name: "lookup", input: { q: "alpha" } }],
      },
      {
        role: "user",
        content: [{ type: "tool_result", tool_use_id: "tu_signed", content: "found alpha" }],
      },
    ],
  };

  withEnv("ANTIGRAVITY_ALLOW_SIGNATURE_BYPASS", undefined, () => {
    const env = translateRequest(
      FORMATS.CLAUDE,
      FORMATS.ANTIGRAVITY,
      "gemini-helium-high",
      body,
      true,
      { projectId: "proj-ag", _signatureNamespace: ns },
      "antigravity"
    ) as Envelope;

    assert.equal(env.project, "proj-ag");
    assert.equal(env.model, "gemini-helium-high");
    assert.equal(env.request.safetySettings, undefined);
    assert.deepEqual(env.request.generationConfig?.stopSequences, ["DONE", "STOP"]);
    assert.deepEqual(env.request.generationConfig?.thinkingConfig, {
      thinkingLevel: "xhigh",
      includeThoughts: true,
    });
    assert.equal(env.request.generationConfig?.maxOutputTokens, 4096);
    assert.deepEqual(env.request.systemInstruction, {
      role: "system",
      parts: [{ text: ANTIGRAVITY_DEFAULT_SYSTEM }],
    });
    const firstUserTexts = (env.request.contents?.[0]?.parts ?? [])
      .map((p) => (typeof p.text === "string" ? p.text : ""))
      .filter(Boolean);
    assert.ok(firstUserTexts.includes("You are a concise assistant."));
    assert.ok(firstUserTexts.includes("Look up alpha"));

    const allParts = (env.request.contents ?? []).flatMap((c) => c.parts);
    const fcPart = allParts.find((p) => "functionCall" in p);
    assert.equal(fcPart?.thoughtSignature, "SIG_HELIUM_1");
    assert.ok(allParts.some((p) => "functionResponse" in p));
  });
});

test("Item B: direct Claude -> Antigravity contextualizes unsigned tool_use on Helium and honors ANTIGRAVITY_EFFORT_TIER_SELECTION", () => {
  const body = {
    model: "gemini-4-neon",
    output_config: { effort: "high" },
    messages: [
      { role: "user", content: "Run tool" },
      {
        role: "assistant",
        content: [{ type: "tool_use", id: "tu_unsigned", name: "lookup", input: { q: "x" } }],
      },
      {
        role: "user",
        content: [{ type: "tool_result", tool_use_id: "tu_unsigned", content: "ok" }],
      },
    ],
  };

  withEnv("ANTIGRAVITY_ALLOW_SIGNATURE_BYPASS", undefined, () => {
    withEnv("ANTIGRAVITY_EFFORT_TIER_SELECTION", "1", () => {
      const env = claudeToAntigravityRequest("gemini-4-neon", body, false, {
        projectId: "proj-ag",
        _signatureNamespace: "ns-unsigned-neon",
      }) as Envelope;

      assert.equal(env.reasoning_effort, "high");
      assert.equal(env.request.generationConfig?.maxOutputTokens, undefined);
      const serialized = JSON.stringify(env.request.contents);
      assert.ok(!serialized.includes("skip_thought_signature_validator"), serialized);
      assert.ok(serialized.includes("previous_tool_result_context"), serialized);
    });
  });
});

test("Item B: direct Claude -> Antigravity strips thinkingConfig and caps maxOutputTokens for Claude models", () => {
  const body = {
    model: "antigravity/claude-sonnet-4-6",
    max_tokens: 999_999,
    thinking: { type: "enabled", budget_tokens: 8000 },
    messages: [
      { role: "user", content: "Hi" },
      {
        role: "assistant",
        content: [{ type: "tool_use", id: "tu_claude", name: "lookup", input: { q: "y" } }],
      },
      {
        role: "user",
        content: [{ type: "tool_result", tool_use_id: "tu_claude", content: "claude ok" }],
      },
    ],
  };

  const env = claudeToAntigravityRequest("antigravity/claude-sonnet-4-6", body, true, {
    projectId: "proj-ag",
  }) as Envelope;

  assert.equal(env.model, "claude-sonnet-4-6");
  assert.equal(env.request.generationConfig?.thinkingConfig, undefined);
  assert.ok(
    typeof env.request.generationConfig?.maxOutputTokens === "number" &&
      env.request.generationConfig.maxOutputTokens < 999_999,
    `expected capped maxOutputTokens, got ${String(env.request.generationConfig?.maxOutputTokens)}`
  );
  const allParts = (env.request.contents ?? []).flatMap((c) => c.parts);
  assert.ok(allParts.some((p) => "functionCall" in p));
  assert.ok(allParts.some((p) => "functionResponse" in p));

  const withoutMax = claudeToAntigravityRequest(
    "antigravity/claude-sonnet-4-6",
    { model: "antigravity/claude-sonnet-4-6", messages: [{ role: "user", content: "Hi" }] },
    false,
    { projectId: "proj-ag" }
  ) as Envelope;
  assert.equal(withoutMax.request.generationConfig?.maxOutputTokens, undefined);
});
