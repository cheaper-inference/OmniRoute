import test from "node:test";
import assert from "node:assert/strict";

import { resolveChatCoreTargetFormat } from "../../open-sse/handlers/chatCore/targetFormat.ts";
import { translateRequest } from "../../open-sse/translator/index.ts";
import { XaiExecutor } from "../../open-sse/executors/xai.ts";
import { getExecutor, hasSpecializedExecutor } from "../../open-sse/executors/index.ts";
import { xaiProvider } from "../../open-sse/config/providers/registry/xai/index.ts";

const credentials = { apiKey: "test-key" };

test("XaiExecutor is registered under the 'xai' key and set as the registry executor", async () => {
  assert.equal(hasSpecializedExecutor("xai"), true);
  assert.ok((await getExecutor("xai")) instanceof XaiExecutor);
  assert.equal(xaiProvider.executor, "xai");
});

test("XaiExecutor can target the separate xAI OAuth provider config", () => {
  const executor = new XaiExecutor("xai-oauth");
  assert.equal(executor.getProvider(), "xai-oauth");
  assert.equal(executor.buildUrl("grok-4.5", false), "https://api.x.ai/v1/responses");
});

test("Grok 4.6 advertises its official capabilities and uses native Responses", () => {
  const model = xaiProvider.models.find((entry) => entry.id === "grok-4.6");
  assert.ok(model);
  assert.equal(model.contextLength, 500000);
  assert.equal(model.supportsVision, true);
  assert.equal(model.supportsReasoning, true);
  assert.equal(model.toolCalling, true);
  assert.equal(model.supportsXHighEffort, true);
  assert.deepEqual(model.supportedThinkingEfforts, ["low", "medium", "high", "xhigh"]);
  assert.equal(model.targetFormat, "openai-responses");

  const executor = new XaiExecutor();
  assert.equal(executor.buildUrl("grok-4.6", true), "https://api.x.ai/v1/responses");
});

test("strips a -{level} suffix from an allow-listed model and sets reasoning.effort", () => {
  const executor = new XaiExecutor();

  for (const level of ["low", "medium", "high", "xhigh"] as const) {
    const body = { model: `grok-4.3-${level}`, messages: [] };
    const out = executor.transformRequest(`grok-4.3-${level}`, body, false, credentials) as Record<
      string,
      unknown
    >;
    assert.equal(out.model, "grok-4.3", `level=${level} should strip suffix from model id`);
    assert.deepEqual(out.reasoning, { effort: level });
    assert.equal(out.reasoning_effort, undefined);
  }
});

test("suffix parsing also applies to the explicit -reasoning variant without double-mutating it", () => {
  const executor = new XaiExecutor();
  const body = { model: "grok-4.20-0309-reasoning-high", messages: [] };
  const out = executor.transformRequest(
    "grok-4.20-0309-reasoning-high",
    body,
    false,
    credentials
  ) as Record<string, unknown>;

  assert.equal(out.model, "grok-4.20-0309-reasoning");
  assert.deepEqual(out.reasoning, { effort: "high" });
});

test("strips reasoning_effort for the explicit -non-reasoning variant (already encodes reasoning state)", () => {
  const executor = new XaiExecutor();
  const body = {
    model: "grok-4.20-0309-non-reasoning",
    reasoning_effort: "high",
    messages: [],
  };
  const out = executor.transformRequest(
    "grok-4.20-0309-non-reasoning",
    body,
    false,
    credentials
  ) as Record<string, unknown>;

  assert.equal(out.model, "grok-4.20-0309-non-reasoning");
  assert.equal(out.reasoning_effort, undefined);
  assert.equal(out.reasoning, undefined);
});

test("converts a passthrough model without adding reasoning effort", () => {
  const executor = new XaiExecutor();
  const body = { model: "grok-4.20-multi-agent-0309", messages: [{ role: "user", content: "hi" }] };
  const out = executor.transformRequest(
    "grok-4.20-multi-agent-0309",
    body,
    false,
    credentials
  ) as Record<string, unknown>;

  assert.equal(out.model, "grok-4.20-multi-agent-0309");
  assert.equal(out.reasoning_effort, undefined);
  assert.equal(out.messages, undefined);
  assert.deepEqual(out.input, [
    {
      role: "user",
      content: [{ type: "input_text", text: "hi" }],
    },
  ]);
});

