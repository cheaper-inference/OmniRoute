import test from "node:test";
import assert from "node:assert/strict";

const { openaiToClaudeResponse } =
  await import("../../open-sse/translator/response/openai-to-claude.ts");

type ClaudeEvent = {
  type: string;
  delta?: { type?: string; text?: string };
  content_block?: { type?: string; input?: unknown };
};

function run(chunks: string[]): ClaudeEvent[] {
  const state = {
    provider: "openai",
    toolCalls: new Map(),
    _pendingXmlToolCalls: [],
    _xmlInvokeBuffer: "",
  };
  const events: ClaudeEvent[] = [];
  const push = (out: unknown) => {
    if (out) events.push(...(out as ClaudeEvent[]));
  };
  for (const content of chunks) {
    push(
      openaiToClaudeResponse(
        {
          id: "chatcmpl-invoke-tail",
          model: "gpt-test",
          choices: [{ index: 0, delta: { content }, finish_reason: null }],
        },
        state
      )
    );
  }
  push(
    openaiToClaudeResponse(
      {
        id: "chatcmpl-invoke-tail",
        model: "gpt-test",
        choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
        usage: { prompt_tokens: 5, completion_tokens: 7, total_tokens: 12 },
      },
      state
    )
  );
  return events;
}

const textOf = (events: ClaudeEvent[]) =>
  events
    .filter((e) => e.type === "content_block_delta" && e.delta?.type === "text_delta")
    .map((e) => e.delta?.text ?? "")
    .join("");

test("an unclosed <invoke> in prose is released as text when the stream ends", () => {
  const prose = 'To call a tool, emit an <invoke name="X"> element and then close it. Done.';
  const events = run([prose]);
  assert.equal(textOf(events), prose);
});

test("an unclosed <tool_call> in prose is released as text when the stream ends", () => {
  const prose = "Wrap the JSON in <tool_call> tags, for example <tool_call>{ and so on";
  const events = run([prose]);
  assert.equal(textOf(events), prose);
});

test("a code span with a split tag head arrives in the order it was sent", () => {
  const events = run(["Use `Vec", "<", "i", "32", ">` here."]);
  assert.equal(textOf(events), "Use `Vec<i32>` here.");
});

test("a held markdown token is flushed before a held tag head when the stream ends", () => {
  const events = run(["Use `Vec", "<i"]);
  assert.equal(textOf(events), "Use `Vec<i");
});

const callOf = (events: ClaudeEvent[]) =>
  events.find((e) => e.content_block?.type === "tool_use")?.content_block;

test("a call sent in pieces right after a held markdown token is still a call", () => {
  const json = '{"name":"read_file","arguments":{"path":"a.txt"}}';
  const events = run(["Reading **", "<tool_call>", json, "</tool_call>"]);
  assert.equal(textOf(events), "Reading **");
  assert.deepEqual(callOf(events)?.input, { path: "a.txt" });
});

test("a closing envelope tag stays hidden after a held markdown token", () => {
  const head = '**<function_calls><invoke name="X">';
  const tail = "</invoke></function_calls>";
  assert.equal(textOf(run([head + tail])), "**");
  assert.equal(textOf(run([head, tail])), "**");
});

test("a long open <tool_call> is not read again for every chunk", (t) => {
  const part = "x".repeat(40);
  const chunks = [
    '<tool_call>{"name":"write_file","arguments":{"content":"',
    ...Array<string>(500).fill(part),
    '"}}</tool_call>',
  ];
  const nativeMatch = String.prototype.match;
  let charsSearched = 0;
  t.mock.method(String.prototype, "match", function (this: string, pattern: RegExp) {
    charsSearched += this.length;
    return nativeMatch.call(this, pattern);
  });
  assert.deepEqual(callOf(run(chunks))?.input, { content: part.repeat(500) });
  // One read of the whole call when it closes. Reading it for every chunk takes 500 times more.
  assert.ok(charsSearched < chunks.join("").length * 10, `${charsSearched} characters searched`);
});
