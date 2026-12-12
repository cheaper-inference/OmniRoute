import assert from "node:assert/strict";
import test from "node:test";

import { createTokenBreakdownObserver } from "../../scripts/patches/runtime/tokenBreakdown.mjs";

function estimate(t, body) {
  const { promise, resolve } = Promise.withResolvers();
  const observer = createTokenBreakdownObserver({ emit: resolve });
  t.after(() => observer.stop());
  assert.equal(observer.submit("request", Buffer.from(JSON.stringify(body))), true);
  return promise;
}

test(
  "counts top-level tools and tools moved into Responses input",
  { timeout: 10000 },
  async (t) => {
    const builtin = { type: "web_search" };
    const lookup = {
      type: "function",
      name: "lookup_example",
      parameters: { type: "object", properties: { term: { type: "string" } } },
    };
    const custom = { type: "custom", name: "custom_example" };
    const row = await estimate(t, {
      tools: [builtin],
      input: [
        { type: "additional_tools", role: "developer", tools: [lookup] },
        { type: "additional_tools", role: "developer", tools: [custom] },
        {
          type: "message",
          role: "user",
          content: "Search the catalog.",
          tools: [{ type: "ignored" }],
        },
      ],
    });
    assert.equal(row.state, "estimated");
    assert.equal(row.categories.toolDefinitions.parts, 3);
    assert.equal(
      row.categories.toolDefinitions.bytes,
      [builtin, lookup, custom].reduce(
        (size, tool) => size + Buffer.byteLength(JSON.stringify(tool)),
        0
      )
    );
    assert.ok(row.categories.toolDefinitions.tokens > 0);
  }
);

test(
  "counts plaintext reasoning and summaries as assistant text",
  { timeout: 10000 },
  async (t) => {
    const reasoning = "Check the café opening hours.";
    const summary = "Compared the available schedules.";
    const answer = "Open at nine.";
    const row = await estimate(t, {
      input: [
        {
          type: "reasoning",
          content: [{ type: "reasoning_text", text: reasoning }],
          summary: [],
        },
        {
          type: "reasoning",
          summary: [{ type: "summary_text", text: summary }],
          encrypted_content: "opaque-example-data",
        },
        { type: "message", role: "assistant", content: [{ type: "output_text", text: answer }] },
      ],
    });
    assert.equal(row.state, "estimated");
    assert.equal(row.categories.assistantMessages.parts, 3);
    assert.equal(
      row.categories.assistantMessages.bytes,
      Buffer.byteLength(reasoning + summary + answer)
    );
    assert.ok(row.categories.assistantMessages.tokens > 0);
    assert.equal(row.categories.other.parts, 0);
    assert.equal(row.omittedMediaParts, 1);
    const diagnostics = JSON.stringify(row);
    assert.ok(!diagnostics.includes(reasoning));
    assert.ok(!diagnostics.includes("opaque-example-data"));
  }
);
