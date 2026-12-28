import assert from "node:assert/strict";
import test from "node:test";

import { handleComboChat } from "@omniroute/open-sse/services/combo.ts";
import { CredentialProtectionFailure } from "@omniroute/open-sse/utils/credentialProtectionTypes.ts";
import { withChatCredentialProtection } from "../../src/sse/handlers/chat/credentialProtection.ts";

const noop = () => {};
const log: unknown = new Proxy({}, { get: () => noop });

async function runComboFailure(strategy: "priority" | "round-robin"): Promise<{
  status: number;
  code: string | undefined;
  targetCalls: number;
  outcome: string | undefined;
}> {
  let targetCalls = 0;
  let outcome: string | undefined;
  const req = new Request("http://localhost/v1/chat/completions", { method: "POST" });
  const res = await withChatCredentialProtection(
    req,
    () =>
      handleComboChat({
        body: { messages: [{ role: "user", content: "hi" }], stream: false },
        combo: {
          name: "test-combo",
          strategy,
          models: [
            { model: "openai/gpt-4o", provider: "openai" },
            { model: "anthropic/claude-sonnet-4", provider: "anthropic" },
          ],
        },
        handleSingleModel: async () => {
          targetCalls++;
          throw new CredentialProtectionFailure(new Error("synthetic budget"));
        },
        isModelAvailable: () => true,
        log,
        settings: {},
        signal: null,
        clientRequestedStream: false,
      } as never),
    {
      write: (entry) => {
        outcome = (entry as { details?: { outcome?: string } }).details?.outcome;
        return true;
      },
      log: { warn: noop },
    },
    async () => ({ enabled: true, source: "saved" })
  );
  const body = (await res.json()) as { error?: { code?: string } };
  return { status: res.status, code: body.error?.code, targetCalls, outcome };
}

test("a combo target protection failure answers 503 once and records a failed audit row", async () => {
  const previous = process.env.FETCH_TIMEOUT_MS;
  try {
    for (const strategy of ["priority", "round-robin"] as const) {
      const result = await runComboFailure(strategy);
      assert.equal(result.status, 503, strategy);
      assert.equal(result.code, "credential_redaction_failed", strategy);
      assert.equal(result.targetCalls, 1, strategy);
      assert.equal(result.outcome, "failed", strategy);
    }
  } finally {
    if (previous === undefined) delete process.env.FETCH_TIMEOUT_MS;
    else process.env.FETCH_TIMEOUT_MS = previous;
  }
});

test("with module-load FETCH_TIMEOUT_MS=0 a combo protection failure still answers 503 once", async () => {
  const { execFileSync } = await import("node:child_process");
  const script = `
    import { withChatCredentialProtection } from "./src/sse/handlers/chat/credentialProtection.ts";
    import { handleComboChat } from "./open-sse/services/combo.ts";
    import { CredentialProtectionFailure } from "./open-sse/utils/credentialProtectionTypes.ts";
    const noop = () => {};
    const log = new Proxy({}, { get: () => noop });
    let calls = 0;
    const req = new Request("http://localhost/v1/chat/completions", { method: "POST" });
    const res = await withChatCredentialProtection(req, () => handleComboChat({
      body: { messages: [{ role: "user", content: "hi" }], stream: false },
      combo: { name: "c", strategy: "priority", models: [
        { model: "openai/gpt-4o", provider: "openai" },
        { model: "anthropic/claude-sonnet-4", provider: "anthropic" },
      ] },
      handleSingleModel: async () => { calls++; throw new CredentialProtectionFailure(); },
      isModelAvailable: () => true, log, settings: {}, signal: null, clientRequestedStream: false,
    }), { write: () => true, log: { warn: noop } }, async () => ({ enabled: true, source: "saved" }));
    const body = await res.json();
    process.stdout.write("RESULT=" + JSON.stringify({ status: res.status, code: body.error?.code, calls }));
  `;
  const out = execFileSync(
    process.execPath,
    [
      "--import",
      "tsx/esm",
      "--import",
      "./open-sse/utils/setupPolyfill.ts",
      "--import",
      "./tests/_setup/isolateDataDir.ts",
      "--input-type=module",
      "-e",
      script,
    ],
    {
      cwd: process.cwd(),
      env: { ...process.env, FETCH_TIMEOUT_MS: "0" },
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }
  );
  const line = out.split("\n").find((l) => l.startsWith("RESULT="));
  assert.ok(line, "child script did not report a result");
  const parsed = JSON.parse(line.slice("RESULT=".length));
  assert.deepEqual(parsed, { status: 503, code: "credential_redaction_failed", calls: 1 });
});

function okText(text: string, stream = false): Response {
  if (stream) {
    const chunk = {
      id: "chatcmpl-1",
      object: "chat.completion.chunk",
      created: 1,
      model: "m",
      choices: [{ index: 0, delta: { content: text }, finish_reason: null }],
    };
    const end = {
      ...chunk,
      choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
    };
    return new Response(
      `data: ${JSON.stringify(chunk)}\n\ndata: ${JSON.stringify(end)}\n\ndata: [DONE]\n\n`,
      {
        status: 200,
        headers: { "content-type": "text/event-stream" },
      }
    );
  }
  return new Response(
    JSON.stringify({
      id: "chatcmpl-1",
      object: "chat.completion",
      created: 1,
      model: "m",
      choices: [{ index: 0, message: { role: "assistant", content: text }, finish_reason: "stop" }],
    }),
    { status: 200, headers: { "content-type": "application/json" } }
  );
}

