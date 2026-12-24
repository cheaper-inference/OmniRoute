/**
 * The marker note on Anthropic Messages bodies: markers live inside `tool_result` blocks, and
 * instructions live in the top-level `system` field, never in `messages[]`.
 *
 * Run: node --import tsx/esm --test tests/unit/compression/ccr-protocol-claude.test.ts
 */
import { after, afterEach, describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  applyStackedCompression,
  applyStackedCompressionAsync,
} from "../../../open-sse/services/compression/index.ts";
import { resetCcrStore } from "../../../open-sse/services/compression/engines/ccr/index.ts";
import { CCR_PROTOCOL_MARKER_SENTINEL } from "../../../open-sse/services/compression/engines/ccr/protocolInstruction.ts";
import {
  applyLiveZoneCompression,
  resetLiveZoneCache,
} from "../../../open-sse/services/compression/liveZone.ts";
import type { CompressionPipelineStep } from "../../../open-sse/services/compression/types.ts";
import { buildClaudePassthroughBody } from "../../../open-sse/handlers/chatCore/claudePassthroughBody.ts";
import { normalizeClaudeUpstreamMessages } from "../../../open-sse/handlers/chatCore/claudeUpstreamMessages.ts";
import { translateRequest } from "../../../open-sse/translator/index.ts";
import { resetDbInstance } from "../../../src/lib/db/core.ts";

type Body = Record<string, unknown>;
type Block = { type: string; text?: string; id?: string; tool_use_id?: string; content?: unknown };
type Message = { role: string; content: string | Block[] };

const PIPELINE: CompressionPipelineStep[] = [{ engine: "session-dedup" }, { engine: "ccr" }];
const CLAUDE = { sourceFormat: "claude", targetFormat: "claude" };
const DEDUP_MARKER = "[dedup:ref sha=0123456789abcdef01234567]";
const CCR_MARKER = "[CCR retrieve hash=0123456789abcdef01234567 chars=4200]";
const TOOLS = [
  { name: "read_file", input_schema: { type: "object", properties: {} } },
  { name: "mcp__omniroute__omniroute_ccr_retrieve", input_schema: { type: "object" } },
];

function toolBody(result: unknown, extra: Body = {}): Body {
  return {
    model: "claude-sonnet-5",
    max_tokens: 100,
    messages: [
      { role: "user", content: "Read the file" },
      {
        role: "assistant",
        content: [{ type: "tool_use", id: "toolu_1", name: "read_file", input: {} }],
      },
      { role: "user", content: [{ type: "tool_result", tool_use_id: "toolu_1", content: result }] },
    ],
    tools: TOOLS,
    ...extra,
  };
}

function noteCount(value: unknown): number {
  return JSON.stringify(value ?? "").split(CCR_PROTOCOL_MARKER_SENTINEL).length - 1;
}

/** What the Messages API checks: roles, and each tool_result right after its tool_use. */
function assertValidMessages(body: Body): void {
  const messages = body.messages as Message[];
  messages.forEach((message, index) => {
    assert.ok(["user", "assistant"].includes(message.role), `role ${message.role} at ${index}`);
    if (!Array.isArray(message.content)) return;
    for (const block of message.content) {
      if (block.type !== "tool_result") continue;
      const previous = messages[index - 1]?.content;
      assert.ok(
        Array.isArray(previous) && previous.some((item) => item.id === block.tool_use_id),
        `tool_result ${block.tool_use_id} must follow its tool_use`
      );
    }
  });
}

function passthrough(body: Body, provider: string): Body {
  return buildClaudePassthroughBody({
    body,
    provider,
    clientHeaders: {},
    isClaudeCodeSemanticPassthrough: false,
    effectiveModel: "claude-sonnet-5",
    targetFormat: "claude",
    preserveCacheControl: true,
    normalizeClaudeUpstreamMessages,
    applyReasoningRuleDirective: (input: unknown) => input,
  } as unknown as Parameters<typeof buildClaudePassthroughBody>[0]);
}

