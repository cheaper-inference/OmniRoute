import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { codexProvider } from "../../open-sse/config/providers/registry/codex/index.ts";
import { openaiProvider } from "../../open-sse/config/providers/registry/openai/index.ts";
import {
  stripGpt5ReasoningWhenTools,
  stripGpt5SamplingWhenReasoning,
} from "../../open-sse/services/gpt5SamplingGuard.ts";
import { getExampleTemplates } from "../../src/app/(dashboard)/dashboard/translator/exampleTemplates.tsx";

/**
 * #23852: a default or an example must not hand out a model OpenAI is about to shut down
 * (https://developers.openai.com/api/docs/deprecations). A saved choice and the provider catalogs
 * are out of scope: these are only the ids the dashboard and the docs suggest on their own.
 */
const DASHBOARD = "src/app/(dashboard)/dashboard";

function read(file: string): string {
  return fs.readFileSync(path.join(process.cwd(), file), "utf8");
}

// tts-1, tts-1-hd and gpt-4o-mini-tts: 2027-01-06. No OpenAI replacement serves /v1/audio/speech.
const RETIRED_VOICE = /["'`/](?:tts-1(?:-hd)?|gpt-4o-mini-tts)["'`]/;

for (const file of [
  `${DASHBOARD}/conductor/FaroChat.tsx`,
  `${DASHBOARD}/media-providers/components/TtsExampleCard.tsx`,
  `${DASHBOARD}/playground/components/tabs/ApiTab.tsx`,
  "src/app/docs/components/ApiExplorerClient.tsx",
  "src/lib/playground/codeExport.ts",
]) {
  test(`${file} suggests no retired OpenAI voice model`, () => {
    assert.doesNotMatch(read(file), RETIRED_VOICE);
  });
}

// Both quota components get their suggested models from the same provider map.
function readTextSuggestions(file: string): string {
  const source = read(file);
  if (!file.includes("/costs/quota-share/")) return source;
  assert.match(source, /import { getPreviewModels } from "\.\/previewModels"/);
  assert.match(source, /getPreviewModels\(/);
  return [source, read(`${DASHBOARD}/costs/quota-share/components/previewModels.ts`)].join("\n");
}

// gpt-4o, gpt-4o-mini, gpt-4.1 and gpt-4.1-mini: 2027-01-14, replaced by gpt-6-luna.
const RETIRED_TEXT = /["'`/]gpt-(?:4o|4\.1)(?:-mini)?["'`]/;

for (const file of [
  `${DASHBOARD}/batch/page.tsx`,
  `${DASHBOARD}/combos/DecisionModelSection.tsx`,
  `${DASHBOARD}/costs/quota-share/components/PoolWizard.tsx`,
  `${DASHBOARD}/costs/quota-share/components/QuotaEndpointsCard.tsx`,
  `${DASHBOARD}/endpoint/ApiEndpointsTab.tsx`,
  `${DASHBOARD}/providers/[id]/components/modals/AddApiKeyModal.tsx`,
  `${DASHBOARD}/providers/[id]/components/modals/EditConnectionModal.tsx`,
  `${DASHBOARD}/translator/exampleTemplates.tsx`,
  "src/app/api/openapi/spec/route.ts",
  "src/app/api/v1/ws/route.ts",
  "src/app/docs/components/ApiExplorerClient.tsx",
  "src/lib/playground/codeExport.ts",
]) {
  test(`${file} suggests gpt-6-luna, not a retired OpenAI text model`, () => {
    const source = readTextSuggestions(file);
    assert.doesNotMatch(source, RETIRED_TEXT);
    assert.match(source, /gpt-6-luna/);
  });
}

test("the suggested text model is in the OpenAI registry and covers the examples", () => {
  const model = openaiProvider.models.find((entry) => entry.id === "gpt-6-luna");
  assert.ok(model, "gpt-6-luna must be a registered OpenAI model");
  assert.equal(model.toolCalling, true, "the tool-calling examples need it");
  assert.equal(model.supportsVision, true, "the vision example needs it");
});

// The Translator's Send posts the body as is to /v1/chat/completions, without the chat guards.
// A body the guards would change is one OpenAI rejects there (#16440).
const guardedExamples = getExampleTemplates((key) => key).flatMap(({ id, formats }) => {
  const body: Record<string, unknown> = formats.openai;
  return "tools" in body || "temperature" in body ? [{ id, body }] : [];
});

test("the translator has the three OpenAI examples with tools or temperature", () => {
  assert.deepEqual(
    guardedExamples.map(({ id }) => id),
    ["tool-calling", "system-prompt", "schema-coercion"]
  );
});

for (const { id, body } of guardedExamples) {
  test(`the ${id} example needs no change to go to Chat Completions`, () => {
    const model = String(body.model);
    const afterTools = stripGpt5ReasoningWhenTools(body, "openai", model, "openai");
    assert.deepEqual(stripGpt5SamplingWhenReasoning(afterTools, "openai", model), body);
  });
}

// gpt-4-turbo (2026-10-23) and o3 (2026-12-11) are already shut down.
for (const file of [
  `${DASHBOARD}/batch/page.tsx`,
  `${DASHBOARD}/costs/quota-share/components/PoolWizard.tsx`,
  `${DASHBOARD}/costs/quota-share/components/QuotaEndpointsCard.tsx`,
]) {
  test(`${file} lists only a live OpenAI model`, () => {
    assert.match(readTextSuggestions(file), /^  openai: \["gpt-6-luna"\],$/m);
  });
}

for (const file of [
  `${DASHBOARD}/costs/quota-share/components/PoolWizard.tsx`,
  `${DASHBOARD}/costs/quota-share/components/QuotaEndpointsCard.tsx`,
]) {
  test(`${file} previews only models of the Codex catalog`, () => {
    const rows = [...readTextSuggestions(file).matchAll(/^  (?:cx|codex): \[(.+)\],$/gm)];
    const previewed = rows.flatMap(([, list]) => list.match(/[\w.-]+/g) ?? []);
    const catalog = new Set(codexProvider.models.map((model) => model.id));
    assert.equal(rows.length, 2, "one row for the provider id and one for its alias");
    assert.deepEqual(
      previewed.filter((id) => !catalog.has(id)),
      []
    );
  });
}
