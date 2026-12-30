import test from "node:test";
import assert from "node:assert/strict";

import { geminiToOpenAIRequest } from "../../open-sse/translator/request/gemini-to-openai.ts";
import { antigravityToOpenAIRequest } from "../../open-sse/translator/request/antigravity-to-openai.ts";
import { translateRequest } from "../../open-sse/translator/index.ts";
import {
  DEFAULT_THINKING_CONFIG,
  setThinkingBudgetConfig,
} from "../../open-sse/services/thinkingBudget.ts";

// Raw Gemini bodies reach both translators. These fields used to be dropped without a trace.
type Body = Record<string, unknown>;
const translators: Array<[string, (body: Body) => Record<string, unknown>]> = [
  ["gemini", (body) => geminiToOpenAIRequest("m", body, false)],
  ["antigravity", (body) => antigravityToOpenAIRequest("m", { request: body }, false)],
];
const user = { role: "user", parts: [{ text: "hi" }] };
const tools = [{ functionDeclarations: [{ name: "lookup" }, { name: "other" }] }];
const withMode = (functionCallingConfig: Body): Body => ({
  contents: [user],
  tools,
  toolConfig: { functionCallingConfig },
});

for (const [name, translate] of translators) {
  test(`${name}: the stop list keeps the filtered entries and goes out as the client sent it`, () => {
    const body = {
      contents: [user],
      generationConfig: { stopSequences: ["A", "", "B", null, "C", "D", "E", "F"] },
    };
    assert.deepEqual(translate(body).stop, ["A", "B", "C", "D", "E", "F"]);
    assert.equal(
      Object.hasOwn(
        translate({ contents: [user], generationConfig: { stopSequences: [] } }),
        "stop"
      ),
      false
    );
  });

  test(`${name}: thinkingConfig becomes reasoning_effort`, () => {
    const effort = (thinkingConfig: Body) =>
      translate({ contents: [user], generationConfig: { thinkingConfig } }).reasoning_effort;
    assert.equal(effort({ thinkingLevel: "HIGH" }), "high");
    assert.equal(effort({ thinkingLevel: "minimal" }), "low");
    assert.equal(effort({ thinkingLevel: "low", thinkingBudget: 20000 }), "low");
    assert.equal(effort({ thinkingBudget: 20000 }), "high");
    assert.equal(effort({ thinkingBudget: -1 }), undefined);
    assert.equal(effort({ includeThoughts: true }), undefined);
  });

  test(`${name}: toolConfig mode becomes tool_choice`, () => {
    assert.equal(translate(withMode({ mode: "NONE" })).tool_choice, "none");
    assert.equal(translate(withMode({ mode: "AUTO" })).tool_choice, undefined);
    assert.equal(translate(withMode({ mode: "ANY" })).tool_choice, "required");
    assert.deepEqual(
      translate(withMode({ mode: "ANY", allowedFunctionNames: ["lookup"] })).tool_choice,
      {
        type: "function",
        function: { name: "lookup" },
      }
    );
    assert.equal(
      translate(withMode({ mode: "ANY", allowedFunctionNames: ["lookup", "other"] })).tool_choice,
      "required"
    );
    assert.equal(translate(withMode({ mode: "VALIDATED" })).tool_choice, undefined);
  });

  test(`${name}: ANY with several allowed names keeps only those tools`, () => {
    const declared = [
      { functionDeclarations: [{ name: "lookup" }, { name: "other" }, { name: "delete" }] },
    ];
    const out = translate({
      contents: [user],
      tools: declared,
      toolConfig: {
        functionCallingConfig: { mode: "ANY", allowedFunctionNames: ["lookup", "other"] },
      },
    });
    assert.equal(out.tool_choice, "required");
    assert.deepEqual(
      (out.tools as Array<{ function: { name: string } }>).map((tool) => tool.function.name),
      ["lookup", "other"]
    );
  });

  test(`${name}: ANY whose allowed names match no declared tool keeps the tools and sets no tool_choice`, () => {
    const out = translate(withMode({ mode: "ANY", allowedFunctionNames: ["x", "y"] }));
    assert.equal(out.tool_choice, undefined);
    assert.equal((out.tools as unknown[]).length, 2);
  });

  test(`${name}: toolConfig without tools adds no tool_choice`, () => {
    const body = { contents: [user], toolConfig: { functionCallingConfig: { mode: "NONE" } } };
    assert.equal(translate(body).tool_choice, undefined);
  });
}

