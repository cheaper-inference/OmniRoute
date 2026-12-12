/**
 * Behavioural wiring for the reasoning budget floor: the REAL combo dispatcher
 * (`handleComboChat`) must raise a `max_completion_tokens` budget, not only the
 * legacy `max_tokens` one.
 *
 * Two strategies reach the two buffer call sites:
 *   - round-robin → roundRobinCombo.ts (`handleRoundRobinCombo`, log tag COMBO-RR)
 *   - priority    → executeTargetAttempt.ts via comboAttemptLoop (log tag COMBO)
 *
 * The spy `handleSingleModel` records the per-attempt body the dispatcher would
 * send upstream, so a call site that passes a COPY to the buffer helper, or
 * hard-disables it, is caught here even though the helper's unit tests stay green.
 * The both-field case is additionally pushed through the real chatCore field
 * merge (`normalizeUpstreamRequestParams`) to prove the raised budget reaches
 * the upstream for either target kind.
 *
 * Run: node --import tsx/esm --test tests/unit/reasoning-token-buffer-wiring.test.ts
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-buffer-wiring-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { saveModelsDevCapabilities, clearModelsDevCapabilities } =
  await import("../../src/lib/modelsDevSync.ts");
const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const { normalizeUpstreamRequestParams } =
  await import("../../open-sse/handlers/chatCore/upstreamRequestParams.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

const ENV = "OMNIROUTE_REASONING_MIN_BUDGET";
const MODEL = "openai/buffer-wiring-reasoning";
const MODEL_B = "openai/buffer-wiring-reasoning-b";

function capabilityEntry(overrides: Record<string, unknown> = {}) {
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
    limit_context: 200000,
    limit_input: 200000,
    limit_output: 65536,
    interleaved_field: null,
    ...overrides,
  };
}

test.before(() => {
  saveModelsDevCapabilities({
    openai: {
      "buffer-wiring-reasoning": capabilityEntry({ reasoning: true }),
      "buffer-wiring-reasoning-b": capabilityEntry({ reasoning: true }),
    },
  });
});
test.after(() => {
  delete process.env[ENV];
  clearModelsDevCapabilities();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function createLog() {
  const entries: string[] = [];
  return {
    entries,
    info: (tag: string, msg: string) => entries.push(`${tag} ${msg}`),
    warn() {},
    error() {},
    debug() {},
  };
}

const okResponse = () =>
  new Response(JSON.stringify({ choices: [{ message: { content: "ok" } }] }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });

async function dispatch(strategy: "round-robin" | "priority", body: Record<string, unknown>) {
  const seen: Array<Record<string, unknown>> = [];
  const log = createLog();
  const result = await handleComboChat({
    body: { ...body, stream: false },
    combo: {
      name: `buffer-wiring-${strategy}`,
      strategy,
      config: { maxRetries: 0 },
      models: [MODEL, MODEL_B],
    },
    handleSingleModel: async (attemptBody: Record<string, unknown>) => {
      seen.push({
        max_tokens: attemptBody.max_tokens,
        max_completion_tokens: attemptBody.max_completion_tokens,
      });
      return okResponse();
    },
    isModelAvailable: async () => true,
    log,
    settings: {
      comboDefaults: { concurrencyPerModel: 1, queueTimeoutMs: 5, maxRetries: 0, retryDelayMs: 1 },
    },
    relayOptions: null,
    allCombos: null,
  });
  const adjusted = log.entries.filter((e) => /adjusted (max_tokens|max_completion_tokens)/.test(e));
  return { status: result.status, first: seen[0], adjusted };
}

for (const strategy of ["round-robin", "priority"] as const) {
  const tag = strategy === "round-robin" ? "COMBO-RR" : "COMBO";

  test(`${strategy}: a max_completion_tokens budget is raised on its own field (the bug)`, async () => {
    process.env[ENV] = "32768";
    const r = await dispatch(strategy, { max_completion_tokens: 4096 });
    assert.equal(r.status, 200);
    assert.deepEqual(r.first, { max_tokens: undefined, max_completion_tokens: 32768 });
    assert.equal(r.adjusted.length, 1);
    assert.ok(
      r.adjusted[0].startsWith(`${tag} `),
      `adjusted log must come from the ${tag} call site: ${r.adjusted[0]}`
    );
    assert.ok(
      r.adjusted[0].includes("adjusted max_completion_tokens 4096 -> 32768"),
      r.adjusted[0]
    );
  });

  test(`${strategy}: a max_tokens budget is raised on the legacy field and the other is not introduced`, async () => {
    process.env[ENV] = "32768";
    const r = await dispatch(strategy, { max_tokens: 4096 });
    assert.equal(r.status, 200);
    assert.deepEqual(r.first, { max_tokens: 32768, max_completion_tokens: undefined });
    assert.equal(r.adjusted.length, 1);
    assert.ok(r.adjusted[0].includes("adjusted max_tokens 4096 -> 32768"), r.adjusted[0]);
  });

  test(`${strategy}: both fields present → both are raised to the same value`, async () => {
    process.env[ENV] = "32768";
    const r = await dispatch(strategy, { max_tokens: 4096, max_completion_tokens: 4096 });
    assert.equal(r.status, 200);
    assert.deepEqual(r.first, { max_tokens: 32768, max_completion_tokens: 32768 });
    assert.equal(r.adjusted.length, 1);
    assert.ok(
      r.adjusted[0].includes("adjusted max_completion_tokens 4096 -> 32768"),
      r.adjusted[0]
    );
  });

  test(`${strategy}: the raised budget survives the upstream field merge for both target kinds`, async () => {
    process.env[ENV] = "32768";
    const r = await dispatch(strategy, { max_tokens: 4096, max_completion_tokens: 4096 });
    assert.equal(r.status, 200);
    // chatCore normalizes the per-attempt body right before it goes upstream:
    // legacy-field targets keep max_tokens and drop the newer field, the reverse
    // for targets that only accept the newer field. A provider without an entry
    // in PROVIDER_MAX_TOKENS keeps the value untouched, so the merge is the only
    // thing under test here.
    const merge = (body: Record<string, unknown>, modelSupportsMaxTokens: boolean) => {
      const translatedBody: Record<string, unknown> = { ...body };
      normalizeUpstreamRequestParams({
        translatedBody,
        modelSupportsMaxTokens,
        provider: "buffer-wiring-provider",
        model: "buffer-wiring-reasoning",
        targetFormat: FORMATS.OPENAI,
        providerSpecificData: null,
      });
      return translatedBody;
    };
    const legacyTarget = merge(r.first, true);
    assert.equal(legacyTarget.max_tokens, 32768, "legacy-field target receives the raised budget");
    assert.equal(legacyTarget.max_completion_tokens, undefined);
    const newFieldTarget = merge(r.first, false);
    assert.equal(
      newFieldTarget.max_completion_tokens,
      32768,
      "new-field target receives the raised budget"
    );
    assert.equal(newFieldTarget.max_tokens, undefined);
  });
  test(`${strategy}: env unset → the body reaches the upstream untouched (opt-in contract)`, async () => {
    delete process.env[ENV];
    const r = await dispatch(strategy, { max_completion_tokens: 4096 });
    assert.equal(r.status, 200);
    assert.deepEqual(r.first, { max_tokens: undefined, max_completion_tokens: 4096 });
    assert.equal(r.adjusted.length, 0);
  });

  test(`${strategy}: a probe-sized budget stays verbatim`, async () => {
    process.env[ENV] = "32768";
    const r = await dispatch(strategy, { max_completion_tokens: 100 });
    assert.equal(r.status, 200);
    assert.deepEqual(r.first, { max_tokens: undefined, max_completion_tokens: 100 });
    assert.equal(r.adjusted.length, 0);
  });
}
