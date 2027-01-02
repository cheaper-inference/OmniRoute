import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { applyCompression } from "../../../open-sse/services/compression/strategySelector.ts";

type Msg = { role: string; content: string };

describe("lite system prompt dedup", () => {
  it("keeps two system messages that share a 200-char prefix but differ after it", () => {
    const shared = "You are the support agent for ACME. ".repeat(8);
    assert.ok(shared.trim().length > 200);
    const body = {
      model: "gpt-4o",
      messages: [
        { role: "system", content: shared + "Policy A: refunds allowed within 30 days." },
        { role: "system", content: shared + "Policy B: never issue refunds." },
        { role: "user", content: "Can I get a refund?" },
      ],
    };
    const result = applyCompression(body, "lite", {
      model: "gpt-4o",
      config: { preserveSystemPrompt: false },
    } as never);
    const systems = (result.body.messages as Msg[]).filter((m) => m.role === "system");
    assert.equal(systems.length, 2, "the second system message has different policy text");
  });

  it("still drops an exact duplicate system message", () => {
    const text = "You are the support agent for ACME. ".repeat(8);
    const body = {
      model: "gpt-4o",
      messages: [
        { role: "system", content: text },
        { role: "system", content: `  ${text}\n` },
        { role: "user", content: "hi" },
      ],
    };
    const result = applyCompression(body, "lite", {
      model: "gpt-4o",
      config: { preserveSystemPrompt: false },
    } as never);
    const systems = (result.body.messages as Msg[]).filter((m) => m.role === "system");
    assert.equal(systems.length, 1);
  });
});

describe("compression cuts never leave a lone surrogate", () => {
  it("lite tool-result truncation", () => {
    // One ASCII char, then emoji with no whitespace: the 2000-unit cut lands between the halves of a pair.
    const toolOutput = "x" + "😀".repeat(3000);
    const body = {
      model: "gpt-4o",
      messages: [
        { role: "user", content: "run it" },
        {
          role: "assistant",
          content: null,
          tool_calls: [{ id: "c1", type: "function", function: { name: "run", arguments: "{}" } }],
        },
        { role: "tool", tool_call_id: "c1", content: toolOutput },
        { role: "assistant", content: "done" },
        { role: "user", content: "and now?" },
      ],
    };
    const result = applyCompression(body, "lite", {
      model: "gpt-4o",
      config: { preserveSystemPrompt: true },
    } as never);
    const tool = (result.body.messages as Msg[]).find((m) => m.role === "tool")!;
    assert.ok(tool.content.length < toolOutput.length, "the tool result was truncated");
    assert.equal(tool.content.isWellFormed(), true, "the cut left a lone high surrogate");
    assert.equal(JSON.stringify(result.body).includes("\\ud83d\\n"), false);
  });

  it("aggressive aging of an old user message cut to 120 units", () => {
    // 119 ASCII units, then an emoji: slice(0, 120) keeps only the high surrogate.
    const oldUser = "a".repeat(119) + "😀" + " and more text after it";
    const messages: Msg[] = [{ role: "user", content: oldUser }];
    for (let i = 0; i < 6; i++) {
      messages.push({ role: "assistant", content: `answer ${i}` });
      messages.push({ role: "user", content: `question ${i}` });
    }
    const result = applyCompression({ model: "gpt-4o", messages }, "aggressive", {
      model: "gpt-4o",
      config: { preserveSystemPrompt: true },
    } as never);
    const first = (result.body.messages as Msg[])[0];
    assert.ok(
      first.content.startsWith("[COMPRESSED:aging:fullSummary]"),
      first.content.slice(0, 40)
    );
    assert.equal(
      first.content.isWellFormed(),
      true,
      "the aged message ends in a lone high surrogate"
    );
  });

  it("a complete pair that ends exactly at the cut is kept", () => {
    // 118 ASCII units + one emoji = 120 units: the cut keeps the whole pair.
    const oldUser = "a".repeat(118) + "😀" + " tail";
    const messages: Msg[] = [{ role: "user", content: oldUser }];
    for (let i = 0; i < 6; i++) {
      messages.push({ role: "assistant", content: `answer ${i}` });
      messages.push({ role: "user", content: `question ${i}` });
    }
    const result = applyCompression({ model: "gpt-4o", messages }, "aggressive", {
      model: "gpt-4o",
      config: { preserveSystemPrompt: true },
    } as never);
    const first = (result.body.messages as Msg[])[0];
    assert.ok(first.content.includes("😀"), first.content.slice(-30));
    assert.equal(first.content.isWellFormed(), true);
  });
});
