import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// Regression tests for the context-aware combo compatibility filter.
// Context metadata is advisory: known-fitting targets are preferred, while
// unknown and catalog-too-small targets remain available for runtime fallback.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-combo-context-filter-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { saveModelsDevCapabilities, clearModelsDevCapabilities } =
  await import("../../src/lib/modelsDevSync.ts");
const { filterTargetsByRequestCompatibility, handleComboChat } =
  await import("../../open-sse/services/combo.ts");
const { pinNativeCodexTurn, getNativeCodexTurnPin, clearNativeCodexTurnPinsForTests } =
  await import("../../open-sse/services/combo/nativeCodexTurnPin.ts");
const { updatePricing } = await import("../../src/lib/db/settings.ts");
const { setModelContextOverride, removeModelContextOverride } =
  await import("../../src/lib/db/modelContextOverrides.ts");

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
  clearNativeCodexTurnPinsForTests();
});

function capabilityEntry(limitContext: number | null) {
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
    limit_input: limitContext,
    limit_output: 4096,
    interleaved_field: null,
  };
}

function capabilityEntryWithLimits(
  limitInput: number | null,
  limitContext: number | null,
  limitOutput = 4096
) {
  return {
    ...capabilityEntry(limitContext),
    limit_input: limitInput,
    limit_output: limitOutput,
  };
}

function target(modelStr: string) {
  return {
    kind: "model" as const,
    stepId: modelStr,
    executionKey: modelStr,
    modelStr,
    provider: modelStr.includes("/") ? modelStr.split("/")[0] : modelStr,
    providerId: null,
    connectionId: null,
    weight: 1,
    label: null,
  };
}

function largeContextBody() {
  return {
    messages: [{ role: "user", content: "x".repeat(80_000) }],
  };
}

// Build a body whose input estimates to roughly `tokens` tokens. estimateTokens
// is `ceil(charCount / 4)` over the JSON-serialized payload, so a run of
// `tokens * 4` characters lands the estimate near `tokens` (the wrapper is
// negligible at this scale).
function bigContextBody(tokens: number) {
  return {
    messages: [{ role: "user", content: "x".repeat(tokens * 4) }],
  };
}

const noopLog = { info() {}, warn() {}, error() {}, debug() {} };

test("known compatible context target is preferred while unknown targets remain fallback", () => {
  saveModelsDevCapabilities({
    "unit-known-context": {
      tiny: capabilityEntry(8_000),
      million: capabilityEntry(1_000_000),
    },
  });

  const out = filterTargetsByRequestCompatibility(
    [
      target("unit-unknown-context/mystery-a"),
      target("unit-known-context/tiny"),
      target("unit-known-context/million"),
      target("unit-unknown-context/mystery-b"),
    ],
    largeContextBody(),
    noopLog
  );

  assert.deepEqual(
    out.map((entry) => entry.modelStr),
    [
      "unit-known-context/million",
      "unit-unknown-context/mystery-a",
      "unit-known-context/tiny",
      "unit-unknown-context/mystery-b",
    ]
  );
});

test("unknown-context targets keep strategy order when no known limit was rejected", () => {
  saveModelsDevCapabilities({
    "unit-known-context": {
      million: capabilityEntry(1_000_000),
    },
  });

  const out = filterTargetsByRequestCompatibility(
    [target("unit-unknown-context/mystery-a"), target("unit-known-context/million")],
    { messages: [{ role: "user", content: "hello" }] },
    noopLog
  );

  assert.deepEqual(
    out.map((entry) => entry.modelStr),
    ["unit-unknown-context/mystery-a", "unit-known-context/million"]
  );
});

test("unknown-context targets do not become the only survivors when no known-compatible context target exists", () => {
  saveModelsDevCapabilities({
    "unit-known-context": {
      tiny: capabilityEntry(8_000),
    },
  });

  const out = filterTargetsByRequestCompatibility(
    [
      target("unit-unknown-context/mystery-a"),
      target("unit-known-context/tiny"),
      target("unit-unknown-context/mystery-b"),
    ],
    largeContextBody(),
    noopLog
  );

  assert.deepEqual(
    out.map((entry) => entry.modelStr),
    ["unit-unknown-context/mystery-a", "unit-known-context/tiny", "unit-unknown-context/mystery-b"]
  );
});

test("all known-too-small context targets still fall back to strategy order", () => {
  saveModelsDevCapabilities({
    "unit-known-context": {
      tiny: capabilityEntry(8_000),
      small: capabilityEntry(16_000),
    },
  });

  const out = filterTargetsByRequestCompatibility(
    [target("unit-known-context/tiny"), target("unit-known-context/small")],
    largeContextBody(),
    noopLog
  );

  assert.deepEqual(
    out.map((entry) => entry.modelStr),
    ["unit-known-context/tiny", "unit-known-context/small"]
  );
});

test("output-token limits remain a hard compatibility requirement", () => {
  saveModelsDevCapabilities({
    "unit-output-limit": {
      insufficient: capabilityEntryWithLimits(128_000, 128_000, 128),
      sufficient: capabilityEntryWithLimits(128_000, 128_000, 4_096),
    },
  });

  const out = filterTargetsByRequestCompatibility(
    [target("unit-output-limit/insufficient"), target("unit-output-limit/sufficient")],
    { messages: [{ role: "user", content: "hello" }], max_tokens: 512 },
    noopLog
  );

  assert.deepEqual(
    out.map((entry) => entry.modelStr),
    ["unit-output-limit/sufficient"]
  );
});

