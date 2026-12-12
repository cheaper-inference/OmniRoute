import test from "node:test";
import assert from "node:assert/strict";
import { CfStreamParser, DeltaDoubling } from "../../open-sse/executors/cloudflare-playground.ts";

// Recorded 2026-12-09 from playground.ai.cloudflare.com with @cf/mistralai/mistral-small-3.1-24b-instruct:
// every text-delta arrives twice, each copy with its own consecutive seq and no replay flag.
const CID = "chatcmpl-cfp-doubled";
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

function run(frames: string[]) {
  const p = new CfStreamParser(CID);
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
  const p = new CfStreamParser(CID);
  p.push(delta("hi", 0));
  p.push(JSON.stringify({ id: CID, type: "cf_agent_use_chat_response", done: true, body: "" }));
  assert.equal(p.text, "hi");
});
