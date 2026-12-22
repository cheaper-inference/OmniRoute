/**
 * What the upstream receives as image `detail` when OpenCode sends a screenshot without one and the
 * target speaks the Responses API. OpenCode reaches OmniRoute in Chat format or in Anthropic format
 * (`/v1/messages`), and both must end as "high". The requests go through handleChatCore, so a call
 * that disappears from the pipeline fails here even when each helper still works on its own.
 */
import "../_setup/isolateDataDir.ts";
import assert from "node:assert/strict";
import test from "node:test";

const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

type Json = Record<string, unknown>;

const PNG =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";
const DATA_URI = `data:image/png;base64,${PNG}`;
const MODEL = "gpt-6.2-sol";
const OPENCODE = "opencode/1.0.0";
const OTHER_CLIENT = "unit-test";

const noop = { debug() {}, info() {}, warn() {}, error() {} };
const RESPONSES_REPLY = {
  id: "resp_1",
  object: "response",
  status: "completed",
  model: MODEL,
  output: [
    {
      id: "msg_1",
      type: "message",
      role: "assistant",
      content: [{ type: "output_text", text: "ok", annotations: [] }],
    },
  ],
  usage: { input_tokens: 4, output_tokens: 2, total_tokens: 6 },
};

test.after(() => {
  resetDbInstance();
});

/** Sends one client request through handleChatCore and returns the body the upstream received. */
async function upstreamBody(endpoint: string, userAgent: string, body: Json): Promise<Json> {
  const originalFetch = globalThis.fetch;
  const seen: Array<{ url: string; body: Json }> = [];
  globalThis.fetch = (async (url: unknown, init: RequestInit = {}) => {
    const raw = init.body;
    const text = typeof raw === "string" ? raw : Buffer.from(raw as Uint8Array).toString("utf8");
    seen.push({ url: String(url), body: JSON.parse(text) as Json });
    return new Response(JSON.stringify(RESPONSES_REPLY), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }) as typeof fetch;
  try {
    await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider: "openai", model: MODEL, extendedContext: false },
      credentials: { apiKey: "sk-test", providerSpecificData: {} },
      log: noop,
      clientRawRequest: {
        endpoint,
        body: structuredClone(body),
        headers: new Headers({ accept: "application/json", "user-agent": userAgent }),
      },
      userAgent,
      isCombo: false,
      reasoningTransportFallback: "drop",
    } as unknown as Parameters<typeof handleChatCore>[0]);
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.equal(seen.length, 1, "exactly one upstream request");
  assert.match(seen[0].url, /\/responses$/, "the route must reach the Responses endpoint");
  return seen[0].body;
}

/** `[image_url, detail]` of every `input_image` in the message items, in order. */
function sentImages(body: Json): unknown[][] {
  const found: unknown[][] = [];
  for (const item of body.input as Json[]) {
    if (!Array.isArray(item.content)) continue;
    for (const part of item.content as Json[]) {
      if (part.type === "input_image") found.push([part.image_url, part.detail]);
    }
  }
  return found;
}

const claudeImage = {
  type: "image",
  source: { type: "base64", media_type: "image/png", data: PNG },
};

const claudeUserImage: Json = {
  model: MODEL,
  max_tokens: 64,
  stream: false,
  messages: [{ role: "user", content: [{ type: "text", text: "look" }, claudeImage] }],
};

const claudeToolResultImage: Json = {
  model: MODEL,
  max_tokens: 64,
  stream: false,
  tools: [{ name: "screenshot", description: "shot", input_schema: { type: "object" } }],
  messages: [
    { role: "user", content: "take a screenshot" },
    {
      role: "assistant",
      content: [{ type: "tool_use", id: "toolu_1", name: "screenshot", input: {} }],
    },
    {
      role: "user",
      content: [{ type: "tool_result", tool_use_id: "toolu_1", content: [claudeImage] }],
    },
  ],
};

