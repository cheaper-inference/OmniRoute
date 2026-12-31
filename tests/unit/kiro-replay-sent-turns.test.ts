import test from "node:test";
import assert from "node:assert/strict";

import { buildKiroPayload } from "../../open-sse/translator/request/openai-to-kiro.ts";
import {
  KIRO_REPLAY_MAX_CONVERSATIONS,
  KIRO_REPLAY_SENT_TURNS_FLAG,
  KIRO_REPLAY_TTL_MS,
  replayKiroSentTurns,
  resetKiroReplayStore,
} from "../../open-sse/translator/request/openai-to-kiro/replayStore.ts";

const MODEL = "claude-sonnet-5";
const TOOLS = [
  {
    type: "function",
    function: {
      name: "big_tool",
      description: "D".repeat(10200),
      parameters: { type: "object", properties: {} },
    },
  },
  {
    type: "function",
    function: { name: "small_tool", description: "small", parameters: { type: "object" } },
  },
];

type Turn = {
  userInputMessage?: { content: string };
  assistantResponseMessage?: { content: string };
};
type Sent = {
  conversationState: { history: Turn[]; currentMessage: { userInputMessage: { content: string } } };
};

const build = (messages: unknown[], connectionId = "conn-a"): Sent =>
  buildKiroPayload(
    MODEL,
    {
      messages: structuredClone(messages),
      tools: structuredClone(TOOLS),
      reasoning_effort: "high",
    },
    true,
    { _connectionId: connectionId }
  ) as Sent;

// Everything the model was shown, in order: history, then the current turn.
const transcript = (p: Sent): string[] =>
  [
    ...p.conversationState.history,
    { userInputMessage: p.conversationState.currentMessage.userInputMessage },
  ].map((t) => (t.userInputMessage ?? t.assistantResponseMessage)!.content);

const U1 = { role: "user", content: "hello" };
const A1 = { role: "assistant", content: "hi there" };
const U2 = { role: "user", content: "and now?" };
const A2 = { role: "assistant", content: "sure" };
const U3 = { role: "user", content: "last one" };

async function threeCalls() {
  const c1 = build([U1]);
  await new Promise((r) => setTimeout(r, 5)); // the clock line must move between calls
  const c2 = build([U1, A1, U2]);
  await new Promise((r) => setTimeout(r, 5));
  const c3 = build([U1, A1, U2, A2, U3]);
  return [c1, c2, c3].map(transcript);
}

test.beforeEach(() => {
  resetKiroReplayStore();
  delete process.env[KIRO_REPLAY_SENT_TURNS_FLAG];
});
test.after(() => {
  delete process.env[KIRO_REPLAY_SENT_TURNS_FLAG];
});

test("flag off: an earlier turn loses its injected lines on the next call (old behaviour pinned)", async () => {
  const [t1, t2, t3] = await threeCalls();
  assert.match(
    t1[0],
    /^<thinking_mode>enabled<\/thinking_mode>[\s\S]*# Tool Documentation[\s\S]*\[Context: Current time is /
  );
  assert.ok(!t2[0].includes("<thinking_mode>"));
  assert.ok(!t2[0].includes("[Context: Current time is"));
  assert.ok(!t3[2].includes("[Context: Current time is"));
  assert.notEqual(t2[0], t1[0]);
});

test("flag on: three calls, every earlier turn keeps the bytes it was first sent with", async () => {
  process.env[KIRO_REPLAY_SENT_TURNS_FLAG] = "true";
  const [t1, t2, t3] = await threeCalls();
  assert.equal(t1.length, 1);
  assert.equal(t2.length, 3);
  assert.equal(t3.length, 5);
  // call 2 starts with exactly what call 1 sent, call 3 with exactly what call 2 sent
  assert.deepEqual(t2.slice(0, 1), t1);
  assert.deepEqual(t3.slice(0, 3), t2);
  // and the injected lines are really there (not an empty prefix match)
  assert.match(t3[0], /^<thinking_mode>enabled<\/thinking_mode>/);
  assert.ok(t3[0].includes("# Tool Documentation"));
  assert.ok(t3[0].includes("[Context: Current time is"));
  assert.ok(t3[2].includes("[Context: Current time is"));
  // the user's own text is untouched
  assert.ok(t3[0].endsWith("hello"));
  assert.ok(t3[2].endsWith("and now?"));
});

test("flag on: a turn the client changed is not replayed", () => {
  process.env[KIRO_REPLAY_SENT_TURNS_FLAG] = "true";
  build([U1]);
  const edited = transcript(build([{ role: "user", content: "hello (edited)" }, A1, U2]));
  assert.ok(!edited[0].includes("[Context: Current time is"));
  assert.ok(edited[0].endsWith("hello (edited)"));
});

test("flag on: another connection does not replay this connection's lines", () => {
  process.env[KIRO_REPLAY_SENT_TURNS_FLAG] = "true";
  build([U1], "conn-a");
  const other = transcript(build([U1, A1, U2], "conn-b"));
  assert.ok(!other[0].includes("[Context: Current time is"));
});

test("flag on: a non-adaptive model replays only the clock line", () => {
  process.env[KIRO_REPLAY_SENT_TURNS_FLAG] = "true";
  const run = (messages: unknown[]) =>
    buildKiroPayload(
      "claude-sonnet-4.5",
      { messages: structuredClone(messages), reasoning_effort: "high" },
      true,
      {}
    ) as Sent;
  const first = transcript(run([U1]));
  const second = transcript(run([U1, A1, U2]));
  assert.ok(!first[0].includes("<thinking_mode>"));
  assert.equal(second[0], first[0]);
});

test("store: the oldest conversation is dropped over the cap and idle ones expire", () => {
  const history = () => [{ userInputMessage: { content: "x" } }];
  const cur = { form: "x", toolResults: undefined, docsLen: 0, directive: "D", clock: "C" };
  const replayed = (key: string, now: number) => {
    const h = history();
    replayKiroSentTurns(key, h, cur, now);
    return h[0].userInputMessage.content; // "DCx" = stored lines were put back, "x" = nothing stored
  };
  const t0 = 1_000_000;
  for (let i = 0; i <= KIRO_REPLAY_MAX_CONVERSATIONS; i++)
    replayKiroSentTurns(`k${i}`, [], cur, t0 + i);
  assert.equal(replayed("k1", t0 + 1000), "DCx"); // still stored
  assert.equal(replayed("k0", t0 + 1001), "x"); // evicted: it was the least recently used
  replayKiroSentTurns("ttl", [], cur, t0 + 2000);
  assert.equal(replayed("ttl", t0 + 2000 + KIRO_REPLAY_TTL_MS + 1), "x");
});