test("chaos panel protection failure blocks survivor output in stream and non-stream", async () => {
  for (const stream of [false, true]) {
    let calls = 0;
    const outcomes: string[] = [];
    const req = new Request("http://localhost/v1/chat/completions", { method: "POST" });
    const res = await withChatCredentialProtection(
      req,
      () =>
        handleComboChat({
          body: { messages: [{ role: "user", content: "hi" }], stream },
          combo: {
            name: "chaos-combo",
            strategy: "priority",
            models: [
              { model: "openai/m1", provider: "openai" },
              { model: "openai/m2", provider: "openai" },
              { model: "openai/m3", provider: "openai" },
            ],
            config: { chaos: { enabled: true, minPanel: 1 } },
          },
          handleSingleModel: async (_b: unknown, model: string) => {
            calls++;
            if (String(model).endsWith("m1")) throw new CredentialProtectionFailure();
            return okText("survivor secret-free answer", stream);
          },
          isModelAvailable: () => true,
          log,
          settings: {},
          signal: null,
          clientRequestedStream: stream,
        } as never),
      {
        write: (entry) => {
          outcomes.push(String((entry as { details?: { outcome?: string } }).details?.outcome));
          return true;
        },
        log: { warn: noop },
      },
      async () => ({ enabled: true, source: "saved" })
    );
    const text = await res.text();
    if (!stream) {
      assert.equal(res.status, 503, text.slice(0, 120));
      assert.deepEqual(outcomes, ["failed"]);
    } else {
      // Chaos commits SSE headers before the panel runs; the stream must fail with the fixed
      // error frame and never deliver a surviving panel answer.
      assert.equal(res.status, 200);
      assert.match(text, /credential_redaction_failed/);
      assert.equal(text.includes("survivor secret-free answer"), false);
    }
    assert.ok(calls >= 1);
  }
});

test("fusion discards a lone survivor's response if protection fails during dispatch", async () => {
  const { handleFusionChat } = await import("@omniroute/open-sse/services/fusion.ts");
  const failure = new CredentialProtectionFailure();
  let failPanel!: (reason: Error) => void;
  const pending = new Promise<Response>((_, reject) => {
    failPanel = reject;
  });
  let calls = 0;
  let discarded = false;
  const result = handleFusionChat({
    body: { messages: [{ role: "user", content: "hi" }] },
    models: ["test/ready", "test/pending"],
    tuning: { minPanel: 1, stragglerGraceMs: 0, panelHardTimeoutMs: 5000 },
    log: { info: noop, warn: noop, error: noop, debug: noop },
    handleSingleModel: async (_body, model) => {
      if (model === "test/pending") return pending;
      if (++calls === 1) return okText("panel answer");
      failPanel(failure);
      await new Promise<void>((resolve) => setImmediate(resolve));
      return new Response(
        new ReadableStream({
          cancel() {
            discarded = true;
          },
        })
      );
    },
  });
  await assert.rejects(result, (err) => err === failure);
  assert.equal(calls, 2);
  assert.ok(discarded);
});

test("fusion straggler failing closed after quorum vetoes the judge answer", async () => {
  let releaseStraggler!: () => void;
  const gate = new Promise<void>((resolve) => {
    releaseStraggler = resolve;
  });
  let judgeCalled = false;
  let stragglerCalled = false;
  const outcomes: string[] = [];
  const req = new Request("http://localhost/v1/chat/completions", { method: "POST" });
  const res = await withChatCredentialProtection(
    req,
    () =>
      handleComboChat({
        body: { messages: [{ role: "user", content: "hi" }], stream: false },
        combo: {
          name: "fusion-combo",
          strategy: "fusion",
          models: [
            { model: "openai/p0", provider: "openai" },
            { model: "openai/p1", provider: "openai" },
            { model: "openai/p2", provider: "openai" },
          ],
          config: {
            judgeModel: "openai/judge",
            fusionTuning: { minPanel: 2, stragglerGraceMs: 10 },
          },
        },
        handleSingleModel: async (_b: unknown, model: string) => {
          if (model === "openai/judge") {
            judgeCalled = true;
            releaseStraggler();
            await new Promise((r) => setTimeout(r, 150));
            return okText("judged answer must not reach client");
          }
          if (model === "openai/p2") {
            stragglerCalled = true;
            await gate;
            throw new CredentialProtectionFailure();
          }
          await new Promise((r) => setTimeout(r, 5));
          return okText("panel answer");
        },
        isModelAvailable: () => true,
        log,
        settings: {},
        signal: null,
        clientRequestedStream: false,
      } as never),
    {
      write: (entry) => {
        outcomes.push(String((entry as { details?: { outcome?: string } }).details?.outcome));
        return true;
      },
      log: { warn: noop },
    },
    async () => ({ enabled: true, source: "saved" })
  );
  const text = await res.text();
  assert.ok(stragglerCalled);
  assert.ok(judgeCalled);
  assert.equal(res.status, 503, text.slice(0, 120));
  assert.match(text, /credential_redaction_failed/);
  assert.equal(text.includes("judged answer must not reach client"), false);
  assert.deepEqual(outcomes, ["failed"]);
});
