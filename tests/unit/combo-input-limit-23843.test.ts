import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// #23843: a combo target whose known input limit is below the request estimate
// is skipped before dispatch (no upstream call), the decision trace records why,
// and an all-too-large combo returns a clear 400 instead of retrying upstream.
// An upstream 413 in an execute-mode nested combo also advances to the next unit.
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-input-limit-23843-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { saveModelsDevCapabilities, clearModelsDevCapabilities } =
  await import("../../src/lib/modelsDevSync.ts");
const { setModelCapabilityOverride, removeModelCapabilityOverride } =
  await import("../../src/lib/db/modelCapabilityOverrides.ts");
const { setModelContextOverride, removeModelContextOverride } =
  await import("../../src/lib/db/modelContextOverrides.ts");
const { estimateRequestInputTokens, resolveModelInputTokenLimit, resolveTargetInputTokenLimit } =
  await import("../../open-sse/services/combo/inputLimitGate.ts");
const { createInputLimitCandidateDispatchability } =
  await import("../../open-sse/services/combo/inputLimitCandidateAvailability.ts");
const { recordProviderCooldown, clearCooldownState } =
  await import("../../open-sse/services/providerCooldownTracker.ts");
const { resolveResilienceSettings } = await import("../../src/lib/resilience/settings.ts");
const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const { getComboTrace } = await import("../../open-sse/services/combo/decisionTrace.ts");
const { resolveComboTargets } = await import("../../open-sse/services/combo/comboStructure.ts");
const {
  acquire: acquireAccountSlot,
  buildAccountSemaphoreKey,
  resetAll: resetAccountSemaphore,
} = await import("../../open-sse/services/accountSemaphore.ts");
const comboSemaphore = await import("../../open-sse/services/rateLimitSemaphore.ts");

