import test from "node:test";
import assert from "node:assert/strict";
import {
  CfStreamParser,
  CloudflarePlaygroundExecutor,
  DeltaDoubling,
  type CfTransport,
  type CfTransportStartResult,
} from "../../open-sse/executors/cloudflare-playground.ts";

// Recorded 2026-12-09 from playground.ai.cloudflare.com with @cf/mistralai/mistral-small-3.1-24b-instruct:
// every text-delta arrives twice, each copy with its own consecutive seq and no replay flag.
const CID = "chatcmpl-cfp-doubled";
const MODEL = "@cf/mistralai/mistral-small-3.1-24b-instruct";
const frame = (body: unknown, extra: Record<string, unknown> = {}) =>
  JSON.stringify({
    id: CID,
    type: "cf_agent_use_chat_response",
    body: JSON.stringify(body),
    done: false,
    ...extra,
  });
const delta = (d: string, seq: number, type = "text-delta") =>
  frame({ type, id: "t1", delta: d }, { seq });
const end = (seq: number, type = "text-end") => frame({ type, id: "t1" }, { seq });

function run(frames: string[], model = MODEL) {
  const p = new CfStreamParser(CID, model);
  const content: string[] = [];
  const reasoning: string[] = [];
  for (const f of frames) {
    const ev = p.push(f);
    if (ev?.type === "content") content.push(ev.value!);
    if (ev?.type === "reasoning") reasoning.push(ev.value!);
  }
  return {
    content: content.join(""),
    reasoning: reasoning.join(""),
    text: p.text,
    reasoningText: p.reasoningText,
  };
}

test("a doubled stream (P P ONG ONG) comes out once: PONG, not PPONGONG", () => {
  const got = run([delta("P", 3), delta("P", 4), delta("ONG", 5), delta("ONG", 6), end(7)]);
  assert.equal(got.content, "PONG");
  assert.equal(got.text, "PONG");
});

test("a longer doubled stream, recorded: 1 2 3 4 5", () => {
  const toks = ["1", " ", "2", " ", "3", " ", "4", " ", "5"];
  const frames = toks.flatMap((t, i) => [delta(t, 2 + 2 * i), delta(t, 3 + 2 * i)]);
  assert.equal(run([...frames, end(99)]).content, "1 2 3 4 5");
});

test("one legit repeated token is kept: ha ha", () => {
  assert.equal(run([delta("ha", 0), delta("ha", 1), end(2)]).content, "haha");
});

test("a normal stream is untouched and its first pair being equal proves nothing", () => {
  assert.equal(
    run([delta("a", 0), delta("a", 1), delta("b", 2), delta("c", 3), delta("d", 4), end(5)])
      .content,
    "aabcd"
  );
});

test("a pair that stops matching ends doubled mode and keeps its text", () => {
  const d = new DeltaDoubling();
  const out = ["x", "x", "y", "y", "z", "w", "v"].map((t) => d.push(t)).join("") + d.flush();
  assert.equal(out, "xyzwv");
});

test("reasoning deltas are deduplicated the same way, separately from content", () => {
  const got = run([
    delta("th", 0, "reasoning-delta"),
    delta("th", 1, "reasoning-delta"),
    delta("ink", 2, "reasoning-delta"),
    delta("ink", 3, "reasoning-delta"),
    end(4, "reasoning-end"),
    delta("ok", 5),
    end(6),
  ]);
  assert.equal(got.reasoning, "think");
  assert.equal(got.content, "ok");
});

test("text held at a done frame without text-end still reaches the non-stream text", () => {
  const p = new CfStreamParser(CID, MODEL);
  p.push(delta("hi", 0));
  p.push(JSON.stringify({ id: CID, type: "cf_agent_use_chat_response", done: true, body: "" }));
  assert.equal(p.text, "hi");
});

test("a model that was not recorded doubling keeps a reply that starts 1 1 0 0", () => {
  const frames = [delta("1", 0), delta("1", 1), delta("0", 2), delta("0", 3), end(4)];
  for (const model of ["@cf/zai-org/glm-4.7-flash", "zai-org/glm-4.7-flash", ""]) {
    const got = run(frames, model);
    assert.equal(got.content, "1100", model);
    assert.equal(got.text, "1100", model);
  }
});

