/**
 * Antigravity serves Gemini through Cloud Code generateContent, which accepts
 * inline video/audio. Its discovery payload carries no modality fields, so the
 * client mapping must declare them or media combos drop the Antigravity target
 * ("Context-aware fallback: kept 2/3 targets").
 */
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dataDir = mkdtempSync(join(tmpdir(), "omni-agy-media-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
const core = await import("../../src/lib/db/core.ts");
const { mapAntigravityModelForClient } =
  await import("../../src/app/api/providers/[id]/models/discovery/normalizers.ts");
const { persistNonEmptyDiscoveredModels } =
  await import("../../src/lib/providerModels/modelDiscovery.ts");
const { filterTargetsByRequestCompatibility } = await import("../../open-sse/services/combo.ts");

test.after(() => {
  core.resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const log = { info() {}, warn() {}, error() {}, debug() {} };
const target = (modelStr: string, connectionId: string | null = null) => ({
  kind: "model" as const,
  stepId: modelStr,
  executionKey: modelStr,
  modelStr,
  provider: modelStr.split("/")[0],
  providerId: modelStr.split("/")[0],
  connectionId,
  weight: 1,
  label: null,
});
const body = (part: unknown) => ({ messages: [{ role: "user", content: [part, "transcribe"] }] });
const video = {
  type: "file",
  file: { file_data: "data:video/mp4;base64,AAAA", filename: "a.mp4" },
};
const audio = { type: "input_audio", input_audio: { data: "AAAA", format: "mp3" } };

test("Antigravity Gemini discovery declares video/audio input; Claude stays undeclared", () => {
  const gemini = mapAntigravityModelForClient({ id: "gemini-4-hydrogen-low", name: "H" });
  assert.deepEqual(gemini.supportedInputTypes, ["text", "image", "audio", "video", "pdf"]);
  const claude = mapAntigravityModelForClient({ id: "claude-sonnet-5-5-low", name: "C" });
  assert.equal(claude.supportedInputTypes, undefined);
});

test("a media combo keeps the Antigravity Gemini target for video and audio", async () => {
  const conn = "antigravity-conn-1";
  await persistNonEmptyDiscoveredModels(
    "antigravity",
    conn,
    [
      { id: "gemini-4-hydrogen-low", name: "Gemini 4 Hydrogen (Low)", outputTokenLimit: 262144 },
      { id: "gemini-4-hydrogen-high", name: "Gemini 4 Hydrogen (High)", outputTokenLimit: 262144 },
    ].map((m) => mapAntigravityModelForClient(m))
  );
  for (const part of [video, audio]) {
    for (const t of [
      target("antigravity/gemini-4-hydrogen-low"),
      target("antigravity/gemini-4-hydrogen-high", conn),
    ]) {
      assert.deepEqual(filterTargetsByRequestCompatibility([t], body(part), log), [t]);
    }
  }
});

test("#22781: agy synced Gemini models resolve input modalities when canonicalized to antigravity", async () => {
  const conn = "agy-conn-1";
  await persistNonEmptyDiscoveredModels(
    "agy",
    conn,
    [
      { id: "gemini-4-neon-xhigh", name: "Gemini 4 Neon (XHigh)", outputTokenLimit: 262144 },
      { id: "gemini-4-carbon-high", name: "Gemini 4 Carbon (High)", outputTokenLimit: 262144 },
    ].map((m) => mapAntigravityModelForClient(m))
  );
  for (const part of [video, audio]) {
    for (const t of [target("agy/gemini-4-neon-xhigh"), target("agy/gemini-4-carbon-high", conn)]) {
      assert.deepEqual(filterTargetsByRequestCompatibility([t], body(part), log), [t]);
    }
  }
});