test.after(() => {
  core.resetDbInstance();
  if (ORIGINAL_DATA_DIR === undefined) {
    delete process.env.DATA_DIR;
  } else {
    process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  }
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test.beforeEach(() => {
  clearModelsDevCapabilities();
  removeModelCapabilityOverride("unit-23843-large/big", "max_input_tokens");
  removeModelCapabilityOverride("unit-23843-small/tiny", "max_input_tokens");
  removeModelCapabilityOverride("unit-23843-small/tiny2", "max_input_tokens");
  removeModelContextOverride("unit-23843-manual", "model");
  clearCooldownState();
  resetAccountSemaphore();
  comboSemaphore.resetAll();
});

function capabilityEntry(limitContext: number | null, limitInput: number) {
  return {
    tool_call: true,
    reasoning: false,
    attachment: false,
    structured_output: true,
    temperature: true,
    modalities_input: JSON.stringify(["text"]),
    modalities_output: JSON.stringify(["text"]),
    knowledge_cutoff: null,
    release_date: null,
    last_updated: null,
    status: null,
    family: null,
    open_weights: false,
    limit_context: limitContext,
    limit_input: limitInput,
    limit_output: 4096,
    interleaved_field: null,
  };
}

function seedCatalog() {
  saveModelsDevCapabilities({
    "unit-23843-small": {
      tiny: capabilityEntry(8_000, 8_000),
      tiny2: capabilityEntry(8_000, 8_000),
    },
    "unit-23843-large": {
      // #6191: catalog/client input hint is smaller than the real 128k window.
      big: capabilityEntry(128_000, 8_000),
    },
    "unit-23843-hintonly": {
      // #6191: a catalog input hint without a context window is not trusted.
      hint: capabilityEntry(null, 8_000),
    },
    "unit-23843-catalog": {
      // Catalog context windows stay advisory: these targets remain fallback attempts.
      tiny: capabilityEntry(8_000, 8_000),
      tiny2: capabilityEntry(8_000, 8_000),
    },
    "unit-23843-manual": {
      // A manual context window override keeps its #13870 place unless a max_input or tpm limit skips.
      model: capabilityEntry(null, 0),
    },
    "unit-23843-wide": {
      wide: capabilityEntry(1_000_000, 1_000_000),
    },
  });
  setModelCapabilityOverride("unit-23843-small/tiny", "max_input_tokens", 8_000);
  setModelCapabilityOverride("unit-23843-small/tiny2", "max_input_tokens", 8_000);
}

const log = { info: () => {}, warn: () => {}, error: () => {}, debug: () => {} };

// ~15k estimated input tokens: above the 8k targets, far below 128k.
function oversizedBody() {
  return { messages: [{ role: "user", content: "x".repeat(60_000) }] };
}

test("#23843 trusted limits: only operator max_input_tokens is used; catalog windows and hints are never trusted", () => {
  seedCatalog();
  assert.equal(estimateRequestInputTokens(oversizedBody()) > 8_000, true);
  assert.deepEqual(
    resolveModelInputTokenLimit({
      provider: "unit-23843-small",
      modelStr: "unit-23843-small/tiny",
    }),
    { limit: 8_000, source: "max_input_tokens_override" }
  );
  assert.equal(
    resolveModelInputTokenLimit({
      provider: "unit-23843-large",
      modelStr: "unit-23843-large/big",
    }),
    null,
    "catalog context window and maxInputTokens hint alone must not skip a target (#6191)"
  );
  assert.equal(
    resolveModelInputTokenLimit({
      provider: "unit-23843-catalog",
      modelStr: "unit-23843-catalog/tiny",
    }),
    null,
    "a catalog context window used only for ordering must not become a skip limit"
  );
  setModelCapabilityOverride("unit-23843-large/big", "max_input_tokens", 4_000);
  assert.deepEqual(
    resolveModelInputTokenLimit({
      provider: "unit-23843-large",
      modelStr: "unit-23843-large/big",
    }),
    { limit: 4_000, source: "max_input_tokens_override" }
  );
  assert.equal(
    resolveModelInputTokenLimit({
      provider: "unit-23843-unknown",
      modelStr: "unit-23843-unknown/none",
    }),
    null,
    "unknown metadata must stay fail-open"
  );
  assert.equal(
    resolveModelInputTokenLimit({
      provider: "unit-23843-hintonly",
      modelStr: "unit-23843-hintonly/hint",
    }),
    null,
    "a catalog-only maxInputTokens hint without a context window must stay fail-open (#6191)"
  );
});

test("#23843 catalog-only maxInputTokens without contextWindow never skips the target (#6191)", async () => {
  seedCatalog();
  const calls: string[] = [];
  const combo = {
    name: "combo-23843-hint-only",
    strategy: "priority",
    models: ["unit-23843-hintonly/hint"],
    config: { maxRetries: 0, retryDelayMs: 0 },
  };
  const result = await handleComboChat({
    body: oversizedBody(),
    combo,
    allCombos: [combo],
    settings: null,
    log,
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return Response.json({ choices: [{ message: { content: "served" } }] });
    },
  });
  assert.equal(result.status, 200);
  assert.deepEqual(calls, ["unit-23843-hintonly/hint"]);
});

test("#23843 input estimate counts top-level system and instructions", () => {
  const base = { messages: [{ role: "user", content: "hello" }] };
  const baseline = estimateRequestInputTokens(base);
  const withSystem = { ...base, system: "s".repeat(4_000) };
  const withInstructions = { ...base, instructions: "i".repeat(4_000) };
  assert.ok(estimateRequestInputTokens(withSystem) > baseline + 900);
  assert.ok(estimateRequestInputTokens(withInstructions) > baseline + 900);
});

test("#23843 all-skipped check matches input skips by execution key, not a shared model string", async () => {
  seedCatalog();
  const limitedConnection = await providersDb.createProviderConnection({
    provider: "unit-23843-large",
    authType: "apikey",
    name: "input-limit-same-model-limited-23843",
    apiKey: "sk-input-limit-same-model-limited-23843",
    rateLimitOverrides: { tpm: 5_000 },
  });
  const fittingConnection = await providersDb.createProviderConnection({
    provider: "unit-23843-large",
    authType: "apikey",
    name: "input-limit-same-model-fitting-23843",
    apiKey: "sk-input-limit-same-model-fitting-23843",
  });
  assert.ok(limitedConnection?.id);
  assert.ok(fittingConnection?.id);
  const calls: string[] = [];
  const combo = {
    name: "combo-23843-same-model-keys",
    strategy: "priority",
    models: [
      {
        kind: "model" as const,
        model: "unit-23843-large/big",
        providerId: "unit-23843-large",
        connectionId: limitedConnection.id,
      },
      {
        kind: "model" as const,
        model: "unit-23843-large/big",
        providerId: "unit-23843-large",
        connectionId: fittingConnection.id,
      },
    ],
    config: { maxRetries: 0, retryDelayMs: 0 },
  };
  const result = await handleComboChat({
    body: oversizedBody(),
    combo,
    allCombos: [combo],
    settings: null,
    log,
    isModelAvailable: async (_modelStr, target) =>
      target?.connectionId === fittingConnection.id
        ? { available: false, reason: "connection_cooldown", retryAfterMs: 5_000 }
        : true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return Response.json({ choices: [{ message: { content: "should not run" } }] });
    },
  });
  assert.equal(calls.length, 0);
  assert.notEqual(result.status, 400, "fitting connection was not skipped for input size");
  const text = await result.text();
  assert.doesNotMatch(text, /context_length_exceeded/);
});

