import assert from "node:assert/strict";
import test from "node:test";
import { parseDevinToolRequest } from "../../open-sse/executors/devin-agentic/toolParser.ts";

function parseItems(items: unknown[]) {
  const payload = JSON.stringify({ name: "lookup", arguments: { items } });
  const request = parseDevinToolRequest(`<tool>${payload}</tool>`, [{ name: "lookup" }]);
  assert.ok(request);
  return request;
}

test("Devin tool IDs ignore object key order inside mixed arrays", () => {
  const items = [null, { z: 2, a: 1 }, ["a", 3], []];
  const request = parseItems(items);
  assert.deepEqual(request.input, { items });
  assert.equal(request.id, parseItems([null, { a: 1, z: 2 }, ["a", 3], []]).id);
});

test("Devin tool IDs preserve nested array order", () => {
  assert.notEqual(parseItems([[true, false]]).id, parseItems([[false, true]]).id);
});
