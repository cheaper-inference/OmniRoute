import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { afterEach, test } from "node:test";
import type { Worker } from "node:worker_threads";

import {
  __resetUltraEntryForTests,
  __setUltraSlmTestHooks,
  prewarmLlmlinguaUltra,
  runLlmlinguaUltra,
  slmAvailable,
} from "../../../open-sse/services/compression/engines/llmlingua/ultraEntry.ts";
import {
  __resetLlmlinguaWorkerForTests,
  __setLlmlinguaWorkerHarnessForTests,
} from "../../../open-sse/services/compression/engines/llmlingua/worker.ts";

afterEach(() => {
  __resetLlmlinguaWorkerForTests();
  __setLlmlinguaWorkerHarnessForTests({ factory: null, depsAvailable: null });
  __resetUltraEntryForTests();
});

test("missing dependencies suppress worker startup and reject unchanged prose", async () => {
  let starts = 0;
  __setLlmlinguaWorkerHarnessForTests({
    depsAvailable: false,
    factory: () => {
      starts++;
      throw new Error("unexpected worker startup");
    },
  });
  assert.equal(slmAvailable(), false);
  assert.equal(await prewarmLlmlinguaUltra(), false);
  await assert.rejects(runLlmlinguaUltra("original prose"), /backend produced no gain/);
  assert.equal(starts, 0);
});

test("Ultra forwards model settings and accepts only shorter worker replies", async () => {
  const requests: unknown[] = [];
  class LocalWorker extends EventEmitter {
    postMessage({ id, ...request }: { id: number; text: string }) {
      requests.push(request);
      const text = requests.length === 1 ? "short" : request.text.toUpperCase();
      queueMicrotask(() => this.emit("message", { id, ok: true, text }));
    }
    async terminate() {
      return 0;
    }
  }
  __setLlmlinguaWorkerHarnessForTests({
    depsAvailable: true,
    factory: () => new LocalWorker() as unknown as Worker,
  });
  const options = { model: "fixture", compressionRate: 0.4, modelPath: "fixture-model" };
  assert.equal(await runLlmlinguaUltra("short prose", options), "short");
  await assert.rejects(runLlmlinguaUltra("same length", options), /backend produced no gain/);
  assert.deepEqual(requests, [
    { text: "short prose", ...options },
    { text: "same length", ...options },
  ]);
});

test("a longer backend response cannot count as compression", async () => {
  __setUltraSlmTestHooks({ run: async (text) => text + " extra" });
  await assert.rejects(runLlmlinguaUltra("prose"), /backend produced no gain/);
});

test("prewarming uses the selected model and compression rate", async () => {
  const calls: unknown[] = [];
  __setUltraSlmTestHooks({
    available: true,
    run: async (_text, options) => {
      calls.push(options);
      return "warm";
    },
  });
  const selected = { model: "fixture-model", compressionRate: 0.35 };
  assert.equal(await prewarmLlmlinguaUltra(selected), true);
  assert.deepEqual(calls, [selected]);
});
