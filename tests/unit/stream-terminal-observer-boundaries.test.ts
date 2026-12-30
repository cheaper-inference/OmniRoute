import assert from "node:assert/strict";
import test from "node:test";

import { createClientTerminalWatcher } from "../../open-sse/utils/streamTerminal.ts";

test("a split DONE marker requires an event boundary and stays terminal", () => {
  const watcher = createClientTerminalWatcher();
  assert.equal(watcher.note("data: [DONE] extra\n\n"), false);
  assert.equal(watcher.note("data:  [DO"), false);
  assert.equal(watcher.note("NE]  \r"), false);
  assert.equal(watcher.atBoundary(), false);
  assert.equal(watcher.note("\n\r\n"), true);
  assert.equal(watcher.note("data: {}\n\n"), true);
});

test("OpenAI recognizes a finished choice across multiple data lines", () => {
  const watcher = createClientTerminalWatcher("openai");
  assert.equal(watcher.note('data: {"choices":[{"finish_reason":null}]}\n\n'), false);
  assert.equal(watcher.note('data: {"choices":[\ndata: {"finish_reason":"stop"}]}\n\n'), true);
});

test("Claude accepts a named stop after an oversized event and a cleared event name", () => {
  const watcher = createClientTerminalWatcher("claude");
  assert.equal(watcher.note("event: " + "x".repeat(129)), false);
  assert.equal(watcher.note("message_stop\ndata: {}\n\n"), false);
  assert.equal(watcher.note("event: message_stop\nevent\ndata: {}\n\n"), false);
  assert.equal(watcher.note("event: message_stop\ndata: {}\n\n"), true);
});

test("unknown stream formats ignore provider-specific terminal events", () => {
  const watcher = createClientTerminalWatcher("custom");
  assert.equal(watcher.note('extension: ignored\ndata: {"type":"message_stop"}\n\n'), false);
  assert.equal(watcher.atBoundary(), true);
  assert.equal(watcher.note("data\ndata: [DONE]\n\n"), true);
});
