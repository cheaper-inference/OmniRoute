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

test("converts Ollama images to content parts in order without mutating the body", () => {
  const images = ["iVBORw0KGgo=", "/9j/4AAQSkZJRg=="];
  const body = {
    model: "llama3.2-vision",
    messages: [{ role: "user", content: "Compare these", images, name: "viewer" }],
  };
  const original = structuredClone(body);

  assert.deepEqual(translateOllamaChatRequest(body), {
    model: "llama3.2-vision",
    messages: [
      {
        role: "user",
        name: "viewer",
        content: [
          { type: "text", text: "Compare these" },
          { type: "image_url", image_url: { url: `data:image/png;base64,${images[0]}` } },
          { type: "image_url", image_url: { url: `data:image/jpeg;base64,${images[1]}` } },
        ],
      },
    ],
  });
  assert.deepEqual(body, original);
});

test("detects image MIME types from magic bytes with a PNG fallback", () => {
  const cases = [
    ["89504e470d0a1a0a", "image/png"],
    ["ffd8ffe0", "image/jpeg"],
    ["474946383761", "image/gif"],
    ["474946383961", "image/gif"],
    ["524946460400000057454250", "image/webp"],
    ["00010203", "image/png"],
  ];
  for (const [hex, mime] of cases) {
    const image = Buffer.from(hex, "hex").toString("base64");
    assert.deepEqual(
      translateOllamaChatRequest({ messages: [{ role: "user", content: "", images: [image] }] }),
      {
        messages: [
          {
            role: "user",
            content: [{ type: "image_url", image_url: { url: `data:${mime};base64,${image}` } }],
          },
        ],
      }
    );
  }
});

test("preserves image data URLs and supports image-only messages", () => {
  const url = "data:image/jpeg;base64,/9j/4AAQSkZJRg==";
  assert.deepEqual(translateOllamaChatRequest({ messages: [{ role: "user", images: [url] }] }), {
    messages: [{ role: "user", content: [{ type: "image_url", image_url: { url } }] }],
  });
});

test("appends images to existing content parts without mutating them", () => {
  const content = [
    { type: "text", text: "Compare these" },
    { type: "image_url", image_url: { url: "https://example.com/image.png" } },
  ];
  const body = { messages: [{ role: "user", content, images: ["iVBORw0KGgo="] }] };
  const original = structuredClone(body);

  assert.deepEqual(translateOllamaChatRequest(body), {
    messages: [
      {
        role: "user",
        content: [
          ...content,
          { type: "image_url", image_url: { url: "data:image/png;base64,iVBORw0KGgo=" } },
        ],
      },
    ],
  });
  assert.deepEqual(body, original);
});

test("leaves messages without valid non-empty image arrays untouched", () => {
  const messages = [
    { role: "system", content: "Describe images" },
    { role: "user", content: "Hello", images: [] },
    { role: "user", content: "Hello", images: "iVBORw0KGgo=" },
    { role: "user", content: "Hello", images: [42] },
    { role: "user", content: "Hello", images: null },
    null,
  ];
  const translated = translateOllamaChatRequest({ messages });
  assert.deepEqual(translated, { messages });
  for (const [index, message] of messages.entries()) {
    assert.equal((translated.messages as unknown[])[index], message);
  }
  for (const value of [null, {}, "Hello"]) {
    assert.deepEqual(translateOllamaChatRequest({ messages: value }), { messages: value });
  }
});

test("keeps number and boolean content as a text part before the images", () => {
  for (const [content, text] of [
    [42, "42"],
    [0, "0"],
    [false, "false"],
  ] as const) {
    assert.deepEqual(
      translateOllamaChatRequest({
        messages: [{ role: "user", content, images: ["iVBORw0KGgo="] }],
      }),
      {
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text },
              { type: "image_url", image_url: { url: "data:image/png;base64,iVBORw0KGgo=" } },
            ],
          },
        ],
      }
    );
  }
});

test("leaves a message unchanged when its content cannot be read as text", () => {
  const message = { role: "user", content: { text: "Compare these" }, images: ["iVBORw0KGgo="] };
  const original = structuredClone(message);
  const translated = translateOllamaChatRequest({ messages: [message] });

  assert.deepEqual(translated, { messages: [original] });
  assert.equal((translated.messages as unknown[])[0], message);
});

test("translates images only on user messages and drops them from other roles", () => {
  const body = {
    messages: [
      { role: "system", content: "Describe images", images: ["iVBORw0KGgo="] },
      { role: "user", content: "What is this?", images: ["iVBORw0KGgo="] },
      { role: "assistant", content: "A chart.", images: ["/9j/4AAQSkZJRg=="], name: "bot" },
      { role: "tool", content: "done", images: ["iVBORw0KGgo="] },
      { role: "assistant", images: ["iVBORw0KGgo="] },
    ],
  };
  const original = structuredClone(body);

  assert.deepEqual(translateOllamaChatRequest(body), {
    messages: [
      { role: "system", content: "Describe images" },
      {
        role: "user",
        content: [
          { type: "text", text: "What is this?" },
          { type: "image_url", image_url: { url: "data:image/png;base64,iVBORw0KGgo=" } },
        ],
      },
      { role: "assistant", content: "A chart.", name: "bot" },
      { role: "tool", content: "done" },
      { role: "assistant" },
    ],
  });
  assert.deepEqual(body, original);
});

test("logs only a known role category when it drops images", (t) => {
  const warn = t.mock.method(console, "warn", () => {});
  translateOllamaChatRequest({
    messages: [
      { role: "assistant", content: "A chart.", images: ["iVBORw0KGgo="] },
      { role: "caller-supplied-secret", content: "x", images: ["iVBORw0KGgo="] },
      { role: { nested: "caller-supplied-object" }, content: "x", images: ["iVBORw0KGgo="] },
    ],
  });

  const lines = warn.mock.calls.map((call) => String(call.arguments[0]));
  assert.equal(lines.length, 3);
  assert.match(lines[0], /"role":"assistant"/);
  assert.match(lines[1], /"role":"other"/);
  assert.match(lines[2], /"role":"other"/);
  assert.doesNotMatch(lines.join("\n"), /caller-supplied/);
});
