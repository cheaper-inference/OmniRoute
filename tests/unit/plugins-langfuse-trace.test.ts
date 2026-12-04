// The shipped Langfuse example must emit a trace through the real path: chatCore's plugin
// helpers → hook registry → child process. Only the `langfuse` SDK is faked: it appends
// each generation to the file named by the configured host.
import test from "node:test";
import assert from "node:assert/strict";
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { loadPlugin } from "../../src/lib/plugins/loader.ts";
import { registerHook, resetHooks, type HookHandler } from "../../src/lib/plugins/hooks.ts";
import { safeValidateManifest } from "../../src/lib/plugins/manifest.ts";
import { runPluginRequestGate } from "../../open-sse/handlers/chatCore/pluginRequestGate.ts";
import {
  runPluginOnResponseHook,
  runPluginOnStreamCompleteHook,
} from "../../open-sse/handlers/chatCore/pluginOnResponse.ts";
import { buildRequestTranslationErrorResult } from "../../open-sse/handlers/chatCore/requestTranslationError.ts";

const EXAMPLE = join(import.meta.dirname, "../../examples/plugins/langfuse");

const FAKE_SDK = `
import { appendFileSync } from "node:fs";
export class Langfuse {
  constructor(options) { this.file = options.baseUrl; }
  trace() {
    return { generation: (g) => appendFileSync(this.file, JSON.stringify(g) + "\\n") };
  }
}
`;

type Generation = {
  input?: unknown;
  output?: { content?: string };
  usage?: { promptTokens?: number; totalTokens?: number };
  level?: string;
  statusMessage?: string;
};

async function setup(t: test.TestContext) {
  const dir = await mkdtemp(join(tmpdir(), "omniroute-langfuse-"));
  for (const file of ["index.mjs", "plugin.json"]) {
    await copyFile(join(EXAMPLE, file), join(dir, file));
  }
  const sdk = join(dir, "node_modules", "langfuse");
  await mkdir(sdk, { recursive: true });
  await writeFile(
    join(sdk, "package.json"),
    JSON.stringify({ name: "langfuse", type: "module", exports: "./index.js" })
  );
  await writeFile(join(sdk, "index.js"), FAKE_SDK);
  const out = join(dir, "traces.jsonl");

  const manifest = safeValidateManifest(
    JSON.parse(await readFile(join(dir, "plugin.json"), "utf-8"))
  );
  assert.ok(manifest.success);
  const loaded = await loadPlugin(join(dir, "index.mjs"), manifest.data, {
    getConfig: () => ({ publicKey: "pk-test", secretKey: "sk-test", host: out }),
  });
  for (const hook of ["onRequest", "onResponse", "onError", "onStreamComplete"] as const) {
    const handler = loaded.plugin[hook];
    if (handler) registerHook(hook, "langfuse", handler as HookHandler);
  }
  t.after(async () => {
    loaded.cleanup();
    resetHooks();
    await rm(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  });

  return async function traces(count: number): Promise<Generation[]> {
    const deadline = Date.now() + 5000;
    for (;;) {
      const text = await readFile(out, "utf-8").catch(() => "");
      const lines = text.split("\n").filter(Boolean);
      if (lines.length >= count || Date.now() > deadline) {
        return lines.map((line) => JSON.parse(line) as Generation);
      }
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
  };
}

const request = () => ({
  body: { model: "m", messages: [{ role: "user", content: "hi" }] },
  model: "m",
  provider: "p",
  apiKeyInfo: null,
  headers: { "user-agent": "test" },
});

const usage = { prompt_tokens: 3, completion_tokens: 4, total_tokens: 7 };

test("non-streaming: the trace carries input, output and usage", async (t) => {
  const traces = await setup(t);
  const req = request();
  await runPluginRequestGate({ requestId: "r1", ...req });

  await runPluginOnResponseHook({
    requestId: "r1",
    ...req,
    response: {
      status: 200,
      data: { choices: [{ message: { role: "assistant", content: "yo" } }], usage },
    },
  });

  const [generation] = await traces(1);
  assert.ok(generation, "no trace was emitted");
  assert.deepEqual(generation.input, req.body.messages);
  assert.equal(generation.output?.content, "yo");
  assert.equal(generation.usage?.totalTokens, 7);
});

for (const order of ["response first", "completion first"] as const) {
  test(`streaming (${order}): one trace with input and usage`, async (t) => {
    const traces = await setup(t);
    const req = request();
    await runPluginRequestGate({ requestId: "r2", ...req });
    const response = () =>
      runPluginOnResponseHook({
        requestId: "r2",
        ...req,
        response: { status: 200, streamed: true },
      });
    const completion = () =>
      runPluginOnStreamCompleteHook({
        requestId: "r2",
        status: 200,
        usage,
        model: "m",
        provider: "p",
        startTime: Date.now(),
      });

    for (const step of order === "response first"
      ? [response, completion]
      : [completion, response]) {
      await step();
    }

    const all = await traces(1);
    assert.equal(all.length, 1);
    assert.deepEqual(all[0].input, req.body.messages);
    assert.equal(all[0].usage?.promptTokens, 3);
  });
}

test("a failover attempt that skips onRequest is still traced", async (t) => {
  const traces = await setup(t);
  const req = request();
  await runPluginRequestGate({ requestId: "attempt-1", ...req });
  // Same client request (same headers snapshot), new handleChatCore invocation.
  await runPluginRequestGate({ requestId: "attempt-2", ...req });

  await runPluginOnResponseHook({
    requestId: "attempt-2",
    ...req,
    response: { status: 200, data: { choices: [], usage } },
  });

  assert.equal((await traces(1)).length, 1);
});

test("a request translation error is traced", async (t) => {
  const traces = await setup(t);
  const req = request();
  await runPluginRequestGate({ requestId: "r3", ...req });

  await buildRequestTranslationErrorResult({
    error: new Error("bad input"),
    traceId: "r3",
    ...req,
  });

  const [generation] = await traces(1);
  assert.equal(generation?.level, "ERROR");
  assert.equal(generation?.statusMessage, "bad input");
});
