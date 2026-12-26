import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// The opt-in tier selector reads the client's reasoning_effort in the executor, but an
// OpenAI-format client reaches the executor through the OpenAI -> Antigravity translator,
// which folds the effort into generationConfig.thinkingConfig. The envelope must still carry
// the client value to the executor, and the executor must not forward it upstream.
const dataDir = mkdtempSync(join(tmpdir(), "antigravity-effort-tier-wire-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
const ENV = "ANTIGRAVITY_EFFORT_TIER_SELECTION";
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { AntigravityExecutor } = await import("../../open-sse/executors/antigravity.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { replaceSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");

test.after(() => {
  delete process.env[ENV];
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

function translate(reasoningEffort?: string) {
  return translateRequest(
    "openai",
    "antigravity",
    "gemini-4-carbon",
    {
      model: "gemini-4-carbon",
      messages: [{ role: "user", content: "hi" }],
      ...(reasoningEffort ? { reasoning_effort: reasoningEffort } : {}),
    },
    true,
    { accessToken: "synthetic-token", projectId: "synthetic-project" },
    "antigravity"
  ) as Record<string, unknown>;
}

async function wireModel(envelope: Record<string, unknown>) {
  const out = (await new AntigravityExecutor().transformRequest("gemini-4-carbon", envelope, true, {
    accessToken: "synthetic-token",
    projectId: "synthetic-project",
  })) as Record<string, unknown>;
  assert.equal("reasoning_effort" in out, false, "the effort never reaches the upstream body");
  return out.model;
}

test("flag on: an OpenAI client's reasoning_effort reaches the tier selector", async () => {
  process.env[ENV] = "true";
  const envelope = translate("high");
  assert.equal(envelope.reasoning_effort, "high");
  assert.equal(await wireModel(envelope), "gemini-4-carbon-high");
});

test("flag off: the same request keeps the default tier and the envelope keeps its shape", async () => {
  delete process.env[ENV];
  const envelope = translate("high");
  assert.equal("reasoning_effort" in envelope, false);
  assert.equal(await wireModel(envelope), "gemini-4-carbon-medium");
});

test("flag on, no client effort: the envelope carries no reasoning_effort key", () => {
  process.env[ENV] = "true";
  assert.equal("reasoning_effort" in translate(), false);
});

test("flag on: fresh account discovery selects gemini-helium tiers and keeps absent xhigh unchanged", async () => {
  process.env[ENV] = "true";
  const connection = await createProviderConnection({
    provider: "antigravity",
    authType: "oauth",
    name: "helium-account",
    accessToken: "synthetic-token",
    projectId: "synthetic-project",
    isActive: true,
    providerSpecificData: { projectId: "synthetic-project" },
  });
  await replaceSyncedAvailableModelsForConnection("antigravity", connection.id, [
    { id: "gemini-helium-low", name: "Gemini Helium (Low)", source: "imported" },
    { id: "gemini-helium-medium", name: "Gemini Helium (Medium)", source: "imported" },
    { id: "gemini-helium-high", name: "Gemini Helium (High)", source: "imported" },
  ]);

  const send = async (model: string, reasoningEffort: string) => {
    const envelope = translateRequest(
      "openai",
      "antigravity",
      model,
      {
        model,
        messages: [{ role: "user", content: "hi" }],
        reasoning_effort: reasoningEffort,
      },
      true,
      {
        accessToken: "synthetic-token",
        projectId: "synthetic-project",
        connectionId: connection.id,
      },
      "antigravity"
    ) as Record<string, unknown>;
    const out = (await new AntigravityExecutor().transformRequest(model, envelope, true, {
      accessToken: "synthetic-token",
      projectId: "synthetic-project",
      connectionId: connection.id,
    })) as Record<string, unknown>;
    assert.equal("reasoning_effort" in out, false, "the effort never reaches the upstream body");
    return out.model;
  };

  assert.equal(await send("gemini-helium-medium", "high"), "gemini-helium-high");
  assert.equal(await send("gemini-helium-medium", "low"), "gemini-helium-low");
  assert.equal(await send("gemini-helium-medium", "xhigh"), "gemini-helium-medium");
});

test("flag on: Responses reasoning.effort reaches the tier selector for discovered families", async () => {
  process.env[ENV] = "true";
  const connection = await createProviderConnection({
    provider: "antigravity",
    authType: "oauth",
    name: "helium-responses-account",
    accessToken: "synthetic-token",
    projectId: "synthetic-project",
    isActive: true,
    providerSpecificData: { projectId: "synthetic-project" },
  });
  await replaceSyncedAvailableModelsForConnection("antigravity", connection.id, [
    { id: "gemini-helium-low", name: "Gemini Helium (Low)", source: "imported" },
    { id: "gemini-helium-medium", name: "Gemini Helium (Medium)", source: "imported" },
    { id: "gemini-helium-high", name: "Gemini Helium (High)", source: "imported" },
  ]);

  const envelope = translateRequest(
    "openai-responses",
    "antigravity",
    "gemini-helium-medium",
    {
      model: "gemini-helium-medium",
      input: "hi",
      reasoning: { effort: "high" },
    },
    true,
    {
      accessToken: "synthetic-token",
      projectId: "synthetic-project",
      connectionId: connection.id,
    },
    "antigravity"
  ) as Record<string, unknown>;
  assert.equal(envelope.reasoning_effort, "high");
  const out = (await new AntigravityExecutor().transformRequest(
    "gemini-helium-medium",
    envelope,
    true,
    {
      accessToken: "synthetic-token",
      projectId: "synthetic-project",
      connectionId: connection.id,
    }
  )) as Record<string, unknown>;
  assert.equal("reasoning_effort" in out, false);
  assert.equal(out.model, "gemini-helium-high");
});
