// The shipped Langfuse example must emit a trace through the real path: chatCore's plugin
// helpers → hook registry → child process → HTTP. Only Langfuse is faked: a local server
// stands in for the configured host and records what it receives.
import test from "node:test";
import assert from "node:assert/strict";
import { copyFile, mkdtemp, readFile, rm } from "node:fs/promises";
import { createServer, type IncomingHttpHeaders } from "node:http";
import type { AddressInfo } from "node:net";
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

type Generation = {
  input?: unknown;
  output?: { content?: string };
  usage?: { input?: number; total?: number };
  level?: string;
  statusMessage?: string;
};

type Span = { attributes: { key: string; value: { stringValue: string } }[] };

type Post = { url?: string; headers: IncomingHttpHeaders; spans: Span[] };

function toGeneration(span: Span): Generation {
  const values = new Map(span.attributes.map((a) => [a.key, a.value.stringValue]));
  const text = (key: string) => values.get(`langfuse.observation.${key}`);
  const json = (key: string) => {
    const value = text(key);
    return value === undefined ? undefined : JSON.parse(value);
  };
  return {
    input: json("input"),
    output: json("output"),
    usage: json("usage_details"),
    level: text("level"),
    statusMessage: text("status_message"),
  };
}

async function fakeLangfuse(t: test.TestContext) {
  const posts: Post[] = [];
  const server = createServer((req, res) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      const spans = JSON.parse(body).resourceSpans[0].scopeSpans[0].spans;
      posts.push({ url: req.url, headers: req.headers, spans });
      res.end("{}");
    });
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => {
    server.closeAllConnections();
    server.close();
  });
  return { host: `http://127.0.0.1:${(server.address() as AddressInfo).port}/`, posts };
}

async function setup(t: test.TestContext) {
  const dir = await mkdtemp(join(tmpdir(), "omniroute-langfuse-"));
  for (const file of ["index.mjs", "plugin.json"]) {
    await copyFile(join(EXAMPLE, file), join(dir, file));
  }
  const { host, posts } = await fakeLangfuse(t);

  const manifest = safeValidateManifest(
    JSON.parse(await readFile(join(dir, "plugin.json"), "utf-8"))
  );
  assert.ok(manifest.success);
  const loaded = await loadPlugin(join(dir, "index.mjs"), manifest.data, {
    getConfig: () => ({ publicKey: "pk-test", secretKey: "sk-test", host, flushAt: 1 }),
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
      const spans = posts.flatMap((post) => post.spans);
      if (spans.length >= count || Date.now() > deadline) {
        for (const post of posts) {
          assert.equal(post.url, "/api/public/otel/v1/traces");
          assert.equal(post.headers.authorization, `Basic ${btoa("pk-test:sk-test")}`);
          assert.equal(post.headers["x-langfuse-ingestion-version"], "4");
        }
        return spans.map(toGeneration);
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
  assert.equal(generation.usage?.total, 7);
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
    assert.equal(all[0].usage?.input, 3);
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
