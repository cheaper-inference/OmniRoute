import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

const h = await createChatPipelineHarness("reasoning-openai-fields");
const providers = await import("../../src/lib/db/providers.ts");
const { flushProxyLogsSync } = await import("../../src/lib/proxyLogger.ts");
const provider = "openai-compatible-chat-23467";
let connectionId: string;
let calls: Record<string, unknown>[] = [];

test.beforeEach(async () => {
  await h.resetStorage();
  calls = [];
  const baseUrl = "https://reasoning-23467.example.invalid/v1";
  await providers.createProviderNode({
    id: provider,
    type: "openai-compatible",
    name: "Strict Chat fixture",
    prefix: "strict-chat",
    apiType: "chat",
    baseUrl,
  });
  const connection = await h.seedConnection(provider, {
    providerSpecificData: { baseUrl, apiType: "chat" },
  });
  connectionId = String(connection.id);
  globalThis.fetch = async (url, init: RequestInit = {}) => {
    assert.equal(String(url), `${baseUrl}/chat/completions`);
    const body = JSON.parse(String(init.body)) as Record<string, unknown>;
    calls.push(body);
    assert.equal(body.output_config, undefined, "Anthropic field reached Chat upstream");
    assert.equal(body.reasoning, undefined, "Responses field reached Chat upstream");
    assert.equal(body._omnirouteReasoningRule, undefined);
    return h.buildOpenAIResponse("ok", "gemini-helium");
  };
});
test.afterEach(() => flushProxyLogsSync());
test.after(async () => {
  flushProxyLogsSync();
  await h.cleanup();
});

for (const targetEffort of ["high", "max", "none"] as const) {
  for (const source of ["chat", "responses"] as const) {
    for (const effortMode of ["force", "default"] as const) {
      for (const explicit of [false, true]) {
        test(`#23467 ${source} to Chat, ${effortMode} ${targetEffort}, explicit effort ${explicit}`, async () => {
          await h.reasoningRulesDb.createReasoningRoutingRule({
            name: "Chat effort",
            description: "",
            apiKeyId: null,
            comboId: null,
            modelPattern: null,
            requestTags: [],
            tagMatchMode: "any",
            targetModel: null,
            targetComboId: null,
            budgetTokens: null,
            priority: 0,
            scope: "connection",
            connectionId,
            sourceEffort: "any",
            effortMode,
            targetEffort,
            targetKind: "keep",
            budgetAction: "preserve",
            enabled: true,
          });
          // gemini-helium declares its thinking levels since #23594 and "max" is not one of
          // them, so the forced-max cases use a model with no declared levels: its
          // capability stays "unknown" and the connection rule still reaches the upstream.
          const model =
            targetEffort === "max"
              ? "strict-chat/unknown-reasoning-model"
              : "strict-chat/gemini-helium";
          const body =
            source === "chat"
              ? {
                  model,
                  stream: false,
                  messages: [{ role: "user", content: "Reply ok" }],
                  ...(explicit ? { reasoning_effort: "low" } : {}),
                }
              : {
                  model,
                  stream: false,
                  input: "Reply ok",
                  ...(explicit ? { reasoning: { effort: "low" } } : {}),
                };
          const response = await h.handleChat(
            h.buildRequest({
              url:
                source === "chat"
                  ? "http://localhost/v1/chat/completions"
                  : "http://localhost/v1/responses",
              body,
            })
          );
          const responseText = await response.text();
          assert.equal(response.status, 200, responseText);
          assert.equal(calls.length, 1);
          assert.equal(
            calls[0].reasoning_effort,
            effortMode === "default" && explicit ? "low" : targetEffort
          );
        });
      }
    }
  }
}

for (const target of ["chat", "responses", "messages"] as const) {
  for (const source of ["chat", "responses", "messages"] as const) {
    test(`#23467 forced high from ${source} uses only ${target} upstream effort`, async () => {
      const targetProvider =
        target === "messages"
          ? "anthropic-compatible-matrix-23467"
          : `openai-compatible-${target}-matrix-23467`;
      const baseUrl = "https://matrix-23467.example.invalid/v1";
      const model = target === "messages" ? "claude-opus-4-7" : "gpt-5.6-luna";
      await providers.createProviderNode({
        id: targetProvider,
        type: target === "messages" ? "anthropic-compatible" : "openai-compatible",
        name: "Protocol matrix",
        prefix: "protocol-matrix",
        apiType: target === "responses" ? "responses" : "chat",
        baseUrl,
      });
      const connection = await h.seedConnection(targetProvider, {
        providerSpecificData: { baseUrl, apiType: target === "responses" ? "responses" : "chat" },
      });
      await h.reasoningRulesDb.createReasoningRoutingRule({
        name: "Protocol force",
        description: "",
        scope: "connection",
        connectionId: String(connection.id),
        apiKeyId: null,
        comboId: null,
        modelPattern: null,
        sourceEffort: "any",
        requestTags: [],
        tagMatchMode: "any",
        effortMode: "force",
        targetEffort: "high",
        targetKind: "keep",
        targetModel: null,
        targetComboId: null,
        budgetAction: "preserve",
        budgetTokens: null,
        priority: 0,
        enabled: true,
      });
      globalThis.fetch = async (url, init: RequestInit = {}) => {
        assert.equal(String(url), `${baseUrl}/${target === "chat" ? "chat/completions" : target}`);
        const sent = JSON.parse(String(init.body)) as Record<string, unknown>;
        calls.push(sent);
        assert.equal(sent._omnirouteReasoningRule, undefined);
        assert.equal(sent.reasoning_effort, target === "chat" ? "high" : undefined);
        assert.equal(
          (sent.reasoning as { effort?: string } | undefined)?.effort,
          target === "responses" ? "high" : undefined
        );
        assert.equal(
          (sent.output_config as { effort?: string } | undefined)?.effort,
          target === "messages" ? "high" : undefined
        );
        if (target !== "messages") assert.equal(sent.output_config, undefined);
        if (target === "chat") return h.buildOpenAIResponse("ok", model);
        if (target === "messages")
          return Response.json({
            id: "msg_matrix",
            type: "message",
            role: "assistant",
            model,
            content: [{ type: "text", text: "ok" }],
            stop_reason: "end_turn",
            stop_sequence: null,
            usage: { input_tokens: 1, output_tokens: 1 },
          });
        return Response.json({
          id: "resp_matrix",
          object: "response",
          status: "completed",
          model,
          output: [
            {
              id: "msg_matrix",
              type: "message",
              role: "assistant",
              content: [{ type: "output_text", text: "ok", annotations: [] }],
            },
          ],
          usage: { input_tokens: 1, output_tokens: 1, total_tokens: 2 },
        });
      };
      const body = {
        model: `protocol-matrix/${model}`,
        stream: false,
        ...(source === "responses"
          ? { input: "Reply ok", reasoning: { effort: "low" } }
          : {
              messages: [{ role: "user", content: "Reply ok" }],
              ...(source === "messages"
                ? { max_tokens: 1024, output_config: { effort: "low" } }
                : { reasoning_effort: "low" }),
            }),
      };
      const response = await h.handleChat(
        h.buildRequest({
          url: `http://localhost/v1/${source === "chat" ? "chat/completions" : source}`,
          body,
        })
      );
      const text = await response.text();
      assert.equal(response.status, 200, text);
      assert.equal(calls.length, 1);
    });
  }
}
