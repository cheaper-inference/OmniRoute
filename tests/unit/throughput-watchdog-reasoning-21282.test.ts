/**
 * Regression test for #21282:
 * ThroughputWatchdog must recognize reasoning deltas across OpenAI Chat Completions
 * formats (reasoning_content, reasoning, thought, thinking, reasoning_text, reasoning_details)
 * and must not disarm protectedPhase on subsequent zero-byte / empty deltas or heartbeats.
 */

import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { createThroughputWatchdog } from "../../open-sse/services/throughputWatchdog.ts";

const heartbeat = 'event: ping\ndata: {"type":"ping"}\n\n';
const emptyDelta = 'data: {"choices":[{"delta":{}}]}\n\n';
const roleDelta = 'data: {"choices":[{"delta":{"role":"assistant"}}]}\n\n';
const usageFrame = 'data: {"usage":{"prompt_tokens":10,"completion_tokens":5}}\n\n';

describe("ThroughputWatchdog reasoning stream protection (#21282)", () => {
  it("protects long reasoning streams with reasoning_content deltas across zero-byte frames", () => {
    let now = 0;
    const watchdog = createThroughputWatchdog({
      enabled: true,
      warmupMs: 30_000,
      windowMs: 30_000,
      minUsefulBytesPerSecond: 1,
      minUsefulBytes: 1,
      now: () => now,
    });

    // Initial role frame at t=0
    assert.equal(watchdog.observe(roleDelta).abort, false);

    // Stream reasoning frames
    now = 5_000;
    const reasoningChunk =
      'data: {"choices":[{"delta":{"reasoning_content":"Step 1: Analyzing..."}}]}\n\n';
    const decision1 = watchdog.observe(reasoningChunk);
    assert.equal(decision1.abort, false);
    assert.equal(decision1.protectedPhase, true);

    // Empty delta arriving during reasoning pause
    now = 10_000;
    const decision2 = watchdog.observe(emptyDelta);
    assert.equal(decision2.abort, false);
    assert.equal(decision2.protectedPhase, true, "empty delta must not clear protectedPhase");

    // Intervening keep-alives and usage frames well beyond warmup + window (t = 120s)
    now = 70_000;
    assert.equal(watchdog.observe(heartbeat).abort, false);
    assert.equal(watchdog.observe(heartbeat).protectedPhase, true);

    now = 120_000;
    const decisionLong = watchdog.observe(usageFrame);
    assert.equal(
      decisionLong.abort,
      false,
      "long thinking phase with empty frames must not be aborted"
    );
    assert.equal(decisionLong.protectedPhase, true);

    // Assistant content starts: useful text disarms protected phase
    now = 125_000;
    const contentChunk = 'data: {"choices":[{"delta":{"content":"Here is the answer."}}]}\n\n';
    const decisionContent = watchdog.observe(contentChunk);
    assert.equal(decisionContent.abort, false);
    assert.equal(decisionContent.protectedPhase, false, "useful text ends protected phase");
    assert.ok(decisionContent.usefulBytes > 0);
  });

  it("recognizes wire aliases for reasoning (thought, thinking, reasoning_text, reasoning_details)", () => {
    const aliases = [
      { field: "thought", payload: { choices: [{ delta: { thought: "deep thought" } }] } },
      { field: "thinking", payload: { choices: [{ delta: { thinking: "analyzing" } }] } },
      {
        field: "reasoning_text",
        payload: { choices: [{ delta: { reasoning_text: "evaluating" } }] },
      },
      {
        field: "reasoning_details",
        payload: { choices: [{ delta: { reasoning_details: [{ text: "proof step" }] } }] },
      },
      {
        field: "reasoning_details (encrypted)",
        payload: {
          choices: [
            { delta: { reasoning_details: [{ type: "reasoning.encrypted", data: "opaque" }] } },
          ],
        },
      },
    ];

    for (const { field, payload } of aliases) {
      let now = 0;
      const watchdog = createThroughputWatchdog({
        enabled: true,
        warmupMs: 10_000,
        windowMs: 10_000,
        minUsefulBytesPerSecond: 1,
        now: () => now,
      });

      const sseChunk = `data: ${JSON.stringify(payload)}\n\n`;
      const decision = watchdog.observe(sseChunk);
      assert.equal(
        decision.protectedPhase,
        true,
        `reasoning alias "${field}" must trigger protectedPhase`
      );

      // Now advance past warmup + window with empty deltas
      now = 35_000;
      const delayed = watchdog.observe(emptyDelta);
      assert.equal(
        delayed.abort,
        false,
        `reasoning alias "${field}" must prevent abort after time passes`
      );
    }
  });

  it("correctly aborts when stream stalls after text content resumes", () => {
    let now = 0;
    const watchdog = createThroughputWatchdog({
      enabled: true,
      warmupMs: 10_000,
      windowMs: 10_000,
      minUsefulBytesPerSecond: 10,
      minUsefulBytes: 1,
      now: () => now,
    });

    // Start with reasoning
    watchdog.observe('data: {"choices":[{"delta":{"reasoning_content":"thinking"}}]}\n\n');
    // Content starts
    now = 5_000;
    watchdog.observe('data: {"choices":[{"delta":{"content":"start"}}]}\n\n');

    // Stream stalls completely after text started
    now = 30_000;
    const stalled = watchdog.observe(heartbeat);
    assert.equal(stalled.abort, true, "stream stalled after text must abort normally");
    assert.equal(stalled.reason, "throughput_too_low");
  });

  it("waits a full window of output when text arrives after reasoning and a long pause", () => {
    let now = 0;
    const watchdog = createThroughputWatchdog({
      enabled: true,
      warmupMs: 10_000,
      windowMs: 10_000,
      minUsefulBytesPerSecond: 10,
      minUsefulBytes: 1,
      now: () => now,
    });

    watchdog.observe('data: {"choices":[{"delta":{"reasoning_content":"thinking"}}]}\n\n');

    // The first text arrives after a pause longer than the window.
    now = 50_000;
    const firstText = watchdog.observe('data: {"choices":[{"delta":{"content":"start"}}]}\n\n');
    assert.equal(firstText.protectedPhase, false);
    assert.equal(firstText.abort, false, "the first text must not be judged on an empty window");

    // A full window after the text, the stream is still too slow: abort.
    now = 60_000;
    const stalled = watchdog.observe(heartbeat);
    assert.equal(stalled.abort, true, "a slow stream is judged once a full window has passed");
  });

  it("waits a full window of output when reasoning and text arrive in the same chunk", () => {
    let now = 0;
    const watchdog = createThroughputWatchdog({
      enabled: true,
      warmupMs: 10_000,
      windowMs: 10_000,
      minUsefulBytesPerSecond: 10,
      minUsefulBytes: 1,
      now: () => now,
    });

    watchdog.observe('data: {"choices":[{"delta":{"reasoning_content":"thinking"}}]}\n\n');

    now = 50_000;
    const mixed = watchdog.observe(
      'data: {"choices":[{"delta":{"reasoning_content":"last step"}}]}\n\n' +
        'data: {"choices":[{"delta":{"content":"start"}}]}\n\n'
    );
    assert.equal(mixed.protectedPhase, false);
    assert.equal(
      mixed.abort,
      false,
      "text that ends reasoning in the same chunk starts a new window"
    );

    now = 60_000;
    assert.equal(watchdog.observe(heartbeat).abort, true);
  });
});
