import { after, test } from "node:test";
import assert from "node:assert/strict";

import {
  createRecoverableStream,
  scanOpenAiSseText,
} from "../../open-sse/services/streamRecovery.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

// #21283: a chat stream cut after the model sent only reasoning (`reasoning_content`, no
// answer text, no finish_reason) used to be refused with `not-continuable` at attempt 0 and
// surfaced to the client as a terminal error. canContinue() needs answer text, and the
// re-send of an unrendered cut treated rendered reasoning as content. On the chat format the
// turn is now re-sent once with an empty prefill; the Responses format keeps the #16377 rule.

after(() => {
  resetDbInstance();
});

const enc = new TextEncoder();

function steppingClock() {
  let t = 0;
  return () => {
    t += 1000;
    return t;
  };
}

function streamFrom(chunks: string[], opts: { truncateError?: Error } = {}) {
  let i = 0;
  return new ReadableStream<Uint8Array>({
    pull(controller) {
      if (i < chunks.length) {
        controller.enqueue(enc.encode(chunks[i++]));
        return;
      }
      if (opts.truncateError) controller.error(opts.truncateError);
      else controller.close();
    },
  });
}

async function readAll(
  stream: ReadableStream<Uint8Array>
): Promise<{ text: string; errored: Error | null }> {
  const reader = stream.getReader();
  const dec = new TextDecoder();
  let text = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) text += dec.decode(value, { stream: true });
    }
    return { text, errored: null };
  } catch (error) {
    return { text, errored: error as Error };
  }
}

const reset = () => Object.assign(new Error("terminated"), { code: "ECONNRESET" });
const ROLE = 'data: {"choices":[{"delta":{"role":"assistant"}}]}\n\n';
const reasoning = (s: string) =>
  `data: {"choices":[{"delta":{"reasoning_content":${JSON.stringify(s)}}}]}\n\n`;
const content = (s: string) => `data: {"choices":[{"delta":{"content":${JSON.stringify(s)}}}]}\n\n`;
const STOP = 'data: {"choices":[{"delta":{},"finish_reason":"stop"}]}\n\n';
const TOOL_CALL =
  'data: {"choices":[{"delta":{"tool_calls":[{"index":0,"id":"call_1","type":"function","function":{"name":"lookup","arguments":"{}"}}]}}]}\n\n';
const summaryDelta = (delta: string) =>
  `data: ${JSON.stringify({ type: "response.reasoning_summary_text.delta", item_id: "rs_1", output_index: 0, summary_index: 0, delta })}\n\n`;

type Outcome = { attempt?: number; outcome?: string; reason?: string };

async function run(
  chunks: string[],
  opts: { truncateError?: Error; continuation?: () => ReadableStream<Uint8Array> } = {}
) {
  const outcomes: Outcome[] = [];
  const continueArgs: string[] = [];
  const continuation =
    opts.continuation ??
    (() =>
      streamFrom([
        ROLE,
        reasoning("Thinking again. "),
        content("The answer is 42."),
        STOP,
        "data: [DONE]\n\n",
      ]));
  const stream = createRecoverableStream(
    streamFrom(chunks, { truncateError: opts.truncateError }),
    async () => null,
    {
      finalize: () => {},
      now: steppingClock(),
      continueStream: async (soFar: string) => {
        continueArgs.push(soFar);
        return continuation();
      },
      onContinueOutcome: (event) => {
        outcomes.push(event as Outcome);
      },
    }
  );
  const { text, errored } = await readAll(stream);
  return { text, errored, outcomes, continueArgs };
}

const THINKING = [ROLE, reasoning("Let me think about this. "), reasoning("Step 2. ")];

