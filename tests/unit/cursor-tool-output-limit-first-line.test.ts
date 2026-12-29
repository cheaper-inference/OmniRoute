import assert from "node:assert/strict";
import { test } from "node:test";

import { fitCursorToolOutput } from "../../open-sse/utils/cursorAgentProtobuf/toolOutputLimit";

test("an oversized first line drops a split UTF-8 character and reports only complete bytes", () => {
  // A 1024-byte cap leaves 512 bytes after reserving space for the notice.
  const prefix = "a".repeat(510);
  const input = prefix + "🪐" + "b".repeat(600) + "\nsecond line";
  const result = fitCursorToolOutput(input, 1024);
  assert.equal(result.truncated, true);
  assert.ok(Buffer.byteLength(result.text) <= 1024);
  const [body, notice] = result.text.split("\n\n");
  assert.equal(body, prefix);
  assert.ok(notice.includes("first 510 of " + Buffer.byteLength(input) + " bytes"));
  assert.ok(!result.text.includes("second line"));
});

test("an oversized single line keeps a complete character ending at the byte boundary", () => {
  const prefix = "🪐".repeat(128);
  const result = fitCursorToolOutput(prefix + "b".repeat(600), 1024);
  assert.equal(result.truncated, true);
  assert.equal(result.text.split("\n\n")[0], prefix);
  assert.match(result.text, /first 512 of 1112 bytes/);
  assert.ok(Buffer.byteLength(result.text) <= 1024);
});