test("gemini: the whole request pipeline keeps the thinking level", () => {
  const effort = (thinkingConfig: Body, key = "thinkingConfig") => {
    const body = {
      model: "gpt-5",
      contents: [user],
      generationConfig: { [key]: thinkingConfig },
    };
    return (translateRequest("gemini", "openai", "gpt-5", body, false, null, "openai") as Body)
      .reasoning_effort;
  };
  for (const level of ["none", "low", "medium", "high"]) {
    assert.equal(effort({ thinkingLevel: level }), level);
    assert.equal(effort({ thinkingLevel: level }, "thinking_config"), level);
  }
  try {
    setThinkingBudgetConfig({ mode: "custom", customBudget: 1000 });
    assert.equal(effort({ thinkingLevel: "high" }), "low", "the operator's budget wins");
    setThinkingBudgetConfig({ mode: "auto" });
    assert.equal(effort({ thinkingLevel: "high" }), undefined);
  } finally {
    setThinkingBudgetConfig(DEFAULT_THINKING_CONFIG);
  }
});

test("antigravity: an http(s) image, video or audio fileData URI reaches the OpenAI message", () => {
  const body = {
    contents: [
      {
        role: "user",
        parts: [
          { fileData: { mimeType: "image/png", fileUri: "https://example.test/y.png" } },
          { fileData: { mimeType: "video/mp4", fileUri: "HTTP://example.test/y.mp4" } },
          { fileData: { mimeType: "audio/wav", fileUri: "https://example.test/y.wav" } },
          { text: "what is this" },
        ],
      },
    ],
  };
  const [message] = translators[1][1](body).messages as Array<{ content: unknown }>;
  assert.deepEqual(message.content, [
    { type: "image_url", image_url: { url: "https://example.test/y.png" } },
    { type: "video_url", video_url: { url: "HTTP://example.test/y.mp4" } },
    { type: "audio_url", audio_url: { url: "https://example.test/y.wav" } },
    { type: "text", text: "what is this" },
  ]);
});

// The readers of `file.file_data` take encoded bytes (a bare value is wrapped as base64), so a URL
// there fails the request. The release branch drops these parts and the text turn still runs.
test("antigravity: an http(s) PDF or other document fileData URI is dropped, the text turn stays", () => {
  const body = {
    contents: [
      {
        role: "user",
        parts: [
          { fileData: { mimeType: "application/pdf", fileUri: "https://example.test/y.pdf" } },
          { fileData: { mimeType: "text/plain", fileUri: "http://example.test/y.txt" } },
          { fileData: { fileUri: "https://example.test/no-mime" } },
          { text: "what is this" },
        ],
      },
    ],
  };
  const [message] = translators[1][1](body).messages as Array<{ content: unknown }>;
  assert.ok(!JSON.stringify(message.content).includes("example.test"), JSON.stringify(message));
  assert.ok(!JSON.stringify(message.content).includes('"file"'), JSON.stringify(message));
  assert.ok(JSON.stringify(message.content).includes("what is this"));
});

test("antigravity: a gs:// URI or a Files API name is dropped, not sent as file_data", () => {
  const body = {
    contents: [
      {
        role: "user",
        parts: [
          { fileData: { mimeType: "application/pdf", fileUri: "gs://bucket/y.pdf" } },
          { fileData: { mimeType: "image/png", fileUri: "files/abc123" } },
          { fileData: { mimeType: "video/mp4" } },
          { text: "what is this" },
        ],
      },
    ],
  };
  const [message] = translators[1][1](body).messages as Array<{ content: unknown }>;
  const content = message.content as Array<{ type: string }>;
  const kinds = Array.isArray(content) ? content.map((part) => part.type) : [content];
  assert.ok(!kinds.includes("file"), JSON.stringify(message.content));
  assert.ok(!JSON.stringify(message.content).includes("gs://"));
});

test("gemini: a single image part next to a function call keeps the image", () => {
  const body = {
    contents: [
      {
        role: "model",
        parts: [
          { inlineData: { mimeType: "image/png", data: "AAAA" } },
          { functionCall: { name: "lookup", args: {} } },
        ],
      },
    ],
  };
  const [message] = translators[0][1](body).messages as Array<Record<string, unknown>>;
  assert.deepEqual(message.content, [
    { type: "image_url", image_url: { url: "data:image/png;base64,AAAA" } },
  ]);
  assert.equal((message.tool_calls as unknown[]).length, 1);
});

test("gemini: a single text part next to a function call stays a plain string", () => {
  const body = {
    contents: [
      { role: "model", parts: [{ text: "hi" }, { functionCall: { name: "lookup", args: {} } }] },
    ],
  };
  const [message] = translators[0][1](body).messages as Array<Record<string, unknown>>;
  assert.equal(message.content, "hi");
});
