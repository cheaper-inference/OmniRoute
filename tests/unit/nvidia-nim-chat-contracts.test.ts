import assert from "node:assert/strict";
import test from "node:test";

import { getProviderModels } from "../../open-sse/config/providerModels.ts";
import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import { applyNvidiaNimChatContract } from "../../open-sse/executors/default/nvidiaNimChatContract.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { translateRequest } from "../../open-sse/translator/index.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

const KIMI = "moonshotai/kimi-k3.1-pro";
const STEP = "stepfun-ai/step-5-preview";

const textParts = [
  { type: "text", text: "A short " },
  { type: "text", text: "answer." },
];
const imageParts = [
  { type: "text", text: "Describe this image." },
  { type: "image_url", image_url: { url: "data:image/png;base64,eA==" } },
];
const tool = { type: "function", function: { name: "lookup", parameters: { type: "object" } } };
const toolChoice = { type: "function", function: { name: "lookup" } };
const unsupported = { response_format: { type: "json_object" }, provider_extension: true };

test.after(() => resetDbInstance());

function captureDispatch(t: test.TestContext) {
  const requests: Record<string, unknown>[] = [];
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    assert.equal(url, "https://integrate.api.nvidia.com/v1/chat/completions");
    assert.equal(typeof init.body, "string");
    requests.push(JSON.parse(String(init.body)));
    return new Response("data: [DONE]\n\n", {
      headers: { "Content-Type": "text/event-stream" },
    });
  });

  return async (model: string, fields: Record<string, unknown>) => {
    const result = await new DefaultExecutor("nvidia").execute({
      model,
      body: { model, stream: true, messages: [{ role: "user", content: imageParts }], ...fields },
      credentials: { apiKey: "test-nvidia-key" },
      stream: true,
    });
    assert.equal(result.response.status, 200);
    await result.response.text();
    const payload = requests.shift();
    assert.ok(payload);
    return payload;
  };
}

test("NVIDIA catalogs the two NIM chat models and their effort capabilities", () => {
  const models = getProviderModels("nvidia");
  const kimi = models.find((model) => model.id === KIMI);
  const step = models.find((model) => model.id === STEP);

  assert.ok(kimi, KIMI);
  assert.ok(step, STEP);
  for (const model of [kimi, step]) {
    assert.equal(model.contextLength, 1_048_576);
    assert.equal(model.supportsReasoning, true);
    assert.equal(model.supportsVision, true);
    assert.equal(model.toolCalling, true);
  }
  assert.deepEqual(kimi.supportedThinkingEfforts, ["low", "high", "max"]);
  assert.equal(step.alwaysReasons, true);
  assert.deepEqual(step.supportedThinkingEfforts, []);
});

test("Kimi K3.1 Pro dispatches its strict JSON envelope with text history, tools and user images", async (t) => {
  const dispatch = captureDispatch(t);
  const toolCall = {
    id: "Abc123XyZ",
    type: "function",
    function: { name: "lookup", arguments: "{}" },
  };
  const messages = [
    { role: "system", content: textParts },
    { role: "user", content: imageParts },
    {
      role: "assistant",
      content: textParts,
      tool_calls: [toolCall],
      reasoning_content: "prior reasoning",
    },
    { role: "tool", name: "lookup", content: "result", tool_call_id: toolCall.id },
  ];

  const payload = await dispatch(KIMI, {
    messages,
    tools: [tool],
    tool_choice: toolChoice,
    reasoning_effort: "medium",
    max_completion_tokens: 200_000,
    temperature: 0.4,
    top_p: 0.8,
    seed: 42,
    ...unsupported,
  });

  assert.deepEqual(payload, {
    model: KIMI,
    messages: [
      { ...messages[0], content: "A short answer." },
      messages[1],
      { ...messages[2], content: "A short answer." },
      messages[3],
    ],
    tools: [tool],
    reasoning_effort: "high",
    max_tokens: 65_536,
    seed: 42,
    stream: true,
    stream_options: { include_usage: true },
  });
});