test("combo dispatches requests that only an approximate estimate marks oversized", async () => {
  saveModelsDevCapabilities({
    "unit-known-context": {
      tiny: capabilityEntry(8_000),
      small: capabilityEntry(16_000),
    },
  });
  let dispatches = 0;

  const response = await handleComboChat({
    body: largeContextBody(),
    combo: {
      name: "known-context-overflow",
      strategy: "priority",
      models: ["unit-known-context/tiny", "unit-known-context/small"],
    },
    handleSingleModel: async () => {
      dispatches += 1;
      return new Response(JSON.stringify({ choices: [{ message: { content: "ok" } }] }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    },
    log: noopLog,
  });

  assert.equal(response.status, 200);
  assert.equal(dispatches, 1);
});

test("round-robin dispatches requests that only an approximate estimate marks oversized", async () => {
  saveModelsDevCapabilities({
    "unit-known-context": {
      tiny: capabilityEntry(8_000),
      small: capabilityEntry(16_000),
    },
  });
  let dispatches = 0;

  const response = await handleComboChat({
    body: largeContextBody(),
    combo: {
      name: "known-context-overflow-round-robin",
      strategy: "round-robin",
      models: ["unit-known-context/tiny", "unit-known-context/small"],
    },
    handleSingleModel: async () => {
      dispatches += 1;
      return new Response(JSON.stringify({ choices: [{ message: { content: "ok" } }] }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    },
    log: noopLog,
  });

  assert.equal(response.status, 200);
  assert.equal(dispatches, 1);
});

test("native Responses context reaches an all-Codex target beyond its catalog hint (#8932)", async () => {
  saveModelsDevCapabilities({
    codex: {
      large: capabilityEntry(272_000),
    },
  });
  let dispatches = 0;

  const response = await handleComboChat({
    body: bigContextBody(275_000),
    combo: {
      name: "native-codex-overflow",
      strategy: "priority",
      models: ["codex/large"],
    },
    clientManagedResponsesContext: true,
    isModelAvailable: async () => true,
    handleSingleModel: async () => {
      dispatches += 1;
      return new Response("ok", { status: 200 });
    },
    log: noopLog,
  });

  assert.notEqual(response.status, 400);
  assert.equal(dispatches, 1);
});

for (const outcome of [
  "larger ranked target",
  "no fitting combo target",
  "attempt budget exhausted",
  "opaque continuation",
  "auto/cheap pinned with only a premium model that fits",
  "auto/cheap unpinned with only a premium model that fits",
] as const) {
  test(`context rejection: ${outcome}`, async () => {
    const provider = "unit-pinned-context";
    const pinned = `${provider}/pinned`;
    const larger = `${provider}/larger`;
    const largest = `${provider}/largest`;
    const cheap = outcome.startsWith("auto/cheap");
    const fit = outcome !== "no fitting combo target";
    if (cheap) {
      await updatePricing({
        [provider]: {
          pinned: { input: 1, output: 1 },
          small: { input: 2, output: 2 },
          larger: { input: 90, output: 90 },
          largest: { input: 100, output: 100 },
        },
      });
    }
    saveModelsDevCapabilities({
      [provider]: {
        pinned: capabilityEntry(131_072),
        small: capabilityEntry(131_200),
        larger: capabilityEntry(200_000),
        largest: capabilityEntry(300_000),
        outside: capabilityEntry(1_000_000),
      },
    });
    const body = {
      client_metadata: {
        "x-codex-turn-metadata": JSON.stringify({ thread_id: "ctx-thread", turn_id: "ctx-turn" }),
      },
      input: [{ type: "message", role: "user", content: "Hello" }],
      ...(outcome === "opaque continuation"
        ? { previous_response_id: "resp_provider_specific" }
        : {}),
    };
    const combo = {
      name: cheap ? "auto/cheap" : "native-context-fallback",
      strategy: cheap ? "auto" : "priority",
      autoConfig: { modePack: "cost-saver", explorationRate: 0 },
      models: [pinned, `${provider}/small`, ...(fit ? [larger, largest] : [])],
      config: {
        maxRetries: 0,
        hedging: false,
        ...(outcome === "attempt budget exhausted" ? { maxGlobalAttempts: 1 } : {}),
      },
    };
    if (!outcome.includes("unpinned")) {
      pinNativeCodexTurn({
        body,
        comboName: combo.name,
        target: target(pinned),
        connectionId: "pin",
      });
    }
    const attempted: string[] = [];
    const response = await handleComboChat({
      body,
      combo,
      clientManagedResponsesContext: true,
      isModelAvailable: async () => true,
      handleSingleModel: async (_body, model, dispatchedTarget) => {
        attempted.push(model);
        if (model === pinned) {
          return Response.json(
            {
              error: {
                message:
                  "The input token count exceeds the maximum number of tokens allowed (131072); input token count: 131215.",
              },
            },
            { status: 400 }
          );
        }
        return Response.json(
          { choices: [{ message: { content: "ok" } }] },
          {
            headers: {
              "x-omniroute-selected-connection-id": "fallback",
              "x-omniroute-fallback-attempts": String(dispatchedTarget?.fallbackAttempts),
            },
          }
        );
      },
      log: noopLog,
    });
    if (outcome === "larger ranked target") {
      assert.equal(response.status, 200);
      assert.deepEqual(attempted, [pinned, larger]);
      assert.equal(response.headers.get("x-omniroute-fallback-attempts"), "1");
      assert.equal(getNativeCodexTurnPin(body, combo.name)?.modelStr, larger);
      assert.equal(getNativeCodexTurnPin(body, combo.name)?.generation, 1);
    } else {
      assert.equal(response.status, 400);
      assert.equal((await response.json()).error.code, "context_length_exceeded");
      assert.deepEqual(attempted, [pinned]);
    }
  });
}

for (const modePack of ["cost-saver", "quality-first"]) {
  test(`450k input: context fit respects ${modePack} scores`, async () => {
    const provider = "unit-score-context";
    saveModelsDevCapabilities({
      [provider]: { small: capabilityEntry(131072), large: capabilityEntry(1000000) },
    });
    await updatePricing({
      [provider]: { small: { input: 1, output: 1 }, large: { input: 100, output: 100 } },
    });
    const calls: string[] = [];
    const response = await handleComboChat({
      body: bigContextBody(450000),
      combo: {
        name: "custom-" + modePack,
        strategy: "auto",
        models: [`${provider}/small`, `${provider}/large`],
        autoConfig: { modePack, explorationRate: 0 },
      },
      handleSingleModel: async (_, model) => {
        calls.push(model);
        return model.endsWith("/small")
          ? Response.json(
              {
                error: {
                  message: "maximum context length exceeded",
                  code: "context_length_exceeded",
                },
              },
              { status: 400 }
            )
          : Response.json({ choices: [{ message: { content: "ok" } }] });
      },
      log: noopLog,
    });
    if (modePack === "cost-saver") {
      assert.deepEqual(calls, [`${provider}/small`]);
      assert.equal((await response.json()).error.code, "context_length_exceeded");
    } else {
      assert.deepEqual(calls, [`${provider}/large`]);
      assert.equal(response.status, 200);
    }
  });
}

test("input-only maxInputTokens is not double-counted against the output reserve (#7039)", () => {
  // Faithful reproduction of #7039 (Codex gpt-5.5-xhigh):
  //   maxInputTokens = 272_000, contextWindow = 400_000, maxOutputTokens = 128_000
  // With max_tokens = 32_000 the OLD code required
  //   maxInputTokens >= estimatedInputTokens + 32_000
  // i.e. it allowed only ~240K of input against a real 272K input cap — the
  // output reserve was double-counted against an already input-only cap. Here
  // the input (~256K tokens) sits between the buggy allowance (240K) and the
  // real cap (272K): the fix keeps the target, the bug drops it.
  saveModelsDevCapabilities({
    "unit-7039": {
      "codex-like": capabilityEntryWithLimits(272_000, 400_000, 128_000),
      huge: capabilityEntryWithLimits(1_000_000, 1_000_000, 500_000),
    },
  });

  const out = filterTargetsByRequestCompatibility(
    [target("unit-7039/codex-like"), target("unit-7039/huge")],
    { ...bigContextBody(256_000), max_tokens: 32_000 },
    noopLog
  );

  assert.deepEqual(
    out.map((entry) => entry.modelStr),
    ["unit-7039/codex-like", "unit-7039/huge"]
  );
});

test("small input-only maxInputTokens keeps a target whose input fits even though output reserve would overflow the cap (#7039)", () => {
  // A second, lightweight reproduction: with maxInputTokens = 100 the input-only
  // cap comfortably holds the ~11-token input, but the old code compared it
  // against input + output (~411) and rejected the target. The fix keeps it.
  saveModelsDevCapabilities({
    "unit-7039-small": {
      "input-capped": capabilityEntryWithLimits(100, 1_000_000, 500),
      huge: capabilityEntryWithLimits(1_000_000, 1_000_000, 500_000),
    },
  });

  const out = filterTargetsByRequestCompatibility(
    [target("unit-7039-small/input-capped"), target("unit-7039-small/huge")],
    { messages: [{ role: "user", content: "hello" }], max_tokens: 400 },
    noopLog
  );

  assert.deepEqual(
    out.map((entry) => entry.modelStr),
    ["unit-7039-small/input-capped", "unit-7039-small/huge"]
  );
});

test("input-only maxInputTokens is demoted when the input itself exceeds the cap", () => {
  // #8944 made context metadata ADVISORY: a catalog-too-small target is no longer
  // removed (a stale catalog entry must never delete the only target that could
  // accept the request at runtime), it is ordered AFTER the known-fitting ones.
  // `too-small` has maxInputTokens = 1, which cannot hold the ~11-token input, so
  // it must lose the ordering to `huge` while remaining available as a fallback.
  saveModelsDevCapabilities({
    "unit-7039-too-small": {
      "too-small": capabilityEntryWithLimits(1, 1_000_000, 500),
      huge: capabilityEntryWithLimits(1_000_000, 1_000_000, 500_000),
    },
  });

  const out = filterTargetsByRequestCompatibility(
    [target("unit-7039-too-small/too-small"), target("unit-7039-too-small/huge")],
    { messages: [{ role: "user", content: "hello" }], max_tokens: 400 },
    noopLog
  );

  assert.deepEqual(
    out.map((entry) => entry.modelStr),
    ["unit-7039-too-small/huge", "unit-7039-too-small/too-small"]
  );
});

test("maxInputTokens defaulting to contextWindow is demoted when input + output exceeds the total window (#7039 follow-up)", () => {
  // Shared-window model where maxInputTokens equals the total window size. The
  // input alone fits the input cap but input + output overflows the window, so the
  // target must not be PREFERRED — since #8944 it is demoted rather than dropped.
  saveModelsDevCapabilities({
    "unit-7039-window": {
      "shared-window": capabilityEntryWithLimits(400_000, 400_000, 200_000),
      huge: capabilityEntryWithLimits(1_000_000, 1_000_000, 500_000),
    },
  });

  const out = filterTargetsByRequestCompatibility(
    [target("unit-7039-window/shared-window"), target("unit-7039-window/huge")],
    { messages: [{ role: "user", content: "x".repeat(350_000 * 4) }], max_tokens: 100_000 },
    noopLog
  );

  assert.deepEqual(
    out.map((entry) => entry.modelStr),
    ["unit-7039-window/huge", "unit-7039-window/shared-window"]
  );
});

// A persisted model_context_override (Feature 5004 — operator-set or
// auto-discovered) reflects a target's real usable window and must win over the
// static catalog limit for server-side routing. Otherwise a provider whose
// catalog `maxInputTokens` is a deliberately smaller client-facing hint (set
// below the true window so coding agents auto-compact, #6191) gets wrongly
// dropped for large-context requests, collapsing the fallback pool.
test("model_context_override lets a small-catalog target survive a large-context request", () => {
  saveModelsDevCapabilities({
    "unit-override": {
      big: capabilityEntry(1_000_000),
      capped: capabilityEntry(8_000),
    },
  });
  setModelContextOverride("unit-override", "capped", 1_000_000);
  try {
    const out = filterTargetsByRequestCompatibility(
      [target("unit-override/capped"), target("unit-override/big")],
      largeContextBody(),
      noopLog
    );
    assert.deepEqual(out.map((entry) => entry.modelStr).sort(), [
      "unit-override/big",
      "unit-override/capped",
    ]);
  } finally {
    removeModelContextOverride("unit-override", "capped");
  }
});

// #8944: "dropped" became "demoted" — the small-catalog target survives as a
// runtime fallback but must never outrank the one whose known limit fits.
test("without an override the small-catalog target is ordered last for the large request", () => {
  saveModelsDevCapabilities({
    "unit-override": {
      big: capabilityEntry(1_000_000),
      capped: capabilityEntry(8_000),
    },
  });
  // No override: capped (8K) is catalog-too-small, so it stays behind the
  // known-compatible target while remaining available as a runtime fallback.
  const out = filterTargetsByRequestCompatibility(
    [target("unit-override/capped"), target("unit-override/big")],
    largeContextBody(),
    noopLog
  );

  assert.deepEqual(
    out.map((entry) => entry.modelStr),
    ["unit-override/big", "unit-override/capped"]
  );
});

// #12273: real Claude Code requests always carry `tools`, and the auto/coding
// pool mixes coding-capable providers with providers whose catalog marks
// toolCalling=false. Those non-coding targets are HARD-rejected (tools), so the
// compat filter can collapse the whole pool to a single too-small-context
// coding model (e.g. mimo-v2.5-free at 200k) for a much larger request — the
// larger-context model was never assembled into the candidate pool. Routing to
// that sole survivor is a guaranteed context_length_exceeded, so the filter
// must fall back to the full pool instead of silently pinning the request.
test("#12273 single known-too-small survivor falls back to the full pool", () => {
  saveModelsDevCapabilities({
    "unit-collapse": {
      small: capabilityEntry(200_000),
    },
    "unit-noncoding": {
      nocoder: { ...capabilityEntry(1_000_000), tool_call: false },
    },
  });
  const body = {
    ...bigContextBody(300_000),
    tools: [{ type: "function" }], // Claude Code always sends tools
  };

  const out = filterTargetsByRequestCompatibility(
    [target("unit-collapse/small"), target("unit-noncoding/nocoder")],
    body,
    noopLog
  );

  // nocoder is hard-rejected (toolCalling=false); small (200k) is the only
  // compatible survivor but is known to be too small for a 300k request, so the
  // filter returns the full pool rather than dispatch to a guaranteed failure.
  assert.deepEqual(
    out.map((entry) => entry.modelStr),
    ["unit-collapse/small", "unit-noncoding/nocoder"]
  );
});

// Guard against regression: when the single survivor's window DOES fit the
// request, the filter still collapses (existing behavior preserved).
test("#12273 single compatible target that fits is still collapsed", () => {
  saveModelsDevCapabilities({
    "unit-collapse": {
      big: capabilityEntry(1_000_000),
    },
    "unit-noncoding": {
      nocoder: { ...capabilityEntry(1_000_000), tool_call: false },
    },
  });
  const body = {
    ...bigContextBody(300_000),
    tools: [{ type: "function" }],
  };

  const out = filterTargetsByRequestCompatibility(
    [target("unit-collapse/big"), target("unit-noncoding/nocoder")],
    body,
    noopLog
  );

  // big (1M) fits the 300k request, so the collapse is legitimate.
  assert.deepEqual(
    out.map((entry) => entry.modelStr),
    ["unit-collapse/big"]
  );
});

// #12278: unknown context is advisory, not "known too small". Collapsing to a
// single survivor whose context limit is unknown must NOT restore hard-rejected
// targets (output_tokens here; vision is covered by combo-vision-aware-routing).
test("#12273 unknown-context sole survivor does not restore hard-rejected targets", () => {
  saveModelsDevCapabilities({
    "unit-output": {
      tiny: capabilityEntryWithLimits(128_000, 128_000, 4096),
    },
  });
  const body = {
    messages: [{ role: "user", content: "hello" }],
    max_tokens: 32_000,
  };

  const out = filterTargetsByRequestCompatibility(
    [target("unit-unknown/mystery"), target("unit-output/tiny")],
    body,
    noopLog
  );

  assert.deepEqual(
    out.map((entry) => entry.modelStr),
    ["unit-unknown/mystery"]
  );
});

// Opt-in `outputLimitAdvisory`: a known output ceiling below `max_tokens` keeps a
// target in its strategy position instead of removing it. Clients such as Claude Code send max_tokens as a
// generous ceiling (128000), which otherwise strips every 64k-output model.
test("outputLimitAdvisory keeps output-limited targets in strategy order instead of removing them", () => {
  saveModelsDevCapabilities({
    "unit-output-limit": {
      insufficient: capabilityEntryWithLimits(128_000, 128_000, 128),
      sufficient: capabilityEntryWithLimits(128_000, 128_000, 4_096),
    },
  });

  const out = filterTargetsByRequestCompatibility(
    [target("unit-output-limit/insufficient"), target("unit-output-limit/sufficient")],
    { messages: [{ role: "user", content: "hello" }], max_tokens: 512 },
    noopLog,
    undefined,
    { outputLimitAdvisory: true }
  );

  assert.deepEqual(
    out.map((entry) => entry.modelStr),
    ["unit-output-limit/insufficient", "unit-output-limit/sufficient"]
  );
});

test("outputLimitAdvisory keeps strategy order when every target is output-limited", () => {
  saveModelsDevCapabilities({
    "unit-output-limit": {
      a: capabilityEntryWithLimits(128_000, 128_000, 128),
      b: capabilityEntryWithLimits(128_000, 128_000, 256),
    },
  });

  const out = filterTargetsByRequestCompatibility(
    [target("unit-output-limit/a"), target("unit-output-limit/b")],
    { messages: [{ role: "user", content: "hello" }], max_tokens: 512 },
    noopLog,
    undefined,
    { outputLimitAdvisory: true }
  );

  assert.deepEqual(
    out.map((entry) => entry.modelStr),
    ["unit-output-limit/a", "unit-output-limit/b"]
  );
});

test("outputLimitAdvisory does not soften tool-calling mismatches", () => {
  saveModelsDevCapabilities({
    "unit-output-limit": {
      notools: { ...capabilityEntryWithLimits(128_000, 128_000, 4_096), tool_call: false },
      tools: capabilityEntryWithLimits(128_000, 128_000, 128),
    },
  });

  const out = filterTargetsByRequestCompatibility(
    [target("unit-output-limit/notools"), target("unit-output-limit/tools")],
    {
      messages: [{ role: "user", content: "hello" }],
      max_tokens: 512,
      tools: [{ type: "function", function: { name: "lookup", parameters: {} } }],
    },
    noopLog,
    undefined,
    { outputLimitAdvisory: true }
  );

  assert.deepEqual(
    out.map((entry) => entry.modelStr),
    ["unit-output-limit/tools"]
  );
});

test("combo config outputLimitAdvisory keeps an output-limited target in its priority slot", async () => {
  saveModelsDevCapabilities({
    // Separate providers: a 503 from one provider must not skip the other.
    "unit-output-a": { insufficient: capabilityEntryWithLimits(128_000, 128_000, 128) },
    "unit-output-b": { sufficient: capabilityEntryWithLimits(128_000, 128_000, 4_096) },
  });
  const run = async (config?: Record<string, unknown>) => {
    const calls: string[] = [];
    const response = await handleComboChat({
      body: { messages: [{ role: "user", content: "hello" }], max_tokens: 512 },
      combo: {
        name: "output-limit-advisory",
        strategy: "priority",
        models: ["unit-output-a/insufficient", "unit-output-b/sufficient"],
        ...(config ? { config } : {}),
      },
      handleSingleModel: async (_body: Record<string, unknown>, modelStr: string) => {
        calls.push(modelStr);
        const ok = modelStr.endsWith("/insufficient");
        return new Response(
          JSON.stringify(ok ? { choices: [{ message: { content: "ok" } }] } : { error: "down" }),
          { status: ok ? 200 : 503, headers: { "Content-Type": "application/json" } }
        );
      },
      log: noopLog,
    });
    return { status: response.status, calls };
  };

  // The failing target may be retried, so assert on which targets are reached.
  const strict = await run();
  assert.notEqual(strict.status, 200);
  assert.ok(!strict.calls.includes("unit-output-a/insufficient"));

  const advisory = await run({ outputLimitAdvisory: true });
  assert.equal(advisory.status, 200);
  // Operator priority wins: the output-limited first step is tried first.
  assert.deepEqual(advisory.calls, ["unit-output-a/insufficient"]);
});

test("combo config schema accepts boolean outputLimitAdvisory and rejects other types", async () => {
  const { comboRuntimeConfigSchema } = await import("../../src/shared/validation/schemas/combo.ts");
  assert.equal(comboRuntimeConfigSchema.safeParse({ outputLimitAdvisory: true }).success, true);
  assert.equal(comboRuntimeConfigSchema.safeParse({ outputLimitAdvisory: "yes" }).success, false);
});

// #19257: an undersized candidate elsewhere in the pool must not reorder two
// already-fitting Auto targets just because one of them has an explicit override.
test("#19257: Auto keeps score order of fitting targets when an undersized target is present", () => {
  saveModelsDevCapabilities({
    "unit-19257-g": { flash: capabilityEntry(1_048_576) },
    "unit-19257-c": { luna: capabilityEntry(872_000) },
    "unit-19257-t": { small: capabilityEntry(8_192) },
    "unit-19257-m": { mistral: capabilityEntry(262_144) },
  });
  setModelContextOverride("unit-19257-c", "luna", 872_000);

  try {
    const G = target("unit-19257-g/flash");
    const C = target("unit-19257-c/luna");
    const T = target("unit-19257-t/small");
    const M = target("unit-19257-m/mistral");
    // The reporter's large request estimated 27,011 input tokens.
    const large = bigContextBody(27_000);
    const small = { messages: [{ role: "user", content: "17 times 23" }] };
    const infos: unknown[][] = [];
    const log = { ...noopLog, info: (...args: unknown[]) => infos.push(args) };
    const run = (targets: (typeof G)[], body: Record<string, unknown>) =>
      filterTargetsByRequestCompatibility(targets, body, log, undefined, {
        preserveStrategyOrder: true,
      }).map((entry) => entry.modelStr);

    assert.deepEqual(run([G, C], large), [G.modelStr, C.modelStr]);
    assert.deepEqual(run([G, C, T], large), [G.modelStr, C.modelStr, T.modelStr]);
    assert.deepEqual(run([G, T], large), [G.modelStr, T.modelStr]);
    assert.deepEqual(run([G, C, T], small), [G.modelStr, C.modelStr, T.modelStr]);
    assert.deepEqual(run([M, G, C, T], large), [M.modelStr, G.modelStr, C.modelStr, T.modelStr]);
    assert.deepEqual(infos, [], "no reorder happened, so nothing should be logged");

    // Auto still moves an undersized head behind the fitting targets, and logs why.
    assert.deepEqual(run([T, G, C], large), [G.modelStr, C.modelStr, T.modelStr]);
    assert.equal(infos.length, 1);
    assert.match(
      String(infos[0][1]),
      /context-fit tiering reordered targets to unit-19257-g\/flash, unit-19257-c\/luna, unit-19257-t\/small/
    );

    // Non-Auto strategies keep the override-first tiering, and say so in the log.
    infos.length = 0;
    const tiered = filterTargetsByRequestCompatibility([G, C, T], large, log);
    assert.deepEqual(
      tiered.map((entry) => entry.modelStr),
      [C.modelStr, G.modelStr, T.modelStr]
    );
    assert.equal(infos.length, 1);
    assert.match(
      String(infos[0][1]),
      /override-first context tiering reordered targets to unit-19257-c\/luna, unit-19257-g\/flash, unit-19257-t\/small/
    );
  } finally {
    removeModelContextOverride("unit-19257-c", "luna");
  }
});

// #23630: the output-headroom demotion applies only to a reasoning request on a
// target that supports reasoning, so the capped fixtures below declare reasoning.
function reasoningEntry(
  limitInput: number | null,
  limitContext: number | null,
  limitOutput: number | null
) {
  return {
    ...capabilityEntryWithLimits(limitInput, limitContext),
    limit_output: limitOutput,
    reasoning: true,
  };
}

/** The demotion is an opt-in combo option, so every case here turns it on. */
function orderWithHeadroomOption(
  ...[pool, body, log, label, options]: Parameters<typeof filterTargetsByRequestCompatibility>
) {
  return filterTargetsByRequestCompatibility(pool, body, log, label, {
    ...options,
    demoteZeroOutputHeadroom: true,
  });
}

function reasoningBody(content: string) {
  return { messages: [{ role: "user", content }], max_tokens: 1024, reasoning_effort: "high" };
}

test("zero-headroom demotion never moves a catalog-only target ahead of an override-verified one", () => {
  saveModelsDevCapabilities({
    "unit-zero-headroom": {
      manual: reasoningEntry(1_000_000, 1_000_000, 1024),
      catalog: capabilityEntryWithLimits(1_000_000, 1_000_000, 4096),
      small: capabilityEntryWithLimits(1_000_000, 8_000, 4096),
    },
  });
  setModelContextOverride("unit-zero-headroom", "manual", 1_000_000, "manual");

  try {
    const manual = target("unit-zero-headroom/manual");
    const catalog = target("unit-zero-headroom/catalog");
    const small = target("unit-zero-headroom/small");
    const ordered = orderWithHeadroomOption(
      [manual, catalog, small],
      reasoningBody("x".repeat(40_000)),
      noopLog
    );

    // #23630 review (point 4): the partition stays inside each context subtier, so the
    // override-verified target keeps its place ahead of the catalog-only one (#13870).
    assert.deepEqual(
      ordered.map((entry) => entry.modelStr),
      [manual.modelStr, catalog.modelStr, small.modelStr],
      "a catalog-only target with output headroom does not pass an override-verified target without it"
    );
  } finally {
    removeModelContextOverride("unit-zero-headroom", "manual");
  }
});

test("zero-headroom demotion applies when the capped target has unknown context", () => {
  saveModelsDevCapabilities({
    "unit-equal-headroom": {
      capped: reasoningEntry(null, null, 1024),
      available: capabilityEntryWithLimits(1_000_000, 1_000_000, 4096),
    },
  });
  const capped = target("unit-equal-headroom/capped");
  const available = target("unit-equal-headroom/available");

  const ordered = orderWithHeadroomOption([capped, available], reasoningBody("hello"), noopLog);

  assert.deepEqual(
    ordered.map((entry) => entry.modelStr),
    [available.modelStr, capped.modelStr]
  );
});

test("priority combo dispatches to a target with output headroom first", async () => {
  saveModelsDevCapabilities({
    "unit-request-headroom": {
      capped: reasoningEntry(1_000_000, 1_000_000, 1024),
      available: capabilityEntryWithLimits(1_000_000, 1_000_000, 4096),
    },
  });
  const calls: string[] = [];
  const response = await handleComboChat({
    body: reasoningBody("hello"),
    combo: {
      name: "zero-headroom-request",
      strategy: "priority",
      config: { demoteZeroOutputHeadroom: true },
      models: ["unit-request-headroom/capped", "unit-request-headroom/available"],
    },
    handleSingleModel: async (_body: Record<string, unknown>, modelStr: string) => {
      calls.push(modelStr);
      return new Response(JSON.stringify({ choices: [{ message: { content: "answer" } }] }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    },
    log: noopLog,
  });

  assert.equal(response.status, 200);
  assert.deepEqual(calls, ["unit-request-headroom/available"]);
});

test("a request without reasoning keeps the strategy order when a target has no output headroom", () => {
  saveModelsDevCapabilities({
    "unit-23630-plain": {
      capped: reasoningEntry(1_000_000, 1_000_000, 1024),
      roomy: reasoningEntry(1_000_000, 1_000_000, 4096),
    },
  });
  const pool = [target("unit-23630-plain/capped"), target("unit-23630-plain/roomy")];

  for (const body of [
    { messages: [{ role: "user", content: "hello" }], max_tokens: 1024 },
    { ...reasoningBody("hello"), reasoning_effort: "none" },
    { ...reasoningBody("hello"), reasoning_effort: "off" },
    {
      messages: [{ role: "user", content: "hello" }],
      max_tokens: 1024,
      thinking: { type: "disabled" },
    },
  ]) {
    assert.deepEqual(
      orderWithHeadroomOption(pool, body, noopLog).map((entry) => entry.modelStr),
      ["unit-23630-plain/capped", "unit-23630-plain/roomy"]
    );
  }
});

test("a target that does not support reasoning is not demoted for a reasoning request", () => {
  saveModelsDevCapabilities({
    "unit-23630-noreason": {
      capped: capabilityEntryWithLimits(1_000_000, 1_000_000, 1024),
      roomy: reasoningEntry(1_000_000, 1_000_000, 4096),
    },
  });
  const pool = [target("unit-23630-noreason/capped"), target("unit-23630-noreason/roomy")];

  assert.deepEqual(
    orderWithHeadroomOption(pool, reasoningBody("hello"), noopLog).map((entry) => entry.modelStr),
    ["unit-23630-noreason/capped", "unit-23630-noreason/roomy"]
  );
});

test("reasoning_effort, reasoning.effort and an enabled or adaptive thinking block all ask for reasoning", () => {
  saveModelsDevCapabilities({
    "unit-23630-asks": {
      capped: reasoningEntry(1_000_000, 1_000_000, 1024),
      roomy: reasoningEntry(1_000_000, 1_000_000, 4096),
    },
  });
  const pool = [target("unit-23630-asks/capped"), target("unit-23630-asks/roomy")];
  const base = { messages: [{ role: "user", content: "hello" }], max_tokens: 1024 };

  for (const body of [
    { ...base, reasoning_effort: "high" },
    { ...base, reasoning: { effort: "medium" } },
    { ...base, thinking: { type: "enabled", budget_tokens: 512 } },
    { ...base, thinking: { type: "adaptive" } },
  ]) {
    assert.deepEqual(
      orderWithHeadroomOption(pool, body, noopLog).map((entry) => entry.modelStr),
      ["unit-23630-asks/roomy", "unit-23630-asks/capped"]
    );
  }
});

// #23630 review (point 2): inside a subtier the order is kept up to the first target
// without output headroom. From there, targets with a known larger ceiling go first
// and every other target (no headroom, unknown ceiling) keeps its relative order.
const headroomOrderCases: Array<{ name: string; input: string[]; expected: string[] }> = [
  {
    name: "no target without headroom leaves the order as is",
    input: ["mid", "unknown", "big"],
    expected: ["mid", "unknown", "big"],
  },
  {
    name: "an unknown ceiling ahead of a larger one stays ahead",
    input: ["unknown", "big"],
    expected: ["unknown", "big"],
  },
  {
    name: "a target without headroom after an unknown one moves behind the larger one",
    input: ["unknown", "capped", "big"],
    expected: ["unknown", "big", "capped"],
  },
  {
    name: "a target without headroom in front lets only the larger one pass",
    input: ["capped", "unknown", "big"],
    expected: ["big", "capped", "unknown"],
  },
  {
    name: "a target without headroom ahead of an unknown ceiling stays ahead",
    input: ["capped", "unknown"],
    expected: ["capped", "unknown"],
  },
];

for (const { name, input, expected } of headroomOrderCases) {
  test(`output headroom order: ${name}`, () => {
    const provider = `unit-23630-order-${input.join("-")}`;
    saveModelsDevCapabilities({
      [provider]: {
        capped: reasoningEntry(1_000_000, 1_000_000, 1024),
        mid: reasoningEntry(1_000_000, 1_000_000, 2048),
        big: reasoningEntry(1_000_000, 1_000_000, 4096),
        unknown: reasoningEntry(1_000_000, 1_000_000, null),
      },
    });

    const ordered = orderWithHeadroomOption(
      input.map((model) => target(`${provider}/${model}`)),
      reasoningBody("hello"),
      noopLog
    );

    assert.deepEqual(
      ordered.map((entry) => entry.modelStr),
      expected.map((model) => `${provider}/${model}`)
    );
  });
}

test("context tiering that keeps the order still bounds the headroom demotion", () => {
  saveModelsDevCapabilities({
    "unit-23630-tier": {
      fitting: reasoningEntry(1_000_000, 1_000_000, 1024),
      unknownctx: reasoningEntry(null, null, 8192),
      small: reasoningEntry(8_000, 8_000, 4096),
    },
  });
  const pool = ["fitting", "unknownctx", "small"].map((model) =>
    target(`unit-23630-tier/${model}`)
  );

  const ordered = orderWithHeadroomOption(pool, reasoningBody("x".repeat(40_000)), noopLog);

  // #23630 review (point 3): the tier context tiering computed holds only the target
  // known to fit, so an unknown-context target never outranks it.
  assert.deepEqual(
    ordered.map((entry) => entry.modelStr),
    pool.map((entry) => entry.modelStr)
  );
});

test("an unknown-context target does not pass a fitting one when context tiering does not run", () => {
  saveModelsDevCapabilities({
    "unit-23630-untiered": {
      fitting: reasoningEntry(1_000_000, 1_000_000, 1024),
      unknownctx: reasoningEntry(null, null, 8192),
      roomy: reasoningEntry(1_000_000, 1_000_000, 4096),
    },
  });
  const order = (...models: string[]) =>
    orderWithHeadroomOption(
      models.map((model) => target(`unit-23630-untiered/${model}`)),
      reasoningBody("x".repeat(40_000)),
      noopLog
    ).map((entry) => entry.modelStr.split("/")[1]);

  // No small target in the pool, so nothing here is known to be too small.
  assert.deepEqual(order("fitting", "unknownctx"), ["fitting", "unknownctx"]);
  assert.deepEqual(order("fitting", "unknownctx", "roomy"), ["roomy", "fitting", "unknownctx"]);
});

test("a target that only yields on quota exhaustion is a barrier for the headroom demotion", () => {
  saveModelsDevCapabilities({
    "unit-23630-barrier": {
      capped: reasoningEntry(1_000_000, 1_000_000, 1024),
      other: reasoningEntry(1_000_000, 1_000_000, 1024),
      roomy: reasoningEntry(1_000_000, 1_000_000, 4096),
    },
  });
  const plain = (model: string) => target(`unit-23630-barrier/${model}`);
  const guarded = (model: string) => ({ ...plain(model), fallbackOnlyOnQuotaExhaustion: true });
  const order = (...pool: Array<ReturnType<typeof target>>) =>
    orderWithHeadroomOption(pool, reasoningBody("hello"), noopLog).map(
      (entry) => entry.modelStr.split("/")[1]
    );

  assert.deepEqual(order(guarded("capped"), plain("roomy")), ["capped", "roomy"]);
  assert.deepEqual(order(plain("other"), guarded("capped"), plain("roomy")), [
    "other",
    "capped",
    "roomy",
  ]);
  // A protected target keeps its own place too, even with a larger ceiling.
  assert.deepEqual(order(plain("capped"), guarded("roomy")), ["capped", "roomy"]);
  // Behind the barrier the demotion still applies.
  assert.deepEqual(order(guarded("capped"), plain("other"), plain("roomy")), [
    "capped",
    "roomy",
    "other",
  ]);
});

/** Run each body through one combo and return the model that served each request. */
async function servedModels(
  combo: Record<string, unknown>,
  bodies: Array<Record<string, unknown>>
): Promise<string[]> {
  const calls: string[] = [];
  for (const body of bodies) {
    const response = await handleComboChat({
      body,
      combo,
      handleSingleModel: async (_body: Record<string, unknown>, modelStr: string) => {
        calls.push(modelStr.split("/")[1]);
        return new Response(JSON.stringify({ choices: [{ message: { content: "answer" } }] }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
      log: noopLog,
    });
    assert.equal(response.status, 200);
  }
  return calls;
}

test("priority serves a healthy quota-protected target even when a later one has output headroom", async () => {
  saveModelsDevCapabilities({
    "unit-23630-guard": {
      capped: reasoningEntry(1_000_000, 1_000_000, 1024),
      roomy: reasoningEntry(1_000_000, 1_000_000, 4096),
    },
  });
  const body = {
    messages: [{ role: "user", content: "hello" }],
    max_tokens: 1024,
    thinking: { type: "adaptive" },
  };

  assert.deepEqual(
    await servedModels(
      {
        name: "headroom-23630-guard",
        strategy: "priority",
        config: { demoteZeroOutputHeadroom: true },
        models: [
          {
            kind: "model",
            model: "unit-23630-guard/capped",
            fallbackOnlyOnQuotaExhaustion: true,
          },
          { kind: "model", model: "unit-23630-guard/roomy" },
        ],
      },
      [body]
    ),
    ["capped"]
  );
});

test("round-robin keeps alternating when reasoning and plain requests are mixed", async () => {
  saveModelsDevCapabilities({
    "unit-23630-rr": {
      capped: reasoningEntry(1_000_000, 1_000_000, 1024),
      roomy: reasoningEntry(1_000_000, 1_000_000, 4096),
    },
  });
  const request = (index: number) => ({
    messages: [{ role: "user", content: `hello ${index}` }],
    max_tokens: 1024,
    ...(index % 2 === 1 ? { reasoning_effort: "high" } : {}),
  });

  assert.deepEqual(
    await servedModels(
      {
        name: "headroom-23630-rr",
        strategy: "round-robin",
        config: {
          stickyRoundRobinLimit: 1,
          disableSessionStickiness: true,
          demoteZeroOutputHeadroom: true,
        },
        models: ["unit-23630-rr/capped", "unit-23630-rr/roomy"],
      },
      [0, 1, 2, 3].map(request)
    ),
    ["capped", "roomy", "capped", "roomy"]
  );
});

test("zero output headroom is still demoted inside a single context subtier", () => {
  saveModelsDevCapabilities({
    "unit-23630-subtier": {
      capped: reasoningEntry(1_000_000, 1_000_000, 1024),
      roomy: reasoningEntry(1_000_000, 1_000_000, 4096),
      small: reasoningEntry(8_000, 8_000, 4096),
    },
  });
  const [capped, roomy, small] = ["capped", "roomy", "small"].map((model) =>
    target(`unit-23630-subtier/${model}`)
  );

  const ordered = orderWithHeadroomOption(
    [capped, roomy, small],
    reasoningBody("x".repeat(40_000)),
    noopLog
  );

  assert.deepEqual(
    ordered.map((entry) => entry.modelStr),
    [roomy.modelStr, capped.modelStr, small.modelStr]
  );
});

test("a ceiling below the requested output is filtered, and advisory mode keeps the saved order", () => {
  saveModelsDevCapabilities({
    "unit-23630-below": {
      low: reasoningEntry(1_000_000, 1_000_000, 512),
      capped: reasoningEntry(1_000_000, 1_000_000, 1024),
      roomy: reasoningEntry(1_000_000, 1_000_000, 4096),
    },
  });
  const pool = ["low", "capped", "roomy"].map((model) => target(`unit-23630-below/${model}`));

  assert.deepEqual(
    orderWithHeadroomOption(pool, reasoningBody("hello"), noopLog).map((entry) => entry.modelStr),
    ["unit-23630-below/roomy", "unit-23630-below/capped"]
  );
  assert.deepEqual(
    orderWithHeadroomOption(pool, reasoningBody("hello"), noopLog, undefined, {
      outputLimitAdvisory: true,
    }).map((entry) => entry.modelStr),
    pool.map((entry) => entry.modelStr)
  );
});

test("a weighted combo keeps a weight 0 target as a reserve even when it has output headroom", async () => {
  saveModelsDevCapabilities({
    "unit-23630-weighted": {
      capped: reasoningEntry(1_000_000, 1_000_000, 1024),
      roomy: reasoningEntry(1_000_000, 1_000_000, 4096),
    },
  });
  // Weights 1 and 0 make the weighted pick land on the capped target every time
  // (selectWeightedTarget), so no random source needs to be fixed.
  const run = async (name: string, body: Record<string, unknown>) => {
    const calls: string[] = [];
    const response = await handleComboChat({
      body,
      combo: {
        name,
        strategy: "weighted",
        config: { demoteZeroOutputHeadroom: true },
        models: [
          { model: "unit-23630-weighted/capped", weight: 1 },
          { model: "unit-23630-weighted/roomy", weight: 0 },
        ],
      },
      handleSingleModel: async (_body: Record<string, unknown>, modelStr: string) => {
        calls.push(modelStr);
        return new Response(JSON.stringify({ choices: [{ message: { content: "answer" } }] }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
      log: noopLog,
    });
    assert.equal(response.status, 200);
    return calls;
  };

  assert.deepEqual(
    await run("weighted-23630-plain", {
      messages: [{ role: "user", content: "hello" }],
      max_tokens: 1024,
    }),
    ["unit-23630-weighted/capped"]
  );
  assert.deepEqual(await run("weighted-23630-reasoning", reasoningBody("hello")), [
    "unit-23630-weighted/capped",
  ]);
});