test("#21283: a chat cut after reasoning-only output is re-sent once with an empty prefill", async () => {
  const r = await run(THINKING, { truncateError: reset() });
  assert.equal(r.errored, null, `the client must not see a transport error: ${r.errored?.message}`);
  assert.deepEqual(r.continueArgs, [""], "one re-send, from an empty prefill");
  const scan = scanOpenAiSseText(r.text);
  assert.equal(scan.text, "The answer is 42.", "the re-sent answer reaches the client");
  assert.equal(scan.terminal, true);
  assert.equal(
    scan.reasoningText,
    "Let me think about this. Step 2. ",
    "only the answer text of the re-send is stitched; the reasoning is not repeated"
  );
  assert.ok(!r.outcomes.some((event) => event.outcome === "refused"));
});

test("#21283: a chat stream that ends without a terminal after reasoning-only output is re-sent too", async () => {
  const r = await run(THINKING);
  assert.deepEqual(r.continueArgs, [""]);
  assert.equal(r.errored, null);
  assert.equal(scanOpenAiSseText(r.text).text, "The answer is 42.");
});

test("#21283: a second cut during the re-send keeps the original error and is not retried", async () => {
  const r = await run(THINKING, {
    truncateError: reset(),
    continuation: () => streamFrom([ROLE, reasoning("again ")], { truncateError: reset() }),
  });
  assert.deepEqual(r.continueArgs, [""], "the re-send happens exactly once");
  assert.ok(r.errored, "a re-send that delivers no answer surfaces the original cut");
  assert.equal(r.errored?.message, "terminated");
  assert.ok(r.outcomes.some((event) => event.attempt === 1 && event.outcome === "no-stream"));
});

test("#21283: a reasoning-only cut in the middle of a frame is still refused", async () => {
  // The partial frame already reached the client; a re-sent answer would glue to it.
  const r = await run([...THINKING, 'data: {"choices":[{"delta":{"reasoning_content":"Ste'], {
    truncateError: reset(),
  });
  assert.deepEqual(r.continueArgs, [], "no re-send after a partial frame");
  assert.ok(r.errored);
  assert.ok(r.outcomes.some((event) => event.outcome === "refused"));
});

test("#21283: a reasoning-only cut inside a partial answer frame is still refused", async () => {
  const r = await run([...THINKING, 'data: {"choices":[{"delta":{"content":"Hel'], {
    truncateError: reset(),
  });
  assert.deepEqual(r.continueArgs, [], "no re-send after a partial frame");
  assert.ok(r.errored);
});

for (const [label, frame] of [
  ["half a reasoning frame", 'data: {"choices":[{"delta":{"reasoning_content":"Ste'],
  ["a data line without its blank line", reasoning("Step 3.").slice(0, -1)],
]) {
  test(`#21283: a graceful end after reasoning and ${label} is still refused`, async () => {
    // No read error: the tail is folded and cleared at the end, but it already reached the
    // client, so a re-sent answer would join it into a malformed event.
    const r = await run([...THINKING, frame]);
    assert.deepEqual(r.continueArgs, [], "no re-send after a partial frame");
    assert.equal(r.errored, null);
    assert.equal(scanOpenAiSseText(r.text).text, "", "nothing is stitched");
    assert.ok(r.outcomes.some((event) => event.outcome === "refused"));
  });
}

// The re-send is stitched as answer text plus a synthetic "stop". After rendered reasoning,
// anything but one whole, plain answer keeps the original cut instead of reaching the
// client changed.
const refusedResend = (r: Awaited<ReturnType<typeof run>>, reason: string) => {
  assert.deepEqual(r.continueArgs, [""], "one re-send, never a second request");
  assert.equal(r.errored?.message, "terminated", "the original cut reaches the client");
  const scan = scanOpenAiSseText(r.text);
  assert.equal(scan.text, "", "nothing of the re-send is stitched");
  assert.equal(scan.finishReason, null, "no synthetic stop reaches the client");
  assert.ok(
    r.outcomes.some((event) => event.outcome === "refused" && event.reason === reason),
    `refused with ${reason}`
  );
};

test("#21283: a re-send that answers with a tool call keeps the original cut", async () => {
  const r = await run(THINKING, {
    truncateError: reset(),
    continuation: () =>
      streamFrom([
        ROLE,
        content("Let me look that up."),
        TOOL_CALL,
        'data: {"choices":[{"delta":{},"finish_reason":"tool_calls"}]}\n\n',
        "data: [DONE]\n\n",
      ]),
  });
  refusedResend(r, "tool-call");
});

