import test from "node:test";
import assert from "node:assert/strict";
import { resetDbInstance } from "../../src/lib/db/core.ts";

import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import {
  applyFieldDowngradeRecovery,
  reapplyStrippedFields,
} from "../../open-sse/executors/base/fieldDowngradeRecovery.ts";
// A namespace import: a missing export then fails its own test, not the whole file.
import * as strips from "../../open-sse/config/providerFieldStrips.ts";

type Body = Record<string, unknown>;

const FIELD_REFUSAL = JSON.stringify({
  type: "error",
  error: {
    type: "invalid_request_error",
    message: "messages.0.content.0.cache_control: Extra inputs are not permitted",
  },
});
const TTL_REFUSAL = JSON.stringify({
  type: "error",
  error: {
    type: "invalid_request_error",
    message: 'messages.0.content.0.cache_control.ttl: unsupported value "1h"',
  },
});
// A 400 that carries the validation error as Python text, so there is no `loc` array to read.
const STREAM_OPTIONS_400 = JSON.stringify({
  object: "error",
  message:
    "[{'type': 'extra_forbidden', 'loc': ('body', 'stream_options'), 'msg': 'Extra inputs are not permitted'}]",
  code: 400,
});
const STREAM_OPTIONS_REFUSAL = JSON.stringify({
  detail: [
    {
      type: "extra_forbidden",
      loc: ["body", "stream_options"],
      msg: "Extra inputs are not permitted",
    },
  ],
});

const marker = (ttl?: string) => (ttl ? { type: "ephemeral", ttl } : { type: "ephemeral" });

function claudeBody(): Body {
  return {
    model: "claude-sonnet-4-5",
    max_tokens: 16,
    system: [{ type: "text", text: "sys", cache_control: marker("1h") }],
    tools: [{ name: "probe", input_schema: { type: "object" }, cache_control: marker("1h") }],
    messages: [
      { role: "user", content: [{ type: "text", text: "q", cache_control: marker("1h") }] },
      {
        role: "user",
        content: [
          {
            type: "tool_result",
            tool_use_id: "t1",
            content: [{ type: "text", text: "r", cache_control: marker() }],
          },
        ],
      },
    ],
  };
}

function markers(body: Body): unknown[] {
  const found: unknown[] = [];
  const walk = (value: unknown) => {
    if (Array.isArray(value)) return value.forEach(walk);
    if (!value || typeof value !== "object") return;
    for (const [key, child] of Object.entries(value)) {
      if (key === "cache_control") found.push(child);
      else walk(child);
    }
  };
  walk(body);
  return found;
}

/** Recovery with a scripted upstream: the n-th retry answers replies[n] (default 200). */
async function recover(
  body: Body,
  firstBody: string,
  replies: Array<{ status: number; body: string }> = [],
  options: { status?: number; strippedFields?: Set<string> } = {}
) {
  const sent: Body[] = [];
  const strippedFields = options.strippedFields ?? new Set<string>();
  const response = await applyFieldDowngradeRecovery({
    response: new Response(firstBody, { status: options.status ?? 400 }),
    url: "https://gateway.example/v1/messages",
    provider: "anthropic-compatible-test",
    model: "claude-sonnet-4-5",
    body,
    fetchOptions: { method: "POST" },
    fetchFn: async (_url, init) => {
      sent.push(JSON.parse(String(init.body)));
      const reply = replies[sent.length - 1] ?? { status: 200, body: "{}" };
      return new Response(reply.body, { status: reply.status });
    },
    serializeBody: (value) => JSON.stringify(value),
    strippedFields,
    log: null,
  });
  return { response, sent, strippedFields };
}

