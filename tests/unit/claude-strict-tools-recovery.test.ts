/**
 * Anthropic refuses the WHOLE request when its `strict: true` tools exceed the strict limits
 * (20 strict tools, 16 union-typed parameters, grammar size) or use a schema keyword strict mode
 * does not support (`minimum` / `maximum`). The 400 names no request field, so the generic field
 * downgrade could not recover it. BaseExecutor now resends once with `strict` removed from the
 * tools and keeps everything else (names, schemas, cache markers) as it was.
 *
 * Run: node --import tsx/esm --test tests/unit/claude-strict-tools-recovery.test.ts
 */
import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";

import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import * as fieldDowngrade from "../../open-sse/executors/base/fieldDowngradeRecovery.ts";
import { applyStrictToolsRecovery } from "../../open-sse/executors/base/strictToolsRecovery.ts";

const { reapplyStrippedFields } = fieldDowngrade;

// Branches that carry the learned-fields table export a reset; forget what earlier tests taught it.
beforeEach(() => {
  const reset = (fieldDowngrade as Record<string, unknown>).__clearLearnedStrippedFieldsForTests;
  if (typeof reset === "function") reset();
});

// A 30-tool body is over the 4096-character gzip threshold; the mock reads plain JSON.
process.env.OMNIROUTE_GZIP_REQUEST_BODIES = "0";

const GRAMMAR =
  "The compiled grammar is too large, which would cause performance issues. Simplify your tool schemas or reduce the number of strict tools.";
const TOO_MANY =
  "Too many strict tools (32). The maximum number of strict tools supported is 20. Try reducing the number of tools marked as strict.";
const UNIONS =
  "Schemas contains too many parameters with union types (480 parameters with type arrays or anyOf). This causes exponential compilation cost. Reduce the number of nullable or union-typed parameters (limit: 16 parameters with unions).";
const KEYWORDS = "For 'integer' type, properties maximum, minimum are not supported";

function anthropic400(message: string): () => Response {
  const text = JSON.stringify({
    type: "error",
    error: { type: "invalid_request_error", message },
    request_id: "req_test",
  });
  return () => new Response(text, { status: 400, headers: { "Content-Type": "application/json" } });
}