test("#23843 priority combo skips a known-too-small target without an upstream call and records the trace reason", async () => {
  seedCatalog();
  const calls: string[] = [];
  const combo = {
    name: "combo-23843-priority-skip",
    strategy: "priority",
    models: ["unit-23843-small/tiny", "unit-23843-unknown/none"],
    config: { maxRetries: 0, retryDelayMs: 0 },
  };
  const result = await handleComboChat({
    body: oversizedBody(),
    combo,
    allCombos: [combo],
    settings: null,
    log,
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return Response.json({ choices: [{ message: { content: "ok" } }] });
    },
  });
  assert.equal(result.status, 200);
  assert.deepEqual(calls, ["unit-23843-unknown/none"]);
  const traceId = result.headers.get("X-OmniRoute-Combo-Trace");
  assert.ok(traceId);
  const trace = getComboTrace(traceId);
  const skip = trace?.decisions.find(
    (entry) =>
      entry.target === "unit-23843-small/tiny" && entry.decision === "skipped_before_dispatch"
  );
  assert.ok(skip, "the skipped target must have a pre-dispatch trace decision");
  assert.equal(skip?.reason, "input_token_limit_exceeded");
  assert.match(skip?.detail ?? "", /estimated \d+ input tokens > limit 8000/);
});

test("#23843 combo with only known-too-small targets returns a clear 400 and never calls upstream", async () => {
  seedCatalog();
  const calls: string[] = [];
  const combo = {
    name: "combo-23843-all-too-small",
    strategy: "priority",
    models: ["unit-23843-small/tiny", "unit-23843-small/tiny2"],
    config: { maxRetries: 0, retryDelayMs: 0 },
  };
  const result = await handleComboChat({
    body: oversizedBody(),
    combo,
    allCombos: [combo],
    settings: null,
    log,
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return Response.json({ choices: [{ message: { content: "should not run" } }] });
    },
  });
  assert.equal(calls.length, 0);
  assert.equal(result.status, 400);
  const payload = (await result.json()) as {
    error: { message: string; code?: string; type?: string };
  };
  assert.equal(payload.error.code, "context_length_exceeded");
  assert.equal(payload.error.type, "invalid_request_error");
  assert.match(payload.error.message, /exceeds the input limit of every target/i);
  assert.match(payload.error.message, /combo "combo-23843-all-too-small"/);
});

test("#23843 a target whose input hint is below the estimate is still tried when its context window fits (#6191)", async () => {
  seedCatalog();
  const calls: string[] = [];
  const combo = {
    name: "combo-23843-client-hint",
    strategy: "priority",
    models: ["unit-23843-large/big"],
    config: { maxRetries: 0, retryDelayMs: 0 },
  };
  const result = await handleComboChat({
    body: oversizedBody(),
    combo,
    allCombos: [combo],
    settings: null,
    log,
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return Response.json({ choices: [{ message: { content: "served" } }] });
    },
  });
  assert.equal(result.status, 200);
  assert.deepEqual(calls, ["unit-23843-large/big"]);
});

test("#23843 an operator max_input_tokens override skips the target before dispatch", async () => {
  seedCatalog();
  setModelCapabilityOverride("unit-23843-large/big", "max_input_tokens", 4_000);
  const calls: string[] = [];
  const combo = {
    name: "combo-23843-operator-override",
    strategy: "priority",
    models: ["unit-23843-large/big"],
    config: { maxRetries: 0, retryDelayMs: 0 },
  };
  const result = await handleComboChat({
    body: oversizedBody(),
    combo,
    allCombos: [combo],
    settings: null,
    log,
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return Response.json({ choices: [{ message: { content: "should not run" } }] });
    },
  });
  assert.equal(calls.length, 0);
  assert.equal(result.status, 400);
  const payload = (await result.json()) as { error: { message: string } };
  assert.match(payload.error.message, /highest known limit 4000/);
});

test("#23843 a connection tpm limit below the estimate skips the target before dispatch", async () => {
  seedCatalog();
  const limitedConnection = await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "input-limit-tpm-skip-23843",
    apiKey: "sk-input-limit-tpm-skip-23843",
    rateLimitOverrides: { tpm: 5_000 },
  });
  assert.ok(limitedConnection?.id);
  const calls: string[] = [];
  const combo = {
    name: "combo-23843-tpm-skip",
    strategy: "priority",
    models: [
      {
        kind: "model" as const,
        model: "openai/gpt-4o",
        providerId: "openai",
        connectionId: limitedConnection.id,
      },
    ],
    config: { maxRetries: 0, retryDelayMs: 0 },
  };
  const result = await handleComboChat({
    body: oversizedBody(),
    combo,
    allCombos: [combo],
    settings: null,
    log,
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return Response.json({ choices: [{ message: { content: "should not run" } }] });
    },
  });
  assert.equal(calls.length, 0);
  assert.equal(result.status, 400);
  const payload = (await result.json()) as { error: { code?: string; message: string } };
  assert.equal(payload.error.code, "context_length_exceeded");
  assert.match(payload.error.message, /highest known limit 5000/);
  assert.equal(
    result.headers.get("x-omniroute-combo-terminal-reason"),
    "input_token_limit_exceeded"
  );
  const traceId = result.headers.get("X-OmniRoute-Combo-Trace");
  assert.ok(traceId);
  const trace = getComboTrace(traceId);
  const skip = trace?.decisions.find(
    (entry) =>
      entry.target === "openai/gpt-4o" &&
      entry.decision === "skipped_before_dispatch" &&
      entry.reason === "input_token_limit_exceeded"
  );
  assert.match(skip?.detail ?? "", /connection_tpm/);
});

