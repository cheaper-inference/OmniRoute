/**
 * GitHub Copilot answers 400 to a top-level `context_management`. Vertex's Anthropic endpoint
 * answers 400 to `context_management` and to `output_config.effort`. Both are removed before the
 * first request, so the client does not pay a failed round trip to learn it.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { GithubExecutor } from "../../open-sse/executors/github.ts";
import { GheCopilotExecutor } from "../../open-sse/executors/ghe-copilot.ts";
import { stripUnsupportedParams } from "../../open-sse/translator/paramSupport.ts";
import { sanitizeRequestForResolvedTarget } from "../../open-sse/services/targetRequestSanitizer.ts";

const realFetch = globalThis.fetch;
test.afterEach(() => {
  globalThis.fetch = realFetch;
});
// The executors open the SQLite singleton on first use; close it so the file leaves no open handle.
test.after(async () => {
  const core = await import("../../src/lib/db/core.ts");
  core.resetDbInstance();
  assert.equal((globalThis as { __omnirouteDb?: unknown }).__omnirouteDb, undefined);
});

const CONTEXT_MANAGEMENT = { edits: [{ type: "clear_thinking_20251015", keep: "all" }] };

const claudeBody = (model: string) => ({
  model,
  max_tokens: 64,
  messages: [{ role: "user", content: "hi" }],
  thinking: { type: "adaptive" },
  context_management: CONTEXT_MANAGEMENT,
  output_config: { effort: "high", format: { type: "json_schema", schema: { type: "object" } } },
});

test("github: a Claude-native body loses context_management and keeps the rest", () => {
  // 4.6 keeps `thinking` on Copilot (an older rule drops it for the other Claude ids).
  const out = new GithubExecutor().transformRequest(
    "claude-sonnet-4.6",
    claudeBody("claude-sonnet-4.6"),
    true,
    {}
  );
  assert.equal("context_management" in out, false);
  assert.deepEqual(out.thinking, { type: "adaptive" });
  assert.equal(out.output_config.effort, "high");
  assert.equal(out.messages[0].content, "hi");
});

test("ghe-copilot: the same strip applies", () => {
  const out = new GheCopilotExecutor().transformRequest(
    "ghe-copilot/claude-opus-4.8",
    claudeBody("claude-opus-4.8"),
    true,
    {}
  ) as Record<string, unknown>;
  assert.equal("context_management" in out, false);
});

test("github: one upstream attempt carries no context_management", async () => {
  const sent: Array<Record<string, unknown>> = [];
  globalThis.fetch = (async (_url: RequestInfo | URL, init?: RequestInit) => {
    if (init?.body) sent.push(JSON.parse(String(init.body)));
    return new Response("{}", { status: 200 });
  }) as typeof fetch;
  const result = await new GithubExecutor().execute({
    model: "claude-opus-4.8",
    body: claudeBody("claude-opus-4.8"),
    stream: false,
    credentials: { accessToken: "tok", providerSpecificData: { copilotToken: "cop-test" } },
  } as never);
  assert.equal((result as { response: Response }).response.status, 200);
  assert.equal(sent.length, 1);
  assert.equal("context_management" in sent[0], false);
});

for (const provider of ["vertex", "vertex-partner"]) {
  test(`${provider}: a Claude body loses context_management and output_config.effort`, () => {
    const out = sanitizeRequestForResolvedTarget(claudeBody("claude-opus-4-8"), {
      provider,
      model: "claude-opus-4-8",
    });
    assert.equal("context_management" in out, false);
    assert.equal("effort" in out.output_config, false);
    assert.deepEqual(out.output_config.format, {
      type: "json_schema",
      schema: { type: "object" },
    });
    assert.deepEqual(out.thinking, { type: "adaptive" });
  });
}

test("vertex: output_config that held only effort is removed", () => {
  const body: Record<string, unknown> = {
    ...claudeBody("claude-sonnet-5"),
    output_config: { effort: "low" },
  };
  stripUnsupportedParams("vertex", "claude-sonnet-5", body);
  assert.equal("output_config" in body, false);
});

test("vertex: the caller's output_config object is not edited", () => {
  const original = { effort: "high", format: { type: "json_schema" } };
  const body: Record<string, unknown> = {
    ...claudeBody("claude-opus-4-8"),
    output_config: original,
  };
  stripUnsupportedParams("vertex", "claude-opus-4-8", body);
  assert.deepEqual(original, { effort: "high", format: { type: "json_schema" } });
});

test("vertex: a Gemini model is not touched by the Claude rule", () => {
  const body: Record<string, unknown> = {
    contents: [],
    output_config: { effort: "high" },
    context_management: CONTEXT_MANAGEMENT,
  };
  stripUnsupportedParams("vertex", "gemini-2.5-pro", body);
  assert.deepEqual(body.output_config, { effort: "high" });
  assert.deepEqual(body.context_management, CONTEXT_MANAGEMENT);
});

test("github: a GPT Responses body keeps its own context_management", () => {
  const compaction = [{ type: "compaction", compact_threshold: 200000 }];
  const out = new GithubExecutor().transformRequest(
    "gpt-5.6-sol",
    { model: "gpt-5.6-sol", input: [], context_management: compaction },
    true,
    {}
  );
  assert.deepEqual(out.context_management, compaction);
});

for (const provider of ["claude", "anthropic"]) {
  test(`${provider}: Claude bodies keep context_management and effort (rule is Copilot and Vertex only)`, () => {
    const body: Record<string, unknown> = claudeBody("claude-opus-4-8");
    stripUnsupportedParams(provider, "claude-opus-4-8", body);
    assert.deepEqual(body.context_management, CONTEXT_MANAGEMENT);
    assert.equal((body.output_config as { effort?: string }).effort, "high");
  });
}
