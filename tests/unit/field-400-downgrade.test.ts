import { test } from "node:test";
import assert from "node:assert/strict";
import { BaseExecutor } from "../../open-sse/executors/base.ts";
import {
  detectRejectedMessageFields,
  detectRejectedTopLevelFields,
} from "../../open-sse/config/providerFieldStrips.ts";

// A minimal executor that passes through the body unchanged (no transformRequest
// side-effects) so we can assert on exactly what base.ts sends upstream.
class SimpleExecutor extends BaseExecutor {
  constructor() {
    super("test-provider", {
      baseUrls: ["https://primary.example/v1/chat/completions"],
    });
  }

  async transformRequest(_model: string, body: Record<string, unknown>) {
    // Return a shallow copy to avoid mutating the caller's body.
    return { ...body };
  }
}

// ──────────────────────────────────────────────────────────────────────────────
// Task 2.2: generic reactive 400 field-downgrade wired into base.ts
// ──────────────────────────────────────────────────────────────────────────────

test("BaseExecutor.execute strips a known-offending field and retries once on 400", async () => {
  const executor = new SimpleExecutor();
  const originalFetch = globalThis.fetch;
  const capturedBodies: Record<string, unknown>[] = [];

  globalThis.fetch = async (_url: string | URL | Request, init: RequestInit = {}) => {
    const body = JSON.parse(String(init.body));
    capturedBodies.push(body);

    if (capturedBodies.length === 1) {
      // First call: upstream rejects reasoning_budget with a 400.
      return new Response(
        JSON.stringify({ error: "Invalid argument: reasoning_budget not supported" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    // Second call (retry without the field): success.
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };

  try {
    const result = await executor.execute({
      model: "test-model",
      body: {
        messages: [{ role: "user", content: "hi" }],
        reasoning_budget: 5000,
      },
      stream: false,
      credentials: {},
    });

    // fetch must have been called exactly twice (original + 1 retry).
    assert.equal(capturedBodies.length, 2, "fetch should be called exactly twice");

    // First request contained the offending field.
    assert.equal(capturedBodies[0].reasoning_budget, 5000);

    // Second request must NOT contain the offending field.
    assert.equal(
      "reasoning_budget" in capturedBodies[1],
      false,
      "reasoning_budget should be absent from the retry body"
    );

    // The final response is the 200 from the retry.
    assert.equal(result.response.status, 200);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("BaseExecutor.execute does NOT retry when the 400 body does not name a known field", async () => {
  const executor = new SimpleExecutor();
  const originalFetch = globalThis.fetch;
  let callCount = 0;

  globalThis.fetch = async () => {
    callCount++;
    return new Response(JSON.stringify({ error: "some random upstream error" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  };

  try {
    const result = await executor.execute({
      model: "test-model",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: {},
    });

    // Only one fetch call — no spurious retry.
    assert.equal(callCount, 1, "fetch should not retry for unknown 400 error bodies");
    assert.equal(result.response.status, 400);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("BaseExecutor.execute strips at most once per field per execute() call (strippedFields guard)", async () => {
  // Simulate: first fetch → 400 with reasoning_budget in body → strip+retry.
  // The retry also returns 400 naming the same field (e.g. server echoes it differently).
  // The guard must NOT strip+retry a second time for the same field.
  const executor = new SimpleExecutor();
  const originalFetch = globalThis.fetch;
  const capturedBodies: Record<string, unknown>[] = [];

  globalThis.fetch = async (_url: string | URL | Request, init: RequestInit = {}) => {
    const body = JSON.parse(String(init.body));
    capturedBodies.push(body);

    // Both calls return 400 naming the same field — but only the first should
    // trigger a strip (strippedFields.has(offending) will be true on the 2nd).
    return new Response(JSON.stringify({ error: "reasoning_budget not supported" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  };

  try {
    const result = await executor.execute({
      model: "test-model",
      body: { messages: [{ role: "user", content: "hi" }], reasoning_budget: 1000 },
      stream: false,
      credentials: {},
    });

    // Exactly 2 fetches: original (with field) + 1 retry (without field).
    // No third fetch because strippedFields guards against re-stripping the same field.
    assert.equal(
      capturedBodies.length,
      2,
      "should be exactly 2 fetches (original + 1 strip retry)"
    );

    // First had the field; second did not.
    assert.equal(capturedBodies[0].reasoning_budget, 1000);
    assert.equal("reasoning_budget" in capturedBodies[1], false);

    // The final response is the second (still-400) one — no infinite loop.
    assert.equal(result.response.status, 400);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

// ──────────────────────────────────────────────────────────────────────────────
// Per-message rejected fields: the 400 names a field that lives on messages[*],
// not at the top level (Groq "'messages.N' : property 'X' is unsupported",
// pydantic-style extra_forbidden with a loc path through "messages").
// ──────────────────────────────────────────────────────────────────────────────

const GROQ_MESSAGE_FIELD_ERROR = JSON.stringify({
  error: {
    message:
      "'messages.2' : for 'role:assistant' the following must be satisfied[('messages.2' : property 'reasoning_content' is unsupported)]",
    type: "invalid_request_error",
  },
});

function jsonResponse(payload: unknown, status: number): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

test("detectRejectedMessageFields parses Groq and pydantic per-message rejections", () => {
  assert.deepEqual(detectRejectedMessageFields(GROQ_MESSAGE_FIELD_ERROR), ["reasoning_content"]);
  const pydantic = JSON.stringify({
    detail: [
      {
        type: "extra_forbidden",
        loc: ["body", "messages", 2, "assistant", "reasoning_details"],
        msg: "Extra inputs are not permitted",
      },
      {
        type: "extra_forbidden",
        loc: ["body", "top_level_thing"],
        msg: "Extra inputs are not permitted",
      },
    ],
  });
  assert.deepEqual(detectRejectedMessageFields(pydantic), ["reasoning_details"]);
  const nested = JSON.stringify({
    error: {
      detail: [{ type: "extra_forbidden", loc: ["body", "messages", 0, "user", "sender"] }],
    },
  });
  assert.deepEqual(detectRejectedMessageFields(nested), ["sender"]);
});

test("detectRejectedMessageFields never returns semantic message fields or junk", () => {
  const semantic =
    "'messages.1' : property 'content' is unsupported; 'messages.1' : property 'role' is unsupported";
  assert.deepEqual(detectRejectedMessageFields(semantic), []);
  assert.deepEqual(
    detectRejectedMessageFields("'messages.4' : property 'tool_calls' is unsupported"),
    []
  );
  assert.deepEqual(detectRejectedMessageFields("some random upstream error"), []);
  assert.deepEqual(detectRejectedMessageFields(""), []);
  // Top-level property rejections are not per-message fields.
  assert.deepEqual(detectRejectedMessageFields("property 'logprobs' is unsupported"), []);
  // Pathological input stays fast (bounded regex) and yields nothing.
  const started = Date.now();
  assert.deepEqual(detectRejectedMessageFields(`messages.${"1".repeat(50000)} : property`), []);
  assert.ok(Date.now() - started < 500, "parsing must not backtrack catastrophically");
});

test("BaseExecutor.execute strips a per-message field named in a Groq-style 400 and retries once", async () => {
  const executor = new SimpleExecutor();
  const originalFetch = globalThis.fetch;
  const capturedBodies: Record<string, unknown>[] = [];

  globalThis.fetch = async (_url: string | URL | Request, init: RequestInit = {}) => {
    capturedBodies.push(JSON.parse(String(init.body)));
    if (capturedBodies.length === 1) return new Response(GROQ_MESSAGE_FIELD_ERROR, { status: 400 });
    return jsonResponse({ ok: true }, 200);
  };

  const assistant = { role: "assistant", content: "thinking", reasoning_content: "replayed" };
  const body = {
    messages: [
      { role: "system", content: "sys" },
      { role: "user", content: "hi", reasoning_content: "" },
      assistant,
      { role: "user", content: "next" },
    ],
  };

  try {
    const result = await executor.execute({
      model: "openai/gpt-oss-120b",
      body,
      stream: false,
      credentials: {},
    });

    assert.equal(capturedBodies.length, 2, "fetch should be called exactly twice");
    const firstMessages = capturedBodies[0].messages as Record<string, unknown>[];
    assert.equal(firstMessages[2].reasoning_content, "replayed");
    const retryMessages = capturedBodies[1].messages as Record<string, unknown>[];
    assert.equal(retryMessages.length, 4);
    for (const message of retryMessages) {
      assert.equal("reasoning_content" in message, false, "no message may keep reasoning_content");
    }
    assert.equal(retryMessages[2].content, "thinking");
    assert.equal(retryMessages[2].role, "assistant");
    assert.equal(result.response.status, 200);

    // The caller's message objects are never mutated (combo fallback reuses them).
    assert.equal(assistant.reasoning_content, "replayed");
    assert.equal(body.messages[1].reasoning_content, "");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("BaseExecutor.execute strips a per-message field named by a pydantic extra_forbidden 400", async () => {
  const executor = new SimpleExecutor();
  const originalFetch = globalThis.fetch;
  const capturedBodies: Record<string, unknown>[] = [];

  globalThis.fetch = async (_url: string | URL | Request, init: RequestInit = {}) => {
    capturedBodies.push(JSON.parse(String(init.body)));
    if (capturedBodies.length === 1) {
      return jsonResponse(
        {
          detail: [
            {
              type: "extra_forbidden",
              loc: ["body", "messages", 1, "assistant", "reasoning_details"],
              msg: "Extra inputs are not permitted",
            },
          ],
        },
        400
      );
    }
    return jsonResponse({ ok: true }, 200);
  };

  try {
    const result = await executor.execute({
      model: "test-model",
      body: {
        messages: [
          { role: "user", content: "hi" },
          { role: "assistant", content: "ok", reasoning_details: [{ type: "text", text: "x" }] },
        ],
      },
      stream: false,
      credentials: {},
    });

    assert.equal(capturedBodies.length, 2);
    const retryMessages = capturedBodies[1].messages as Record<string, unknown>[];
    assert.equal("reasoning_details" in retryMessages[1], false);
    assert.equal(retryMessages[1].content, "ok");
    assert.equal(result.response.status, 200);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("BaseExecutor.execute does NOT strip or retry when the 400 names a semantic message field", async () => {
  const executor = new SimpleExecutor();
  const originalFetch = globalThis.fetch;
  let callCount = 0;

  globalThis.fetch = async () => {
    callCount++;
    return jsonResponse(
      { error: { message: "'messages.0' : property 'content' is unsupported" } },
      400
    );
  };

  try {
    const result = await executor.execute({
      model: "test-model",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: {},
    });
    assert.equal(callCount, 1, "a semantic field must never trigger a strip-and-retry");
    assert.equal(result.response.status, 400);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("BaseExecutor.execute strips a per-message field at most once per execute() call", async () => {
  const executor = new SimpleExecutor();
  const originalFetch = globalThis.fetch;
  let callCount = 0;

  globalThis.fetch = async () => {
    callCount++;
    return new Response(GROQ_MESSAGE_FIELD_ERROR, { status: 400 });
  };

  try {
    const result = await executor.execute({
      model: "test-model",
      body: {
        messages: [
          { role: "user", content: "hi" },
          { role: "assistant", content: "a", reasoning_content: "r" },
        ],
      },
      stream: false,
      credentials: {},
    });
    assert.equal(callCount, 2, "original + exactly one per-message strip retry");
    assert.equal(result.response.status, 400);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("BaseExecutor.execute does NOT retry when no message carries the named field", async () => {
  const executor = new SimpleExecutor();
  const originalFetch = globalThis.fetch;
  let callCount = 0;

  globalThis.fetch = async () => {
    callCount++;
    return new Response(GROQ_MESSAGE_FIELD_ERROR, { status: 400 });
  };

  try {
    const result = await executor.execute({
      model: "test-model",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: {},
    });
    assert.equal(callCount, 1);
    assert.equal(result.response.status, 400);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

// ──────────────────────────────────────────────────────────────────────────────
// pydantic/FastAPI 422 validation errors (Mistral): top-level `loc: ["body", field]`.
// ──────────────────────────────────────────────────────────────────────────────

// Captured from POST https://api.mistral.ai/v1/chat/completions with service_tier "flex".
const MISTRAL_SERVICE_TIER_422 = {
  detail: [
    {
      type: "enum",
      loc: ["body", "service_tier"],
      msg: "Input should be 'auto' or 'standard_only'",
      input: "flex",
      ctx: { expected: "'auto' or 'standard_only'" },
    },
  ],
};

const extraForbidden = (field: string) => ({
  type: "extra_forbidden",
  loc: ["body", field],
  msg: "Extra inputs are not permitted",
  input: 1,
});

// Real Mistral wrapper: the pydantic detail sits under `message`, with the status echoed.
const mistralWrapped = (detail: unknown[]) => ({
  object: "error",
  message: { detail },
  type: "invalid_request_error",
  param: null,
  code: null,
  raw_status_code: 422,
});

test("detectRejectedTopLevelFields reads Mistral's message.detail wrapper", () => {
  assert.deepEqual(
    detectRejectedTopLevelFields(
      JSON.stringify(mistralWrapped([...MISTRAL_SERVICE_TIER_422.detail, extraForbidden("seed")]))
    ),
    ["service_tier", "seed"]
  );
  // A plain-string `message` is not a validation error.
  assert.deepEqual(
    detectRejectedTopLevelFields(JSON.stringify({ object: "error", message: "nope" })),
    []
  );
});

test("only a top-level extra_forbidden rejection makes maxRetries droppable", () => {
  const rejected = extraForbidden("maxRetries");
  for (const error of [{ detail: [rejected] }, mistralWrapped([rejected])]) {
    assert.deepEqual(detectRejectedTopLevelFields(JSON.stringify(error)), ["maxRetries"]);
  }

  const ignored = JSON.stringify(
    mistralWrapped([
      extraForbidden("toolChoice"),
      extraForbidden("MaxRetries"),
      { ...rejected, type: "enum" },
      { ...rejected, type: "literal_error" },
      { ...rejected, loc: ["body", "messages", 0, "maxRetries"] },
    ])
  );
  assert.deepEqual(detectRejectedTopLevelFields(ignored), []);
  assert.deepEqual(detectRejectedMessageFields(ignored), []);
});

test("BaseExecutor.execute retries a wrapped Mistral 422 without maxRetries", async () => {
  const executor = new SimpleExecutor();
  const originalFetch = globalThis.fetch;
  const capturedBodies: Record<string, unknown>[] = [];
  const kept = { messages: [{ role: "user", content: "hi" }], max_tokens: 5 };
  const body = { ...kept, maxRetries: 0 };

  globalThis.fetch = async (_url: string | URL | Request, init: RequestInit = {}) => {
    capturedBodies.push(JSON.parse(String(init.body)));
    if (capturedBodies.length === 1) {
      return jsonResponse(mistralWrapped([{ ...extraForbidden("maxRetries"), input: 0 }]), 422);
    }
    return jsonResponse({ ok: true }, 200);
  };

  try {
    const result = await executor.execute({
      model: "mistral-small-latest",
      body,
      stream: false,
      credentials: {},
    });
    assert.deepEqual(capturedBodies, [body, kept]);
    assert.equal(body.maxRetries, 0);
    assert.equal(result.response.status, 200);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("BaseExecutor.execute follows Mistral's wrapped 422 and its top_k 400", async () => {
  const executor = new SimpleExecutor();
  const originalFetch = globalThis.fetch;
  const capturedBodies: Record<string, unknown>[] = [];

  globalThis.fetch = async (_url: string | URL | Request, init: RequestInit = {}) => {
    const sent = JSON.parse(String(init.body)) as Record<string, unknown>;
    capturedBodies.push(sent);
    if ("service_tier" in sent) {
      return jsonResponse(mistralWrapped(MISTRAL_SERVICE_TIER_422.detail), 422);
    }
    if ("top_k" in sent) {
      return jsonResponse(
        {
          object: "error",
          message: "top_k sampling is not enabled for this model",
          type: "invalid_request_invalid_args",
          code: "3051",
          raw_status_code: 400,
        },
        400
      );
    }
    return jsonResponse({ ok: true }, 200);
  };

  try {
    const result = await executor.execute({
      model: "mistral-small-latest",
      body: {
        messages: [{ role: "user", content: "hi" }],
        max_tokens: 5,
        service_tier: "flex",
        top_k: 5,
      },
      stream: false,
      credentials: {},
    });
    assert.equal(capturedBodies.length, 3);
    assert.deepEqual(Object.keys(capturedBodies[2]).sort(), ["max_tokens", "messages"]);
    assert.equal(result.response.status, 200);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("detectRejectedTopLevelFields reads extra_forbidden and service_tier enum errors only", () => {
  assert.deepEqual(detectRejectedTopLevelFields(JSON.stringify(MISTRAL_SERVICE_TIER_422)), [
    "service_tier",
  ]);
  assert.deepEqual(
    detectRejectedTopLevelFields(
      JSON.stringify({ detail: [extraForbidden("seed"), extraForbidden("user")] })
    ),
    ["seed", "user"]
  );
  // Enum errors on other fields change what is asked for: not droppable.
  assert.deepEqual(
    detectRejectedTopLevelFields(
      JSON.stringify({
        detail: [{ type: "enum", loc: ["body", "tool_choice"], msg: "bad", input: "x" }],
      })
    ),
    []
  );
  // Semantic fields and nested locs are never returned.
  assert.deepEqual(
    detectRejectedTopLevelFields(
      JSON.stringify({
        detail: [
          extraForbidden("model"),
          extraForbidden("messages"),
          extraForbidden("tools"),
          { type: "extra_forbidden", loc: ["body", "response_format", "x"], msg: "n" },
        ],
      })
    ),
    []
  );
  assert.deepEqual(detectRejectedTopLevelFields("not json"), []);
  assert.deepEqual(detectRejectedTopLevelFields(""), []);
});

test("BaseExecutor.execute drops service_tier named by a Mistral 422 and retries once", async () => {
  const executor = new SimpleExecutor();
  const originalFetch = globalThis.fetch;
  const capturedBodies: Record<string, unknown>[] = [];

  globalThis.fetch = async (_url: string | URL | Request, init: RequestInit = {}) => {
    capturedBodies.push(JSON.parse(String(init.body)));
    if (capturedBodies.length === 1) return jsonResponse(MISTRAL_SERVICE_TIER_422, 422);
    return jsonResponse({ ok: true }, 200);
  };

  try {
    const result = await executor.execute({
      model: "mistral-small-latest",
      body: {
        messages: [{ role: "user", content: "hi" }],
        max_tokens: 5,
        service_tier: "flex",
      },
      stream: false,
      credentials: {},
    });
    assert.equal(capturedBodies.length, 2);
    assert.equal(capturedBodies[0].service_tier, "flex");
    assert.equal("service_tier" in capturedBodies[1], false);
    assert.equal(capturedBodies[1].max_tokens, 5);
    assert.equal(result.response.status, 200);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("BaseExecutor.execute follows staged 422 extra_forbidden reports within a bounded retry count", async () => {
  const executor = new SimpleExecutor();
  const originalFetch = globalThis.fetch;
  const capturedBodies: Record<string, unknown>[] = [];

  globalThis.fetch = async (_url: string | URL | Request, init: RequestInit = {}) => {
    const sent = JSON.parse(String(init.body)) as Record<string, unknown>;
    capturedBodies.push(sent);
    for (const field of ["seed", "user", "store"]) {
      if (field in sent) return jsonResponse({ detail: [extraForbidden(field)] }, 422);
    }
    return jsonResponse({ ok: true }, 200);
  };

  try {
    const result = await executor.execute({
      model: "mistral-small-latest",
      body: { messages: [{ role: "user", content: "hi" }], seed: 1, user: "u", store: false },
      stream: false,
      credentials: {},
    });
    assert.equal(capturedBodies.length, 4);
    assert.deepEqual(Object.keys(capturedBodies[3]).sort(), ["messages"]);
    assert.equal(result.response.status, 200);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("BaseExecutor.execute never retries a 422 on protected, semantic or already-stripped fields", async () => {
  const executor = new SimpleExecutor();
  const originalFetch = globalThis.fetch;
  let calls = 0;

  globalThis.fetch = async () => {
    calls += 1;
    return jsonResponse({ detail: [extraForbidden("messages"), extraForbidden("nothere")] }, 422);
  };

  try {
    const result = await executor.execute({
      model: "mistral-small-latest",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: {},
    });
    assert.equal(calls, 1);
    assert.equal(result.response.status, 422);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("a 422 whose body merely mentions a known-offending word is not retried by prose heuristics", async () => {
  const executor = new SimpleExecutor();
  const originalFetch = globalThis.fetch;
  let calls = 0;

  globalThis.fetch = async () => {
    calls += 1;
    return jsonResponse(
      {
        detail: [
          { type: "string_type", loc: ["body", "stop"], input: "reasoning_effort verbosity" },
        ],
      },
      422
    );
  };

  try {
    const result = await executor.execute({
      model: "test-model",
      body: {
        messages: [{ role: "user", content: "hi" }],
        reasoning_effort: "low",
        verbosity: "low",
      },
      stream: false,
      credentials: {},
    });
    assert.equal(calls, 1);
    assert.equal(result.response.status, 422);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("422 recovery strips a rejected message field and then a rejected top-level field", async () => {
  const executor = new SimpleExecutor();
  const originalFetch = globalThis.fetch;
  const capturedBodies: Record<string, unknown>[] = [];

  globalThis.fetch = async (_url: string | URL | Request, init: RequestInit = {}) => {
    const sent = JSON.parse(String(init.body)) as Record<string, unknown>;
    capturedBodies.push(sent);
    const messages = sent.messages as Record<string, unknown>[];
    if (messages.some((m) => "name" in m)) {
      return jsonResponse(
        {
          detail: [
            {
              type: "extra_forbidden",
              loc: ["body", "messages", 0, "user", "name"],
              msg: "Extra inputs are not permitted",
            },
            extraForbidden("seed"),
          ],
        },
        422
      );
    }
    if ("seed" in sent) return jsonResponse({ detail: [extraForbidden("seed")] }, 422);
    return jsonResponse({ ok: true }, 200);
  };

  try {
    const result = await executor.execute({
      model: "mistral-small-latest",
      body: { messages: [{ role: "user", content: "hi", name: "bob" }], seed: 1 },
      stream: false,
      credentials: {},
    });
    assert.equal(capturedBodies.length, 3);
    const final = capturedBodies[2];
    assert.equal("seed" in final, false);
    assert.equal("name" in (final.messages as Record<string, unknown>[])[0], false);
    assert.equal(result.response.status, 200);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("a 422 never strips a message field from prose echoed in detail[].input", async () => {
  const executor = new SimpleExecutor();
  const originalFetch = globalThis.fetch;
  let calls = 0;

  globalThis.fetch = async () => {
    calls += 1;
    return jsonResponse(
      {
        detail: [
          {
            type: "string_type",
            loc: ["body", "stop"],
            input: "messages.3 : property 'reasoning_content' is unsupported",
          },
        ],
      },
      422
    );
  };

  const body = {
    messages: [{ role: "assistant", content: "a", reasoning_content: "keep" }],
  };
  try {
    const result = await executor.execute({
      model: "test-model",
      body,
      stream: false,
      credentials: {},
    });
    assert.equal(calls, 1);
    assert.equal(result.response.status, 422);
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.equal(body.messages[0].reasoning_content, "keep");
});

test("detectRejectedMessageFields structuredOnly ignores prose but keeps loc entries", () => {
  const prose = "'messages.2' : property 'reasoning_content' is unsupported";
  assert.deepEqual(detectRejectedMessageFields(prose), ["reasoning_content"]);
  assert.deepEqual(detectRejectedMessageFields(prose, { structuredOnly: true }), []);
  const loc = JSON.stringify({
    detail: [{ type: "extra_forbidden", loc: ["body", "messages", 1, "user", "name"] }],
  });
  assert.deepEqual(detectRejectedMessageFields(loc, { structuredOnly: true }), ["name"]);
});

// An OpenRouter routing constraint (provider.data_collection = "deny") is never stripped,
// even when a 400/422 validation error names `provider`.
class OpenRouterExecutor extends BaseExecutor {
  constructor() {
    super("openrouter", { baseUrls: ["https://openrouter.example/api/v1/chat/completions"] });
  }

  async transformRequest(_model: string, body: Record<string, unknown>) {
    return { ...body };
  }
}

for (const [status, constraint] of [
  [422, { data_collection: "deny" }],
  [400, { data_collection: "deny" }],
  [422, { order: ["x"], allow_fallbacks: false }],
] as const) {
  test(`a ${status} naming ["body","provider"] keeps the OpenRouter routing constraint ${JSON.stringify(constraint)}`, async () => {
    const executor = new OpenRouterExecutor();
    const originalFetch = globalThis.fetch;
    const capturedBodies: Record<string, unknown>[] = [];

    globalThis.fetch = async (_url: string | URL | Request, init: RequestInit = {}) => {
      capturedBodies.push(JSON.parse(String(init.body)));
      return jsonResponse({ detail: [extraForbidden("provider")] }, status);
    };

    try {
      const result = await executor.execute({
        model: "openai/gpt-6.2-sol",
        body: {
          messages: [{ role: "user", content: "hi" }],
          provider: constraint,
        },
        stream: false,
        credentials: {},
      });
      assert.ok(capturedBodies.length >= 1);
      for (const sent of capturedBodies) {
        assert.deepEqual(sent.provider, constraint);
      }
      assert.equal(capturedBodies.length, 1, "no retry is sent without the constraint");
      assert.equal(result.response.status, status);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
}

// The upstream URL can carry a credential in its query string; the warn line must not.
test("a field-downgrade warning logs the upstream URL without its query string", async () => {
  class KeyedUrlExecutor extends BaseExecutor {
    constructor() {
      super("test-provider", {
        baseUrls: ["https://primary.example/v1/chat/completions?key=fixture-secret"],
      });
    }

    async transformRequest(_model: string, body: Record<string, unknown>) {
      return { ...body };
    }
  }
  const executor = new KeyedUrlExecutor();
  const originalFetch = globalThis.fetch;
  const lines: string[] = [];
  const log = {
    debug: () => {},
    info: (_tag: string, message: string) => lines.push(message),
    warn: (_tag: string, message: string) => lines.push(message),
    error: (_tag: string, message: string) => lines.push(message),
  };
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    if (calls === 1) return jsonResponse({ detail: [extraForbidden("seed")] }, 422);
    return jsonResponse({ ok: true }, 200);
  };

  try {
    await executor.execute({
      model: "m",
      body: { messages: [{ role: "user", content: "hi" }], seed: 1 },
      stream: false,
      credentials: {},
      log,
    });
    assert.equal(calls, 2);
    const warned = lines.filter((line) => line.includes("retrying without"));
    assert.equal(warned.length, 1);
    assert.deepEqual(warned, [
      "Upstream validation error rejected seed on https://primary.example/v1/chat/completions — retrying without it",
    ]);
    assert.ok(!lines.some((line) => line.includes("fixture-secret")));
  } finally {
    globalThis.fetch = originalFetch;
  }
});
