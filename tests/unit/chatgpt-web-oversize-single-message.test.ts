import test from "node:test";
import assert from "node:assert/strict";

const { prepareChatGptWebBrowserRequest } =
  await import("../../open-sse/utils/chatgptWebExecutorAdapter.ts");
const { ChatGptWebExecutor } = await import("../../open-sse/executors/chatgpt-web.ts");

const MODEL = "gpt-5.6-luna-free";
const LIMIT = 24_000;

function prepare(content: string) {
  return prepareChatGptWebBrowserRequest(MODEL, { messages: [{ role: "user", content }] });
}

test("a single user message over the prompt budget is rejected, not cut", () => {
  const big = "A".repeat(50_000) + "MIDDLE-FACT" + "B".repeat(50_000 - 11);
  assert.throws(() => prepare(big), /prompt is too large.*100000 chars.*limit 24000/);
});

test("a single user message exactly at the prompt budget is sent whole", () => {
  const text = "x".repeat(LIMIT - 11) + "MIDDLE-FACT";
  const prepared = prepare(text);
  assert.equal(prepared.prompt, text);
});

test("the prepared prompt preserves Persian text and emoji at the local character ceiling", () => {
  const paragraph = "گزارش آزمایشی 🧪 و متن راست‌به‌چپ\n";
  const text =
    paragraph.repeat(Math.floor(LIMIT / paragraph.length)) + "x".repeat(LIMIT % paragraph.length);
  assert.equal(prepare(text).prompt, text);
  assert.throws(() => prepare(text + "ا"), /prompt is too large/);
});

test("one char over the budget is rejected", () => {
  assert.throws(() => prepare("x".repeat(LIMIT + 1)), /prompt is too large/);
});

test("an astral emoji uses two prepared prompt code units", () => {
  const text = "🧪".repeat(LIMIT / 2);
  assert.equal(prepare(text).prompt, text);
  assert.throws(() => prepare(text + "🧪"), /prompt is too large.*24002 chars.*limit 24000/);
});

test("a long conversation is still compacted inside the budget", () => {
  const history = Array.from({ length: 40 }, (_, index) => ({
    role: index % 2 === 0 ? "user" : "assistant",
    content: `turn ${index} ${"x".repeat(4_000)}`,
  }));
  const prepared = prepareChatGptWebBrowserRequest(MODEL, {
    messages: [...history, { role: "user", content: "FINAL-QUESTION" }],
  });
  assert.ok(prepared.prompt.length <= LIMIT);
  assert.match(prepared.prompt, /FINAL-QUESTION/);
});

test("the executor answers an oversize single message with a 400 and starts no browser turn", async () => {
  let turns = 0;
  const executor = new ChatGptWebExecutor({
    runTurn: async () => {
      turns += 1;
      throw new Error("unexpected turn");
    },
  });
  const result = await executor.execute({
    model: MODEL,
    body: { messages: [{ role: "user", content: "y".repeat(LIMIT + 500) }] },
    stream: false,
    credentials: { connectionId: "oversize-single", providerSpecificData: {} },
    signal: null,
  } as never);
  assert.equal(result.response.status, 400);
  assert.match(await result.response.text(), /prompt is too large/);
  assert.equal(turns, 0);
});