for (const finish of ["length", "content_filter"]) {
  test(`#21283: a re-send that finishes with ${finish} keeps the original cut`, async () => {
    const r = await run(THINKING, {
      truncateError: reset(),
      continuation: () =>
        streamFrom([
          ROLE,
          content("The answer is"),
          `data: {"choices":[{"delta":{},"finish_reason":"${finish}"}]}\n\n`,
          "data: [DONE]\n\n",
        ]),
    });
    refusedResend(r, "not-continuable");
  });
}

test("#21283: a re-send cut again after partial answer text keeps the original cut", async () => {
  const r = await run(THINKING, {
    truncateError: reset(),
    continuation: () =>
      streamFrom([ROLE, content("The answer")], {
        truncateError: Object.assign(new Error("second cut"), { code: "ECONNRESET" }),
      }),
  });
  refusedResend(r, "not-continuable");
});

test("#21283: reasoning followed by a tool call is still refused", async () => {
  const r = await run([...THINKING, TOOL_CALL], { truncateError: reset() });
  assert.deepEqual(r.continueArgs, [], "a tool call is a side effect: no re-send");
  assert.ok(r.errored);
  assert.ok(r.outcomes.some((event) => event.outcome === "refused"));
});

// Legacy (pre-`tool_calls`) function calling streams the call under `delta.function_call`.
// It is a tool call everywhere else in the engine, so the reasoning-only re-send must
// refuse it too: appending answer text after the call corrupts the turn (#23614).
const LEGACY_FUNCTION_CALL =
  'data: {"choices":[{"delta":{"function_call":{"name":"lookup","arguments":"{}"}}}]}\n\n';

test("#21283: reasoning followed by a legacy function_call delta is still refused", async () => {
  const r = await run([...THINKING, LEGACY_FUNCTION_CALL], { truncateError: reset() });
  assert.deepEqual(r.continueArgs, [], "a legacy function call is a tool call: no re-send");
  assert.equal(r.errored?.message, "terminated", "the original cut reaches the client");
  assert.ok(
    r.outcomes.some((event) => event.outcome === "refused" && event.reason === "tool-call")
  );
});

test("#21283: a graceful end after reasoning and a legacy function_call delta is refused", async () => {
  const r = await run([...THINKING, LEGACY_FUNCTION_CALL]);
  assert.deepEqual(r.continueArgs, [], "a legacy function call is a tool call: no re-send");
  assert.equal(r.errored, null);
  assert.ok(
    r.outcomes.some((event) => event.outcome === "refused" && event.reason === "tool-call")
  );
});

test("#21283: a re-send that answers with a legacy function_call keeps the original cut", async () => {
  const r = await run(THINKING, {
    truncateError: reset(),
    continuation: () =>
      streamFrom([ROLE, content("Let me look that up."), LEGACY_FUNCTION_CALL, "data: [DONE]\n\n"]),
  });
  refusedResend(r, "tool-call");
});

test("#21283: a cut after answer text keeps the normal continuation from the emitted text", async () => {
  const r = await run([ROLE, reasoning("thinking "), content("The answer to")], {
    truncateError: reset(),
    continuation: () =>
      streamFrom([content("The answer to this is 42."), STOP, "data: [DONE]\n\n"]),
  });
  assert.deepEqual(r.continueArgs, ["The answer to"]);
  assert.equal(r.errored, null);
  assert.equal(scanOpenAiSseText(r.text).text, "The answer to this is 42.");
});

test("#21283: the Responses format still refuses a cut after reasoning-only output (#16377)", async () => {
  const r = await run([summaryDelta("thinking hard")], { truncateError: reset() });
  assert.deepEqual(r.continueArgs, []);
  assert.ok(r.errored);
  assert.ok(
    r.outcomes.some((event) => event.outcome === "refused" && event.reason === "not-continuable")
  );
});