test("#23843 catalog limits keep the target last and it is still tried after the fitting target fails", async () => {
  seedCatalog();
  const calls: string[] = [];
  const combo = {
    name: "combo-23843-catalog-fallback",
    strategy: "priority",
    models: ["unit-23843-catalog/tiny", "unit-23843-wide/wide"],
    config: { maxRetries: 0, retryDelayMs: 0 },
  };
  const result = await handleComboChat({
    body: oversizedBody(),
    combo,
    allCombos: [combo],
    settings: null,
    log,
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      if (modelStr === "unit-23843-wide/wide") {
        return new Response(JSON.stringify({ error: { message: "upstream unavailable" } }), {
          status: 503,
          headers: { "Content-Type": "application/json" },
        });
      }
      return Response.json({ model: modelStr });
    },
  });
  assert.equal(result.status, 200);
  assert.deepEqual(calls, ["unit-23843-wide/wide", "unit-23843-catalog/tiny"]);
  assert.deepEqual(await result.json(), { model: "unit-23843-catalog/tiny" });
});

test("#23843 every target above its catalog context window still dispatches with compression off", async () => {
  seedCatalog();
  const calls: string[] = [];
  const combo = {
    name: "combo-23843-catalog-all-small",
    strategy: "priority",
    models: ["unit-23843-catalog/tiny", "unit-23843-catalog/tiny2"],
    config: { maxRetries: 0, retryDelayMs: 0, fallbackCompressionMode: "off" },
  };
  const result = await handleComboChat({
    body: oversizedBody(),
    combo,
    allCombos: [combo],
    settings: null,
    log,
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return Response.json({ model: modelStr });
    },
  });
  assert.equal(result.status, 200);
  assert.deepEqual(calls, ["unit-23843-catalog/tiny"]);
  assert.deepEqual(await result.json(), { model: "unit-23843-catalog/tiny" });
});

test("#23843 a manual context window override under 5x the estimate keeps its place and is tried", async () => {
  seedCatalog();
  setModelContextOverride("unit-23843-manual", "model", 250_000, "manual");
  const body = { messages: [{ role: "user", content: "m".repeat(270_000 * 4) }] };
  const estimate = estimateRequestInputTokens(body);
  assert.ok(estimate > 250_000 && estimate < 1_250_000, `estimate within 5x window: ${estimate}`);
  const calls: string[] = [];
  const combo = {
    name: "combo-23843-manual-override",
    strategy: "priority",
    models: ["unit-23843-manual/model", "unit-23843-wide/wide"],
    config: { maxRetries: 0, retryDelayMs: 0 },
  };
  const result = await handleComboChat({
    body,
    combo,
    allCombos: [combo],
    settings: null,
    log,
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      if (modelStr === "unit-23843-manual/model") {
        return new Response(JSON.stringify({ error: { message: "try fallback" } }), {
          status: 503,
          headers: { "Content-Type": "application/json" },
        });
      }
      return Response.json({ model: modelStr });
    },
  });
  assert.equal(result.status, 200);
  assert.deepEqual(calls, ["unit-23843-manual/model", "unit-23843-wide/wide"]);
});

test("#23843 non-chat endpoint capability bypasses the input-limit gate for embedding batches", async () => {
  seedCatalog();
  const input = Array.from({ length: 4 }, () => "x".repeat(15_000));
  const body = { input };
  const itemEstimate = estimateRequestInputTokens({ input: [input[0]] });
  assert.ok(itemEstimate <= 8_000, `each embedding input fits the model cap: ${itemEstimate}`);
  assert.ok(estimateRequestInputTokens(body) > 8_000, "the batch total exceeds the model cap");
  const calls: string[] = [];
  const combo = {
    name: "combo-23843-embeddings",
    strategy: "priority",
    models: ["unit-23843-small/tiny"],
    config: { maxRetries: 0, retryDelayMs: 0 },
  };
  const result = await handleComboChat({
    body,
    combo,
    allCombos: [combo],
    settings: null,
    log,
    isModelAvailable: async () => true,
    endpointCapability: "embeddings",
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return Response.json({ data: [{ embedding: [0.1, 0.2] }] });
    },
  });
  assert.equal(result.status, 200);
  assert.deepEqual(calls, ["unit-23843-small/tiny"]);
});

