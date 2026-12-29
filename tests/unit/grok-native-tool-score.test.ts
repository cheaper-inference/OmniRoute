import assert from "node:assert/strict";
import test from "node:test";

import { toolScore } from "../../open-sse/executors/grok-web/native-tools.ts";

function tool(name: string, key: string) {
  return { name, parameters: { properties: { [key]: { type: "string" } } } };
}

const plain = { lastUserText: "" };
const withUrl = { lastUserText: "read https://example.com" };

test("terminal and file scores distinguish command and path schemas", () => {
  const terminal = tool("bash", "command");
  const file = tool("read_file", "path");
  assert.equal(toolScore(terminal, "bash", plain), 185);
  assert.equal(toolScore(file, "bash", plain), -130);
  assert.equal(toolScore(file, "readFile", plain), 115);
  assert.equal(toolScore(terminal, "readFile", plain), -110);
});

test("explicit URL requests shift search scores toward URL fetch tools", () => {
  const search = tool("web_search", "query");
  const fetchPage = tool("web_fetch", "URL");
  assert.equal(toolScore(search, "webSearch", plain), 115);
  assert.equal(toolScore(fetchPage, "webSearch", plain), -60);
  assert.equal(toolScore(search, "webSearch", withUrl), -25);
  assert.equal(toolScore(fetchPage, "webSearch", withUrl), 225);
  assert.equal(toolScore(search, "browsePage", plain), -85);
  assert.equal(toolScore(fetchPage, "browsePage", plain), 285);
});
