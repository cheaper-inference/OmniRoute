import assert from "node:assert/strict";
import test from "node:test";
import {
  resolveRelevanceConfig,
  validateRelevanceConfig,
} from "../../open-sse/services/compression/engines/relevance/configSchema.ts";
import { relevanceEngine } from "../../open-sse/services/compression/engines/relevance/index.ts";
import { hashCorpus, loadCorpus } from "../../open-sse/services/compression/eval/corpus.ts";
import { CONTROL_PAIR } from "../../open-sse/services/compression/eval/judge.ts";
import { runEval } from "../../open-sse/services/compression/eval/runner.ts";
import { SEED_CORPUS } from "../../open-sse/services/compression/eval/seedCorpus.ts";
import { getDefaultCompressionConfig } from "../../open-sse/services/compression/stats.ts";

const QUESTION = "Which archive seal verifies delivery?";
const RELEVANT = "The archive seal verifies delivery.";
const UNRELATED = "Sparrows gather beside hedgerows during spring.";
const PROSE_NOISE = `${UNRELATED}\n`.repeat(25);
const INLINE_CODE =
  "Its tool-result truncation is lossy, so the default `compressToolResults: false`: " +
  "earlier tool results reach the provider unchanged.";
const PROTECTED_DOC_LINES = [
  "# Archive notes",
  " ",
  "## Operator guidance",
  "Keep the receipt for 12 months.",
  "A backup lives at /var/archive/receipt.",
  "The schema lives in src/archive.ts.",
  "See https://example.test for the support portal.",
  "Use receipt=strict for audited handoffs.",
  "Error: fallback unavailable.",
  "The safest mode — formatting cleanup. " + INLINE_CODE,
];
const DOC = `${PROTECTED_DOC_LINES.join("\n")}\n${PROSE_NOISE}${RELEVANT}\n`;
const ENABLED = { stepConfig: { enabled: true, compressToolResults: true } };

function anthropicResult(content: unknown, isError = false) {
  return { type: "tool_result", tool_use_id: "call_1", content, is_error: isError };
}

function openAiBody(...contents: unknown[]) {
  return {
    messages: [
      { role: "user", content: QUESTION },
      ...contents.map((content, index) => ({
        role: "tool",
        tool_call_id: `call_${index}`,
        content,
      })),
    ],
  };
}

test("omitting the opt-in leaves OpenAI and Anthropic result bodies identical", () => {
  const anthropicBody = {
    messages: [{ role: "user", content: [{ type: "text", text: QUESTION }, anthropicResult(DOC)] }],
  };
  const toolOnlyTurn = {
    messages: [
      { role: "user", content: `${UNRELATED} ${RELEVANT}` },
      { role: "user", content: [anthropicResult(DOC)] },
    ],
  };
  for (const body of [openAiBody(DOC), anthropicBody, toolOnlyTurn]) {
    const result = relevanceEngine.apply(body, { stepConfig: { enabled: true } });
    assert.strictEqual(result.body, body);
    assert.equal(result.compressed, false);
  }
});

test("compresses an OpenAI tool result while retaining protected lines in order", () => {
  const result = relevanceEngine.apply(openAiBody(DOC), {
    stepConfig: { ...ENABLED.stepConfig, budgetPercent: 0.1 },
  });
  const messages = result.body.messages as Array<{ content: string }>;
  const text = messages[1].content;
  assert.equal(result.compressed, true);
  assert.ok(text.length < DOC.length);
  assert.deepEqual(text.split("\n"), [...PROTECTED_DOC_LINES, RELEVANT, ""]);
  assert.deepEqual(result.stats?.techniquesUsed, ["relevance-tool-results"]);
});

test("uses the last real user text for Anthropic tool-only turns", () => {
  const resultBlock = anthropicResult([{ type: "text", text: `${PROSE_NOISE}${RELEVANT}` }]);
  const body = {
    messages: [
      { role: "user", content: [{ type: "text", text: QUESTION }] },
      { role: "user", content: [{ type: "text", text: "  " }] },
      { role: "user", content: [resultBlock] },
    ],
  };
  const result = relevanceEngine.apply(body, ENABLED);
  const messages = result.body.messages as typeof body.messages;
  assert.equal(result.compressed, true);
  assert.deepEqual(messages[2].content, [
    { ...resultBlock, content: [{ type: "text", text: RELEVANT }] },
  ]);
});

