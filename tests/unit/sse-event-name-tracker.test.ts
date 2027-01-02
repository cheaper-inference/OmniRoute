import test from "node:test";
import assert from "node:assert/strict";

import { createSseEventNameTracker } from "../../open-sse/utils/sseEventName.ts";

test("sse event name: the event line names the next data payload", () => {
  const names = createSseEventNameTracker();
  assert.equal(names.consume("id: 1"), false);
  assert.equal(names.consume("event: token"), true);
  const payload: Record<string, unknown> = { message: { content: "hi" } };
  names.tag("data: {}", payload);
  assert.equal(payload._eventType, "token");
});

test("sse event name: the name belongs to one event only", () => {
  const names = createSseEventNameTracker();
  names.consume("event: result");
  names.tag("data: {}", {});
  const next: Record<string, unknown> = {};
  names.tag("data: {}", next);
  assert.equal(next._eventType, undefined);
});

test("sse event name: a blank line clears a name no data line used", () => {
  const names = createSseEventNameTracker();
  names.consume("event: result");
  assert.equal(names.consume(""), true);
  const payload: Record<string, unknown> = {};
  names.tag("data: {}", payload);
  assert.equal(payload._eventType, undefined);
});

test("sse event name: a data line that does not parse still clears the name", () => {
  const names = createSseEventNameTracker();
  names.consume("event: token");
  names.tag("data: {not json", null);
  const payload: Record<string, unknown> = {};
  names.tag("data: {}", payload);
  assert.equal(payload._eventType, undefined);
});

test("sse event name: id and comment lines between event and data keep the name", () => {
  const names = createSseEventNameTracker();
  names.consume("event: token");
  names.tag("id: 7", null);
  names.tag(": keepalive", null);
  const payload: Record<string, unknown> = {};
  names.tag("data: {}", payload);
  assert.equal(payload._eventType, "token");
});

test("sse event name: of two event lines before one data line, the last wins", () => {
  const names = createSseEventNameTracker();
  names.consume("event: result");
  names.consume("event: token");
  const payload: Record<string, unknown> = {};
  names.tag("data: {}", payload);
  assert.equal(payload._eventType, "token");
});

test("sse event name: a name already in the payload is not overwritten", () => {
  const names = createSseEventNameTracker();
  names.consume("event: token");
  const payload: Record<string, unknown> = { _eventType: "result" };
  names.tag("data: {}", payload);
  assert.equal(payload._eventType, "result");
});

test("array and scalar data consume the event name without being tagged", () => {
  for (const payload of [["hi"], "hi"]) {
    const names = createSseEventNameTracker();
    names.consume("event: token");
    assert.doesNotThrow(() => names.tag(`data: ${JSON.stringify(payload)}`, payload));
    if (Array.isArray(payload)) assert.deepEqual(payload, ["hi"]);

    const next = {};
    names.tag("data: {}", next);
    assert.deepEqual(next, {});
  }
});
