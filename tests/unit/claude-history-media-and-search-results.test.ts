// @ts-nocheck
/**
 * Two history faults that fail every later request of a long conversation, and that every client
 * answers with one resend:
 *   - too many or too large images in the history (400 "Too much media", "Too many images",
 *     413 request_too_large) -> the older images become text, the newest are kept;
 *   - web-search results the API cannot decrypt (400 "failed to decrypt web search result content")
 *     -> the search calls, results and citations are removed from the history.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-history-recovery-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");
const { applyHistoryRecovery, reapplyDroppedHistory } =
  await import("../../open-sse/executors/base/historyRecovery.ts");

const originalFetch = globalThis.fetch;
test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const err = (status, message) => ({
  status,
  body: JSON.stringify({ type: "error", error: { type: "invalid_request_error", message } }),
});
const OK = { status: 200, body: JSON.stringify({ id: "msg_ok", type: "message", content: [] }) };

async function send(provider, body, replies, { Executor = DefaultExecutor, ...extra } = {}) {
  const sent = [];
  globalThis.fetch = async (_url, init = {}) => {
    sent.push(JSON.parse(String(init.body)));
    const reply = replies[Math.min(sent.length - 1, replies.length - 1)];
    return new Response(reply.body, {
      status: reply.status,
      headers: { "content-type": "application/json" },
    });
  };
  try {
    const result = await new Executor(provider).execute({
      model: "claude-sonnet-4-5",
      body: structuredClone(body),
      stream: false,
      credentials: {
        apiKey: "test-key",
        providerSpecificData: { baseUrl: "https://relay.example/v1" },
      },
      ...extra,
    });
    return { sent, status: result.response.status, result };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

const claudeImage = (n) => ({
  type: "image",
  source: { type: "base64", media_type: "image/png", data: `AAAA${n}` },
});
const countImages = (value) => JSON.stringify(value).split('"type":"image').length - 1;

// Claude-format history: `count` images, one per user turn, the last one inside a tool_result.
function claudeHistory(count) {
  const messages = [];
  for (let i = 0; i < count - 1; i++) {
    messages.push({ role: "user", content: [{ type: "text", text: `turn ${i}` }, claudeImage(i)] });
    messages.push({ role: "assistant", content: [{ type: "text", text: `ok ${i}` }] });
  }
  messages.push({
    role: "assistant",
    content: [{ type: "tool_use", id: "toolu_1", name: "shot", input: {} }],
  });
  messages.push({
    role: "user",
    content: [
      {
        type: "tool_result",
        tool_use_id: "toolu_1",
        content: [{ type: "text", text: "shot" }, claudeImage(count - 1)],
      },
    ],
  });
  return { model: "claude-sonnet-4-5", max_tokens: 64, messages };
}

for (const reply of [
  err(400, "Too much media: 0 document pages + 300 images > 100"),
  err(400, "Too many images. The maximum allowed is 256"),
  err(
    400,
    "Request rejected as unprocessable by the model (too many or oversized images, or unsupported parameters)"
  ),
  {
    status: 413,
    body: JSON.stringify({
      type: "error",
      error: { type: "request_too_large", message: "Request exceeds the maximum size" },
    }),
  },
]) {
  test(`images: ${reply.status} ${reply.body.slice(0, 60)} -> one resend with the newest images only`, async () => {
    const body = claudeHistory(40);
    const { sent, status } = await send("anthropic-compatible-relay", body, [reply, OK]);
    assert.equal(status, 200);
    assert.equal(sent.length, 2);
    assert.equal(countImages(sent[0]), 40);
    assert.equal(countImages(sent[1]), 20);
    // the newest image (inside the tool_result) is still there, the oldest one is text
    assert.ok(JSON.stringify(sent[1]).includes("AAAA39"));
    assert.ok(!JSON.stringify(sent[1]).includes('AAAA0"'));
    assert.equal(sent[1].messages.length, sent[0].messages.length);
  });
}

// The resend is for Anthropic-format endpoints. Any other provider's refusal is final, whatever
// the status or the wording, so its client sees the error instead of a body with images removed.
const openAiImages = (count) => ({
  model: "m",
  messages: Array.from({ length: count }, (_, i) => ({
    role: "user",
    content: [
      { type: "text", text: `turn ${i}` },
      { type: "image_url", image_url: { url: `data:image/png;base64,BBBB${i}` } },
    ],
  })),
});

for (const reply of [
  err(400, "Too many images. The maximum allowed is 256"),
  err(422, "Request rejected as unprocessable by the model (too many or oversized images)"),
  {
    status: 413,
    body: JSON.stringify({ error: { type: "request_too_large", message: "Request too large" } }),
  },
]) {
  test(`images: ${reply.status} on an openai-compatible provider is not resent`, async () => {
    const { sent, status } = await send("openai-compatible-relay", openAiImages(30), [reply, OK]);
    assert.equal(sent.length, 1, "a single send");
    assert.equal(status, reply.status, "the client sees the refusal");
    assert.equal(JSON.stringify(sent[0]).split("data:image").length - 1, 30);
  });
}

test("images: no resend when there is a single image, an unrelated 400, or a second refusal", async () => {
  let r = await send("anthropic-compatible-relay", claudeHistory(1), [
    err(400, "Too many images"),
    OK,
  ]);
  assert.equal(r.sent.length, 1);
  r = await send("anthropic-compatible-relay", claudeHistory(40), [
    err(400, "max_tokens: bad"),
    OK,
  ]);
  assert.equal(r.sent.length, 1);
  r = await send("anthropic-compatible-relay", claudeHistory(40), [
    err(400, "Too many images"),
    err(400, "Too many images"),
    OK,
  ]);
  assert.equal(r.sent.length, 2);
  assert.equal(r.status, 400);
});

const SEARCH_ID = "srvtoolu_abc";
function searchHistory() {
  return {
    model: "claude-sonnet-4-5",
    max_tokens: 64,
    messages: [
      { role: "user", content: [{ type: "text", text: "search" }] },
      {
        role: "assistant",
        content: [
          { type: "server_tool_use", id: SEARCH_ID, name: "web_search", input: { query: "q" } },
          {
            type: "web_search_tool_result",
            tool_use_id: SEARCH_ID,
            // OmniRoute's own synthesised result carries an empty encrypted_content
            content: [
              {
                type: "web_search_result",
                url: "https://a.example",
                title: "A",
                encrypted_content: "",
                page_age: null,
              },
            ],
          },
          {
            type: "text",
            text: "answer",
            citations: [
              {
                type: "web_search_result_location",
                url: "https://a.example",
                encrypted_index: "x",
              },
            ],
          },
        ],
      },
      { role: "user", content: [{ type: "text", text: "and more?" }] },
    ],
  };
}

for (const wording of [
  "messages.1.content.1: invalid `encrypted_content` in search_result block",
  "failed to decrypt web search result content",
  "messages.1.content.2: invalid `encrypted_index` in text block",
]) {
  test(`web search: 400 "${wording}" -> one resend without search calls, results and citations`, async () => {
    const { sent, status } = await send("anthropic-compatible-relay", searchHistory(), [
      err(400, wording),
      OK,
    ]);
    assert.equal(status, 200);
    assert.equal(sent.length, 2);
    assert.ok(JSON.stringify(sent[0]).includes("web_search_tool_result"));
    const resent = JSON.stringify(sent[1]);
    assert.ok(!resent.includes("web_search_tool_result"));
    assert.ok(!resent.includes("server_tool_use"));
    assert.ok(!resent.includes("web_search_result_location"));
    assert.ok(resent.includes("answer"), "the answer text stays");
    assert.equal(sent[1].messages.length, 3);
  });
}

test("web search: another 400, or no search blocks in the history, is not resent", async () => {
  let r = await send("anthropic-compatible-relay", searchHistory(), [
    err(400, "max_tokens: bad"),
    OK,
  ]);
  assert.equal(r.sent.length, 1);
  r = await send("anthropic-compatible-relay", claudeHistory(2), [
    err(400, "failed to decrypt web search result content"),
    OK,
  ]);
  assert.equal(r.sent.length, 1);
});

// A copy of the body must keep the reverse tool-name map (a non-enumerable property), or the client
// gets the aliased names back (`Read` for its `read`).
const withToolNameMap = (body) => {
  const map = new Map([["Read", "read"]]);
  Object.defineProperty(body, "_toolNameMap", { value: map, enumerable: false, writable: true });
  return map;
};

test("the image trim keeps the tool-name map on its copy", async () => {
  const body = claudeHistory(10);
  const map = withToolNameMap(body);
  const { body: resent } = await applyHistoryRecovery({
    response: new Response(err(400, "Too many images").body, { status: 400 }),
    url: "https://relay.example/v1/messages",
    provider: "anthropic-compatible-relay",
    body,
    fetchOptions: {},
    fetchFn: async () => new Response(OK.body, { status: 200 }),
    serializeBody: (next) => JSON.stringify(next),
    dropped: new Set(),
  });
  assert.equal(countImages(resent), 5);
  assert.equal(resent._toolNameMap, map);
  assert.equal(Object.keys(resent).includes("_toolNameMap"), false, "the map is not enumerable");
});

test("the web-search strip keeps the tool-name map on its copy", async () => {
  const body = searchHistory();
  const map = withToolNameMap(body);
  const { body: resent } = await applyHistoryRecovery({
    response: new Response(err(400, "failed to decrypt web search result content").body, {
      status: 400,
    }),
    url: "https://relay.example/v1/messages",
    provider: "anthropic-compatible-relay",
    body,
    fetchOptions: {},
    fetchFn: async () => new Response(OK.body, { status: 200 }),
    serializeBody: (next) => JSON.stringify(next),
    dropped: new Set(),
  });
  assert.ok(!JSON.stringify(resent).includes("web_search_tool_result"));
  assert.equal(resent._toolNameMap, map);
  assert.equal(Object.keys(resent).includes("_toolNameMap"), false, "the map is not enumerable");
});

test("a re-run keeps the tool-name map through reapplyDroppedHistory", () => {
  const images = claudeHistory(10);
  const imagesMap = withToolNameMap(images);
  const reduced = reapplyDroppedHistory(images, new Set(["images:5"]));
  assert.equal(countImages(reduced), 5);
  assert.equal(reduced._toolNameMap, imagesMap);

  const search = searchHistory();
  const searchMap = withToolNameMap(search);
  const stripped = reapplyDroppedHistory(search, new Set(["web_search"]));
  assert.ok(!JSON.stringify(stripped).includes("web_search_tool_result"));
  assert.equal(stripped._toolNameMap, searchMap);
});

// A transform step that renames the tools attaches the reverse map to the fresh body of every run,
// before the history recovery copies it.
class AliasingExecutor extends DefaultExecutor {
  transformRequest(...args) {
    const body = super.transformRequest(...args);
    Object.defineProperty(body, "_toolNameMap", {
      value: new Map([["Read", "read"]]),
      enumerable: false,
      writable: true,
    });
    return body;
  }
}

test("images dropped, then a 429, then a success: the third send keeps the reduced images and the reported body keeps the tool-name map", async () => {
  const rateLimited = {
    status: 429,
    body: JSON.stringify({ type: "error", error: { type: "rate_limit_error" } }),
  };
  const { sent, status, result } = await send(
    "anthropic-compatible-relay",
    claudeHistory(40),
    [err(400, "Too many images"), rateLimited, OK],
    { Executor: AliasingExecutor }
  );
  assert.equal(status, 200);
  assert.equal(sent.length, 3, "the refusal, the resend (429), and the run after the 429");
  assert.equal(countImages(sent[0]), 40);
  assert.equal(countImages(sent[1]), 20, "the resend");
  assert.equal(countImages(sent[2]), 20, "the third send keeps the reduced images");
  assert.ok(JSON.stringify(sent[2]).includes("AAAA39"), "the newest image is still there");
  const reported = result.transformedBody;
  assert.equal(JSON.stringify(reported), JSON.stringify(sent[2]), "the last attempt's body");
  assert.equal(reported._toolNameMap?.get("Read"), "read", "the reported body keeps the map");
  assert.equal(Object.keys(reported).includes("_toolNameMap"), false, "the map is not enumerable");
});
