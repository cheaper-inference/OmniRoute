import assert from "node:assert/strict";
import test from "node:test";

import { extractAgentContext } from "../../open-sse/handlers/chatCore/agentContext.ts";

const instruction = {
  role: "developer",
  content: [null, 3, [], { text: false }, { text: "Working directory: /projects/demo" }],
};

test("mixed message and content arrays retain valid instruction text", () => {
  const context = extractAgentContext({ messages: [null, false, [], instruction] }, {});
  assert.equal(context.projectPath, "/projects/demo");
  assert.equal(context.projectName, "demo");
});

test("an empty messages array takes precedence over input while a non-array falls back", () => {
  assert.equal(extractAgentContext({ messages: [], input: [instruction] }, {}).projectPath, null);
  assert.equal(
    extractAgentContext({ messages: {}, input: [instruction] }, {}).projectPath,
    "/projects/demo"
  );
});

test("invalid entries still count toward the conversation scan limit", () => {
  const prefix = Array.from({ length: 11 }, () => null);
  assert.equal(
    extractAgentContext({ input: [...prefix, instruction] }, {}).projectPath,
    "/projects/demo"
  );
  assert.equal(
    extractAgentContext({ input: [...prefix, null, instruction] }, {}).projectPath,
    null
  );
});
