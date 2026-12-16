/**
 * Compatible Claude document models must advertise PDF when the synced catalog
 * has no modality row. An explicit input declaration that omits PDF stays
 * restrictive. Active compression must leave PDF document blocks and
 * tool_result envelopes intact.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import type { ModelCapabilityResolutionSnapshot } from "../../src/lib/modelCapabilityResolutionSnapshot.ts";
import type { ModelCapabilityEntry } from "../../src/lib/modelsDevSync/transform.ts";
import {
  DEFAULT_COMPRESSION_CONFIG,
  DEFAULT_RTK_CONFIG,
} from "../../open-sse/services/compression/types.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-claude-pdf-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { getResolvedModelCapabilities } = await import("../../src/lib/modelCapabilities.ts");
const { enrichCatalogModelEntry } = await import("../../src/lib/modelMetadataRegistry.ts");
const { applyCompression } =
  await import("../../open-sse/services/compression/strategySelector.ts");
const { fallbackCatalogInputModalities } =
  await import("../../src/app/api/v1/models/catalogHelpers.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

const PDF_BYTES = "JVBERi0xLjQK";

function emptySnapshot(
  patch: Partial<ModelCapabilityResolutionSnapshot> = {}
): ModelCapabilityResolutionSnapshot {
  return {
    inputModalities: new Map(),
    synced: {},
    maxTokenOverrides: new Map(),
    maxInputTokenOverrides: new Map(),
    reasoningEffortsOverrides: new Map(),
    contextOverrides: new Map(),
    customVisionOverrides: new Map(),
    compatVisionOverrides: new Map(),
    syncedAvailableModelVision: new Map(),
    ...patch,
  };
}

function restrictiveModalities(
  provider: string,
  model: string,
  kinds: readonly string[]
): ModelCapabilityResolutionSnapshot {
  return emptySnapshot({
    inputModalities: new Map([[provider, new Map([[model, kinds]])]]),
  });
}

function syncedModalities(
  provider: string,
  model: string,
  kinds: readonly string[]
): ModelCapabilityResolutionSnapshot {
  const row: ModelCapabilityEntry = {
    tool_call: null,
    reasoning: null,
    attachment: null,
    structured_output: null,
    temperature: null,
    modalities_input: JSON.stringify(kinds),
    modalities_output: JSON.stringify(["text"]),
    knowledge_cutoff: null,
    release_date: null,
    last_updated: null,
    status: null,
    family: null,
    open_weights: null,
    limit_context: null,
    limit_input: null,
    limit_output: null,
    interleaved_field: null,
  };
  return emptySnapshot({ synced: { [provider]: { [model]: row } } });
}

function catalogEntry(
  provider: string,
  model: string,
  snapshot: ModelCapabilityResolutionSnapshot
) {
  const resolved = getResolvedModelCapabilities({ provider, model }, undefined, snapshot);
  const entry = enrichCatalogModelEntry(
    { id: `${provider}/${model}`, owned_by: provider, root: model } as Record<string, unknown>,
    { provider, model },
    { modelsDevPricing: {}, userPricing: {}, capabilityResolutionSnapshot: snapshot }
  );
  const capabilities =
    entry.capabilities && typeof entry.capabilities === "object"
      ? (entry.capabilities as Record<string, unknown>)
      : {};
  const inputModalities = Array.isArray(entry.input_modalities)
    ? entry.input_modalities.filter((kind): kind is string => typeof kind === "string")
    : [];
  return { resolved, capabilities, inputModalities, entry };
}

test.after(() => {
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("empty catalog advertises PDF for confirmed Claude document models", () => {
  const cases = [
    ["claude", "claude-sonnet-4-5"],
    ["anthropic", "claude-opus-4.6"],
    ["cc", "claude-haiku-4-5-20251001"],
    ["claude", "claude-sonnet-5"],
    ["claude", "claude-fable-5"],
    ["anthropic", "claude-mythos-preview"],
  ] as const;

  for (const [provider, model] of cases) {
    const { resolved, capabilities, inputModalities, entry } = catalogEntry(
      provider,
      model,
      emptySnapshot()
    );
    assert.equal(resolved.supportsPdf, true, `${provider}/${model} supportsPdf`);
    assert.equal(capabilities.file_input, true, `${provider}/${model} file_input`);
    assert.ok(inputModalities.includes("text"), `${provider}/${model} text`);
    assert.ok(inputModalities.includes("pdf"), `${provider}/${model} pdf`);
    if (resolved.supportsVision === true) {
      assert.ok(inputModalities.includes("image"), `${provider}/${model} image`);
    }
    assert.deepEqual(resolved.modalitiesInput, inputModalities, `${provider}/${model} resolved`);
    assert.deepEqual(entry.output_modalities, ["text"], `${provider}/${model} output`);
  }
});

test("combo members inherit canonical PDF modalities only when the synced list is empty", () => {
  assert.deepEqual(fallbackCatalogInputModalities([], ["text", "image", "pdf"], true), [
    "text",
    "image",
    "pdf",
  ]);
  assert.deepEqual(
    fallbackCatalogInputModalities(["text", "image"], ["text", "image", "pdf"], true),
    ["text", "image"]
  );
  assert.deepEqual(fallbackCatalogInputModalities([], ["text", "image"], true), ["text", "image"]);
  assert.equal(fallbackCatalogInputModalities([], [], undefined), undefined);
});

test("an explicit input declaration that omits PDF stays restrictive", () => {
  const snapshot = restrictiveModalities("claude", "claude-sonnet-4-5", ["text", "image"]);
  const { resolved, capabilities, inputModalities } = catalogEntry(
    "claude",
    "claude-sonnet-4-5",
    snapshot
  );
  assert.equal(resolved.supportsPdf, false);
  assert.equal(capabilities.file_input, false);
  assert.equal(inputModalities.includes("pdf"), false);
});

test("a synced modality list that omits PDF is not widened", () => {
  const snapshot = syncedModalities("claude", "claude-sonnet-4-5", ["text", "image"]);
  const { capabilities, inputModalities } = catalogEntry("claude", "claude-sonnet-4-5", snapshot);
  assert.equal(capabilities.file_input, false);
  assert.deepEqual(inputModalities, ["text", "image"]);
});

test("older Claude and incompatible transports do not gain a PDF advertisement", () => {
  const denied = [
    ["claude", "claude-3-haiku-20240307"],
    ["claude", "claude-3-5-sonnet-20241022"],
    ["claude", "claude-instant-1.2"],
    ["openai", "gpt-4o"],
    ["codex", "gpt-5.6-sol"],
    ["cheaperinference", "gpt-4o-mini"],
    ["openrouter", "anthropic/claude-sonnet-4-5"],
  ] as const;

  for (const [provider, model] of denied) {
    const { resolved, capabilities, inputModalities } = catalogEntry(
      provider,
      model,
      emptySnapshot()
    );
    assert.notEqual(capabilities.file_input, true, `${provider}/${model} file_input`);
    assert.equal(inputModalities.includes("pdf"), false, `${provider}/${model} pdf modality`);
    if (provider === "cheaperinference") {
      assert.equal(resolved.supportsPdf, false, `${provider}/${model} supportsPdf`);
    }
  }
});

test("stacked compression keeps Claude PDF document blocks and tool_result ids", () => {
  const document = {
    type: "document",
    source: { type: "base64", media_type: "application/pdf", data: PDF_BYTES },
  };
  const noisy = Array.from({ length: 12 }, () => "same noisy tool line").join("\n");
  const body = {
    messages: [
      { role: "user", content: [{ type: "text", text: "Read the attached PDF." }, document] },
      {
        role: "assistant",
        content: [{ type: "tool_use", id: "toolu_pdf", name: "lookup", input: { q: "page" } }],
      },
      {
        role: "user",
        content: [
          {
            type: "tool_result",
            tool_use_id: "toolu_pdf",
            content: [{ type: "text", text: noisy }, document],
          },
        ],
      },
    ],
  };

  const result = applyCompression(body, "stacked", {
    model: "claude-sonnet-4-5",
    sourceFormat: "claude",
    targetFormat: "claude",
    config: {
      ...DEFAULT_COMPRESSION_CONFIG,
      enabled: true,
      defaultMode: "stacked",
      autoTriggerTokens: 0,
      rtkConfig: {
        ...DEFAULT_RTK_CONFIG,
        enabled: true,
        intensity: "standard",
        applyToToolResults: true,
      },
    },
  });

  const serialized = JSON.stringify(result.body);
  assert.equal(result.stats?.engine, "stacked");
  assert.equal(serialized.includes(PDF_BYTES), true);
  assert.equal(serialized.includes("toolu_pdf"), true);
  assert.equal(serialized.includes('"type":"tool_result"'), true);
  assert.equal(serialized.includes('"type":"document"'), true);
});
