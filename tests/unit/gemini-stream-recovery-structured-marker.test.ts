import test from "node:test";
import assert from "node:assert/strict";

const { hasTerminalMarker } = await import("../../open-sse/services/streamRecovery.ts");

const enc = (s: string) => new TextEncoder().encode(s);

test("hasTerminalMarker: Gemini SSE finishReason is a terminal marker", () => {
  const body =
    'data: {"candidates":[{"content":{"role":"model","parts":[{"text":"hi"}]},"finishReason":"STOP"}]}\n\n';
  assert.equal(hasTerminalMarker(enc(body)), true);
});

test("hasTerminalMarker: Cloud Code response wrapper with candidates finishReason is terminal", () => {
  const body =
    'data: {"response":{"candidates":[{"content":{"role":"model","parts":[{"text":"hi"}]},"finishReason":"STOP"}]}}\n\n';
  assert.equal(hasTerminalMarker(enc(body)), true);
});

test("hasTerminalMarker: finishReason text inside a quoted model part is not metadata", () => {
  const body =
    'data: {"candidates":[{"content":{"role":"model","parts":[{"text":"{\\"finishReason\\":\\"STOP\\"}"}]}}]}\n\n';
  assert.equal(hasTerminalMarker(enc(body)), false);
});

test("hasTerminalMarker: FINISH_REASON_UNSPECIFIED is not a terminal marker", () => {
  const body =
    'data: {"candidates":[{"content":{"role":"model","parts":[{"text":"partial"}]},"finishReason":"FINISH_REASON_UNSPECIFIED"}]}\n\n';
  assert.equal(hasTerminalMarker(enc(body)), false);
});

test("hasTerminalMarker: incomplete SSE event without frame separator is not terminal", () => {
  const body =
    'data: {"candidates":[{"content":{"role":"model","parts":[{"text":"partial"}]},"finishReason":"STOP"}]}';
  assert.equal(hasTerminalMarker(enc(body)), false);
});
