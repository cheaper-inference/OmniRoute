import { test } from "node:test";
import assert from "node:assert/strict";

import { sanitizeReasoningEffortForProvider } from "../../open-sse/executors/base/reasoningEffort.ts";
import { XaiExecutor } from "../../open-sse/executors/xai.ts";

type Body = Record<string, unknown>;

function chat(provider: string, model: string, effort: string): Body {
  return sanitizeReasoningEffortForProvider(
    { model, messages: [], reasoning_effort: effort },
    provider,
    model
  ) as Body;
}

function responses(provider: string, model: string, effort: string): Body {
  return sanitizeReasoningEffortForProvider(
    { model, input: [], reasoning: { effort, summary: "auto" } },
    provider,
    model
  ) as Body;
}

test("xAI grok-4.20 reasoning and non-reasoning take no effort: chat field is dropped", () => {
  for (const model of [
    "grok-4.20-0309-reasoning",
    "grok-4.20-reasoning",
    "grok-4.20-0309-non-reasoning",
    "grok-4.20-non-reasoning",
    "xai/grok-4.20-0309-reasoning",
  ]) {
    for (const effort of ["none", "low", "high", "xhigh"]) {
      for (const provider of ["xai", "xai-oauth"]) {
        assert.equal(
          chat(provider, model, effort).reasoning_effort,
          undefined,
          `${model} ${effort}`
        );
      }
    }
  }
});

test("xAI grok-4.20 reasoning: Responses reasoning.effort is dropped and the summary stays", () => {
  const out = responses("xai", "grok-4.20-0309-reasoning", "high");
  assert.deepEqual(out.reasoning, { summary: "auto" });
  assert.equal(
    responses("xai", "grok-4.20-0309-non-reasoning", "none").reasoning?.effort,
    undefined
  );
});

test("xAI models preserve supported efforts and respect the catalog ceiling", () => {
  assert.equal(chat("xai", "grok-4.3", "medium").reasoning_effort, "medium");
  assert.equal(chat("xai", "grok-4.3", "high").reasoning_effort, "high");
  assert.equal(chat("xai", "grok-4.3", "xhigh").reasoning_effort, "xhigh");
  assert.equal(chat("xai", "grok-4.5", "xhigh").reasoning_effort, "high");
  assert.equal(chat("xai", "grok-4.7", "xhigh").reasoning_effort, "xhigh");
  assert.equal(chat("xai", "grok-4.20-multi-agent-0309", "high").reasoning_effort, "high");
  assert.equal(chat("xai", "grok-4.6", "xhigh").reasoning_effort, "xhigh");
});

test("the xAI rule does not touch other providers", () => {
  assert.equal(chat("openrouter", "x-ai/grok-4.20-reasoning", "high").reasoning_effort, "high");
});

test("XaiExecutor.execute sends no effort to grok-4.20 reasoning on the Chat and Responses wires", async () => {
  const originalFetch = globalThis.fetch;
  const sent: Body[] = [];
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
    sent.push(JSON.parse(String(init?.body ?? "{}")));
    return new Response("{}", { status: 200, headers: { "content-type": "application/json" } });
  }) as typeof fetch;
  try {
    const executor = new XaiExecutor();
    await executor.execute({
      model: "grok-4.20-0309-reasoning",
      body: {
        model: "grok-4.20-0309-reasoning",
        messages: [{ role: "user", content: "hi" }],
        reasoning_effort: "high",
      },
      stream: false,
      credentials: { apiKey: "synthetic-key" },
    });
    await executor.execute({
      model: "grok-4.20-0309-non-reasoning",
      body: { model: "grok-4.20-0309-non-reasoning", input: [], reasoning: { effort: "none" } },
      stream: false,
      credentials: { apiKey: "synthetic-key", requestEndpointPath: "/v1/responses" },
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.equal(sent.length, 2);
  assert.equal(sent[0].reasoning_effort, undefined);
  assert.equal(JSON.stringify(sent[1]).includes('"effort"'), false);
});

const GPT6_NO_NONE = [
  ["codex", "gpt-6-astra"],
  ["codex", "gpt-6.1-sol"],
  ["codex", "gpt-6.2-sol"],
  ["codex", "gpt-6.3-astra"],
  ["ghe-copilot", "gpt-6-astra"],
  ["ghe-copilot", "gpt-6.1-sol"],
  ["openai", "gpt-6.2-astra"],
  ["github", "gpt-6-astra"],
] as const;

test("GPT-6 Astra and Sol SKUs reject none and minimal: both go to low on every route that serves them", () => {
  for (const [provider, model] of GPT6_NO_NONE) {
    for (const effort of ["none", "minimal"]) {
      assert.equal(
        chat(provider, model, effort).reasoning_effort,
        "low",
        `${provider}/${model} ${effort}`
      );
      assert.equal(
        responses(provider, model, effort).reasoning?.effort,
        "low",
        `${provider}/${model} ${effort}`
      );
    }
    for (const effort of ["low", "high", "xhigh", "max"]) {
      assert.equal(
        chat(provider, model, effort).reasoning_effort,
        effort,
        `${provider}/${model} ${effort}`
      );
    }
  }
});

test("GPT-6 SKUs that accept none keep it: Terra on OpenAI, Copilot Enterprise and Codex", () => {
  for (const provider of ["openai", "ghe-copilot", "codex"]) {
    assert.equal(chat(provider, "gpt-6.1-terra", "none").reasoning_effort, "none", provider);
  }
});

test("CodexExecutor.execute sends low, not none, to gpt-6.1-sol and gpt-6-astra", async () => {
  const { CodexExecutor } = await import("../../open-sse/executors/codex.ts");
  const originalFetch = globalThis.fetch;
  const sent: Body[] = [];
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
    sent.push(JSON.parse(String(init?.body ?? "{}")));
    return new Response("{}", { status: 200, headers: { "content-type": "application/json" } });
  }) as typeof fetch;
  try {
    for (const model of ["gpt-6.1-sol", "gpt-6-astra", "gpt-6.1-terra"]) {
      await new CodexExecutor().execute({
        model,
        body: { model, input: [{ role: "user", content: "hi" }], reasoning: { effort: "none" } },
        stream: true,
        credentials: { accessToken: "synthetic-codex-token", connectionId: "conn-r2" },
      });
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.deepEqual(
    sent.map((body) => (body.reasoning as Body | undefined)?.effort),
    ["low", "low", "none"]
  );
});
