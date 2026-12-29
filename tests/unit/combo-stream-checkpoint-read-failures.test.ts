import assert from "node:assert/strict";
import { test } from "node:test";

import {
  wrapComboStreamWithCheckpoint,
  type OpenNextComboStream,
  type StreamResumeOutcome,
} from "../../open-sse/services/combo/streamCheckpointRecovery";

const headers = { "content-type": "text/event-stream" };
function delta(fields: Record<string, string>) {
  return `data: ${JSON.stringify({ id: "chatcmpl-source", object: "chat.completion.chunk", model: "m", choices: [{ index: 0, delta: fields, finish_reason: null }] })}\n\n`;
}
const interrupted =
  delta({ reasoning_content: "Checking the input." }) +
  delta({ content: "Start" }) +
  'data: {"error":{"message":"upstream stream terminated","type":"stream_error","code":"stream_terminated"}}\n\n';
const done = "data: [DONE]\n\n";

function wrap(input: Response, openNext: OpenNextComboStream) {
  const outcomes: StreamResumeOutcome[] = [];
  const response = wrapComboStreamWithCheckpoint(input, {
    signal: new AbortController().signal,
    resumeTimeoutMs: 5000,
    maxCheckpointBytes: 65536,
    maxReplacementBytes: 65536,
    openNext,
    onOutcome: (outcome) => outcomes.push(outcome),
  });
  return { response, outcomes };
}

test("wrapper: bodyless and unsuccessful responses keep their original identity", () => {
  for (const input of [new Response(null), new Response("unavailable", { status: 503 })]) {
    assert.equal(wrap(input, async () => null).response, input);
    assert.equal(input.bodyUsed, false);
  }
});

test("wrapper: a delta after a cut releases the held events and the rest of the same chunk in order", async () => {
  const raw = ": ping\n\n" + interrupted + ": waiting\n\n" + delta({ content: " again" }) + done;
  let attempts = 0;
  const { response, outcomes } = wrap(new Response(raw, { headers }), async () => {
    attempts++;
    return null;
  });
  assert.equal(await response.text(), raw);
  assert.equal(attempts, 0);
  assert.deepEqual(outcomes, []);
});

test("wrapper: no replacement target preserves the complete source failure", async () => {
  const raw = interrupted + done;
  const { response, outcomes } = wrap(new Response(raw, { headers }), async () => null);
  assert.equal(await response.text(), raw);
  assert.deepEqual(outcomes, [{ kind: "refused", reason: "no-target" }]);
});

test("wrapper: a replacement read error discards its partial output and restores the source failure", async () => {
  const raw = interrupted + done;
  let pulls = 0;
  const { response, outcomes } = wrap(
    new Response(raw, { headers }),
    async () =>
      new Response(
        new ReadableStream<Uint8Array>(
          {
            pull(controller) {
              if (++pulls === 1)
                controller.enqueue(
                  new TextEncoder().encode(delta({ content: "Start with a different answer" }))
                );
              else controller.error(new Error("replacement disconnected"));
            },
          },
          { highWaterMark: 0 }
        ),
        { headers }
      )
  );
  assert.equal(await response.text(), raw);
  assert.equal(pulls, 2);
  assert.deepEqual(outcomes, [{ kind: "refused", reason: "replacement-read-failed" }]);
});
