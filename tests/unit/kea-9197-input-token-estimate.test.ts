// KEA-9197: a one-token dashboard test send was metered as ~90 input tokens. When the
// upstream reports no usage, the input count falls back to estimateInputTokens(body), which
// tokenized the whole serialized request (model, stream, max_tokens, keys and quotes)
// instead of the prompt text. These tests pin the estimate to the prompt content.
import test from "node:test";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";

const { estimateInputTokens } = await import("../../open-sse/utils/usageEstimation.ts");

const PANEL_TEXT = "What is 1 + 1? Reply with only the number.";

const ENVELOPE_VARIANTS: Record<string, unknown>[] = [
  {},
  { model: "claude-haiku-4.5", max_tokens: 64, stream: true },
  {
    model: "a-much-longer-provider/model-name-with-many-segments-2026-11-30",
    max_tokens: 32000,
    stream: true,
    stream_options: { include_usage: true },
    temperature: 0.7,
    metadata: { user_id: "user-1234567890", session: "dashboard-test-send", tags: ["a", "b"] },
  },
];

function withEnvelope(prompt: Record<string, unknown>, envelope: Record<string, unknown>) {
  // A fresh object per call: the estimate is memoized per body object.
  return { ...envelope, ...structuredClone(prompt) };
}

function assertEnvelopeInvariant(label: string, prompt: Record<string, unknown>) {
  const estimates = ENVELOPE_VARIANTS.map((envelope) =>
    estimateInputTokens(withEnvelope(prompt, envelope))
  );
  assert.ok(estimates[0] > 0, `${label}: the prompt has a positive estimate`);
  for (const estimate of estimates) {
    assert.equal(estimate, estimates[0], `${label}: envelope changed the estimate ${estimates}`);
  }
  return estimates[0];
}

const SMALL_PROMPTS: Array<[string, Record<string, unknown>, number]> = [
  ["OpenAI chat (dashboard test send)", { messages: [{ role: "user", content: PANEL_TEXT }] }, 25],
  ["OpenAI chat: hi", { messages: [{ role: "user", content: "hi" }] }, 12],
  ["OpenAI chat: pong", { messages: [{ role: "user", content: "Reply with exactly: pong" }] }, 16],
  [
    "OpenAI chat with text parts",
    { messages: [{ role: "user", content: [{ type: "text", text: PANEL_TEXT }] }] },
    25,
  ],
  [
    "Claude messages with a system string",
    {
      system: "You are terse.",
      messages: [{ role: "user", content: [{ type: "text", text: PANEL_TEXT }] }],
    },
    35,
  ],
  [
    "Claude messages with system blocks",
    {
      system: [{ type: "text", text: "You are terse." }],
      messages: [{ role: "user", content: PANEL_TEXT }],
    },
    35,
  ],
  ["OpenAI Responses with a string input", { input: PANEL_TEXT }, 25],
  [
    "OpenAI Responses with an input array and instructions",
    {
      instructions: "You are terse.",
      input: [
        { type: "message", role: "user", content: [{ type: "input_text", text: PANEL_TEXT }] },
      ],
    },
    35,
  ],
  [
    "Gemini contents with systemInstruction",
    {
      systemInstruction: { parts: [{ text: "You are terse." }] },
      contents: [{ role: "user", parts: [{ text: PANEL_TEXT }] }],
      generationConfig: { maxOutputTokens: 64, temperature: 0.2 },
    },
    35,
  ],
];

for (const [label, prompt, ceiling] of SMALL_PROMPTS) {
  test(`KEA-9197: ${label} estimates close to the prompt text (<= ${ceiling})`, () => {
    const estimate = assertEnvelopeInvariant(label, prompt);
    assert.ok(estimate <= ceiling, `${label}: estimated ${estimate}, expected <= ${ceiling}`);
  });
}

test("KEA-9197: the exact dashboard test-send body estimates at most 25 tokens", () => {
  const body = {
    model: "claude-haiku-4.5",
    messages: [{ role: "user", content: PANEL_TEXT }],
    max_tokens: 64,
    stream: true,
  };
  const estimate = estimateInputTokens(body);
  assert.ok(estimate > 0 && estimate <= 25, `estimated ${estimate}`);
});

test("KEA-9197: a long prompt still scales with its text", () => {
  const words = Array.from({ length: 2000 }, (_, i) => `word${i % 50}`).join(" ");
  const estimate = assertEnvelopeInvariant("long prompt", {
    messages: [{ role: "user", content: words }],
  });
  assert.ok(estimate >= 2000 && estimate <= 4000, `estimated ${estimate}`);
});

test("KEA-9197: tool calls and tool results count toward the estimate", () => {
  const args = JSON.stringify({ path: "/srv/app/config.json", lines: [1, 2, 3, 4, 5, 6, 7, 8] });
  const base = { messages: [{ role: "user", content: "read the file" }] };
  const withToolCall = {
    messages: [
      { role: "user", content: "read the file" },
      {
        role: "assistant",
        content: null,
        tool_calls: [
          { id: "call_1", type: "function", function: { name: "read", arguments: args } },
        ],
      },
      { role: "tool", tool_call_id: "call_1", content: "file contents ".repeat(20) },
    ],
  };
  const claudeToolUse = {
    messages: [
      { role: "user", content: "read the file" },
      {
        role: "assistant",
        content: [{ type: "tool_use", id: "t1", name: "read", input: JSON.parse(args) }],
      },
      {
        role: "user",
        content: [{ type: "tool_result", tool_use_id: "t1", content: "file contents ".repeat(20) }],
      },
    ],
  };
  const baseEstimate = estimateInputTokens(base);
  assert.ok(estimateInputTokens(withToolCall) > baseEstimate + 40);
  assert.ok(estimateInputTokens(claudeToolUse) > baseEstimate + 40);
});

test("KEA-9197: tool definitions keep the schema estimate", () => {
  const tools = [
    {
      type: "function",
      function: {
        name: "read",
        description: "Read a file from disk",
        parameters: { type: "object", properties: { path: { type: "string" } } },
      },
    },
  ];
  const prompt = { messages: [{ role: "user", content: PANEL_TEXT }] };
  const delta = estimateInputTokens({ ...prompt, tools }) - estimateInputTokens({ ...prompt });
  assert.equal(delta, Math.ceil(JSON.stringify(tools).length / 6));
});

test("KEA-9197: an inline image is a bounded estimate, not its base64 text", () => {
  const data = randomBytes(300_000).toString("base64");
  const estimate = estimateInputTokens({
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: "Describe this image." },
          { type: "image_url", image_url: { url: `data:image/png;base64,${data}` } },
        ],
      },
    ],
  });
  assert.ok(estimate > 0 && estimate < 5000, `estimated ${estimate}`);
});

test("KEA-9197: a body with no known prompt field still gets a positive estimate", () => {
  assert.ok(estimateInputTokens({ model: "m", custom_payload: "some text to send upstream" }) > 0);
});
