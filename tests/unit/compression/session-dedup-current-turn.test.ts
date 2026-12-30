/**
 * session-dedup must not replace content in the current turn (the messages after
 * the last assistant message, plus the active user message while assistant tool
 * calls are still in progress). An agent that re-reads a file or is mid-tool-loop
 * after a repeated user message would otherwise get `[dedup:ref ...]` back instead
 * of the live turn content.
 * Run: node --import tsx/esm --test tests/unit/compression/session-dedup-current-turn.test.ts
 */

import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { sessionDedupEngine } from "../../../open-sse/services/compression/engines/session-dedup/index.ts";
import { resetCcrStore } from "../../../open-sse/services/compression/engines/ccr/index.ts";

const FILE = Array.from(
  { length: 12 },
  (_, i) => `${i + 1}\tfinal line${i} = cart.items[${i}];`
).join("\n");
const APPROVAL = [
  "Yes, go ahead",
  "Please apply the migration across staging and production clusters,",
  "verify the rollback checkpoint is recorded before restarting workers,",
  "and summarize the health-check metrics once every node is back online.",
].join("\n");
const MARKER = /\[dedup:ref sha=[0-9a-f]{24}\]/;

type Msg = { role: string; content: string | null; [key: string]: unknown };
type BlockMsg = {
  role: string;
  content: string | Array<Record<string, unknown>> | null;
  [key: string]: unknown;
};

function readCall(id: string): Msg {
  return {
    role: "assistant",
    content: null,
    tool_calls: [
      { id, type: "function", function: { name: "Read", arguments: '{"path":"cart.dart"}' } },
    ],
  };
}

function apply(messages: Msg[]) {
  const result = sessionDedupEngine.apply({ model: "gpt-4", messages });
  return { result, messages: result.body.messages as Msg[] };
}