test("keeps unfenced TypeScript byte for byte while compressing a prose sibling", () => {
  const code = [
    "export const TARGETS = [",
    ...Array.from({ length: 12 }, () => [
      "  {",
      "    // The label appears beside the control in the toolbar.",
      '    icon: "target",',
      '    label: "Archive",',
      "  },",
    ]).flat(),
    "];",
    "export function format(",
    "  text: string,",
    ") {",
    "  return text.trim();",
    "}",
  ].join("\n");
  assert.ok(code.length >= 1000);
  const body = openAiBody(code, DOC);
  const result = relevanceEngine.apply(body, ENABLED);
  const messages = result.body.messages as typeof body.messages;
  assert.equal(result.compressed, true);
  assert.strictEqual(messages[1], body.messages[1]);
  assert.notEqual(messages[2].content, DOC);
});

test("keeps error, short and mixed results unchanged and preserves fenced blocks intact", () => {
  const fence = ["````ts", "const spec = {", "```", "  text: string,", "};", "````"].join("\n");
  const fencedText = `${PROSE_NOISE}${fence}\n${UNRELATED}\n${RELEVANT}`;
  const failure = anthropicResult(DOC, true);
  const short = anthropicResult(`${UNRELATED}\n${RELEVANT}`);
  const mixed = anthropicResult([{ type: "text", text: DOC }, { type: "image" }]);
  const body = {
    messages: [
      ...openAiBody().messages,
      { role: "user", content: [failure, short, mixed, anthropicResult(fencedText)] },
    ],
  };
  const result = relevanceEngine.apply(body, ENABLED);
  const messages = result.body.messages as Array<{ content: unknown[] }>;
  const content = messages[1].content;
  assert.equal(result.compressed, true);
  assert.strictEqual(content[0], failure);
  assert.strictEqual(content[1], short);
  assert.strictEqual(content[2], mixed);
  assert.deepEqual(content[3], anthropicResult(`${fence}\n${RELEVANT}`));
});

test("keeps the error and stack frame while pruning migration chatter", () => {
  const noise = "[DB] Added call_logs.foo column\n";
  const error = "Error: archive write failed\n    at file.ts:12\n";
  const result = relevanceEngine.apply(openAiBody(noise.repeat(40) + error), ENABLED);
  const messages = result.body.messages as Array<{ content: string }>;
  assert.equal(result.compressed, true);
  assert.equal(messages[1].content, error);
});

test("splits long lines into sentences and retains the line boundary before the next line", () => {
  const repeatedProse = `${UNRELATED} `.repeat(21);
  const line = `${RELEVANT} ${repeatedProse}`;
  const body = openAiBody([{ type: "text", text: `${line}\r\n## Archive\r\n` }]);
  const result = relevanceEngine.apply(body, ENABLED);
  const messages = result.body.messages as typeof body.messages;
  assert.equal(result.compressed, true);
  assert.deepEqual(messages[1].content, [{ type: "text", text: `${RELEVANT} \r\n## Archive\r\n` }]);
});

test("compresses at 1000 characters and keeps text when every line scores below threshold", () => {
  const atLimit = `${RELEVANT}\n`.padEnd(1000, "x");
  const belowLimit = atLimit.slice(0, -1);
  const body = openAiBody(atLimit, belowLimit, `\n${PROSE_NOISE}`);
  const result = relevanceEngine.apply(body, ENABLED);
  const messages = result.body.messages as typeof body.messages;
  assert.equal(result.compressed, true);
  assert.equal(messages[1].content, `${RELEVANT}\n`);
  assert.strictEqual(messages[2], body.messages[2]);
  assert.equal(messages[3].content, `\n${UNRELATED}\n`);
});