test("each of the three recorded models, with or without @cf/, still drops the copies", () => {
  const frames = [delta("P", 3), delta("P", 4), delta("ONG", 5), delta("ONG", 6), end(7)];
  for (const id of [
    "mistralai/mistral-small-3.1-24b-instruct",
    "meta/llama-4-scout-17b-16e-instruct",
    "qwen/qwen2.5-coder-32b-instruct",
  ]) {
    assert.equal(run(frames, id).content, "PONG", id);
    assert.equal(run(frames, `@cf/${id}`).content, "PONG", `@cf/${id}`);
  }
});

// ── Streaming: the executor over a fake transport ────────────────────────────

class FakeTransport implements CfTransport {
  constructor(private framesList: string[]) {}
  async start(): Promise<CfTransportStartResult> {
    return { ok: true };
  }
  async *frames(): AsyncGenerator<string> {
    for (const f of this.framesList) yield f;
  }
  async close(): Promise<void> {}
}

const chatFrame = (chatId: string, body: unknown, seq?: number) =>
  JSON.stringify({
    id: chatId,
    type: "cf_agent_use_chat_response",
    body: JSON.stringify(body),
    done: false,
    ...(seq === undefined ? {} : { seq }),
  });
const doneFrame = (chatId: string) =>
  JSON.stringify({ id: chatId, type: "cf_agent_use_chat_response", done: true, body: "" });

async function streamChunks(model: string, build: (chatId: string) => string[]) {
  const executor = new CloudflarePlaygroundExecutor((chatId) => new FakeTransport(build(chatId)));
  const result = await executor.execute({
    body: { model, messages: [{ role: "user", content: "hi" }] },
    credentials: {},
    signal: null,
    stream: true,
  } as unknown as Parameters<CloudflarePlaygroundExecutor["execute"]>[0]);
  const raw = await result.response.text();
  assert.ok(raw.endsWith("data: [DONE]\n\n"), "stream must end with [DONE]");
  const chunks = raw
    .split("\n")
    .filter((line) => line.startsWith("data: ") && line !== "data: [DONE]")
    .map((line) => JSON.parse(line.slice(6)));
  const join = (key: string) =>
    chunks
      .map((c) => c.choices?.[0]?.delta?.[key])
      .filter(Boolean)
      .join("");
  return { raw, chunks, content: join("content"), reasoning: join("reasoning_content") };
}

/** Index of every chunk that carries a finish_reason. */
const finishIndexes = (chunks: unknown[]) =>
  chunks.flatMap((c, i) =>
    (c as { choices?: Array<{ finish_reason?: string | null }> }).choices?.[0]?.finish_reason
      ? [i]
      : []
  );

test("streaming: text still held when done arrives (no text-end) reaches the client before finish", async () => {
  // Real frame order: text-delta* -> finish-step -> finish -> done, with no text-end.
  const got = await streamChunks("mistralai/mistral-small-3.1-24b-instruct", (id) => [
    chatFrame(id, { type: "start" }),
    chatFrame(id, { type: "text-delta", id: "t1", delta: "ha" }, 0),
    chatFrame(id, { type: "text-delta", id: "t1", delta: "ha" }, 1),
    chatFrame(id, { type: "finish-step" }),
    chatFrame(id, { type: "finish", messageMetadata: { finishReason: "stop" } }),
    doneFrame(id),
  ]);
  assert.equal(got.content, "haha");
  const lastContent = got.chunks.findLastIndex((c) => c.choices?.[0]?.delta?.content);
  const finish = got.chunks.findIndex((c) => c.choices?.[0]?.finish_reason === "stop");
  assert.ok(
    finish > lastContent,
    `finish chunk (${finish}) must come after the content (${lastContent})`
  );
  // Exactly one finish chunk, the last one, and only then [DONE].
  assert.deepEqual(finishIndexes(got.chunks), [got.chunks.length - 1]);
  assert.equal(got.chunks.at(-1).choices[0].finish_reason, "stop");
  assert.ok(
    got.raw.indexOf('"finish_reason":"stop"') < got.raw.indexOf("data: [DONE]"),
    "the finish chunk comes before [DONE]"
  );
});