test("cache_control refusal wording is recognised, a block-cap or empty-text 400 is not", () => {
  assert.equal(strips.isCacheControlRejection(FIELD_REFUSAL), true);
  assert.equal(strips.isCacheControlRejection(TTL_REFUSAL), true);
  assert.equal(strips.isCacheControlRejection("unsupported ttl in cache_control"), true);
  assert.equal(strips.isCacheControlRejection("cache_control: Unrecognized field"), true);
  assert.equal(
    strips.isCacheControlRejection(
      "A maximum of 4 blocks with cache_control may be provided. Found 5."
    ),
    false
  );
  assert.equal(
    strips.isCacheControlRejection(
      "messages.0.content.0.text: cache_control cannot be set for empty text blocks"
    ),
    false
  );
  assert.equal(strips.isCacheControlRejection("max_tokens: must be >= 1"), false);
  assert.equal(strips.isCacheControlRejection(""), false);
});

test("a cache_control 400 retries first without ttl, keeping every breakpoint", async () => {
  const body = claudeBody();
  const { response, sent } = await recover(body, TTL_REFUSAL);
  assert.equal(response.status, 200);
  assert.equal(sent.length, 1);
  const retried = markers(sent[0]);
  assert.equal(retried.length, 4, "every breakpoint stays");
  for (const entry of retried) assert.deepEqual(entry, { type: "ephemeral" });
});

test("a cache_control 400 that names no ttl retries once without any breakpoint", async () => {
  const body = claudeBody();
  const { response, sent, strippedFields } = await recover(body, FIELD_REFUSAL);
  assert.equal(response.status, 200);
  assert.equal(sent.length, 1);
  assert.equal(markers(sent[0]).length, 0);
  assert.ok(strippedFields.has("cache_control"));
  assert.equal(sent[0].model, "claude-sonnet-4-5");
  assert.deepEqual((sent[0].tools as Body[])[0].name, "probe");
});

test("a ttl-less retry that is refused again retries without any breakpoint", async () => {
  const body = claudeBody();
  const { response, sent } = await recover(body, TTL_REFUSAL, [
    { status: 400, body: FIELD_REFUSAL },
  ]);
  assert.equal(response.status, 200);
  assert.equal(sent.length, 2);
  assert.equal(markers(sent[0]).length, 4);
  assert.equal(markers(sent[1]).length, 0);
});

test("a ttl refusal for markers without ttl or scope goes straight to the marker-free retry", async () => {
  const body = claudeBody();
  for (const entry of markers(body)) delete (entry as Body).ttl;
  const { response, sent } = await recover(body, TTL_REFUSAL);
  assert.equal(response.status, 200);
  assert.equal(sent.length, 1);
  assert.equal(markers(sent[0]).length, 0);
});

test("an unrelated 400 or a block-cap 400 does not touch the markers", async () => {
  for (const text of [
    JSON.stringify({ error: { message: "max_tokens: must be >= 1" } }),
    JSON.stringify({
      error: { message: "A maximum of 4 blocks with cache_control may be provided." },
    }),
  ]) {
    const body = claudeBody();
    const { response, sent } = await recover(body, text);
    assert.equal(response.status, 400);
    assert.equal(sent.length, 0);
    assert.equal(markers(body).length, 4);
  }
});

test("each cache_control part is retried once: a gateway that keeps refusing gets its 400 back", async () => {
  const body = claudeBody();
  const { response, sent } = await recover(body, TTL_REFUSAL, [
    { status: 400, body: TTL_REFUSAL },
    { status: 400, body: TTL_REFUSAL },
  ]);
  assert.equal(response.status, 400);
  assert.equal(sent.length, 2);
});

test("a ttl-less retry that fails for another reason is not followed by a marker-free retry", async () => {
  const body = claudeBody();
  const other = JSON.stringify({ error: { message: "max_tokens: must be >= 1" } });
  const { response, sent } = await recover(body, TTL_REFUSAL, [{ status: 400, body: other }]);
  assert.equal(response.status, 400);
  assert.equal(sent.length, 1);
});

