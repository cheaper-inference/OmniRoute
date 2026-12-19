import assert from "node:assert/strict";
import test from "node:test";
import { countTokenBreakdown } from "../../../bin/cli/runtime/tokenBreakdownContent.mjs";

const count = (body) => countTokenBreakdown(body, (text) => text.split(""));

test("counts Responses additional tools in the same bucket as root declarations", () => {
  const rootTool = { type: "function", name: "root" };
  const otherTool = { type: "function", name: "other" };
  const namespace = { type: "namespace", name: "work", tools: [otherTool] };
  const expected = count({ tools: [rootTool, otherTool, namespace] });
  const actual = count({
    tools: [rootTool],
    input: [
      { type: "additional_tools", tools: [otherTool] },
      { type: "additional_tools", tools: [namespace] },
      { type: "additional_tools", tools: "malformed" },
    ],
  });
  assert.equal(expected.categories.toolDefinitions.parts, 3);
  assert.deepEqual(actual, expected);
});

test("counts only visible Responses reasoning text in assistant messages", () => {
  const expected = count({ input: [{ role: "assistant", content: ["visible", "summary"] }] });
  const input = (encrypted_content) => ({
    input: [
      {
        type: "reasoning",
        content: [{ type: "reasoning_text", text: "visible", secret: "not counted" }],
        summary: [
          { type: "summary_text", text: "summary" },
          { type: "unknown", text: "not counted" },
          { type: "summary_text", text: {} },
        ],
        encrypted_content,
      },
      { type: "reasoning", content: "malformed", summary: null, encrypted_content },
    ],
  });
  const actual = count(input("a"));
  assert.deepEqual(actual, expected);
  assert.deepEqual(count(input("b".repeat(1000))), actual);
});
