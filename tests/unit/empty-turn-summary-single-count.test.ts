import test from "node:test";
import assert from "node:assert/strict";

const { summarizeReplayedUpstreamTurn } = await import("../../open-sse/utils/emptyTurnRetry.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

const frame = (delta: Record<string, unknown>, finish: string | null = null) =>
  `data: ${JSON.stringify({ choices: [{ delta, finish_reason: finish }] })}\n\n`;
const turn = (...pieces: string[]) =>
  pieces.map((content) => frame({ content })).join("") + frame({}, "stop") + "data: [DONE]\n\n";

test("a same-format chat turn is summarized with each delta counted once", () => {
  const summary = summarizeReplayedUpstreamTurn(
    turn("⚠ Could", " not execute tool(s): invalid argument"),
    FORMATS.OPENAI,
    FORMATS.OPENAI
  );
  assert.equal(summary?.contentText, "⚠ Could not execute tool(s): invalid argument");
});

test("a translated chat turn is summarized with each delta counted once", () => {
  const summary = summarizeReplayedUpstreamTurn(turn("hel", "lo"), FORMATS.OPENAI, FORMATS.CLAUDE);
  assert.equal(summary?.contentText, "hello");
});