test("keeps the tool body when no actual user text is available", () => {
  const body = {
    messages: [
      { role: "user", content: [{ type: "image", text: QUESTION }, anthropicResult(DOC)] },
    ],
  };
  const result = relevanceEngine.apply(body, ENABLED);
  assert.strictEqual(result.body, body);
  assert.equal(result.compressed, false);
});

test("reports both relevance techniques when ordinary user text and tool text change", () => {
  const tool = openAiBody(DOC).messages[1];
  const result = relevanceEngine.apply(
    {
      messages: [
        { role: "user", content: `${UNRELATED} ${RELEVANT}` },
        { role: "user", content: QUESTION },
        tool,
      ],
    },
    ENABLED
  );
  assert.deepEqual(result.stats?.techniquesUsed, ["relevance-extract", "relevance-tool-results"]);
});

test("requires a boolean opt-in and defaults it to false", () => {
  assert.equal(validateRelevanceConfig({ compressToolResults: "yes" }).valid, false);
  assert.equal(validateRelevanceConfig({ compressToolResults: true }).valid, true);
  assert.equal(resolveRelevanceConfig({}).compressToolResults, false);
});

test("builds a three-turn eval body only for tool-result cases", async () => {
  const { buildBody } = await import("../../open-sse/services/compression/eval/runner.ts");
  assert.deepEqual(buildBody(DOC, QUESTION, true), {
    messages: [
      { role: "user", content: QUESTION },
      {
        role: "assistant",
        content: null,
        tool_calls: [
          {
            id: "call_eval_1",
            type: "function",
            function: { name: "read_source", arguments: "{}" },
          },
        ],
      },
      { role: "tool", tool_call_id: "call_eval_1", content: DOC },
    ],
  });
  assert.deepEqual(buildBody(DOC, QUESTION), {
    messages: [{ role: "user", content: `${DOC}\n\nQuestion: ${QUESTION}` }],
  });
});

test("loads two prose and one log case as tool results and stamps the input shape", () => {
  const cases = loadCorpus(SEED_CORPUS).filter((entry) => entry.asToolResult);
  assert.deepEqual(cases.map((entry) => entry.kind).sort(), [
    "logs",
    "tool-output-prose",
    "tool-output-prose",
  ]);
  for (const entry of cases) {
    assert.ok(entry.context.length >= 1000);
    assert.ok(entry.gold);
  }
  const userTurnCases = cases.map((entry) => ({ ...entry, asToolResult: false }));
  assert.notEqual(hashCorpus(cases), hashCorpus(userTurnCases));
});

test("sends the question and full or compressed tool context to the answer model", async () => {
  const prompts: string[] = [];
  const result = await runEval({
    corpus: [
      {
        id: "tool-prose",
        kind: "tool-output-prose",
        question: QUESTION,
        context: DOC,
        asToolResult: true,
      },
    ],
    client: {
      async complete(model, messages) {
        const prompt = messages.find((message) => message.role === "user")?.content ?? "";
        if (model === "answer") {
          prompts.push(prompt);
          return { text: RELEVANT };
        }
        const verdict = prompt.includes(CONTROL_PAIR.degraded) ? "MATERIALLY_DIFFERS" : "SAME";
        return { text: `VERDICT: ${verdict}` };
      },
    },
    config: {
      ...getDefaultCompressionConfig(),
      enabled: true,
      defaultMode: "stacked",
      engines: { relevance: { enabled: true } },
      stackedPipeline: [{ engine: "relevance", config: ENABLED.stepConfig }],
    },
    allowLossy: true,
    comboId: null,
    combos: {},
    answerModel: "answer",
    judgeModel: "judge",
    provider: "test",
    costCapUsd: 0,
  });
  assert.equal(result.report?.overall.casesScored, 1);
  assert.deepEqual(prompts, [
    `${QUESTION}\n\n${DOC}`,
    `${QUESTION}\n\n${[...PROTECTED_DOC_LINES, RELEVANT, ""].join("\n")}`,
  ]);
});