for (const provider of ["xai", "xai-oauth", "xao"]) {
  test(
    provider + " routes catalog and passthrough Chat requests through the Responses translator",
    async () => {
      const executor = await getExecutor(provider);
      for (const model of ["grok-4.7", "grok-4.6", "grok-4.5", "grok-4.3", "grok-future"]) {
        const { targetFormat } = resolveChatCoreTargetFormat({
          provider,
          resolvedModel: model,
          sourceFormat: "openai",
          apiFormat: undefined,
          customModelTargetFormat: undefined,
          providerSpecificData: null,
        });
        assert.equal(targetFormat, "openai-responses");
        for (const stream of [false, true]) {
          assert.equal(executor.buildUrl(model, stream), "https://api.x.ai/v1/responses");
          const translated = translateRequest(
            "openai",
            targetFormat,
            model,
            {
              model,
              messages: [{ role: "user", content: "hi" }],
              max_completion_tokens: 32,
              stream,
              tools: [
                { type: "function", function: { name: "lookup", parameters: { type: "object" } } },
              ],
            },
            stream,
            credentials,
            provider
          );
          const out = executor.transformRequest(model, translated, stream, credentials) as Record<
            string,
            unknown
          >;
          assert.ok(Array.isArray(out.input));
          assert.equal(out.messages, undefined);
          assert.equal(out.max_output_tokens, 32);
          assert.equal(out.stream_options, undefined);
          assert.equal(out.store, false);
          assert.equal((out.tools as { name: string }[])[0].name, "lookup");
        }
      }
    }
  );
}

test("direct Chat calls use Responses without dropping token limits or enabling storage", () => {
  const out = new XaiExecutor().transformRequest(
    "grok-4.3",
    {
      messages: [{ role: "user", content: "hi" }],
      max_tokens: 4,
      max_completion_tokens: 8,
    },
    false,
    credentials
  ) as Record<string, unknown>;
  assert.equal(out.model, "grok-4.3");
  assert.equal(out.max_output_tokens, 8);
  assert.equal(out.store, false);
  assert.equal(out.messages, undefined);
  assert.ok(Array.isArray(out.input));
});

test("direct Chat calls convert tool_choice, json_schema and effort none to the Responses shape", () => {
  const schema = { type: "object", properties: { ok: { type: "boolean" } } };
  const out = new XaiExecutor().transformRequest(
    "grok-4.3",
    {
      model: "grok-4.3",
      messages: [{ role: "user", content: "hi" }],
      reasoning_effort: "none",
      tools: [{ type: "function", function: { name: "lookup", parameters: schema } }],
      tool_choice: { type: "function", function: { name: "lookup" } },
      response_format: {
        type: "json_schema",
        json_schema: { name: "result", strict: true, schema },
      },
    },
    false,
    credentials
  ) as Record<string, unknown>;
  assert.deepEqual(out.tool_choice, { type: "function", name: "lookup" });
  assert.deepEqual(out.text, {
    format: { type: "json_schema", name: "result", strict: true, schema },
  });
  assert.deepEqual(out.reasoning, { effort: "none" });
  assert.equal(out.response_format, undefined);
  assert.equal(out.reasoning_effort, undefined);
});

test("Responses-shaped tool_choice and text.format pass through unchanged", () => {
  const toolChoice = { type: "function", name: "lookup" };
  const text = { format: { type: "json_schema", name: "result", schema: { type: "object" } } };
  const out = new XaiExecutor().transformRequest(
    "grok-4.3",
    {
      model: "grok-4.3",
      input: "hi",
      metadata: { trace: "t1" },
      tools: [{ type: "function", name: "lookup", parameters: { type: "object" } }],
      tool_choice: toolChoice,
      text,
    },
    false,
    credentials
  ) as Record<string, unknown>;
  assert.deepEqual(out.tool_choice, toolChoice);
  assert.deepEqual(out.text, text);
  assert.equal(out.metadata, undefined, "xAI answers 400 to metadata");
});

test("parallel xAI OAuth refreshes of one login send its single-use token once", async () => {
  const originalFetch = globalThis.fetch;
  let posts = 0;
  globalThis.fetch = (async () => {
    posts += 1;
    await new Promise((resolve) => setTimeout(resolve, 20));
    return Response.json({
      access_token: "new-access",
      refresh_token: "new-refresh",
      expires_in: 100,
    });
  }) as typeof fetch;
  try {
    const executor = new XaiExecutor("xai-oauth");
    const results = await Promise.all(
      Array.from({ length: 5 }, () =>
        executor.refreshCredentials(
          { connectionId: "xai-parallel", refreshToken: "single-use" },
          null
        )
      )
    );
    assert.equal(posts, 1);
    for (const result of results) {
      assert.equal(result?.accessToken, "new-access");
      assert.equal(result?.refreshToken, "new-refresh");
      assert.ok(result?.expiresAt);
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("a rejected xAI OAuth refresh stays a plain null and the dead token is not sent twice", async () => {
  const originalFetch = globalThis.fetch;
  let posts = 0;
  globalThis.fetch = (async () => {
    posts += 1;
    return Response.json({ error: "invalid_grant" }, { status: 400 });
  }) as typeof fetch;
  try {
    const executor = new XaiExecutor("xai-oauth");
    const dead = { connectionId: "xai-dead", refreshToken: "revoked" };
    assert.equal(await executor.refreshCredentials({ ...dead }, null), null);
    assert.equal(await executor.refreshCredentials({ ...dead }, null), null);
    assert.equal(posts, 1);

    globalThis.fetch = (async () => new Response("down", { status: 503 })) as typeof fetch;
    assert.equal(
      await executor.refreshCredentials({ connectionId: "xai-down", refreshToken: "other" }, null),
      null
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});
