import assert from "node:assert/strict";
import test from "node:test";
import { injectMemory, type ChatRequest } from "../../src/lib/memory/injection.ts";
import type { Memory } from "../../src/lib/memory/types.ts";

const fixed = [
  {
    type: "text",
    text: "Stable instructions. ".repeat(1024),
    cache_control: { type: "ephemeral", ttl: "1h" },
  },
  { type: "text", text: "More instructions", cache_control: { type: "ephemeral" } },
  { type: "text", text: "Unmarked tail" },
];
const messages = [
  { role: "user", content: "Start" },
  { role: "assistant", content: [{ type: "tool_use", id: "call1", name: "look", input: {} }] },
  { role: "user", content: [{ type: "tool_result", tool_use_id: "call1", content: "ok" }] },
] as unknown as ChatRequest["messages"];
const request: ChatRequest = { model: "test", system: fixed, messages };

function place(provider: string, content: string, body = request, cacheSafe = true) {
  const result = injectMemory(body, [{ content } as Memory], provider, { cacheSafe });
  assert.deepEqual(result.messages, body.messages);
  assert.ok(Array.isArray(result.system));
  return result.system;
}

for (const provider of ["anthropic", "anthropic-compatible-local", "xiaomi-mimo", "openai"]) {
  test(`${provider} preserves marked system blocks before dynamic memory`, () => {
    const saved = structuredClone(request);
    const first = place(provider, "blue");
    const second = place(provider, "gold");
    const shared = JSON.stringify(first.slice(0, 2));
    assert.ok(shared === JSON.stringify(second.slice(0, 2)));
    assert.ok(shared === JSON.stringify(fixed.slice(0, 2)));
    for (const [index, blocks] of [first, second].entries()) {
      assert.deepEqual(blocks.slice(0, -1), fixed);
      assert.deepEqual(blocks.at(-1), {
        type: "text",
        text: "Memory context: " + (index === 0 ? "blue" : "gold"),
      });
    }
    assert.deepEqual(request, saved);
  });
}

test("unchanged legacy placement for unmarked blocks, unknown markers and disabled caching", () => {
  const expected = { type: "text", text: "Memory context: blue" };
  assert.deepEqual(place("anthropic", "blue", request, false)[0], expected);
  for (const cache_control of [undefined, null, false, {}, { type: "other" }]) {
    const body = { ...request, system: [{ type: "text", text: "static", cache_control }] };
    assert.deepEqual(place("anthropic", "blue", body)[0], expected);
  }
});
