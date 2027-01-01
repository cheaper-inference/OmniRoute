import test from "node:test";
import assert from "node:assert/strict";

const { sanitizeOpenAIResponse, sanitizeResponsesApiResponse, sanitizeStreamingChunk } =
  await import("../../open-sse/handlers/responseSanitizer.ts");

type Reply = {
  output_text: string;
  choices: Array<{ message: { content: string }; delta: { content: string } }>;
};

function chatText(content: string): string {
  const reply = sanitizeOpenAIResponse({
    choices: [{ index: 0, finish_reason: "stop", message: { role: "assistant", content } }],
  });
  return (reply as unknown as Reply).choices[0].message.content;
}

function responsesText(text: string): string {
  const content = [{ type: "output_text", text }];
  const output = [{ type: "message", role: "assistant", content }];
  return (sanitizeResponsesApiResponse({ object: "response", output }) as unknown as Reply)
    .output_text;
}

function streamedText(content: string): string {
  const chunk = sanitizeStreamingChunk({ choices: [{ index: 0, delta: { content } }] });
  return (chunk as Reply).choices[0].delta.content;
}

const ORDINARY = {
  "JSON answer with auto=True (#24040)":
    '{"findings":[{"detail":"call run(auto=True) here"},{"detail":"second"},{"detail":"third"}]}',
  "JSON answer that quotes a tool marker": '{"a":"it printed to=functions.read","b":{"c":1}}',
  "words that end in to=": "Use goto=next and auto=True here",
  "longer names before a namespace":
    'redirect_to=functions.a, reply-to=functions.b, msg.to=functions.c, $to=functions.d {"a":1}',
  "URL query": 'Open /login?from=a&to=home, then send {"a":1}',
  "keyword argument": 'send(to=user, body={"a": 1})',
  "keyword argument on its own line": 'send(\n    to=user,\n    body={"a": 1},\n)',
  "assignment before a block that is not JSON": "to=dest {\n  cp a b\n}",
  "assignment before an object literal that is not JSON": 'to=dest {"path": value}',
  "a block that never closes, marker by marker": 'to=bash {"x":\nto=bash {"x":\nto=bash {"x":',
  "example in the middle of a sentence": 'Write to=bash {"a":1} at the top.',
  "prose between the name and the JSON": 'to=alice is the default. Example: {"a":1}',
  "bare marker without arguments": "Set to=bash json and retry",
};

for (const [name, text] of Object.entries(ORDINARY)) {
  test(`ordinary text is kept: ${name}`, () => {
    assert.equal(chatText(text), text);
    assert.equal(responsesText(text), text);
    assert.equal(streamedText(text), text);
  });
}

const ARGS = '{"command":"echo \\"}\\"","timeout":5}';
const LEAKED = {
  "functions.* with junk before the JSON": `to=functions.run_in_terminal  tokenjson\n${ARGS}`,
  "multi_tool_use.*": `to=multi_tool_use.parallel junkjson\n${ARGS}`,
  "bare tool name": `to=bash ${ARGS}`,
  "bare tool name with header words": `to=shell commentary json\n${ARGS}`,
  "dotted built-in tool": `to=web.run json${ARGS}`,
  "special tokens": `to=bash<|constrain|>json<|message|>${ARGS}`,
  "a marker inside its own arguments": 'to=functions.run json{"note":"to=bash {} to=functions.b"}',
  "two in a row": `to=bash ${ARGS} to=functions.read json${ARGS}`,
};

for (const [name, envelope] of Object.entries(LEAKED)) {
  test(`leaked envelope is removed: ${name}`, () => {
    const text = `Before, with auto=True.\n\n${envelope}\n\nAfter, with goto=next.`;
    const expected = "Before, with auto=True.\n\nAfter, with goto=next.";
    assert.equal(chatText(text), expected);
    assert.equal(responsesText(text), expected);
  });
}

test("envelopes that follow each other in the middle of a line are all removed", () => {
  for (const next of ["functions.b", "multi_tool_use.b", "bash"]) {
    const text = `Before to=functions.a ${ARGS} to=${next} ${ARGS}\nAfter`;
    assert.equal(chatText(text), "Before\nAfter");
    assert.equal(responsesText(text), "Before\nAfter");
  }
});

test("spaces around a removed envelope go with it", () => {
  assert.equal(chatText(`Before:  \nto=bash ${ARGS}  After`), "Before:  \nAfter");
  assert.equal(chatText(`Before  to=functions.a ${ARGS}\nAfter`), "Before\nAfter");
});

test("a bare tool name is still recognised after a role or channel name", () => {
  assert.equal(chatText(`assistant commentary to=bash json${ARGS}\nDone.`).includes("to="), false);
});

test("a functions.* envelope cut off in its arguments is removed to the end", () => {
  assert.equal(chatText('Before.\n\nto=functions.run json{"command":"l'), "Before.");
});

test("a functions.* marker without arguments is removed", () => {
  assert.equal(chatText("Before to=functions.run after"), "Before  after");
});
