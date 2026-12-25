// #19862: two executors translate Chat Completions to Claude themselves, after the provider gate
// in handlers/chatCore/upstreamBody.ts: Zed hosted (Claude models) and GLM on its Anthropic
// transport. Neither is in config/thinkingDisabledProviders.ts, so an effort opt-out (none or off)
// must reach them as before: with no thinking field at all.
import { test } from "node:test";
import assert from "node:assert/strict";

import { GlmExecutor } from "../../open-sse/executors/glm.ts";
import { ZedHostedExecutor } from "../../open-sse/executors/zed-hosted.ts";
import { clearZedCaches, type ZedCredentials } from "../../open-sse/shared/zedAuth.ts";
import { openaiToClaudeRequest } from "../../open-sse/translator/request/openai-to-claude.ts";

type Body = Record<string, unknown>;

const CLAUDE_MODEL = "claude-sonnet-4-6";
const GLM_MODEL = "glm-4.6";
const MESSAGES = [{ role: "user", content: "Hello" }];
const ZED_CREDENTIALS = {
  accessToken: "plaintext-access-token",
  providerSpecificData: { userId: "u1", organizationId: "org-1" },
} as ZedCredentials;

function jsonResponse(payload: unknown): Response {
  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

// The provider_request the Zed executor posts to cloud.zed.dev/completions (fetch is simulated).
async function zedProviderRequest(extra: Body): Promise<Body> {
  clearZedCaches();
  const originalFetch = globalThis.fetch;
  let sent: Body | null = null;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.includes("/client/llm_tokens")) return jsonResponse({ token: "llm-token-abc" });
    if (url.endsWith("/models")) {
      return jsonResponse({ models: [{ id: CLAUDE_MODEL, provider: "anthropic" }] });
    }
    if (url.endsWith("/completions")) {
      sent = JSON.parse(String(init?.body)) as Body;
      return new Response("stop here", { status: 400 });
    }
    throw new Error(`Unexpected fetch: ${url}`);
  }) as typeof fetch;
  try {
    await new ZedHostedExecutor().execute({
      model: CLAUDE_MODEL,
      body: { model: CLAUDE_MODEL, messages: MESSAGES, max_tokens: 4000, ...extra },
      stream: true,
      credentials: ZED_CREDENTIALS,
    } as Parameters<ZedHostedExecutor["execute"]>[0]);
  } finally {
    globalThis.fetch = originalFetch;
    clearZedCaches();
  }
  assert.ok(sent, "the executor posted a completion request");
  assert.equal((sent as Body).provider, "anthropic");
  return (sent as Body).provider_request as Body;
}

// The body GLM sends to Z.ai's /api/anthropic endpoint.
function glmAnthropicBody(provider: string, extra: Body, model = GLM_MODEL): Body {
  return new GlmExecutor(provider).transformForTransport(
    model,
    { model, messages: MESSAGES, max_tokens: 4000, ...extra },
    true,
    { apiKey: "glm-key" },
    "anthropic"
  ) as Body;
}

function translated(provider: string, extra: Body): Body {
  return openaiToClaudeRequest(
    CLAUDE_MODEL,
    { model: CLAUDE_MODEL, messages: MESSAGES, max_tokens: 4000, ...extra },
    false,
    { _provider: provider }
  ) as Body;
}

test("Zed hosted sends no thinking field for a reasoning_effort opt-out", async () => {
  const withoutEffort = await zedProviderRequest({});
  for (const effort of ["none", "off"]) {
    const sent = await zedProviderRequest({ reasoning_effort: effort });
    assert.equal(sent.thinking, undefined, effort);
    assert.deepEqual(sent, withoutEffort, effort);
  }
});

test("GLM's Anthropic transport sends no thinking field for a reasoning_effort opt-out", () => {
  for (const provider of ["glm", "glm-cn"]) {
    const withoutEffort = glmAnthropicBody(provider, {});
    for (const effort of ["none", "off"]) {
      const sent = glmAnthropicBody(provider, { reasoning_effort: effort });
      assert.equal(sent.thinking, undefined, `${provider} ${effort}`);
      assert.deepEqual(sent, withoutEffort, `${provider} ${effort}`);
      assert.deepEqual(
        glmAnthropicBody(provider, { reasoning_effort: effort, temperature: 0.5 }),
        glmAnthropicBody(provider, { temperature: 0.5 }),
        `${provider} ${effort} with a temperature`
      );
    }
  }
});

test("the translator sends no thinking field for the opt-out of a routed provider outside the list", () => {
  for (const provider of ["glm", "agentrouter", "cheaperinference"]) {
    const withoutEffort = translated(provider, {});
    for (const effort of ["none", "off"]) {
      const sent = translated(provider, { reasoning_effort: effort });
      assert.equal(sent.thinking, undefined, `${provider} ${effort}`);
      assert.deepEqual(sent, withoutEffort, `${provider} ${effort}`);
    }
  }
});

test("control: a routed provider on the list still receives thinking disabled for the opt-out", () => {
  for (const provider of ["anthropic", "claude", "deepseek", "xiaomi-mimo"]) {
    for (const effort of ["none", "off"]) {
      const sent = translated(provider, { reasoning_effort: effort });
      assert.deepEqual(sent.thinking, { type: "disabled" }, `${provider} ${effort}`);
    }
  }
});

test("control: an explicit disabled thinking object still reaches Zed hosted and GLM", async () => {
  const thinking = { type: "disabled" };
  assert.deepEqual((await zedProviderRequest({ thinking })).thinking, thinking);
  assert.deepEqual(
    (await zedProviderRequest({ thinking, reasoning_effort: "none" })).thinking,
    thinking
  );
  for (const provider of ["glm", "glm-cn"]) {
    assert.deepEqual(glmAnthropicBody(provider, { thinking }).thinking, thinking, provider);
    assert.deepEqual(
      glmAnthropicBody(provider, { thinking, reasoning_effort: "none" }).thinking,
      thinking,
      provider
    );
  }
});

test("control: other reasoning levels reach Zed hosted and GLM as before", async () => {
  const zedHigh = await zedProviderRequest({ reasoning_effort: "high" });
  assert.deepEqual(zedHigh.thinking, { type: "enabled", budget_tokens: 60000 });
  assert.equal(zedHigh.max_tokens, 64000);
  const zedMedium = await zedProviderRequest({ reasoning_effort: "medium" });
  assert.deepEqual(zedMedium.thinking, { type: "enabled", budget_tokens: 10240 });
  assert.equal(zedMedium.max_tokens, 14240);
  for (const provider of ["glm", "glm-cn"]) {
    const glmHigh = glmAnthropicBody(provider, { reasoning_effort: "high" });
    assert.deepEqual(glmHigh.thinking, { type: "enabled", budget_tokens: 28768 }, provider);
    assert.equal(glmHigh.max_tokens, 32768, provider);
    const glmMedium = glmAnthropicBody(provider, { reasoning_effort: "medium" });
    assert.deepEqual(glmMedium.thinking, { type: "enabled", budget_tokens: 10240 }, provider);
    assert.equal(glmMedium.max_tokens, 14240, provider);
  }
});