test("#23843 Claude clients receive compactable prompt-too-long wording when every target is skipped", async () => {
  seedCatalog();
  const calls: string[] = [];
  const combo = {
    name: "combo-23843-claude-all-skipped",
    strategy: "priority",
    models: ["unit-23843-small/tiny", "unit-23843-small/tiny2"],
    config: { maxRetries: 0, retryDelayMs: 0 },
  };
  const body = oversizedBody();
  const result = await handleComboChat({
    body,
    combo,
    allCombos: [combo],
    settings: null,
    log,
    sourceFormat: "claude",
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return Response.json({ choices: [{ message: { content: "should not run" } }] });
    },
  });
  assert.equal(calls.length, 0);
  assert.equal(result.status, 400);
  const payload = (await result.json()) as { error: { message: string } };
  assert.equal(
    payload.error.message,
    `prompt is too long: ${estimateRequestInputTokens(body)} tokens > 8000 maximum`
  );
});

test("#23843 round-robin Claude clients receive compactable prompt-too-long wording when every target is skipped", async () => {
  seedCatalog();
  const calls: string[] = [];
  const combo = {
    name: "combo-23843-rr-claude-all-skipped",
    strategy: "round-robin",
    models: ["unit-23843-small/tiny", "unit-23843-small/tiny2"],
    config: { maxRetries: 0, retryDelayMs: 0 },
  };
  const body = oversizedBody();
  const result = await handleComboChat({
    body,
    combo,
    allCombos: [combo],
    settings: null,
    log,
    sourceFormat: "claude",
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return Response.json({ choices: [{ message: { content: "should not run" } }] });
    },
  });
  assert.equal(calls.length, 0);
  assert.equal(result.status, 400);
  const payload = (await result.json()) as { error: { message: string } };
  assert.equal(
    payload.error.message,
    `prompt is too long: ${estimateRequestInputTokens(body)} tokens > 8000 maximum`
  );
});

test("#23843 execute-mode nested combo advances past a protected combo-ref whose child skipped every target", async () => {
  seedCatalog();
  const calls: string[] = [];
  const child = {
    name: "child-23843-input-skip",
    strategy: "priority",
    models: [
      { kind: "model" as const, model: "unit-23843-small/tiny", providerId: "unit-23843-small" },
    ],
    config: { maxRetries: 0, retryDelayMs: 0 },
  };
  const outer = {
    name: "outer-23843-input-skip",
    strategy: "priority",
    models: [
      {
        kind: "combo-ref" as const,
        comboName: child.name,
        fallbackOnlyOnQuotaExhaustion: true,
      },
      { kind: "model" as const, model: "unit-23843-unknown/none", providerId: null },
    ],
    config: { nestedComboMode: "execute", maxRetries: 0, retryDelayMs: 0 },
  };
  const result = await handleComboChat({
    body: oversizedBody(),
    combo: outer,
    allCombos: [outer, child],
    settings: null,
    log,
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return Response.json({ model: modelStr });
    },
  });
  assert.equal(result.status, 200);
  assert.deepEqual(calls, ["unit-23843-unknown/none"]);
  assert.deepEqual(await result.json(), { model: "unit-23843-unknown/none" });
});

test("#23843 execute-mode nested combo advances past a protected target's upstream 413", async () => {
  const calls: string[] = [];
  const child = {
    name: "child-23843-413",
    strategy: "priority",
    models: [{ kind: "model" as const, model: "openai/child-23843-413", providerId: "openai" }],
    config: { maxRetries: 0, retryDelayMs: 0 },
  };
  const outer = {
    name: "outer-23843-413",
    strategy: "priority",
    models: [
      {
        kind: "combo-ref" as const,
        comboName: child.name,
        fallbackOnlyOnQuotaExhaustion: true,
      },
      { kind: "model" as const, model: "anthropic/backup-23843-413", providerId: "anthropic" },
    ],
    config: { nestedComboMode: "execute", maxRetries: 0, retryDelayMs: 0 },
  };
  const result = await handleComboChat({
    body: { messages: [{ role: "user", content: "test" }] },
    combo: outer,
    allCombos: [outer, child],
    settings: null,
    log,
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      if (modelStr === "openai/child-23843-413") {
        return Response.json({ error: { message: "Request entity too large" } }, { status: 413 });
      }
      return Response.json({ model: modelStr });
    },
  });
  assert.deepEqual(calls, ["openai/child-23843-413", "anthropic/backup-23843-413"]);
  assert.equal(result.status, 200);
  assert.deepEqual(await result.json(), { model: "anthropic/backup-23843-413" });
});

