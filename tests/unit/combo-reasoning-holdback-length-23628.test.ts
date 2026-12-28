import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

// #23628: with the opt-in reasoning holdback, a target whose stream carries only reasoning and
// then closes on the output limit (`length`, or the raw `max_tokens` some upstreams send) is an
// unusable answer. The combo abandons it before any byte reaches the client and moves on.

// Every setting this file changes, with the value to put back when it ends (`test:unit:fast` runs
// all files in one process).
const ENV_SETTINGS = {
  APP_LOG_TO_FILE: "false",
  DISABLE_SQLITE_AUTO_BACKUP: "true",
  EMPTY_STREAM_SIBLING_RECOVERY_ENABLED: "false",
  STREAM_RECOVERY_ENABLED: "false",
};
const previousEnv = Object.fromEntries(
  ["DATA_DIR", ...Object.keys(ENV_SETTINGS)].map((key) => [key, process.env[key]])
);
const data = fs.mkdtempSync(path.join(os.tmpdir(), "combo-holdback-length-"));
process.env.DATA_DIR = data;
Object.assign(process.env, ENV_SETTINGS);

type Options = import("../../open-sse/services/combo/types.ts").HandleComboChatOptions;

const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const { holdComboReasoning } = await import("../../open-sse/services/combo/reasoningHoldback.ts");
const { isReasoningHoldbackCut } =
  await import("../../open-sse/services/combo/reasoningCheckpoint.ts");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { closeCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { dispatchEvent } = await import("../../src/lib/webhookDispatcher.ts");

const FLAG = "COMBO_REASONING_HOLDBACK_ENABLED";
const UPSTREAM_ONLY = "_omnirouteSuppressRequestPersistence";
const encoder = new TextEncoder();
const a = "lenhold-a/first";
const b = "lenhold-b/second";
const noop = () => {};

const frame = (delta: Record<string, unknown>, finishReason: string | null = null) =>
  `data: ${JSON.stringify({
    id: "chatcmpl-lenhold",
    object: "chat.completion.chunk",
    choices: [{ index: 0, delta, finish_reason: finishReason }],
  })}\n\n`;
const role = frame({ role: "assistant" });
const reasoning = (text: string) => frame({ reasoning_content: text });
const content = (text: string) => frame({ content: text });
const finish = (reason: string) => frame({}, reason);
const toolCall = frame({
  tool_calls: [{ index: 0, id: "call_1", type: "function", function: { name: "f" } }],
});
const DONE = "data: [DONE]\n\n";

type Source = {
  stream: ReadableStream<Uint8Array>;
  state: { pulledBytes: number; cancels: number };
};

/** One chunk per pull; `stall` keeps the source open after the chunks until it is cancelled. */
function source(chunks: string[], end: "close" | "stall" = "close"): Source {
  const state = { pulledBytes: 0, cancels: 0 };
  let index = 0;
  const stream = new ReadableStream<Uint8Array>(
    {
      pull(controller) {
        if (index < chunks.length) {
          const bytes = encoder.encode(chunks[index++]);
          state.pulledBytes += bytes.byteLength;
          controller.enqueue(bytes);
          return undefined;
        }
        if (end === "close") {
          controller.close();
          return undefined;
        }
        return new Promise<void>(() => {});
      },
      cancel() {
        state.cancels++;
      },
    },
    { highWaterMark: 0 }
  );
  return { stream, state };
}

const sse = (body: ReadableStream<Uint8Array>) =>
  new Response(body, { status: 200, headers: { "content-type": "text/event-stream" } });

const settle = () => new Promise((resolve) => setImmediate(resolve));

function hold(response: Response) {
  return holdComboReasoning(response, {
    maxBytes: 64 * 1024,
    deadlineAt: Date.now() + 2000,
    signal: new AbortController().signal,
    timeoutResponse: () => new Response("timeout", { status: 504 }),
  });
}

/** Read exactly the bytes of `expected` from a response whose source stays open, then release it. */
async function readPrefix(response: Response, expected: string): Promise<string> {
  const reader = response.body!.getReader();
  let seen = "";
  const stream = new TextDecoder();
  const deadline = Date.now() + 2000;
  while (seen.length < expected.length && Date.now() < deadline) {
    const next = await Promise.race([
      reader.read(),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 200)),
    ]);
    if (next === null || next.done) break;
    seen += stream.decode(next.value, { stream: true });
  }
  void reader.cancel().catch(noop);
  return seen;
}

function sseText(raw: string) {
  let text = "";
  let thinking = "";
  const finishReasons: string[] = [];
  for (const line of raw.split(/\r?\n/)) {
    if (!line.startsWith("data:")) continue;
    const payload = line.slice(5).trim();
    if (!payload || payload === "[DONE]") continue;
    const parsed = JSON.parse(payload);
    const choice = parsed.choices?.[0];
    if (typeof choice?.delta?.content === "string") text += choice.delta.content;
    if (typeof choice?.delta?.reasoning_content === "string") {
      thinking += choice.delta.reasoning_content;
    }
    if (typeof choice?.finish_reason === "string") finishReasons.push(choice.finish_reason);
  }
  return { text, thinking, finishReasons };
}