test("streaming: reasoning still held when done arrives (no reasoning-end) reaches the client", async () => {
  const got = await streamChunks("qwen/qwen2.5-coder-32b-instruct", (id) => [
    chatFrame(id, { type: "start" }),
    chatFrame(id, { type: "reasoning-delta", id: "r1", delta: "th" }, 0),
    chatFrame(id, { type: "reasoning-delta", id: "r1", delta: "th" }, 1),
    doneFrame(id),
  ]);
  assert.equal(got.reasoning, "thth");
  assert.equal(got.content, "");
});

test("streaming: the executor runs the detector only for a recorded model", async () => {
  const frames = (id: string) => [
    chatFrame(id, { type: "start" }),
    ...["P", "P", "ONG", "ONG"].map((d, i) =>
      chatFrame(id, { type: "text-delta", id: "t1", delta: d }, i)
    ),
    chatFrame(id, { type: "finish", messageMetadata: { finishReason: "stop" } }),
    doneFrame(id),
  ];
  assert.equal((await streamChunks("meta/llama-4-scout-17b-16e-instruct", frames)).content, "PONG");
  assert.equal((await streamChunks("zai-org/glm-4.7-flash", frames)).content, "PPONGONG");
});

/** A transport that stops before its last frames until the test releases them. */
class GatedTransport implements CfTransport {
  release: () => void = () => {};
  private gate = new Promise<void>((resolve) => (this.release = resolve));
  constructor(
    private before: string[],
    private after: string[]
  ) {}
  async start(): Promise<CfTransportStartResult> {
    return { ok: true };
  }
  async *frames(): AsyncGenerator<string> {
    for (const f of this.before) yield f;
    await this.gate;
    for (const f of this.after) yield f;
  }
  async close(): Promise<void> {}
}

test(
  "streaming control: with nothing held, content goes out as it comes, once, with a single finish chunk",
  { timeout: 10_000 },
  async () => {
    let transport: GatedTransport | null = null;
    const executor = new CloudflarePlaygroundExecutor((id) => {
      transport = new GatedTransport(
        [
          chatFrame(id, { type: "start" }),
          chatFrame(id, { type: "text-delta", id: "t1", delta: "Hello " }, 0),
          chatFrame(id, { type: "text-delta", id: "t1", delta: "world!" }, 1),
          chatFrame(id, { type: "finish-step" }),
          chatFrame(id, { type: "finish", messageMetadata: { finishReason: "stop" } }),
        ],
        [doneFrame(id)]
      );
      return transport;
    });
    const result = await executor.execute({
      body: {
        model: "mistralai/mistral-small-3.1-24b-instruct",
        messages: [{ role: "user", content: "hi" }],
      },
      credentials: {},
      signal: null,
      stream: true,
    } as unknown as Parameters<CloudflarePlaygroundExecutor["execute"]>[0]);
    const reader = result.response.body!.getReader();
    const decoder = new TextDecoder();
    let raw = "";
    // Both deltas reach the client before the upstream sends done: nothing is held back.
    while (!raw.includes('"content":"world!"')) {
      const { value, done } = await reader.read();
      assert.equal(done, false, "the stream ended before the content arrived");
      raw += decoder.decode(value, { stream: true });
    }
    (transport as GatedTransport | null)?.release();
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      raw += decoder.decode(value, { stream: true });
    }
    assert.ok(raw.endsWith("data: [DONE]\n\n"), "stream must end with [DONE]");
    const chunks = raw
      .split("\n")
      .filter((line) => line.startsWith("data: ") && line !== "data: [DONE]")
      .map((line) => JSON.parse(line.slice(6)));
    const contents = chunks.map((c) => c.choices?.[0]?.delta?.content).filter(Boolean);
    assert.deepEqual(contents, ["Hello ", "world!"], "each delta once, in order");
    assert.deepEqual(finishIndexes(chunks), [chunks.length - 1], "one finish chunk, the last");
    assert.equal(chunks.at(-1).choices[0].finish_reason, "stop");
  }
);
