import assert from "node:assert/strict";
import test from "node:test";
import { relevanceEngine } from "../../open-sse/services/compression/engines/relevance/index.ts";

const QUESTION = "Which archive seal verifies delivery?";
const RELEVANT = "The archive seal verifies delivery.\n";
const UNRELATED = "Sparrows gather beside hedgerows during spring.\n";
const NOISE = UNRELATED.repeat(25);
const ENABLED = { stepConfig: { enabled: true, compressToolResults: true } };

function compressToolText(text: string): string {
  const body = {
    messages: [
      { role: "user", content: QUESTION },
      { role: "tool", tool_call_id: "call_1", content: text },
    ],
  };
  const result = relevanceEngine.apply(body, ENABLED);
  const messages = (result.body as { messages: Array<{ content: unknown }> }).messages;
  return String(messages[1].content);
}

function countUnrelated(text: string): number {
  return text.split(UNRELATED).length - 1;
}

test("keeps a tilde-fenced block intact while pruning prose around it", () => {
  const block = "~~~sh\necho ready\n~~~\n";
  const out = compressToolText(`${NOISE}${block}${NOISE}${RELEVANT}`);

  assert.ok(out.includes(block), "the ~~~ fence and its body survive verbatim");
  assert.ok(out.includes(RELEVANT));
  assert.ok(countUnrelated(out) < 50, "unrelated prose is still pruned");
});

test("a backtick line inside a tilde fence does not leave a fence open", () => {
  const block = "~~~\n```\ninner words\n~~~\n";
  const out = compressToolText(`${block}${NOISE}${RELEVANT}`);

  assert.ok(out.startsWith(block), "the whole tilde block is kept");
  assert.ok(out.includes(RELEVANT));
  assert.ok(countUnrelated(out) < 25, "prose after the closed tilde fence is prunable");
});

test("a shorter tilde line does not close a longer tilde fence", () => {
  const block = "~~~~\nfirst words\n~~~\nsecond words\n~~~~\n";
  const out = compressToolText(`${NOISE}${block}${RELEVANT}`);

  assert.ok(out.includes(block), "every line up to the matching ~~~~ is kept");
});

test("--stacked-pipeline accepts a step intensity and the relevance opt-in", async () => {
  const { parseStackedPipelineArg } =
    await import("../../scripts/compression-eval/stackedPipelineArg.ts");

  assert.deepEqual(parseStackedPipelineArg('[{"engine":"rtk","intensity":"aggressive"}]'), [
    { engine: "rtk", intensity: "aggressive" },
  ]);
  assert.deepEqual(
    parseStackedPipelineArg(
      '[{"engine":"relevance","config":{"enabled":true,"compressToolResults":true}}]'
    ),
    [{ engine: "relevance", config: { enabled: true, compressToolResults: true } }]
  );
});

test("--stacked-pipeline rejects invalid JSON, unknown engines, keys and intensities", async () => {
  const { parseStackedPipelineArg } =
    await import("../../scripts/compression-eval/stackedPipelineArg.ts");

  assert.throws(() => parseStackedPipelineArg("not json"));
  assert.throws(() => parseStackedPipelineArg('{"engine":"rtk"}'));
  assert.throws(() => parseStackedPipelineArg('[{"engine":"no-such-engine"}]'));
  assert.throws(() => parseStackedPipelineArg('[{"engine":"rtk","extra":true}]'));
  assert.throws(() => parseStackedPipelineArg('[{"engine":"rtk","intensity":"loud"}]'));
});
