// Kimi Code CLI adapter: opt-in Anthropic protocol for Claude-routed models.
// KIMI_ANTHROPIC_PROTOCOL=1 in the launch env makes Kimi send /v1/messages (its own cache
// markers reach the gateway) instead of /v1/chat/completions. Off: the plan is unchanged.
import { test } from "node:test";
import assert from "node:assert/strict";
import adapter from "../../../../../bin/cli/launch/adapters/kimi.mjs";
import { buildSafeCliLaunchEnv } from "../../../../../bin/cli/launch-env.mjs";
import { fixtureCtx } from "../_helpers/fixtureCtx.mjs";
import { checkPlanInvariants } from "../_helpers/golden.mjs";

const viewSpec = adapter.capabilities.modelList.view;
const ROWS = [
  {
    id: "anthropic/claude-sonnet-4-6",
    contextTokens: 200000,
    capabilities: ["tool_calling"],
    kind: "model",
  },
  {
    id: "cc/claude-opus-4-7",
    contextTokens: 200000,
    capabilities: ["tool_calling"],
    kind: "model",
  },
  { id: "openai/gpt-5.2", contextTokens: 400000, capabilities: ["tool_calling"], kind: "model" },
  { id: "my-combo", contextTokens: 128000, capabilities: ["tool_calling"], kind: "combo" },
];

function plan(model: string, env: Record<string, string> = {}, rootUrl?: string) {
  const ctx = fixtureCtx({
    tool: adapter.id,
    viewSpec,
    version: "2.9.0",
    rows: ROWS,
    model,
    env,
    rootUrl,
  });
  const out = adapter.plan(ctx);
  checkPlanInvariants(out, ctx, { adapter, singleModel: model });
  return out;
}

for (const model of ["anthropic/claude-sonnet-4-6", "cc/claude-opus-4-7"]) {
  test(`flag on: ${model} uses the anthropic protocol on the gateway root`, () => {
    const { env, notes, secretSites } = plan(model, { KIMI_ANTHROPIC_PROTOCOL: "1" });
    assert.equal(env.set.KIMI_MODEL_PROVIDER_TYPE, "anthropic");
    assert.equal(env.set.KIMI_MODEL_BASE_URL, "http://127.0.0.1:20128");
    assert.equal(env.set.KIMI_MODEL_API_KEY, "${TOKEN}");
    assert.equal(env.set.KIMI_MODEL_NAME, model);
    assert.ok(secretSites.some((s: { key: string }) => s.key === "KIMI_MODEL_API_KEY"));
    assert.ok(notes.some((n: string) => n.includes("KIMI_ANTHROPIC_PROTOCOL")));
  });
}

test("flag on: a remote gateway root loses its trailing slash and gets no /v1", () => {
  const { env } = plan(
    "anthropic/claude-sonnet-4-6",
    { KIMI_ANTHROPIC_PROTOCOL: "true" },
    "https://gw.example.com/"
  );
  assert.equal(env.set.KIMI_MODEL_BASE_URL, "https://gw.example.com");
});

test("flag on: a non-Claude model and a combo keep the openai protocol", () => {
  for (const model of ["openai/gpt-5.2", "my-combo"]) {
    const { env } = plan(model, { KIMI_ANTHROPIC_PROTOCOL: "1" });
    assert.equal(env.set.KIMI_MODEL_PROVIDER_TYPE, "openai", model);
    assert.equal(env.set.KIMI_MODEL_BASE_URL, "http://127.0.0.1:20128/v1", model);
  }
});

test("flag off (unset, empty, 0, no): a Claude model keeps the openai protocol and the notes", () => {
  const reference = plan("anthropic/claude-sonnet-4-6");
  assert.equal(reference.env.set.KIMI_MODEL_PROVIDER_TYPE, "openai");
  assert.equal(reference.env.set.KIMI_MODEL_BASE_URL, "http://127.0.0.1:20128/v1");
  assert.ok(!reference.notes.some((n: string) => n.includes("KIMI_ANTHROPIC_PROTOCOL")));
  for (const value of ["", "0", "no", "false"]) {
    assert.deepEqual(
      plan("anthropic/claude-sonnet-4-6", { KIMI_ANTHROPIC_PROTOCOL: value }),
      reference,
      value
    );
  }
});

test("the launch env filter lets KIMI_ANTHROPIC_PROTOCOL through and still drops credentials", () => {
  const filtered = buildSafeCliLaunchEnv({
    PATH: "/bin",
    KIMI_ANTHROPIC_PROTOCOL: "1",
    ANTHROPIC_API_KEY: "must-not-leak",
  });
  assert.equal(filtered.KIMI_ANTHROPIC_PROTOCOL, "1");
  assert.equal(filtered.ANTHROPIC_API_KEY, undefined);
});
