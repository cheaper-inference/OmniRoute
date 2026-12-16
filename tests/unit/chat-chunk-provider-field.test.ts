/**
 * CHAT_CHUNK_PROVIDER_FIELD (opt-in).
 *
 * A translated chat stream carries id/object/created/model/choices (and usage) and nothing that
 * names the provider that served it, so a client cannot tell that call N+1 was served by another
 * upstream than call N. With the flag on, every translated chat.completion.chunk gets a top-level
 * `provider` (the resolved provider id, like OpenRouter's field). Off: the chunks are unchanged.
 * Passthrough streams and streams for Claude or Responses clients are never stamped.
 */
import { afterEach, beforeEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import { createSSEStream } from "../../open-sse/utils/stream.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { FEATURE_FLAG_DEFINITIONS } from "../../src/shared/constants/featureFlagDefinitions.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

const FLAG = "CHAT_CHUNK_PROVIDER_FIELD";
const RESOLVER_KEY = Symbol.for("omniroute.featureFlagResolver");
const globalStore = globalThis as unknown as Record<symbol, unknown>;

let savedEnv: string | undefined;
let savedResolver: unknown;

beforeEach(() => {
  savedEnv = process.env[FLAG];
  savedResolver = globalStore[RESOLVER_KEY];
  // Read the flag from the environment only, never from a DB override another suite left behind.
  delete globalStore[RESOLVER_KEY];
  delete process.env[FLAG];
});

afterEach(() => {
  if (savedEnv === undefined) delete process.env[FLAG];
  else process.env[FLAG] = savedEnv;
  if (savedResolver === undefined) delete globalStore[RESOLVER_KEY];
  else globalStore[RESOLVER_KEY] = savedResolver;
});

test.after(() => resetDbInstance());

type Rec = Record<string, unknown>;

const claudeEvents: Rec[] = [
  {
    type: "message_start",
    message: {
      id: "msg_synthetic",
      role: "assistant",
      model: "synthetic-model",
      content: [],
      usage: { input_tokens: 10, output_tokens: 0 },
    },
  },
  { type: "content_block_start", index: 0, content_block: { type: "text", text: "" } },
  { type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "answer" } },
  { type: "content_block_stop", index: 0 },
  { type: "message_delta", delta: { stop_reason: "end_turn" }, usage: { output_tokens: 7 } },
  { type: "message_stop" },
];

const openaiChunks: Rec[] = [
  {
    id: "chatcmpl-up",
    object: "chat.completion.chunk",
    created: 1,
    model: "synthetic-model",
    choices: [{ index: 0, delta: { role: "assistant", content: "hi" }, finish_reason: null }],
  },
  {
    id: "chatcmpl-up",
    object: "chat.completion.chunk",
    created: 1,
    model: "synthetic-model",
    choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
    usage: { prompt_tokens: 3, completion_tokens: 1, total_tokens: 4 },
  },
];

async function run(options: {
  mode: "translate" | "passthrough";
  targetFormat: string;
  sourceFormat: string;
  provider: string | null;
  events: Rec[];
}): Promise<{ frames: Rec[]; text: string }> {
  const stream = createSSEStream({
    mode: options.mode,
    targetFormat: options.targetFormat,
    sourceFormat: options.sourceFormat,
    provider: options.provider,
    model: "synthetic-model",
    body: { messages: [{ role: "user", content: "hi" }] },
  });
  const raw = options.events.map((event) => `data: ${JSON.stringify(event)}`).join("\n\n");
  const text = await new Response(new Response(`${raw}\n\n`).body!.pipeThrough(stream)).text();
  const frames = text
    .split("\n\n")
    .filter((frame) => frame.startsWith("data: ") && !frame.includes("[DONE]"))
    .map((frame) => JSON.parse(frame.slice(6)) as Rec);
  return { frames, text };
}

const claudeToChat = (provider: string | null = "claude") =>
  run({
    mode: "translate",
    targetFormat: FORMATS.CLAUDE,
    sourceFormat: FORMATS.OPENAI,
    provider,
    events: claudeEvents,
  });

const chatFrames = (frames: Rec[]) => frames.filter((f) => f.object === "chat.completion.chunk");

test("the flag is registered, boolean and off by default", () => {
  const flag = FEATURE_FLAG_DEFINITIONS.find((definition) => definition.key === FLAG);
  assert.ok(flag, `${FLAG} is in the flag catalog`);
  assert.equal(flag.type, "boolean");
  assert.equal(flag.defaultValue, "false");
});

describe("flag off: translated chunks keep their keys", () => {
  test("no chunk of a Claude to chat stream has a provider key", async () => {
    const { frames } = await claudeToChat();
    assert.ok(chatFrames(frames).length >= 3, "role, text and stop chunks");
    for (const frame of chatFrames(frames)) {
      assert.equal("provider" in frame, false);
      assert.ok(
        Object.keys(frame).every((key) =>
          ["id", "object", "created", "model", "choices", "usage"].includes(key)
        )
      );
    }
  });
});

describe("flag on", () => {
  beforeEach(() => {
    process.env[FLAG] = "true";
  });

  test("every chunk of a Claude to chat stream carries the resolved provider id", async () => {
    const { frames } = await claudeToChat("claude");
    const chunks = chatFrames(frames);
    assert.ok(chunks.length >= 3, "role, text and stop chunks");
    for (const chunk of chunks) assert.equal(chunk.provider, "claude");
  });

  test("the other keys of the chunks are unchanged", async () => {
    const on = chatFrames((await claudeToChat("claude")).frames).map(
      ({ provider: _p, ...rest }) => rest
    );
    delete process.env[FLAG];
    const off = chatFrames((await claudeToChat("claude")).frames);
    assert.deepEqual(
      on.map((chunk) => Object.keys(chunk)),
      off.map((chunk) => Object.keys(chunk))
    );
  });

  test("no provider id known: no field", async () => {
    for (const chunk of chatFrames((await claudeToChat(null)).frames)) {
      assert.equal("provider" in chunk, false);
    }
  });

  test("a passthrough stream is forwarded as it came", async () => {
    const { text } = await run({
      mode: "passthrough",
      targetFormat: FORMATS.OPENAI,
      sourceFormat: FORMATS.OPENAI,
      provider: "openai",
      events: openaiChunks,
    });
    assert.equal(text.includes('"provider"'), false);
  });

  test("a stream for a Claude client is not stamped", async () => {
    const { text } = await run({
      mode: "translate",
      targetFormat: FORMATS.OPENAI,
      sourceFormat: FORMATS.CLAUDE,
      provider: "openai",
      events: openaiChunks,
    });
    assert.ok(text.includes("message_start"), "the stream was translated to Claude events");
    assert.equal(text.includes('"provider"'), false);
  });
});
