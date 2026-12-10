import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const TEST_DATA_DIR = mkdtempSync(join(tmpdir(), "or9r-antigravity-parts-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { AntigravityExecutor, ANTIGRAVITY_PROMPT_CLOAK_FLAG, normalizeAntigravitySystemInstruction } =
  await import("../../open-sse/executors/antigravity.ts");
const core = await import("../../src/lib/db/core.ts");

const FEATURE_FLAG_RESOLVER_KEY = Symbol.for("omniroute.featureFlagResolver");

async function withPromptCloakFlag(
  enabled: boolean | undefined,
  fn: () => Promise<void> | void
): Promise<void> {
  const store = globalThis as Record<symbol, unknown>;
  const prevResolver = store[FEATURE_FLAG_RESOLVER_KEY];
  const prevEnv = process.env[ANTIGRAVITY_PROMPT_CLOAK_FLAG];

  if (enabled === undefined) {
    delete store[FEATURE_FLAG_RESOLVER_KEY];
    delete process.env[ANTIGRAVITY_PROMPT_CLOAK_FLAG];
  } else {
    store[FEATURE_FLAG_RESOLVER_KEY] = (key: string) =>
      key === ANTIGRAVITY_PROMPT_CLOAK_FLAG ? enabled : false;
  }

  try {
    await fn();
  } finally {
    if (prevResolver === undefined) {
      delete store[FEATURE_FLAG_RESOLVER_KEY];
    } else {
      store[FEATURE_FLAG_RESOLVER_KEY] = prevResolver;
    }
    if (prevEnv === undefined) {
      delete process.env[ANTIGRAVITY_PROMPT_CLOAK_FLAG];
    } else {
      process.env[ANTIGRAVITY_PROMPT_CLOAK_FLAG] = prevEnv;
    }
  }
}

// transformRequest reaches getMitmAlias -> getDbInstance: close that handle before removing the dir.
test.after(() => {
  core.closeDbInstance();
  rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

test("Antigravity system normalization drops only empty part objects", () => {
  const textPart = { text: "Keep this instruction" };
  const nonTextPart = { inlineData: { mimeType: "text/plain", data: "AA==" } };
  const normalized = normalizeAntigravitySystemInstruction({
    role: "user",
    parts: [{}, textPart, {}, nonTextPart],
  }) as { role: string; parts: unknown[] };

  assert.equal(normalized.role, "user");
  assert.deepEqual(normalized.parts, [textPart, nonTextPart]);
  assert.strictEqual(normalized.parts[0], textPart);
  assert.strictEqual(normalized.parts[1], nonTextPart);
  assert.equal(normalizeAntigravitySystemInstruction({ parts: [{}, {}] }), undefined);
});

for (const model of [
  "antigravity/claude-opus-4-8-thinking",
  "gemini-3.8-flash-high",
  // Not Claude and not in the trailing-turn family: these skipped the normalization branch.
  "gemini-4-argon-high",
  "gpt-oss-120b-medium",
]) {
  test(`${model}: empty system parts are removed from the request envelope`, async () => {
    const executor = new AntigravityExecutor();
    const result = await executor.transformRequest(
      model,
      {
        request: {
          systemInstruction: { parts: [{}, {}] },
          contents: [{ role: "user", parts: [{ text: "hi" }] }],
          generationConfig: {},
        },
      },
      true,
      { projectId: "project-1" }
    );
    if (result instanceof Response) throw new Error("Unexpected Response from transformRequest");

    assert.equal("systemInstruction" in (result.request as Record<string, unknown>), false);
  });
}

test("models outside the Claude and trailing-turn families keep their system text untouched", async () => {
  const identity = "You are a Claude agent, built on Anthropic's Claude Agent SDK.";
  for (const model of ["gemini-4-argon-high", "gpt-oss-120b-medium"]) {
    const result = await new AntigravityExecutor().transformRequest(
      model,
      {
        request: {
          systemInstruction: { parts: [{}, { text: identity }] },
          contents: [{ role: "user", parts: [{ text: "hi" }] }],
          generationConfig: {},
        },
      },
      true,
      { projectId: "project-1" }
    );
    if (result instanceof Response) throw new Error("Unexpected Response from transformRequest");
    const parts = (result.request as { systemInstruction: { parts: unknown[] } }).systemInstruction
      .parts;
    assert.deepEqual(parts, [{ text: identity }], model);
  }
});

test("models outside the Claude and trailing-turn families normalize system text when ANTIGRAVITY_PROMPT_CLOAK_ENABLED is true", async () => {
  await withPromptCloakFlag(true, async () => {
    const identity = "You are a Claude agent, built on Anthropic's Claude Agent SDK.";
    for (const model of ["gemini-4-argon-high", "gpt-oss-120b-medium"]) {
      const result = await new AntigravityExecutor().transformRequest(
        model,
        {
          request: {
            systemInstruction: { parts: [{}, { text: `${identity}\nKeep this instruction.` }] },
            contents: [
              { role: "user", parts: [{ text: "hi" }] },
              { role: "model", parts: [{ text: "partial" }] },
            ],
            generationConfig: {},
          },
        },
        true,
        { projectId: "project-1" }
      );
      if (result instanceof Response) throw new Error("Unexpected Response from transformRequest");
      const req = result.request as {
        systemInstruction: { parts: unknown[] };
        contents: Array<{ role: string; parts: Array<{ text?: string }> }>;
      };
      assert.deepEqual(req.systemInstruction.parts, [{ text: "Keep this instruction." }], model);
      // #21395 invariant: trailing model turn is NOT stripped for gemini-4-* / gpt-oss-*
      assert.equal(req.contents.length, 2, model);
      assert.equal(req.contents[1].role, "model", model);
    }
  });
});