test("the caller's message objects are not mutated by the cache_control retry", async () => {
  const body = claudeBody();
  const originalMessages = body.messages;
  const snapshot = structuredClone(originalMessages);
  const { sent } = await recover(body, TTL_REFUSAL, [{ status: 400, body: FIELD_REFUSAL }]);
  assert.equal(sent.length, 2);
  assert.deepEqual(originalMessages, snapshot);
});

test("a stripped cache_control stays stripped on a rebuilt body (fallback URL)", () => {
  const rebuilt = claudeBody();
  reapplyStrippedFields(rebuilt, new Set(["cache_control.ttl"]));
  assert.equal(markers(rebuilt).length, 4);
  for (const entry of markers(rebuilt)) assert.equal((entry as Body).ttl, undefined);
  reapplyStrippedFields(rebuilt, new Set(["cache_control"]));
  assert.equal(markers(rebuilt).length, 0);
});

test("a tool parameter that is named cache_control is not a marker", async () => {
  const body = claudeBody();
  body.tools = [
    {
      name: "probe",
      input_schema: { type: "object", properties: { cache_control: { type: "string" } } },
    },
  ];
  const { sent } = await recover(body, FIELD_REFUSAL);
  assert.deepEqual(((sent[0].tools as Body[])[0].input_schema as Body).properties, {
    cache_control: { type: "string" },
  });
});

test("an already stripped cache_control is not retried a second time", async () => {
  const body = claudeBody();
  const { response, sent } = await recover(body, FIELD_REFUSAL, [], {
    strippedFields: new Set(["cache_control"]),
  });
  assert.equal(response.status, 400);
  assert.equal(sent.length, 0);
});

test("first-party Anthropic keeps a cache_control 400: it is a placement bug to surface", async () => {
  for (const provider of ["claude", "anthropic"]) {
    const sent: unknown[] = [];
    const response = await applyFieldDowngradeRecovery({
      response: new Response(FIELD_REFUSAL, { status: 400 }),
      url: "https://api.anthropic.com/v1/messages",
      provider,
      model: "claude-sonnet-4-5",
      body: claudeBody(),
      fetchOptions: { method: "POST" },
      fetchFn: async (_url, init) => {
        sent.push(init.body);
        return new Response("{}", { status: 200 });
      },
      serializeBody: (value) => JSON.stringify(value),
      strippedFields: new Set<string>(),
      log: null,
    });
    assert.equal(response.status, 400, provider);
    assert.equal(sent.length, 0, provider);
  }
});

test("a 400 that only mentions stream_options without refusing it is returned untouched", async () => {
  const body: Body = {
    model: "m",
    messages: [],
    stream: false,
    stream_options: { include_usage: true },
  };
  const { response, sent } = await recover(
    body,
    JSON.stringify({ error: { message: "stream_options requires stream=true" } })
  );
  assert.equal(response.status, 400);
  assert.equal(sent.length, 0);
});

test("stream_options is a known offending field", () => {
  assert.equal(strips.findOffendingField(STREAM_OPTIONS_400), "stream_options");
  assert.equal(
    strips.findOffendingField("Unrecognized request argument supplied: stream_options"),
    "stream_options"
  );
});

for (const [label, refusal, status] of [
  ["a 400 with the error as text", STREAM_OPTIONS_400, 400],
  [
    "a 400 by message",
    JSON.stringify({ error: { message: "Unrecognized request argument: stream_options" } }),
    400,
  ],
  ["a 400 by pydantic loc", STREAM_OPTIONS_REFUSAL, 400],
  ["a 422 by pydantic loc", STREAM_OPTIONS_REFUSAL, 422],
] as const) {
  test(`stream_options refused as ${label}: one retry without it`, async () => {
    const body: Body = {
      model: "m",
      messages: [{ role: "user", content: "hi" }],
      stream: true,
      stream_options: { include_usage: true },
    };
    const { response, sent } = await recover(body, refusal, [], { status });
    assert.equal(response.status, 200);
    assert.equal(sent.length, 1);
    assert.equal("stream_options" in sent[0], false);
    assert.equal(sent[0].stream, true);
  });
}