test("#23843 execute-mode nested combo skips a known-too-small model unit before dispatch", async () => {
  seedCatalog();
  const calls: string[] = [];
  const child = {
    name: "child-23843-execute-skip",
    strategy: "priority",
    models: [{ kind: "model" as const, model: "unit-23843-unknown/none", providerId: null }],
    config: { maxRetries: 0, retryDelayMs: 0 },
  };
  const outer = {
    name: "outer-23843-execute-skip",
    strategy: "priority",
    models: [
      {
        kind: "model" as const,
        model: "unit-23843-small/tiny",
        providerId: "unit-23843-small",
      },
      { kind: "combo-ref" as const, comboName: child.name },
    ],
    config: { nestedComboMode: "execute", maxRetries: 0, retryDelayMs: 0 },
  };
  const result = await handleComboChat({
    body: oversizedBody(),
    combo: outer,
    allCombos: [outer, child],
    settings: null,
    log,
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return Response.json({ choices: [{ message: { content: "served" } }] });
    },
  });
  assert.equal(result.status, 200);
  assert.deepEqual(calls, ["unit-23843-unknown/none"]);
});

test("#23843 round-robin skips a known-too-small target without an upstream call", async () => {
  seedCatalog();
  const calls: string[] = [];
  const combo = {
    name: "combo-23843-round-robin-skip",
    strategy: "round-robin",
    models: ["unit-23843-small/tiny", "unit-23843-unknown/none"],
    config: { maxRetries: 0, retryDelayMs: 0, stickyRoundRobinLimit: 1 },
  };
  const result = await handleComboChat({
    body: oversizedBody(),
    combo,
    allCombos: [combo],
    settings: null,
    log,
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return Response.json({ choices: [{ message: { content: "served" } }] });
    },
  });
  assert.equal(result.status, 200);
  assert.deepEqual(calls, ["unit-23843-unknown/none"]);
});

test("#23843 compression deferral still attempts an oversized target after the fitting target fails", async () => {
  seedCatalog();
  const calls: string[] = [];
  const combo = {
    name: "combo-23843-defer-after-failure",
    strategy: "priority",
    models: ["unit-23843-large/big", "unit-23843-small/tiny"],
    config: { maxRetries: 0, retryDelayMs: 0 },
  };
  const result = await handleComboChat({
    body: oversizedBody(),
    combo,
    allCombos: [combo],
    settings: null,
    log,
    deferContextOverflowWhenCompressible: true,
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      if (modelStr === "unit-23843-large/big") {
        return Response.json({ error: { message: "temporary failure" } }, { status: 500 });
      }
      return Response.json({ choices: [{ message: { content: "compressed" } }] });
    },
  });
  assert.equal(result.status, 200);
  assert.deepEqual(calls, ["unit-23843-large/big", "unit-23843-small/tiny"]);
});

test("#23843 compression deferral still attempts an oversized target after the fitting target is skipped", async () => {
  seedCatalog();
  const calls: string[] = [];
  const combo = {
    name: "combo-23843-defer-after-skip",
    strategy: "priority",
    models: ["unit-23843-large/big", "unit-23843-small/tiny"],
    config: { maxRetries: 0, retryDelayMs: 0 },
  };
  const result = await handleComboChat({
    body: oversizedBody(),
    combo,
    allCombos: [combo],
    settings: null,
    log,
    deferContextOverflowWhenCompressible: true,
    isModelAvailable: async (modelStr) =>
      modelStr === "unit-23843-large/big"
        ? { available: false, reason: "connection_cooldown", retryAfterMs: 5000 }
        : true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return Response.json({ choices: [{ message: { content: "compressed" } }] });
    },
  });
  assert.equal(result.status, 200);
  assert.deepEqual(calls, ["unit-23843-small/tiny"]);
});

test("#23843 a cooldown candidate does not count as a fitting alternative during compression deferral", async () => {
  seedCatalog();
  const calls: string[] = [];
  const combo = {
    name: "combo-23843-defer-cool-candidate",
    strategy: "round-robin",
    models: ["unit-23843-small/tiny", "unit-23843-large/big"],
    config: { maxRetries: 0, retryDelayMs: 0, stickyRoundRobinLimit: 1 },
  };
  const result = await handleComboChat({
    body: oversizedBody(),
    combo,
    allCombos: [combo],
    settings: null,
    log,
    deferContextOverflowWhenCompressible: true,
    isModelAvailable: async (modelStr) =>
      modelStr === "unit-23843-large/big"
        ? { available: false, reason: "connection_cooldown", retryAfterMs: 5000 }
        : true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return Response.json({ choices: [{ message: { content: "compressed" } }] });
    },
  });
  assert.equal(result.status, 200);
  assert.deepEqual(calls, ["unit-23843-small/tiny"]);
});

