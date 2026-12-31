import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// #24921: once a Gemini client's inline file keeps its type, the targets that used to take it
// under the image label must still take it.
const dataDir = mkdtempSync(join(tmpdir(), "omni-gemini-inline-media-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
const core = await import("../../src/lib/db/core.ts");
const { convertGeminiToInternal } =
  await import("../../src/app/api/v1beta/models/[...path]/convertGeminiToInternal.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { filterTargetsByRequestCompatibility } = await import("../../open-sse/services/combo.ts");
const { AudioBridgeGuardrail } = await import("../../src/lib/guardrails/audioBridge.ts");
const { GithubExecutor } = await import("../../open-sse/executors/github.ts");
const { collectFiles } = await import("../../open-sse/services/opencodeServerWire.ts");

test.after(() => {
  core.resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

type Body = Record<string, unknown> & { messages: Array<{ role: string; content: unknown[] }> };
const DATA = "QUJDRA==";
const DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const contentsOf = (mimeType: string) => [
  { role: "user", parts: [{ text: "Read it" }, { inlineData: { mimeType, data: DATA } }] },
];
/** The chat body that /v1beta hands to routing. */
const fromV1beta = (mimeType: string) =>
  convertGeminiToInternal({ contents: contentsOf(mimeType) } as never, "m", false) as never as Body;
const log = { info() {}, warn() {}, error() {}, debug() {} };
const target = (modelStr: string) => ({
  kind: "model" as const,
  stepId: modelStr,
  executionKey: modelStr,
  modelStr,
  provider: modelStr.split("/")[0],
  providerId: modelStr.split("/")[0],
  connectionId: null,
  weight: 1,
  label: null,
});

for (const [sent, expected] of [
  ["application/pdf; name=report.pdf", "application/pdf"],
  ["text/plain; charset=utf-8", "text/plain"],
  ["video/webm;codecs=vp9", "video/webm"],
  ["audio/webm;codecs=opus", "audio/webm"],
  [DOCX, DOCX],
]) {
  test(`${sent}: a Gemini provider gets the bare type and the bytes unchanged`, () => {
    const envelope = { request: { contents: contentsOf(sent) } };
    for (const [source, body] of [
      [FORMATS.OPENAI, fromV1beta(sent)],
      [FORMATS.ANTIGRAVITY, envelope],
    ] as const) {
      const out = translateRequest(source, FORMATS.GEMINI, "gemini-2.5-pro", body, false);
      assert.deepEqual(out.contents[0].parts[1], {
        inlineData: { mimeType: expected, data: DATA },
      });
    }
  });
}

test("a combo keeps its Gemini chat models for audio and video", () => {
  const gemini = [target("gemini/gemini-2.5-pro"), target("vertex/gemini-2.5-flash")];
  const others = [target("gemini/gemma-3-27b-it"), target("gemini/gemini-2.5-flash-preview-tts")];
  for (const mimeType of ["audio/mpeg", "video/mp4"]) {
    assert.deepEqual(
      filterTargetsByRequestCompatibility(
        [...gemini, ...others, target("claude/claude-sonnet-5")],
        fromV1beta(mimeType),
        log
      ),
      gemini,
      mimeType
    );
  }
});

test("the audio bridge leaves the clip to a Gemini chat model and still helps other models", async () => {
  const transcribed: string[] = [];
  for (const model of ["gemini/gemini-2.5-pro", "gemini/gemma-3-27b-it"]) {
    const bridge = new AudioBridgeGuardrail({
      deps: {
        getSettings: async () => ({ modalityBridgeAudioEnabled: true }),
        selectModel: async () => "deepgram/nova-3",
        hasUsableCredentials: async () => true,
        callTranscription: async () => {
          transcribed.push(model);
          return "hello";
        },
      },
    });
    await bridge.preCall({ ...fromV1beta("audio/mpeg"), model }, { model });
  }
  assert.deepEqual(transcribed, ["gemini/gemma-3-27b-it"]);
});

test("Copilot chat never gets the bytes of a file as prompt text", () => {
  for (const mimeType of ["application/pdf", "audio/mpeg"]) {
    const body = { messages: fromV1beta(mimeType).messages };
    const out = new GithubExecutor().transformRequest("gpt-4o", body, false, {} as never) as Body;
    assert.equal(JSON.stringify(out.messages).includes(DATA), false, mimeType);
    assert.equal(out.messages[0].content.length, 2, "the model is told that a file was left out");
  }
  // Text that was already extracted, and a link, are not bytes: both stay readable.
  const content = [
    { type: "file", file: { filename: "a.txt", content: "extracted text" } },
    { type: "video_url", video_url: { url: "https://example.com/a.mp4" } },
  ];
  const body = { messages: [{ role: "user", content }] };
  const kept = JSON.stringify(
    new GithubExecutor().transformRequest("gpt-4o", body, false, {} as never)
  );
  assert.match(kept, /extracted text/);
  assert.match(kept, /example\.com/);
});

test("opencode serve still receives a PDF, an audio clip and a video", () => {
  for (const mimeType of ["application/pdf", "audio/mpeg", "video/mp4"]) {
    assert.deepEqual(collectFiles(fromV1beta(mimeType).messages[0].content), [
      { url: `data:${mimeType};base64,${DATA}`, mime: mimeType },
    ]);
  }
});
