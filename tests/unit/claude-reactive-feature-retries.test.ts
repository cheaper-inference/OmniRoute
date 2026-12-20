// @ts-nocheck
/**
 * An Anthropic-format relay that does not know a feature answers with an error that names it.
 * Each case is resent once without that feature, the way the Claude Code client does:
 *   - 400/422 "Input tag 'tool_reference'"  -> no tool search (tool_reference blocks, defer_loading)
 *   - 400 "Input tag 'advisor_20260301'"    -> no advisor tool
 *   - 400 "tools.N.custom.input_schema"     -> that one tool without parameters
 *   - 429/529 on a request with speed:fast  -> the same request on standard speed
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-claude-feature-retry-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");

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
const schema = { type: "object", properties: { q: { type: "string", pattern: "(?<=a)b" } } };
const tool = (name, input_schema = schema) => ({ name, description: `${name} tool`, input_schema });

// One execute() on an anthropic-compatible relay (or the given provider); `replies` answer the
// upstream calls in order.
async function send(body, replies, provider = "anthropic-compatible-relay") {
  const sent = [];
  globalThis.fetch = async (_url, init = {}) => {
    sent.push(JSON.parse(String(init.body)));
    const reply = replies[Math.min(sent.length - 1, replies.length - 1)];
    return new Response(reply.body, {
      status: reply.status,
      headers: { "content-type": "application/json", ...reply.headers },
    });
  };
  try {
    const { response } = await new DefaultExecutor(provider).execute({
      model: "claude-sonnet-4-5",
      body: structuredClone(body),
      stream: false,
      credentials: {
        apiKey: "test-key",
        providerSpecificData: { baseUrl: "https://relay.example/v1" },
      },
    });
    return { sent, status: response.status };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

const base = () => ({
  model: "claude-sonnet-4-5",
  max_tokens: 64,
  messages: [{ role: "user", content: [{ type: "text", text: "go" }] }],
});

const withToolSearch = () => ({
  ...base(),
  tools: [
    { type: "tool_search_tool_regex_20251119", name: "tool_search_tool_regex" },
    { ...tool("lookup"), defer_loading: true },
    tool("plain"),
  ],
  messages: [
    { role: "user", content: [{ type: "text", text: "go" }] },
    {
      role: "assistant",
      content: [{ type: "tool_use", id: "toolu_1", name: "tool_search_tool_regex", input: {} }],
    },
    {
      role: "user",
      content: [
        {
          type: "tool_result",
          tool_use_id: "toolu_1",
          content: [{ type: "tool_reference", tool_name: "lookup" }],
        },
      ],
    },
  ],
});

for (const status of [400, 422]) {
  test(`tool_reference ${status}: one resend without tool search`, async () => {
    const { sent, status: final } = await send(withToolSearch(), [
      err(
        status,
        "messages.2.content.0.tool_result.content.0: Input tag 'tool_reference' found using 'type' does not match any of the expected tags: 'text', 'image'"
      ),
      OK,
    ]);
    assert.equal(final, 200);
    assert.equal(sent.length, 2);
    assert.equal(sent[0].tools.length, 3);
    assert.equal(sent[0].tools[1].defer_loading, true);
    assert.deepEqual(sent[0].messages[2].content[0].content[0].type, "tool_reference");
    // resend: no tool-search tool, no defer_loading, no tool_reference block (text stands in)
    assert.deepEqual(
      sent[1].tools.map((t) => t.name),
      ["lookup", "plain"]
    );
    assert.equal(Object.hasOwn(sent[1].tools[0], "defer_loading"), false);
    assert.deepEqual(sent[1].messages[2].content[0].content, [
      { type: "text", text: "[Tool references removed - tools no longer available]" },
    ]);
  });
}

test("advisor tool: one resend without it", async () => {
  const body = {
    ...base(),
    tools: [{ type: "advisor_20260301", name: "advisor", model: "claude-opus-5-5" }, tool("plain")],
  };
  const { sent, status } = await send(body, [
    err(
      400,
      "tools.0: Input tag 'advisor_20260301' found using 'type' does not match any of the expected tags: 'custom'"
    ),
    OK,
  ]);
  assert.equal(status, 200);
  assert.equal(sent.length, 2);
  assert.equal(sent[0].tools.length, 2);
  assert.deepEqual(
    sent[1].tools.map((t) => t.name),
    ["plain"]
  );
});

test("input_schema 400: only the named tool is resent without parameters", async () => {
  const body = { ...base(), tools: [tool("a"), tool("b"), tool("c")] };
  const { sent, status } = await send(body, [
    err(400, "tools.1.custom.input_schema: regex pattern is not supported"),
    OK,
  ]);
  assert.equal(status, 200);
  assert.equal(sent.length, 2);
  assert.deepEqual(sent[1].tools[1].input_schema, { type: "object", properties: {} });
  assert.equal(sent[1].tools[1].name, "b");
  assert.deepEqual(sent[1].tools[0].input_schema, schema);
  assert.deepEqual(sent[1].tools[2].input_schema, schema);
});

for (const status of [429, 529]) {
  test(`fast mode ${status}: one resend on standard speed, same model`, async () => {
    const body = { ...base(), speed: "fast" };
    const { sent, status: final } = await send(body, [err(status, "overloaded"), OK]);
    assert.equal(final, 200);
    assert.equal(sent.length, 2);
    assert.equal(sent[0].speed, "fast");
    assert.equal(Object.hasOwn(sent[1], "speed"), false);
    assert.equal(sent[1].model, sent[0].model);
  });
}

test("pins: no resend when the wording or the feature is absent", async () => {
  // fast mode API rejection (400) stands
  let r = await send({ ...base(), speed: "fast" }, [
    err(400, "speed: fast mode is not available"),
    OK,
  ]);
  assert.equal(r.sent.length, 1);
  assert.equal(r.status, 400);
  // a 429 on a request that is not on fast speed is not ours: `speed` stays, nothing is resent.
  // The retry hint longer than the intra-URL window skips the executor's own 429 retry.
  const hint = { "retry-after": "60" };
  r = await send({ ...base(), speed: "standard" }, [
    { ...err(429, "rate limited"), headers: hint },
    OK,
  ]);
  assert.equal(r.sent.length, 1);
  assert.equal(r.sent[0].speed, "standard");
  assert.equal(r.status, 429);
  // an unrelated input tag
  r = await send(withToolSearch(), [
    err(400, "messages.0.content.0: Input tag 'foo' found using 'type'"),
    OK,
  ]);
  assert.equal(r.sent.length, 1);
  // tool_reference wording but nothing to strip
  r = await send({ ...base(), tools: [tool("plain")] }, [
    err(400, "Input tag 'tool_reference' found using 'type'"),
    OK,
  ]);
  assert.equal(r.sent.length, 1);
  // input_schema 400 with an index outside the tool list, or a tool already without parameters
  r = await send({ ...base(), tools: [tool("a")] }, [err(400, "tools.7.input_schema: bad"), OK]);
  assert.equal(r.sent.length, 1);
  r = await send({ ...base(), tools: [tool("a", { type: "object", properties: {} })] }, [
    err(400, "tools.0.input_schema: bad"),
    OK,
  ]);
  assert.equal(r.sent.length, 1);
});

test("a resend that is refused again is not resent a third time", async () => {
  const body = { ...base(), tools: [tool("a"), tool("b")] };
  const { sent, status } = await send(body, [
    err(400, "tools.0.input_schema: bad"),
    err(400, "tools.1.input_schema: bad"),
    OK,
  ]);
  assert.equal(sent.length, 2);
  assert.equal(status, 400);
});

// The resends are for Anthropic-format endpoints. Another provider's refusal is final: the same
// request, with the feature the error names still in it, goes out once and the client sees the error.
const searchHistory = () => ({
  ...base(),
  messages: [
    { role: "user", content: [{ type: "text", text: "search" }] },
    {
      role: "assistant",
      content: [
        { type: "server_tool_use", id: "srvtoolu_1", name: "web_search", input: { query: "q" } },
        {
          type: "web_search_tool_result",
          tool_use_id: "srvtoolu_1",
          content: [{ type: "web_search_result", url: "https://a.example", encrypted_content: "" }],
        },
        { type: "text", text: "answer" },
      ],
    },
    { role: "user", content: [{ type: "text", text: "and more?" }] },
  ],
});
const stays = { "retry-after": "60" }; // skips the executor's own 429 retry

const provider = "openai-compatible-relay";

test(`${provider}: a tool_reference refusal is sent once, with the tool search still in it`, async () => {
  const refusal = err(400, "Input tag 'tool_reference' found using 'type' does not match");
  const { sent, status } = await send(withToolSearch(), [refusal, OK], provider);
  assert.equal(sent.length, 1);
  assert.equal(status, 400);
  assert.equal(sent[0].tools.length, 3);
  assert.equal(sent[0].messages[2].content[0].content[0].type, "tool_reference");
});

test(`${provider}: an advisor refusal is sent once`, async () => {
  const body = {
    ...base(),
    tools: [{ type: "advisor_20260301", name: "advisor", model: "claude-opus-5-5" }, tool("plain")],
  };
  const refusal = err(400, "tools.0: Input tag 'advisor_20260301' found using 'type'");
  const { sent, status } = await send(body, [refusal, OK], provider);
  assert.equal(sent.length, 1);
  assert.equal(status, 400);
});

test(`${provider}: an input_schema refusal is sent once, with every schema still in it`, async () => {
  const body = { ...base(), tools: [tool("a"), tool("b")] };
  const { sent, status } = await send(
    body,
    [err(400, "tools.1.custom.input_schema: regex pattern is not supported"), OK],
    provider
  );
  assert.equal(sent.length, 1);
  assert.equal(status, 400);
  assert.deepEqual(sent[0].tools[1].input_schema, schema);
});

for (const status of [429, 529]) {
  test(`${provider}: a speed:fast ${status} is sent once, still on fast speed`, async () => {
    const refusal = { ...err(status, "overloaded"), headers: stays };
    const r = await send({ ...base(), speed: "fast" }, [refusal, OK], provider);
    assert.equal(r.sent.length, 1);
    assert.equal(r.status, status);
    assert.equal(r.sent[0].speed, "fast");
  });
}

test(`${provider}: the web-search wording is sent once, with the search blocks still in it`, async () => {
  const refusal = err(400, "failed to decrypt web search result content");
  const { sent, status } = await send(searchHistory(), [refusal, OK], provider);
  assert.equal(sent.length, 1);
  assert.equal(status, 400);
  assert.ok(JSON.stringify(sent[0]).includes("web_search_tool_result"));
});
