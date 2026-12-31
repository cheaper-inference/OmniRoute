/**
 * A Responses `input[]` is compressed as chat messages that remember which item they came from.
 * That link did not survive the compression worker, so every message came back as a new one and
 * was added in front of the original items: Codex over WebSocket sent the conversation twice.
 * Run: node --import tsx/esm --test tests/unit/compression/worker-keeps-responses-items.test.ts
 */

import { after, describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const originalDataDir = process.env.DATA_DIR;
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-worker-items-"));
process.env.DATA_DIR = dataDir;

const core = await import("../../../src/lib/db/core.ts");
const readCache = await import("../../../src/lib/db/readCache.ts");
const { updateCompressionSettings } = await import("../../../src/lib/db/compression.ts");
const { applyResponsesWsCompression } =
  await import("../../../src/app/api/internal/codex-responses-ws/compression.ts");
const { adaptBodyForCompression } =
  await import("../../../open-sse/services/compression/bodyAdapter.ts");
const { closeCompressionWorkerPoolForTests, runCompressionInWorker } =
  await import("../../../open-sse/services/compression/compressionWorkerPool.ts");
const { applyCompression, applyCompressionAsync } =
  await import("../../../open-sse/services/compression/strategySelector.ts");
const { DEFAULT_COMPRESSION_CONFIG } =
  await import("../../../open-sse/services/compression/types.ts");

after(async () => {
  // The WebSocket helper writes its analytics without waiting for them.
  await new Promise((resolve) => setTimeout(resolve, 50));
  await closeCompressionWorkerPoolForTests();
  readCache.invalidateDbCache();
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
});

type Item = Record<string, unknown>;
const say = (role: string, content: string): Item => ({ type: "message", role, content });
const call = (id: string, name: string): Item => ({
  type: "function_call",
  call_id: id,
  name,
  arguments: "{}",
});
const output = (id: string, text: string): Item => ({
  type: "function_call_output",
  call_id: id,
  output: text,
});

const REQUEST = [
  "In order to make sure that everything is working as expected, please go ahead and",
  "carefully check that the service is really running on each one of the nodes,",
  "and then basically just summarize what you have found in a short list.",
].join("\n");
const noise = (file: string): string =>
  Array.from({ length: 300 }, () => `PASS tests/unit/${file}`).join("\n");
const INPUT = [
  say("developer", "Be brief."),
  say("user", REQUEST),
  call("c1", "shell"),
  output("c1", noise("example.test.ts")),
  call("c2", "read"),
  output("c2", noise("other.test.ts")),
  say("assistant", "All of the nodes are up."),
  say("user", REQUEST),
  say("assistant", "Still up."),
  say("user", "thanks"),
];
const shape = (items: unknown): string[] =>
  (items as Item[]).map((item) => String(item.role ?? item.type));

/** What the WebSocket route does: adapt the items, compress the messages, restore the items. */
const PIPELINES = [["session-dedup"], ["rtk"], ["caveman"], ["session-dedup", "lite"], ["ultra"]];

describe("compression worker and Responses items", () => {
  for (const engines of PIPELINES) {
    it(`${engines.join(" + ")} gives the same items in the worker and in-process`, async () => {
      const config = {
        ...DEFAULT_COMPRESSION_CONFIG,
        enabled: true,
        stackedPipeline: engines.map((engine) => ({ engine })),
      } as typeof DEFAULT_COMPRESSION_CONFIG;
      const adapter = adaptBodyForCompression({ model: "gpt-5.5", input: INPUT });
      const local = applyCompression(adapter.body, "stacked", { config });
      const worker = await applyCompressionAsync(adapter.body, "stacked", { config });
      assert.equal(local.compressed, true);
      assert.deepEqual(adapter.restore(worker.body), adapter.restore(local.body));

      const responsesBody = { model: "gpt-5.5", input: INPUT };
      const viaHttp = await applyCompressionAsync(responsesBody, "stacked", { config });
      assert.deepEqual(viaHttp.body, applyCompression(responsesBody, "stacked", { config }).body);
    });
  }

  it("lite keeps the output the model just asked for", async () => {
    const config = {
      ...DEFAULT_COMPRESSION_CONFIG,
      enabled: true,
      stackedPipeline: [{ engine: "lite" }],
    } as typeof DEFAULT_COMPRESSION_CONFIG;
    // A Responses tool turn has no assistant message, only the call and its output.
    const input = [say("user", REQUEST), call("c1", "read"), output("c1", noise("a.test.ts"))];
    const adapter = adaptBodyForCompression({ model: "gpt-5.5", input });
    const worker = await runCompressionInWorker(adapter.body, "stacked", { config });
    assert.deepEqual(adapter.restore(worker.body).input, input);
  });

  it("a Codex WebSocket turn is compressed without repeating the conversation", async () => {
    await updateCompressionSettings({
      enabled: true,
      defaultMode: "stacked",
      autoTriggerTokens: 0,
      activeComboId: null,
      engines: {
        ...Object.fromEntries(
          Object.keys(DEFAULT_COMPRESSION_CONFIG.engines ?? {}).map((id) => [
            id,
            { enabled: false },
          ])
        ),
        "session-dedup": { enabled: true },
        lite: { enabled: true },
      },
    });
    const body = { model: "gpt-5.5", input: structuredClone(INPUT) };
    const sent = await applyResponsesWsCompression(body, {
      provider: "codex",
      model: "gpt-5.5",
      requestId: "ws-items",
    });
    const [note, ...items] = sent.input as Item[];
    assert.match(String(note.content), /^\[CCR protocol\]/, "one note explains the markers");
    assert.deepEqual(shape(items), shape(INPUT));
    const withoutRepeat = (all: Item[]): Item[] => all.filter((_, index) => index !== 7);
    assert.deepEqual(withoutRepeat(items), withoutRepeat(INPUT));
    assert.match(String(items[7].content), /^\[dedup:ref sha=[0-9a-f]+\]$/);
  });
});