describe("session-dedup current turn", () => {
  it("keeps a re-read tool result intact while it is the newest message", () => {
    const { messages } = apply([
      { role: "user", content: "animate the cart" },
      readCall("c1"),
      { role: "tool", tool_call_id: "c1", content: FILE },
      readCall("c2"),
      { role: "tool", tool_call_id: "c2", content: FILE },
    ]);
    assert.equal(messages[4].content, FILE);
    assert.equal(messages[2].content, FILE);
  });

  it("keeps a repeated block in the newest user message intact", () => {
    const { result, messages } = apply([
      { role: "user", content: `Here is the code:\n${FILE}` },
      { role: "assistant", content: "I understand the code." },
      { role: "user", content: `Please review again:\n${FILE}` },
    ]);
    assert.equal(result.compressed, false);
    assert.ok(messages[2].content?.includes(FILE));
  });

  it("still dedups the re-read once a later assistant turn follows it", () => {
    const { messages } = apply([
      { role: "user", content: "animate the cart" },
      readCall("c1"),
      { role: "tool", tool_call_id: "c1", content: FILE },
      readCall("c2"),
      { role: "tool", tool_call_id: "c2", content: FILE },
      { role: "assistant", content: "Done." },
      { role: "user", content: "thanks" },
    ]);
    assert.equal(messages[2].content, FILE);
    assert.match(String(messages[4].content), MARKER);
  });

  it("keeps repeated blocks in a sole current user message intact", () => {
    const content = `first:\n${FILE}\nsecond:\n${FILE}`;
    const { result, messages } = apply([{ role: "user", content }]);
    assert.equal(result.compressed, false);
    assert.equal(messages[0].content, content);
  });

  it("keeps repeated blocks in a sole current tool message intact", () => {
    const content = `first:\n${FILE}\nsecond:\n${FILE}`;
    const { result, messages } = apply([
      readCall("c1"),
      { role: "tool", tool_call_id: "c1", content },
    ]);
    assert.equal(result.compressed, false);
    assert.equal(messages[1].content, content);
  });

  it("does not rewrite a current-turn near-duplicate message with fuzzy dedup", () => {
    const textA =
      "alpha beta gamma delta epsilon zeta eta theta iota kappa lambda mu nu xi omicron pi rho";
    const textAprime = textA + " sigma";
    const body = {
      messages: [
        { role: "user", content: textA },
        { role: "assistant", content: "received" },
        { role: "user", content: textAprime },
      ],
      tools: [{ type: "function", function: { name: "omniroute_ccr_retrieve" } }],
    };
    const result = sessionDedupEngine.apply(body, {
      stepConfig: { fuzzy: { enabled: true } },
      principalId: "p1",
    });
    assert.equal(result.compressed, false);
    const msgs = result.body.messages as Array<{ content: string }>;
    assert.equal(msgs[2].content, textAprime);
  });

  it("preserves all messages in a chat without assistant messages", () => {
    const content1 = `first:\n${FILE}\nsecond:\n${FILE}`;
    const content2 = `third:\n${FILE}\nfourth:\n${FILE}`;
    const { result, messages } = apply([
      { role: "user", content: content1 },
      { role: "user", content: content2 },
    ]);
    assert.equal(result.compressed, false);
    assert.equal(messages[0].content, content1);
    assert.equal(messages[1].content, content2);
  });

  it("keeps repeated latest user approval intact after a single assistant tool_calls + tool result (#24779)", () => {
    const { result, messages } = apply([
      { role: "user", content: APPROVAL },
      { role: "assistant", content: "Do you want me to proceed with this plan?" },
      { role: "user", content: APPROVAL },
      readCall("c1"),
      { role: "tool", tool_call_id: "c1", content: "ok" },
    ]);
    assert.equal(result.compressed, false);
    assert.equal(messages[0].content, APPROVAL);
    assert.equal(messages[2].content, APPROVAL);
    assert.doesNotMatch(String(messages[2].content), MARKER);
  });

  it("keeps repeated latest user approval intact across multiple consecutive assistant tool_calls + tool results (#24779)", () => {
    const { result, messages } = apply([
      { role: "user", content: APPROVAL },
      { role: "assistant", content: "Do you want me to proceed with this plan?" },
      { role: "user", content: APPROVAL },
      readCall("c1"),
      { role: "tool", tool_call_id: "c1", content: "step 1 ok" },
      readCall("c2"),
      { role: "tool", tool_call_id: "c2", content: "step 2 ok" },
    ]);
    assert.equal(result.compressed, false);
    assert.equal(messages[0].content, APPROVAL);
    assert.equal(messages[2].content, APPROVAL);
    assert.doesNotMatch(String(messages[2].content), MARKER);
  });

  it("deduplicates repeated user approval once a final assistant reply without tool calls closes the turn", () => {
    const { result, messages } = apply([
      { role: "user", content: APPROVAL },
      { role: "assistant", content: "Do you want me to proceed with this plan?" },
      { role: "user", content: APPROVAL },
      readCall("c1"),
      { role: "tool", tool_call_id: "c1", content: "step 1 ok" },
      { role: "assistant", content: "All steps completed." },
      { role: "user", content: "thanks" },
    ]);
    assert.equal(result.compressed, true);
    assert.equal(messages[0].content, APPROVAL);
    assert.match(String(messages[2].content), MARKER);
  });

  it("keeps latest user message intact during Anthropic tool_use and server_tool_use loops, and deduplicates after a final text-only reply", () => {
    const makeAnthropicLoop = (toolBlockType: "tool_use" | "server_tool_use"): BlockMsg[] => [
      { role: "user", content: [{ type: "text", text: APPROVAL }] },
      { role: "assistant", content: [{ type: "text", text: "Do you want me to proceed?" }] },
      { role: "user", content: [{ type: "text", text: APPROVAL }] },
      {
        role: "assistant",
        content: [
          { type: "text", text: "Running tool now." },
          { type: toolBlockType, id: "tu_1", name: "Read", input: { path: "cart.dart" } },
        ],
      },
      {
        role: "user",
        content: [{ type: "tool_result", tool_use_id: "tu_1", content: "ok" }],
      },
    ];

    for (const toolBlockType of ["tool_use", "server_tool_use"] as const) {
      const inFlight = sessionDedupEngine.apply({
        model: "claude-sonnet-4-20250514",
        messages: makeAnthropicLoop(toolBlockType),
      });
      const inFlightMsgs = inFlight.body.messages as BlockMsg[];
      const latestUserParts = inFlightMsgs[2].content as Array<Record<string, unknown>>;
      assert.equal(inFlight.compressed, false);
      assert.equal(latestUserParts[0]["text"], APPROVAL);
    }

    const closed = sessionDedupEngine.apply({
      model: "claude-sonnet-4-20250514",
      messages: [
        ...makeAnthropicLoop("tool_use"),
        { role: "assistant", content: [{ type: "text", text: "All done." }] },
        { role: "user", content: [{ type: "text", text: "thanks" }] },
      ],
    });
    const closedMsgs = closed.body.messages as BlockMsg[];
    const firstUserParts = closedMsgs[0].content as Array<Record<string, unknown>>;
    const secondUserParts = closedMsgs[2].content as Array<Record<string, unknown>>;
    assert.equal(closed.compressed, true);
    assert.equal(firstUserParts[0]["text"], APPROVAL);
    assert.match(String(secondUserParts[0]["text"]), MARKER);
  });

  it("keeps near-duplicate latest user message intact with fuzzy dedup after assistant tool_calls + tool result", () => {
    resetCcrStore();
    const textA =
      "alpha beta gamma delta epsilon zeta eta theta iota kappa lambda mu nu xi omicron pi rho";
    const textAprime = textA + " sigma";
    const inFlightBody = {
      messages: [
        { role: "user", content: textA },
        { role: "assistant", content: "received" },
        { role: "user", content: textAprime },
        readCall("c1"),
        { role: "tool", tool_call_id: "c1", content: "ok" },
      ],
      tools: [{ type: "function", function: { name: "omniroute_ccr_retrieve" } }],
    };
    const inFlight = sessionDedupEngine.apply(inFlightBody, {
      stepConfig: { fuzzy: { enabled: true } },
      principalId: "p1",
    });
    assert.equal(inFlight.compressed, false);
    const inFlightMsgs = inFlight.body.messages as Array<{ content: string | null }>;
    assert.equal(inFlightMsgs[2].content, textAprime);

    const closedBody = {
      ...inFlightBody,
      messages: [
        ...inFlightBody.messages,
        { role: "assistant", content: "done" },
        { role: "user", content: "next" },
      ],
    };
    const closed = sessionDedupEngine.apply(closedBody, {
      stepConfig: { fuzzy: { enabled: true } },
      principalId: "p1",
    });
    assert.equal(closed.compressed, true);
    const closedMsgs = closed.body.messages as Array<{ content: string | null }>;
    assert.match(String(closedMsgs[2].content), /^\[CCR retrieve hash=[0-9a-f]{24} chars=\d+\]$/);
  });

  it("does not close the current turn on a legacy OpenAI function_call assistant message", () => {
    const { result, messages } = apply([
      { role: "user", content: APPROVAL },
      { role: "assistant", content: "Do you want me to proceed with this plan?" },
      { role: "user", content: APPROVAL },
      {
        role: "assistant",
        content: null,
        function_call: { name: "Read", arguments: '{"path":"cart.dart"}' },
      },
      { role: "function", name: "Read", content: "ok" },
    ]);
    assert.equal(result.compressed, false);
    assert.equal(messages[0].content, APPROVAL);
    assert.equal(messages[2].content, APPROVAL);
    assert.doesNotMatch(String(messages[2].content), MARKER);
  });

  it("keeps the latest user approval intact while still deduplicating earlier repeated tool results in the same tool loop", () => {
    const { result, messages } = apply([
      { role: "user", content: APPROVAL },
      { role: "assistant", content: "Do you want me to proceed with this plan?" },
      { role: "user", content: APPROVAL },
      readCall("c1"),
      { role: "tool", tool_call_id: "c1", content: FILE },
      readCall("c2"),
      { role: "tool", tool_call_id: "c2", content: FILE },
      readCall("c3"),
      { role: "tool", tool_call_id: "c3", content: FILE },
    ]);
    assert.equal(result.compressed, true);
    assert.equal(messages[0].content, APPROVAL);
    assert.equal(messages[2].content, APPROVAL);
    assert.equal(messages[4].content, FILE);
    assert.match(String(messages[6].content), MARKER);
    assert.equal(messages[8].content, FILE);
  });

  it("keeps repeated blocks inside a sole active user message intact while an assistant tool call is pending", () => {
    const content = `first:\n${FILE}\nsecond:\n${FILE}`;
    const { result, messages } = apply([{ role: "user", content }, readCall("c1")]);
    assert.equal(result.compressed, false);
    assert.equal(messages[0].content, content);
  });

  it("protects only the text of a user message that also carries a tool_result", () => {
    const reminder = [
      "<system-reminder>",
      "The task list has not been updated for a while.",
      "Update it if that helps, and ignore this note otherwise.",
      "</system-reminder>",
    ].join("\n");
    const toolUse = (id: string): BlockMsg => ({
      role: "assistant",
      content: [{ type: "tool_use", id, name: "Read", input: { path: "cart.dart" } }],
    });
    const readWithReminder = (id: string): BlockMsg => ({
      role: "user",
      content: [
        { type: "tool_result", tool_use_id: id, content: FILE },
        { type: "text", text: reminder },
      ],
    });
    const { body } = sessionDedupEngine.apply({
      model: "claude-sonnet-4-20250514",
      messages: [
        { role: "user", content: [{ type: "text", text: APPROVAL }] },
        { role: "assistant", content: [{ type: "text", text: "Do you want me to proceed?" }] },
        { role: "user", content: [{ type: "text", text: APPROVAL }] },
        toolUse("tu_1"),
        readWithReminder("tu_1"),
        toolUse("tu_2"),
        readWithReminder("tu_2"),
        toolUse("tu_3"),
        { role: "user", content: [{ type: "tool_result", tool_use_id: "tu_3", content: "ok" }] },
      ],
    });
    const parts = (body.messages as BlockMsg[]).map(
      (message) => message.content as Array<Record<string, unknown>>
    );
    assert.equal(parts[2][0]["text"], APPROVAL);
    assert.equal(parts[4][0]["content"], FILE);
    assert.equal(parts[4][1]["text"], reminder);
    assert.match(String(parts[6][0]["content"]), MARKER);
    assert.equal(parts[6][1]["text"], reminder);
  });
});