test("#23843 a candidate with a smaller connection tpm does not count as a fitting alternative", async () => {
  seedCatalog();
  const connection = await providersDb.createProviderConnection({
    provider: "unit-23843-large",
    authType: "apikey",
    name: "input-limit-tpm-candidate-23843",
    apiKey: "sk-input-limit-candidate-23843",
    rateLimitOverrides: { tpm: 5000 },
  });
  assert.ok(connection?.id);
  const calls: string[] = [];
  const combo = {
    name: "combo-23843-defer-tpm-candidate",
    strategy: "round-robin",
    models: [
      {
        kind: "model",
        model: "tiny",
        provider: "unit-23843-small",
        providerId: "unit-23843-small",
      },
      {
        kind: "model",
        model: "big",
        provider: "unit-23843-large",
        providerId: "unit-23843-large",
        connectionId: connection.id,
      },
    ],
    config: { maxRetries: 0, retryDelayMs: 0, stickyRoundRobinLimit: 1 },
  };
  const result = await handleComboChat({
    body: oversizedBody(),
    combo,
    allCombos: [combo],
    settings: null,
    log,
    deferContextOverflowWhenCompressible: true,
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return Response.json({ choices: [{ message: { content: "compressed" } }] });
    },
  });
  assert.equal(result.status, 200);
  assert.deepEqual(calls, ["unit-23843-small/tiny"]);
});

test("#23843 shared availability predicate rejects cooldown targets and unresolved combo-refs", async () => {
  seedCatalog();
  const settings = resolveResilienceSettings({
    resilienceSettings: { providerCooldown: { enabled: true } },
  });
  recordProviderCooldown("unit-23843-large", "conn-23843-cooldown", settings);
  const isCandidateDispatchable = createInputLimitCandidateDispatchability({
    resilienceSettings: settings,
    isModelAvailable: async () => true,
  });
  assert.equal(
    await isCandidateDispatchable({
      kind: "model",
      modelStr: "unit-23843-large/big",
      executionKey: "large-cooldown",
      provider: "unit-23843-large",
      providerId: "unit-23843-large",
      connectionId: "conn-23843-cooldown",
    }),
    false
  );
  assert.equal(
    await isCandidateDispatchable({
      kind: "combo-ref",
      executionKey: "child-combo",
      provider: "unit-23843-large",
      providerId: "unit-23843-large",
    }),
    false
  );
});

test("#23843 execute-mode deferral does not count an unresolved combo-ref as a fitting alternative", async () => {
  seedCatalog();
  const calls: string[] = [];
  const child = {
    name: "child-23843-defer-combo-ref",
    strategy: "priority",
    models: ["unit-23843-small/tiny2"],
    config: { maxRetries: 0, retryDelayMs: 0 },
  };
  const outer = {
    name: "outer-23843-defer-combo-ref",
    strategy: "priority",
    models: [
      {
        kind: "model" as const,
        model: "unit-23843-small/tiny",
        providerId: "unit-23843-small",
      },
      { kind: "combo-ref" as const, comboName: child.name },
    ],
    config: { nestedComboMode: "execute", maxRetries: 0, retryDelayMs: 0 },
  };
  const result = await handleComboChat({
    body: oversizedBody(),
    combo: outer,
    allCombos: [outer, child],
    settings: null,
    log,
    deferContextOverflowWhenCompressible: true,
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return Response.json({ choices: [{ message: { content: "compressed" } }] });
    },
  });
  assert.equal(result.status, 200);
  assert.deepEqual(calls, ["unit-23843-small/tiny"]);
});

test("#23843 execute-mode deferral rejects a cooling candidate before skipping a compressible unit", async () => {
  seedCatalog();
  const connection = await providersDb.createProviderConnection({
    provider: "unit-23843-large",
    authType: "apikey",
    name: "input-limit-runtime-cooldown-23843",
    apiKey: "sk-input-limit-runtime-cooldown-23843",
  });
  assert.ok(connection?.id);
  const connectionSettings = {
    resilienceSettings: { providerCooldown: { enabled: true } },
  };
  const settings = resolveResilienceSettings(connectionSettings);
  recordProviderCooldown("unit-23843-large", connection.id, settings);
  const calls: string[] = [];
  const child = {
    name: "child-23843-defer-runtime-cooldown",
    strategy: "priority",
    models: ["unit-23843-unknown/none"],
    config: { maxRetries: 0, retryDelayMs: 0 },
  };
  const outer = {
    name: "outer-23843-defer-runtime-cooldown",
    strategy: "priority",
    models: [
      {
        kind: "model" as const,
        model: "unit-23843-small/tiny",
        providerId: "unit-23843-small",
      },
      {
        kind: "model" as const,
        model: "big",
        provider: "unit-23843-large",
        providerId: "unit-23843-large",
        connectionId: connection.id,
      },
      { kind: "combo-ref" as const, comboName: child.name },
    ],
    config: { nestedComboMode: "execute", maxRetries: 0, retryDelayMs: 0 },
  };
  const result = await handleComboChat({
    body: oversizedBody(),
    combo: outer,
    allCombos: [outer, child],
    settings: connectionSettings,
    log,
    deferContextOverflowWhenCompressible: true,
    isModelAvailable: async () => true,
    handleSingleModel: async (_body, modelStr) => {
      calls.push(modelStr);
      return Response.json({ choices: [{ message: { content: "compressed" } }] });
    },
  });
  assert.equal(result.status, 200);
  assert.deepEqual(calls, ["unit-23843-small/tiny"]);
});