describe("marker note on Claude Messages bodies", () => {
  after(() => resetDbInstance());

  afterEach(() => {
    resetCcrStore();
    resetLiveZoneCache();
  });

  for (const [name, content] of [
    ["dedup marker, string content", `seen before ${DEDUP_MARKER}`],
    ["dedup marker, text blocks", [{ type: "text", text: `seen before ${DEDUP_MARKER}` }]],
    ["dedup marker, short hash", "[dedup:ref sha=deadbeef]"],
    ["CCR marker, string content", CCR_MARKER],
    ["CCR marker, text blocks", [{ type: "text", text: CCR_MARKER }]],
  ] as Array<[string, unknown]>) {
    it(`${name}: one note in system, messages unchanged`, async () => {
      const body = toolBody(content);
      const before = structuredClone(body);
      for (const result of [
        applyStackedCompression(body, PIPELINE, CLAUDE),
        await applyStackedCompressionAsync(body, PIPELINE, CLAUDE),
        applyStackedCompression(body, PIPELINE), // no format given: the tool blocks decide
      ]) {
        assert.equal(noteCount(result.body.system), 1);
        assert.match(String(result.body.system), /mcp__omniroute__omniroute_ccr_retrieve/);
        assert.deepEqual(result.body.messages, before.messages);
        assertValidMessages(result.body);
      }
      assert.deepEqual(body, before, "the caller's body must not change");
    });
  }

  it("explains the markers the engine itself writes into a repeated tool result", () => {
    const output = Array.from({ length: 60 }, (_, i) => `row ${i}: value ${i * 7}`).join("\n");
    const first = toolBody(output).messages as Message[];
    const second = (toolBody(output).messages as Message[]).slice(1).map((message) => ({
      ...message,
      content: JSON.parse(JSON.stringify(message.content).replaceAll("toolu_1", "toolu_2")),
    }));
    const body = toolBody(output, { messages: [...first, ...second, ...laterTurns()] });
    const result = applyStackedCompression(body, PIPELINE, CLAUDE);
    assert.match(
      JSON.stringify(result.body.messages),
      /\[(?:dedup:ref sha|CCR retrieve hash)=[0-9a-f]{24}/
    );
    assert.equal(noteCount(result.body.system), 1);
    assert.equal(noteCount(result.body.messages), 0);
    assertValidMessages(result.body);
  });

  it("keeps the existing system and its cache marker in front of the note", () => {
    const cached = { type: "text", text: "Be brief.", cache_control: { type: "ephemeral" } };
    const blocks = applyStackedCompression(
      toolBody(DEDUP_MARKER, { system: [cached] }),
      PIPELINE,
      CLAUDE
    ).body.system as Block[];
    assert.equal(blocks.length, 2);
    assert.deepEqual(blocks[0], cached);
    assert.equal(noteCount(blocks[1]), 1);

    const text = applyStackedCompression(
      toolBody(DEDUP_MARKER, { system: "Be brief." }),
      PIPELINE,
      CLAUDE
    ).body.system as string;
    assert.ok(text.startsWith(`Be brief.\n\n${CCR_PROTOCOL_MARKER_SENTINEL}`));
  });

  it("adds no second note when a body that has one is replayed", () => {
    for (const system of [undefined, "Be brief.", [{ type: "text", text: "Be brief." }]]) {
      const once = applyStackedCompression(toolBody(DEDUP_MARKER, { system }), PIPELINE, CLAUDE);
      const twice = applyStackedCompression(once.body, PIPELINE, CLAUDE);
      assert.equal(noteCount(twice.body), 1);
      assert.deepEqual(twice.body.system, once.body.system);
    }
  });

  it("ignores text that only looks like a marker", () => {
    for (const lookalike of [
      "[dedup:ref sha=...]",
      "[dedup:ref sha=<8hex>]",
      "[dedup:ref sha=XXXXXXXX]",
      "[dedup:ref sha=0123456789]",
      "[CCR retrieve hash=<24hex> chars=N]",
      "[CCR retrieve hash=0123456789abcdef chars=10]",
      "dedup:ref sha=0123456789abcdef01234567",
    ]) {
      const body = toolBody(`docs say ${lookalike}`, { system: "Be brief." });
      const result = applyStackedCompression(body, PIPELINE, CLAUDE);
      assert.deepEqual(result.body, body, lookalike);

      const chat = {
        model: "gpt-4o",
        messages: [{ role: "user", content: lookalike }],
        tools: TOOLS,
      };
      assert.deepEqual(applyStackedCompression(chat, PIPELINE).body, chat, lookalike);
    }
  });

  it("a tool result that quotes the note does not stop the real one", () => {
    const result = applyStackedCompression(
      toolBody(`${CCR_PROTOCOL_MARKER_SENTINEL} quoted ${DEDUP_MARKER}`),
      PIPELINE,
      CLAUDE
    );
    assert.equal(noteCount(result.body.system), 1);
  });

  it("stays valid after Claude passthrough, first-party and compatible", () => {
    const { body } = applyStackedCompression(toolBody(DEDUP_MARKER), PIPELINE, CLAUDE);
    for (const provider of ["claude", "anthropic", "anthropic-compatible-relay"]) {
      const sent = passthrough(body, provider);
      assertValidMessages(sent);
      assert.equal(noteCount(sent.system), 1, provider);
      assert.equal(noteCount(sent.messages), 0, provider);
    }
  });

  it("reaches OpenAI and Gemini targets once, as a system instruction", () => {
    const { body } = applyStackedCompression(toolBody(DEDUP_MARKER), PIPELINE, CLAUDE);
    const openai = translateRequest(
      "claude",
      "openai",
      "gpt-4o",
      structuredClone(body),
      false
    ) as Body;
    const messages = openai.messages as Message[];
    assert.equal(messages[0].role, "system");
    assert.equal(noteCount(messages[0]), 1);
    assert.equal(noteCount(messages), 1);
    assert.deepEqual(
      messages.map((message) => message.role),
      ["system", "user", "assistant", "tool"]
    );

    const gemini = translateRequest(
      "claude",
      "gemini",
      "gemini-2.5-pro",
      structuredClone(body),
      false
    ) as Body;
    assert.equal(noteCount(gemini.systemInstruction), 1);
    assert.equal(noteCount(gemini.contents), 0);
  });

  it("uses the target format after translation to Claude", () => {
    const { body } = applyStackedCompression(toolBody(DEDUP_MARKER), PIPELINE, {
      sourceFormat: "openai",
      targetFormat: "claude",
      compressionStage: "post-translation",
    });
    assert.equal(noteCount(body.system), 1);
    assertValidMessages(body);
  });

  it("keeps one unchanged note while the live zone reuses the prefix", async () => {
    const options = { principalId: "p", sessionId: "s", variant: "claude" };
    const compress = (input: Body) => applyStackedCompressionAsync(input, PIPELINE, CLAUDE);
    const firstTurn = toolBody(DEDUP_MARKER, { system: "Be brief." });
    const first = await applyLiveZoneCompression(firstTurn, options, compress);
    const nextTurn = {
      ...firstTurn,
      messages: [
        ...(firstTurn.messages as Message[]),
        { role: "assistant", content: "Done." },
        { role: "user", content: "Thanks" },
      ],
    };
    const second = await applyLiveZoneCompression(nextTurn, options, compress);
    assert.equal(second.stats?.liveZone?.cacheHit, true);
    assert.equal(noteCount(second.body), 1);
    assert.deepEqual(second.body.system, first.body.system);
    assertValidMessages(second.body);
  });
});

/** Later turns, so the repeated results count as history and not as the current turn. */
function laterTurns(): Message[] {
  return [
    { role: "assistant", content: "Both reads match." },
    { role: "user", content: "Go on" },
  ];
}
