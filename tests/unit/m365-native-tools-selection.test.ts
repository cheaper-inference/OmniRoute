import assert from "node:assert/strict";
import test from "node:test";

import {
  buildM365ToolInstructions,
  parseM365ToolOutput,
} from "../../open-sse/executors/m365Protocol/tools.ts";

const tools = [
  { name: "lookup", description: "Find a book", parameters: null },
  { name: "catalog", description: "List books", parameters: null },
];

test("automatic tool selection permits ordinary answers and independent calls", () => {
  const prompt = buildM365ToolInstructions(tools, { toolChoice: "auto" });
  assert.match(prompt, /Multiple independent calls are permitted/);
  assert.match(prompt, /Answer normally when tools are unnecessary/);
  assert.match(prompt, /No shell tool is declared/);
  assert.ok(prompt.includes(JSON.stringify(tools)));
});

test("a forced function limits the instructions and parsed calls to that declaration", () => {
  const options = { toolChoice: { type: "function", function: { name: "catalog" } } };
  const prompt = buildM365ToolInstructions(tools, options);
  assert.match(prompt, /A permitted tool call is required/);
  assert.match(prompt, /catalog/);
  assert.doesNotMatch(prompt, /lookup/);
  const text = "```lookup\n{}\n```\n```catalog\n{}\n```";
  const result = parseM365ToolOutput(text, tools, options);
  assert.deepEqual(
    result.calls.map((call) => call.name),
    ["catalog"]
  );
});

test("unknown and malformed choices produce no eligible tool instructions", () => {
  for (const toolChoice of ["missing", { function: { name: 7 } }, []]) {
    assert.equal(buildM365ToolInstructions(tools, { toolChoice }), "");
  }
});

test("the text limit accepts an exact fit and rejects invalid limits before parsing", () => {
  const text = "```lookup\n{}\n```";
  const result = parseM365ToolOutput(text, tools, { maxTextLength: text.length });
  assert.deepEqual(
    result.calls.map((call) => call.name),
    ["lookup"]
  );
  for (const maxTextLength of [text.length - 1, 0, text.length + 0.5, Infinity]) {
    assert.deepEqual(parseM365ToolOutput(text, tools, { maxTextLength }), {
      text: "",
      calls: [],
      constraintViolation: "text_limit",
    });
  }
});

test("ordinary JSON arrays and unfinished source examples remain text", () => {
  for (const text of ["```json\n[1, 2]\n```", "```typescript\nconst count = 2;"]) {
    assert.deepEqual(parseM365ToolOutput(text, tools), { text, calls: [] });
  }
});

test("an unfinished shell fence is malformed only when a command tool is available", () => {
  const commandTool = {
    name: "terminal",
    description: "Terminal",
    parameters: { type: "object", properties: { command: { type: "string" } } },
  };
  const text = "```shell\n";
  assert.deepEqual(parseM365ToolOutput(text, tools), { text, calls: [] });
  assert.deepEqual(parseM365ToolOutput(text, [commandTool]), {
    text,
    calls: [],
    constraintViolation: "invalid_tool_arguments",
  });
  assert.match(buildM365ToolInstructions([commandTool]), /```terminal/);
});