test.beforeEach(() => {
  clearAllModelLockouts();
  delete process.env[FLAG];
});
test.after(async () => {
  delete process.env[FLAG];
  await dispatchEvent("request.completed", {});
  await closeCallLogSaves(2000);
  resetDbInstance();
  for (const [key, value] of Object.entries(previousEnv)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});
// Modules that captured DATA_DIR keep the path until the process ends: remove it only then.
process.on("exit", () => fs.rmSync(data, { recursive: true, force: true }));

// ─── holdComboReasoning: the verdict ───────────────────────────────────────────

for (const reason of ["length", "max_tokens"]) {
  test(`reasoning then finish_reason "${reason}" is abandoned: body cancelled, no draft, nothing delivered`, async () => {
    // The source stays open after the terminal: the verdict must not wait for [DONE] or EOF.
    const src = source(
      [role, reasoning("thinking about "), reasoning("it"), finish(reason)],
      "stall"
    );
    const response = sse(src.stream);
    const result = await hold(response);
    assert.equal(result.kind, "fallback");
    if (result.kind !== "fallback") return;
    assert.equal(result.reason, "length");
    assert.equal(result.checkpoint, null, "a draft cut by the output limit is never forwarded");
    assert.notEqual(result.response, response, "the abandoned stream is never handed on");
    assert.equal(isReasoningHoldbackCut(result.response), true);
    assert.equal(await result.response.text(), "", "the placeholder carries no byte of the target");
    await settle();
    assert.equal(src.state.cancels, 1, "the abandoned upstream body is cancelled");
  });
}

test("the output limit in the same event as the last reasoning delta is also abandoned", async () => {
  const src = source([reasoning("a"), frame({ reasoning_content: "b" }, "length")], "stall");
  const result = await hold(sse(src.stream));
  assert.equal(result.kind, "fallback");
  if (result.kind !== "fallback") return;
  assert.equal(result.reason, "length");
});

test("reasoning then a real answer that ends on the output limit is still a valid answer", async () => {
  const frames = [reasoning("plan"), content("Partial but real"), finish("length"), DONE];
  const response = sse(source(frames).stream);
  const result = await hold(response);
  assert.equal(result.kind, "commit");
  assert.equal(result.response, response);
  assert.equal(await response.text(), frames.join(""));
});

test("answer text in the same event as the output limit is a valid answer", async () => {
  const frames = [reasoning("plan"), frame({ content: "Hi" }, "length")];
  const response = sse(source(frames, "stall").stream);
  const result = await hold(response);
  assert.equal(result.kind, "commit");
  assert.equal(await readPrefix(response, frames.join("")), frames.join(""));
});

test("reasoning then a tool call is a valid answer, even when the turn ends on the output limit", async () => {
  const frames = [reasoning("plan"), toolCall, finish("length")];
  const response = sse(source(frames, "stall").stream);
  const result = await hold(response);
  assert.equal(result.kind, "commit");
  // The tool call commits; the output limit after it is not ours to judge.
  assert.equal(await readPrefix(response, frames.join("")), frames.join(""));
});

test("a tool call in the same event as the output limit is a valid answer", async () => {
  const frames = [
    reasoning("plan"),
    frame({ tool_calls: [{ index: 0, id: "c", function: { name: "f" } }] }, "length"),
  ];
  const response = sse(source(frames, "stall").stream);
  const result = await hold(response);
  assert.equal(result.kind, "commit");
  assert.equal(await readPrefix(response, frames.join("")), frames.join(""));
});

test("the output limit without any reasoning is left to the existing empty-turn handling", async () => {
  const frames = [role, finish("length"), DONE];
  const response = sse(source(frames).stream);
  const result = await hold(response);
  assert.equal(result.kind, "commit");
  assert.equal(await response.text(), frames.join(""));
});

for (const reason of ["stop", "content_filter", "tool_calls"]) {
  test(`reasoning then finish_reason "${reason}" still commits (only the output limit is abandoned)`, async () => {
    const frames = [reasoning("only thoughts"), finish(reason), DONE];
    const response = sse(source(frames).stream);
    const result = await hold(response);
    assert.equal(result.kind, "commit");
    assert.equal(await response.text(), frames.join(""));
  });
}

// ─── handleComboChat: the routing path ─────────────────────────────────────────

let sequence = 0;
const originalMessages = [{ role: "user", content: "Qual a condição?" }];

async function run(
  handler: (model: string) => Response,
  opts: { config?: Record<string, unknown>; models?: string[] } = {}
) {
  const models = opts.models ?? [a, b];
  const combo = {
    name: `lenhold-${++sequence}`,
    strategy: "priority",
    models: models.map((model) => ({ model })),
    config: {
      maxRetries: 0,
      retryDelayMs: 0,
      fallbackDelayMs: 0,
      targetTimeoutMs: 5000,
      retainReasoningBeforeAnswer: true,
      reasoningCheckpointProviders: ["lenhold-b"],
      ...(opts.config ?? {}),
    },
  };
  const dispatched: Array<{ model: string; body: Record<string, unknown> }> = [];
  const logs: string[] = [];
  const sink = (...args: unknown[]) => void logs.push(args.map(String).join(" "));
  const response = await handleComboChat({
    combo,
    allCombos: [combo],
    body: { stream: true, messages: structuredClone(originalMessages) },
    settings: {
      resilienceSettings: { streamRecovery: { enabled: false }, modelLockout: { enabled: false } },
    },
    hiddenModelsByProvider: new Map(),
    isModelAvailable: async () => true,
    handleSingleModel: async (body: Record<string, unknown>, model: string) => {
      dispatched.push({ model, body: structuredClone(body) });
      return handler(model);
    },
    log: { info: sink, warn: sink, error: sink, debug: sink },
  } as Options);
  return { response, dispatched, logs };
}

const reasoningOnlyLength = (reason = "length") => [
  role,
  reasoning("PRIMEIRO-ALVO-RACIOCINIO"),
  finish(reason),
  DONE,
];

for (const reason of ["length", "max_tokens"]) {
  test(`a reasoning-only "${reason}" close fails over to the next target, with no prefix from the first`, async () => {
    process.env[FLAG] = "true";
    const first = source(reasoningOnlyLength(reason));
    const { response, dispatched, logs } = await run((model) =>
      model === a
        ? sse(first.stream)
        : sse(source([role, content("Resposta do segundo alvo."), finish("stop"), DONE]).stream)
    );
    const raw = await response.text();
    assert.equal(response.status, 200);
    assert.deepEqual(
      dispatched.map((d) => d.model),
      [a, b]
    );
    const client = sseText(raw);
    assert.equal(client.text, "Resposta do segundo alvo.");
    assert.equal(
      client.thinking,
      "",
      "no reasoning byte of the abandoned target reaches the client"
    );
    assert.ok(!raw.includes("PRIMEIRO-ALVO-RACIOCINIO"));
    assert.deepEqual(client.finishReasons, ["stop"]);
    // The next target gets the original body: a draft cut by the output limit is not forwarded.
    assert.deepEqual(dispatched[1].body.messages, originalMessages);
    assert.equal(dispatched[1].body[UPSTREAM_ONLY], undefined);
    await settle();
    assert.equal(first.state.cancels, 1, "the abandoned upstream body is cancelled");
    assert.ok(
      logs.some((line) => line.includes(a) && /output limit/i.test(line)),
      logs.join("\n")
    );
  });
}

test("the last target closing reasoning-only on the output limit is an error, never a success", async () => {
  process.env[FLAG] = "true";
  const sources = [source(reasoningOnlyLength()), source(reasoningOnlyLength("max_tokens"))];
  let next = 0;
  const { response, dispatched } = await run(() => sse(sources[next++].stream));
  const raw = await response.text();
  assert.deepEqual(
    dispatched.map((d) => d.model),
    [a, b]
  );
  assert.equal(response.ok, false, `status ${response.status}: ${raw}`);
  assert.equal(response.status, 502);
  assert.ok(!raw.includes("PRIMEIRO-ALVO-RACIOCINIO"), raw);
  const body = JSON.parse(raw);
  assert.match(String(body.error?.message), /output limit/i);
  await settle();
  assert.deepEqual(
    sources.map((s) => s.state.cancels),
    [1, 1]
  );
});

test("a single-target combo closing reasoning-only on the output limit is an error too", async () => {
  process.env[FLAG] = "true";
  const only = source(reasoningOnlyLength());
  const { response, dispatched } = await run(() => sse(only.stream), { models: [a] });
  const raw = await response.text();
  assert.equal(dispatched.length, 1);
  assert.equal(response.ok, false, `status ${response.status}: ${raw}`);
  assert.equal(response.status, 502);
  assert.ok(!raw.includes("PRIMEIRO-ALVO-RACIOCINIO"), raw);
  await settle();
  assert.equal(only.state.cancels, 1);
});

test("reasoning then a real answer from the first target is passed through unchanged", async () => {
  process.env[FLAG] = "true";
  const frames = [role, reasoning("thinking"), content("Answer"), finish("length"), DONE];
  const { response, dispatched } = await run(() => sse(source(frames).stream));
  assert.equal(await response.text(), frames.join(""));
  assert.equal(dispatched.length, 1);
});

// Holdback off: the stream reaches the client exactly as before, reasoning and `length` included.
for (const [name, flag, config] of [
  ["flag off", false, {}],
  ["flag on, combo not opted in", true, { retainReasoningBeforeAnswer: undefined }],
] as const) {
  test(`${name}: a reasoning-only length close is delivered as is, with no failover`, async () => {
    if (flag) process.env[FLAG] = "true";
    const frames = reasoningOnlyLength();
    const { response, dispatched } = await run(() => sse(source(frames).stream), { config });
    const raw = await response.text();
    assert.equal(response.status, 200);
    assert.deepEqual(
      dispatched.map((d) => d.model),
      [a]
    );
    const client = sseText(raw);
    assert.equal(client.thinking, "PRIMEIRO-ALVO-RACIOCINIO");
    assert.deepEqual(client.finishReasons, ["length"]);
    assert.equal(client.text, "");
  });
}