function mockFetchScript(replies: Array<{ status: number; body: string }>) {
  const bodies: Body[] = [];
  const original = globalThis.fetch;
  globalThis.fetch = (async (_url: unknown, init: { body?: unknown } = {}) => {
    bodies.push(JSON.parse(String(init.body ?? "{}")));
    const reply = replies[bodies.length - 1] ?? { status: 200, body: JSON.stringify({ ok: true }) };
    return new Response(reply.body, {
      status: reply.status,
      headers: { "Content-Type": "application/json" },
    });
  }) as typeof globalThis.fetch;
  return { bodies, restore: () => void (globalThis.fetch = original) };
}

test("end to end: an openai-compatible stream request drops stream_options after the upstream rejects it", async () => {
  const { bodies, restore } = mockFetchScript([{ status: 400, body: STREAM_OPTIONS_400 }]);
  try {
    await new DefaultExecutor("openai-compatible-strict").execute({
      model: "m",
      body: { model: "m", messages: [{ role: "user", content: "hi" }], stream: true },
      stream: true,
      credentials: {
        apiKey: "test-key",
        providerSpecificData: { baseUrl: "https://strict.example/v1" },
      },
    });
  } finally {
    restore();
  }
  assert.equal(bodies.length, 2);
  assert.deepEqual(bodies[0].stream_options, { include_usage: true });
  assert.equal("stream_options" in bodies[1], false);
});

test("end to end: an anthropic-compatible gateway that refuses ttl gets a ttl-less retry", async () => {
  const { bodies, restore } = mockFetchScript([{ status: 400, body: TTL_REFUSAL }]);
  try {
    await new DefaultExecutor("anthropic-compatible-strict").execute({
      model: "claude-sonnet-4-5",
      body: claudeBody(),
      stream: false,
      credentials: {
        apiKey: "test-key",
        providerSpecificData: { baseUrl: "https://strict.example/v1" },
      },
    });
  } finally {
    restore();
  }
  assert.equal(bodies.length, 2);
  assert.ok(markers(bodies[0]).some((entry) => (entry as Body).ttl === "1h"));
  const retried = markers(bodies[1]);
  assert.ok(retried.length > 0);
  for (const entry of retried) assert.equal((entry as Body).ttl, undefined);
});

test("a retry that worked is not remembered: the next request is sent whole", async () => {
  const send = async () => {
    const { bodies, restore } = mockFetchScript([{ status: 400, body: FIELD_REFUSAL }]);
    const callerBody = claudeBody();
    try {
      await new DefaultExecutor("anthropic-compatible-strict").execute({
        model: "claude-sonnet-4-5",
        body: callerBody,
        stream: false,
        credentials: {
          apiKey: "synthetic-test-key",
          providerSpecificData: { baseUrl: "https://strict.example/v1" },
        },
      });
    } finally {
      restore();
    }
    // combo fallback reuses the caller's body, so it keeps its markers
    assert.deepEqual(callerBody, claudeBody());
    return bodies;
  };
  for (const attempt of [await send(), await send()]) {
    assert.equal(attempt.length, 2);
    assert.ok(markers(attempt[0]).length > 0);
    assert.equal(markers(attempt[1]).length, 0);
  }
});

test("a structured 400 for another field does not refuse an option it only echoes", () => {
  const body = (loc: unknown[], input: string) =>
    JSON.stringify({
      detail: [{ type: "extra_forbidden", loc, msg: "Extra inputs are not permitted", input }],
    });
  assert.equal(
    strips.isCacheControlRejection(body(["body", "custom_hint"], "cache_control")),
    false
  );
  assert.equal(strips.findOffendingField(body(["body", "custom_hint"], "stream_options")), null);
  assert.equal(
    strips.isCacheControlRejection(
      body(["body", "messages", 0, "content", 0, "cache_control"], "x")
    ),
    true
  );
});

test.after(() => resetDbInstance());
