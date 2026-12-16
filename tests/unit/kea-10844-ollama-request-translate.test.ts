import assert from "node:assert/strict";
import test from "node:test";

import { translateOllamaChatRequest } from "../../open-sse/utils/ollamaRequest.ts";

test("maps supported Ollama options and JSON mode, stripping Ollama-only fields", () => {
  const chat = { model: "llama3.2", messages: [{ role: "user", content: "Hello" }], stream: false };
  const options = {
    num_predict: 5,
    stop: ["7"],
    temperature: 0,
    top_p: 0.8,
    seed: 0,
    frequency_penalty: -0.1,
    presence_penalty: 0.2,
    top_k: 40,
  };
  const body = { ...chat, options, format: "json", keep_alive: "5m" };

  assert.deepEqual(translateOllamaChatRequest(body), {
    ...chat,
    max_tokens: 5,
    stop: ["7"],
    temperature: 0,
    top_p: 0.8,
    seed: 0,
    frequency_penalty: -0.1,
    presence_penalty: 0.2,
    response_format: { type: "json_object" },
  });
  assert.deepEqual(body, { ...chat, options, format: "json", keep_alive: "5m" });
});

test("wraps an Ollama JSON Schema in the OpenAI response format", () => {
  const format = {
    type: "object",
    properties: { count: { type: "integer" } },
    required: ["count"],
  };

  assert.deepEqual(translateOllamaChatRequest({ format }), {
    response_format: { type: "json_schema", json_schema: { name: "response", schema: format } },
  });
});

test("preserves explicit OpenAI fields over Ollama options and format", () => {
  const explicit = {
    max_tokens: 12,
    stop: [],
    temperature: 0,
    top_p: 0,
    seed: 0,
    frequency_penalty: 0,
    presence_penalty: 0,
    response_format: { type: "text" },
  };

  assert.deepEqual(
    translateOllamaChatRequest({
      ...explicit,
      options: {
        num_predict: 5,
        stop: ["7"],
        temperature: 1,
        top_p: 1,
        seed: 42,
        frequency_penalty: 1,
        presence_penalty: 1,
      },
      format: "json",
    }),
    explicit
  );
  assert.deepEqual(
    translateOllamaChatRequest({ max_completion_tokens: 12, options: { num_predict: 5 } }),
    { max_completion_tokens: 12 }
  );
});

test("maps num_predict only when it is a positive integer", () => {
  for (const num_predict of [-1, -2, -3, 0, 0.5, "5", null]) {
    assert.deepEqual(translateOllamaChatRequest({ options: { num_predict, stop: ["7"] } }), {
      stop: ["7"],
    });
  }
});

test("ignores malformed option values while keeping valid siblings", () => {
  assert.deepEqual(
    translateOllamaChatRequest({
      options: {
        num_predict: 5,
        stop: ["7", 8],
        temperature: "0.5",
        top_p: null,
        seed: 1.5,
        frequency_penalty: false,
        presence_penalty: {},
      },
    }),
    { max_tokens: 5 }
  );
});

test("strips malformed options and unsupported formats", () => {
  for (const value of [null, [], 42, "text", true]) {
    assert.deepEqual(translateOllamaChatRequest({ options: value, format: value }), {});
  }
});