test("#23843 main-loop deferral does not count a concurrency-blocked candidate as fitting", async () => {
  seedCatalog();
  const connection = await providersDb.createProviderConnection({
    provider: "unit-23843-large",
    authType: "apikey",
    name: "input-limit-main-loop-cap-23843",
    apiKey: "sk-input-limit-main-loop-cap-23843",
    maxConcurrent: 1,
  });
  assert.ok(connection?.id);
  const release = await acquireAccountSlot(
    buildAccountSemaphoreKey({ provider: "unit-23843-large", accountKey: connection.id }),
    { maxConcurrency: 1 }
  );
  try {
    const calls: string[] = [];
    const combo = {
      name: "combo-23843-main-loop-cap",
      strategy: "priority",
      models: [
        {
          kind: "model" as const,
          model: "unit-23843-small/tiny",
          providerId: "unit-23843-small",
        },
        {
          kind: "model" as const,
          model: "big",
          provider: "unit-23843-large",
          providerId: "unit-23843-large",
          connectionId: connection.id,
        },
      ],
      config: { maxRetries: 0, retryDelayMs: 0 },
    };
    const result = await handleComboChat({
      body: oversizedBody(),
      combo,
      allCombos: [combo],
      settings: null,
      log,
      deferContextOverflowWhenCompressible: true,
      isModelAvailable: async () => true,
      handleSingleModel: async (_body, modelStr) => {
        calls.push(modelStr);
        return Response.json({ choices: [{ message: { content: "compressed" } }] });
      },
    });
    assert.equal(result.status, 200);
    assert.deepEqual(calls, ["unit-23843-small/tiny"]);
  } finally {
    release();
  }
});

test("#23843 round-robin deferral does not count a semaphore-blocked candidate as fitting", async () => {
  seedCatalog();
  const connection = await providersDb.createProviderConnection({
    provider: "unit-23843-large",
    authType: "apikey",
    name: "input-limit-round-robin-cap-23843",
    apiKey: "sk-input-limit-round-robin-cap-23843",
    maxConcurrent: 1,
  });
  assert.ok(connection?.id);
  const combo = {
    name: "combo-23843-round-robin-cap",
    strategy: "round-robin",
    models: [
      {
        kind: "model" as const,
        model: "unit-23843-small/tiny",
        providerId: "unit-23843-small",
      },
      {
        kind: "model" as const,
        model: "big",
        provider: "unit-23843-large",
        providerId: "unit-23843-large",
        connectionId: connection.id,
      },
    ],
    config: {
      maxRetries: 0,
      retryDelayMs: 0,
      stickyRoundRobinLimit: 1,
      concurrencyPerModel: 1,
      queueTimeoutMs: 5,
    },
  };
  const resolved = resolveComboTargets(combo, [combo]);
  const bigTarget = resolved.find((target) => target.modelStr.includes("big"));
  assert.ok(bigTarget);
  const release = await comboSemaphore.acquire(`combo:${combo.name}:${bigTarget.executionKey}`, {
    maxConcurrency: 1,
  });
  try {
    const calls: string[] = [];
    const result = await handleComboChat({
      body: oversizedBody(),
      combo,
      allCombos: [combo],
      settings: null,
      log,
      deferContextOverflowWhenCompressible: true,
      isModelAvailable: async () => true,
      handleSingleModel: async (_body, modelStr) => {
        calls.push(modelStr);
        return Response.json({ choices: [{ message: { content: "compressed" } }] });
      },
    });
    assert.equal(result.status, 200);
    assert.deepEqual(calls, ["unit-23843-small/tiny"]);
  } finally {
    release();
  }
});

test("#23843 a connection tpm override acts as a per-connection input ceiling", async () => {
  seedCatalog();
  const connection = await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "input-limit-tpm-23843",
    apiKey: "sk-input-limit-23843",
    rateLimitOverrides: { tpm: 5000 },
  });
  assert.ok(connection?.id);
  assert.deepEqual(
    await resolveTargetInputTokenLimit({
      provider: "openai",
      providerId: "openai",
      modelStr: "openai/gpt-4o",
      connectionId: connection.id,
    }),
    { limit: 5000, source: "connection_tpm" }
  );
});