const chatImage = (imageUrl: unknown): Json => ({
  model: MODEL,
  stream: false,
  messages: [
    {
      role: "user",
      content: [
        { type: "text", text: "look" },
        { type: "image_url", image_url: imageUrl },
      ],
    },
  ],
});

test("OpenCode on /v1/messages: an image block reaches the Responses upstream as high", async () => {
  const body = await upstreamBody("/v1/messages", OPENCODE, claudeUserImage);
  assert.deepEqual(sentImages(body), [[DATA_URI, "high"]]);
});

test("OpenCode on /v1/messages: a tool_result image reaches the Responses upstream as high", async () => {
  const body = await upstreamBody("/v1/messages", OPENCODE, claudeToolResultImage);
  assert.deepEqual(sentImages(body), [[DATA_URI, "high"]]);
});

test("OpenCode on /v1/chat/completions: an image without detail reaches Responses as high", async () => {
  for (const imageUrl of [{ url: DATA_URI }, DATA_URI]) {
    const body = await upstreamBody("/v1/chat/completions", OPENCODE, chatImage(imageUrl));
    assert.deepEqual(sentImages(body), [[DATA_URI, "high"]]);
  }
});

test("OpenCode on /v1/chat/completions: an explicit detail is kept", async () => {
  for (const detail of ["low", "auto"]) {
    const body = await upstreamBody(
      "/v1/chat/completions",
      OPENCODE,
      chatImage({ url: DATA_URI, detail })
    );
    assert.deepEqual(sentImages(body), [[DATA_URI, detail]]);
  }
});

test("any other client gets auto in both formats", async () => {
  const claude = await upstreamBody("/v1/messages", OTHER_CLIENT, claudeUserImage);
  assert.deepEqual(sentImages(claude), [[DATA_URI, "auto"]]);
  const chat = await upstreamBody(
    "/v1/chat/completions",
    OTHER_CLIENT,
    chatImage({ url: DATA_URI })
  );
  assert.deepEqual(sentImages(chat), [[DATA_URI, "auto"]]);
});

const geminiContents = [
  { role: "user", parts: [{ inlineData: { mimeType: "image/png", data: PNG } }] },
];

for (const [format, body] of [
  ["gemini", { contents: geminiContents }],
  ["antigravity", { model: MODEL, request: { contents: geminiContents } }],
] as Array<[string, Json]>) {
  test(`translateRequest: a ${format} image becomes high for OpenCode and auto for the rest`, () => {
    const translate = (opencodeClient: boolean) =>
      translateRequest(
        format,
        "openai-responses",
        MODEL,
        structuredClone(body),
        false,
        null,
        "openai",
        null,
        { opencodeClient }
      ) as Json;
    assert.deepEqual(sentImages(translate(true)), [[DATA_URI, "high"]]);
    assert.deepEqual(sentImages(translate(false)), [[DATA_URI, "auto"]]);
  });
}

test("translateRequest: the OpenCode default keeps the namespace tool map of the pivot body", () => {
  // The Responses -> Chat step attaches this map as a non-enumerable property (#9780), so a pass
  // that rebuilds the pivot body with a spread would lose it.
  const translated = translateRequest(
    "openai-responses",
    "kiro",
    "any-model",
    {
      model: "any-model",
      input: [
        {
          type: "message",
          role: "user",
          content: [
            { type: "input_text", text: "look" },
            { type: "input_image", image_url: DATA_URI },
          ],
        },
      ],
      tools: [
        {
          type: "namespace",
          name: "functions",
          tools: [{ name: "exec", description: "run", parameters: { type: "object" } }],
        },
      ],
    },
    true,
    null,
    null,
    null,
    { opencodeClient: true }
  ) as Json;
  const identity = translated._namespaceToolIdentityMap;
  assert.ok(identity instanceof Map, "the namespace map must survive");
  assert.deepEqual(identity.get("exec"), { namespace: "functions", name: "exec" });
});