test("Kimi K3.1 Pro preserves accepted effort levels and rounds other known levels up", async (t) => {
  const dispatch = captureDispatch(t);
  for (const [requested, expected] of [
    ["low", "low"],
    ["high", "high"],
    ["max", "max"],
    ["none", "low"],
    ["minimal", "low"],
    ["medium", "high"],
    ["xhigh", "max"],
  ]) {
    const payload = await dispatch(KIMI, { reasoning_effort: requested });
    assert.equal(payload.reasoning_effort, expected, requested);
  }

  const alias = await dispatch(KIMI, { reasoningEffort: "HIGH" });
  assert.equal(alias.reasoning_effort, "high");
  const nested = await dispatch(KIMI, { reasoning: { effort: "medium" } });
  assert.equal(nested.reasoning_effort, "high");
  assert.equal("reasoning" in nested, false);
  assert.equal("reasoning_effort" in (await dispatch(KIMI, {})), false);
});

test("Step 5 Preview drops rejected fields and preserves its documented streaming controls and tools", async (t) => {
  const dispatch = captureDispatch(t);
  const supported = {
    tools: [tool],
    tool_choice: toolChoice,
    temperature: 0.4,
    top_p: 0.8,
    seed: 42,
    stop: ["end"],
    presence_penalty: 0.2,
    frequency_penalty: 0.1,
    chat_template_kwargs: { preserve_thinking: true },
  };
  const payload = await dispatch(STEP, {
    ...supported,
    ...unsupported,
    reasoning_effort: "high",
    thinking: { type: "enabled" },
    max_completion_tokens: 8192,
    stream_options: { include_usage: true },
    parallel_tool_calls: true,
  });

  assert.deepEqual(payload, {
    model: STEP,
    messages: [{ role: "user", content: imageParts }],
    max_tokens: 8192,
    stream: true,
    ...supported,
  });
});

test("Step 5 Preview receives assistant reasoning carried through chat translation", async (t) => {
  const dispatch = captureDispatch(t);
  const toolCall = {
    id: "Abc123XyZ",
    type: "function",
    function: { name: "lookup", arguments: "{}" },
  };
  const messages = [
    { role: "user", content: "First turn" },
    {
      role: "assistant",
      content: null,
      reasoning_content: "Prior reasoning",
      tool_calls: [toolCall],
    },
    { role: "tool", name: "lookup", content: "Result", tool_call_id: toolCall.id },
    { role: "user", content: "Follow-up" },
  ];
  const translated = translateRequest(
    FORMATS.OPENAI,
    FORMATS.OPENAI,
    STEP,
    { model: STEP, messages },
    true,
    null,
    "nvidia"
  );

  const payload = await dispatch(STEP, translated);
  assert.deepEqual(payload.messages, messages);
});

test("NIM requests for other model IDs retain their existing OpenAI fields and multimodal parts", async (t) => {
  const dispatch = captureDispatch(t);
  const fields = { ...unsupported, tools: [tool], tool_choice: toolChoice, temperature: 0.4 };
  const model = `${KIMI}-custom`;
  assert.deepEqual(await dispatch(model, fields), {
    model,
    messages: [{ role: "user", content: imageParts }],
    stream: true,
    stream_options: { include_usage: true },
    ...fields,
  });
});

test("Kimi history normalization only flattens structured system and assistant content", () => {
  const assistant = { role: "assistant", content: textParts };
  const unchanged = [
    null,
    "unstructured",
    [],
    { role: "system", content: "already flat" },
    { role: "assistant", content: null, tool_calls: [] },
    { role: "user", content: imageParts },
  ];
  const body = { messages: [...unchanged, assistant] };
  const original = structuredClone(body.messages);
  applyNvidiaNimChatContract("nvidia", KIMI, body);
  assert.deepEqual(body.messages, [
    ...original.slice(0, -1),
    { role: "assistant", content: "A short answer." },
  ]);
  assert.deepEqual(assistant, original.at(-1));
});

test("NIM keeps explicit token limits and zero-valued Step controls", () => {
  const body = {
    max_tokens: 128,
    max_completion_tokens: 512,
    temperature: 0,
    seed: 0,
    stream: false,
  };
  applyNvidiaNimChatContract("nvidia", STEP, body);
  assert.deepEqual(body, { max_tokens: 128, temperature: 0, seed: 0, stream: false });
});

test("matching model IDs on other providers retain their original request fields", () => {
  const body = {
    messages: [{ role: "system", content: textParts }],
    max_completion_tokens: 512,
    ...unsupported,
  };
  const original = structuredClone(body);
  applyNvidiaNimChatContract("openai", KIMI, body);
  assert.deepEqual(body, original);
});