function ok(): Response {
  return new Response(JSON.stringify({ id: "msg_1", type: "message", content: [] }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

/** `/v1/messages` POSTs consume `responses` in order; any other URL gets an empty 200. */
function mockFetch(responses: Array<() => Response>) {
  const bodies: Array<Record<string, unknown>> = [];
  const original = globalThis.fetch;
  let i = 0;
  globalThis.fetch = (async (input: unknown, init: { body?: unknown } = {}) => {
    if (!String(input).includes("/v1/messages")) {
      return new Response("{}", { status: 200, headers: { "Content-Type": "application/json" } });
    }
    bodies.push(JSON.parse(String(init.body ?? "{}")));
    const next = responses[Math.min(i, responses.length - 1)];
    i++;
    return next();
  }) as typeof globalThis.fetch;
  return { bodies, restore: () => void (globalThis.fetch = original) };
}

type Tool = Record<string, unknown>;

function strictTool(name: string, extra: Tool = {}): Tool {
  return {
    name,
    description: name,
    strict: true,
    input_schema: {
      type: "object",
      properties: { count: { type: "integer", minimum: 1, maximum: 9 } },
      required: ["count"],
      additionalProperties: false,
    },
    ...extra,
  };
}

function conversation(tools: Tool[]) {
  return {
    model: "claude-opus-5",
    max_tokens: 8,
    tools,
    messages: [{ role: "user", content: "call the tools" }],
  };
}

function run(body: Record<string, unknown>) {
  return new DefaultExecutor("claude").execute({
    model: "claude-opus-5",
    body,
    stream: false,
    credentials: {
      connectionId: "conn-strict",
      accessToken: "sk-ant...rict",
      providerSpecificData: {},
    },
    skipUpstreamRetry: true,
  });
}

const toolsOf = (body: Record<string, unknown> | undefined) => (body?.tools ?? []) as Tool[];

for (const [label, message] of [
  ["grammar too large", GRAMMAR],
  ["too many strict tools", TOO_MANY],
  ["too many union-typed parameters", UNIONS],
  ["schema keywords strict mode rejects", KEYWORDS],
] as const) {
  test(`strict tools 400 (${label}) is resent once with strict removed from every tool`, async () => {
    const tools = Array.from({ length: 30 }, (_, n) => strictTool(`tool_${n}`));
    tools[29] = { ...tools[29], cache_control: { type: "ephemeral" } };
    const { bodies, restore } = mockFetch([anthropic400(message), ok]);
    try {
      const result = await run(conversation(tools));
      assert.equal(result.response.status, 200, "the resend's success is returned");
    } finally {
      restore();
    }

    assert.equal(bodies.length, 2, "exactly one resend");
    assert.equal(toolsOf(bodies[0]).filter((t) => t.strict === true).length, 30);
    const retried = toolsOf(bodies[1]);
    assert.equal(retried.length, 30, "no tool is dropped");
    assert.equal(retried.filter((t) => "strict" in t).length, 0, "strict is gone from every tool");
    assert.deepEqual(
      retried.map(({ name, input_schema }) => ({ name, input_schema })),
      toolsOf(bodies[0]).map(({ name, input_schema }) => ({ name, input_schema })),
      "names and schemas are unchanged"
    );
    assert.deepEqual(retried[29].cache_control, { type: "ephemeral" });
  });
}

test("a tool without strict keeps its shape and a strict:false tool is not touched", async () => {
  const plain = { name: "plain", description: "plain", input_schema: { type: "object" } };
  const off = strictTool("off", { strict: false });
  const { bodies, restore } = mockFetch([anthropic400(TOO_MANY), ok]);
  try {
    await run(conversation([strictTool("on"), plain, off]));
  } finally {
    restore();
  }

  const retried = toolsOf(bodies[1]);
  assert.equal("strict" in retried[0], false);
  assert.deepEqual(retried[1], toolsOf(bodies[0])[1]);
  assert.equal(retried[2].strict, false);
});

test("an OpenAI-shape tool (function.strict) loses strict too", async () => {
  const nested = {
    type: "function",
    function: { name: "nested", parameters: { type: "object" }, strict: true },
  };
  const { bodies, restore } = mockFetch([anthropic400(GRAMMAR), ok]);
  try {
    await run(conversation([nested]));
  } finally {
    restore();
  }

  assert.deepEqual(toolsOf(bodies[1])[0], {
    type: "function",
    function: { name: "nested", parameters: { type: "object" } },
  });
});

test("the strict resend happens at most once and the second failure is returned", async () => {
  const { bodies, restore } = mockFetch([anthropic400(TOO_MANY), anthropic400(TOO_MANY), ok]);
  try {
    const result = await run(conversation([strictTool("a"), strictTool("b")]));
    assert.equal(result.response.status, 400);
  } finally {
    restore();
  }
  assert.equal(bodies.length, 2);
});

test("a 400 that is not about strict tools is not resent", async () => {
  const { bodies, restore } = mockFetch([
    anthropic400("messages.0.content.0: unexpected block"),
    ok,
  ]);
  try {
    const result = await run(conversation([strictTool("a")]));
    assert.equal(result.response.status, 400);
  } finally {
    restore();
  }
  assert.equal(bodies.length, 1);
});

test("the strict wording with no strict tool in the body is not resent", async () => {
  const { bodies, restore } = mockFetch([anthropic400(TOO_MANY), ok]);
  try {
    const result = await run(conversation([strictTool("a", { strict: false })]));
    assert.equal(result.response.status, 400);
  } finally {
    restore();
  }
  assert.equal(bodies.length, 1);
});

test("a re-run of the same execute() keeps strict removed", async () => {
  const stripped = new Set<string>();
  const first = conversation([strictTool("a"), strictTool("b", { strict: false })]);
  const retry = await applyStrictToolsRecovery(
    {
      url: "https://upstream.test/v1/messages",
      fetchOptions: {},
      fetchFn: async () => ok(),
      serializeBody: JSON.stringify,
      strippedFields: stripped,
      body: first,
    } as unknown as Parameters<typeof applyStrictToolsRecovery>[0],
    first,
    TOO_MANY,
    "https://upstream.test/v1/messages"
  );
  assert.equal(retry?.status, 200);
  assert.deepEqual([...stripped], [], "the removal is not a learnable stripped field");

  const rebuilt = conversation([strictTool("a"), strictTool("b", { strict: false })]);
  reapplyStrippedFields(rebuilt, stripped);
  assert.equal("strict" in toolsOf(rebuilt)[0], false);
  assert.equal(toolsOf(rebuilt)[1].strict, false);
});

test("a strict-tools refusal is never remembered: two in a row each resend once, a compliant request keeps strict", async () => {
  for (const round of [1, 2]) {
    const { bodies, restore } = mockFetch([anthropic400(TOO_MANY), ok]);
    try {
      const tools = Array.from({ length: 30 }, (_, n) => strictTool(`tool_${n}`));
      const result = await run(conversation(tools));
      assert.equal(result.response.status, 200, `round ${round}`);
    } finally {
      restore();
    }
    assert.equal(bodies.length, 2, `round ${round}: exactly one resend`);
    assert.equal(
      toolsOf(bodies[0]).filter((t) => t.strict === true).length,
      30,
      `round ${round}: the first send still carries strict`
    );
  }

  const { bodies, restore } = mockFetch([ok]);
  try {
    const result = await run(conversation([strictTool("a")]));
    assert.equal(result.response.status, 200);
  } finally {
    restore();
  }
  assert.equal(bodies.length, 1);
  assert.equal(toolsOf(bodies[0])[0].strict, true, "a compliant request keeps strict");
});

test("the strict-tools resend log drops the URL query string, like the other field-downgrade logs", async () => {
  const debug: string[] = [];
  const body = conversation([strictTool("a")]);
  const retry = await fieldDowngrade.applyFieldDowngradeRecovery({
    response: anthropic400(TOO_MANY)(),
    url: "https://upstream.test/v1/messages?key=secret-in-query",
    provider: "claude",
    model: "claude-test",
    body,
    fetchOptions: {},
    fetchFn: async () => ok(),
    serializeBody: JSON.stringify,
    strippedFields: new Set<string>(),
    log: { debug: (_tag: string, message: string) => debug.push(message) },
  });

  assert.deepEqual(
    { status: retry.status, logs: debug.filter((message) => message.includes("strict tools")) },
    {
      status: 200,
      logs: [
        "Upstream 400 refused strict tools on https://upstream.test/v1/messages — retrying without strict",
      ],
    }
  );
});
