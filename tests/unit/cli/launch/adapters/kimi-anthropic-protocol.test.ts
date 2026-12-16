// Kimi Code CLI adapter: Claude-routed models use the Anthropic protocol on its own when the
// installed kimi-code version can be read (every version the adapter launches, 2.0.0 and later, takes
// KIMI_MODEL_PROVIDER_TYPE=anthropic), so its own cache markers reach the gateway on /v1/messages.
// KIMI_ANTHROPIC_PROTOCOL=0/1 overrides both ways. An unreadable version keeps the OpenAI plan.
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

const UNREADABLE = "version unavailable";

function plan(
  model: string,
  env: Record<string, string> = {},
  rootUrl?: string,
  version = "2.9.0"
) {
  const ctx = fixtureCtx({
    tool: adapter.id,
    viewSpec,
    version,
    rows: ROWS,
    model,
    env,
    rootUrl,
  });
  const out = adapter.plan(ctx);
  checkPlanInvariants(out, ctx, { adapter, singleModel: model });
  return out;
}

function assertAnthropic(out: ReturnType<typeof plan>, model: string) {
  assert.equal(out.env.set.KIMI_MODEL_PROVIDER_TYPE, "anthropic");
  assert.equal(out.env.set.KIMI_MODEL_BASE_URL, "http://127.0.0.1:20128");
  assert.equal(out.env.set.KIMI_MODEL_API_KEY, "${TOKEN}");
  assert.equal(out.env.set.KIMI_MODEL_NAME, model);
  assert.ok(out.secretSites.some((s: { key: string }) => s.key === "KIMI_MODEL_API_KEY"));
  assert.ok(out.notes.some((n: string) => n.includes("KIMI_ANTHROPIC_PROTOCOL")));
}

function assertOpenai(out: ReturnType<typeof plan>) {
  assert.equal(out.env.set.KIMI_MODEL_PROVIDER_TYPE, "openai");
  assert.equal(out.env.set.KIMI_MODEL_BASE_URL, "http://127.0.0.1:20128/v1");
  assert.ok(!out.notes.some((n: string) => n.includes("KIMI_ANTHROPIC_PROTOCOL")));
}

for (const model of ["anthropic/claude-sonnet-4-6", "cc/claude-opus-4-7"]) {
  for (const version of ["2.0.0", "2.9.0", "kimi-code 2.9.1"]) {
    test(`auto: ${model} on kimi ${version} uses the anthropic protocol on the gateway root`, () => {
      assertAnthropic(plan(model, {}, undefined, version), model);
    });
  }
}

test("auto: a remote gateway root loses its trailing slash and gets no /v1", () => {
  const { env } = plan("anthropic/claude-sonnet-4-6", {}, "https://gw.example.com/");
  assert.equal(env.set.KIMI_MODEL_BASE_URL, "https://gw.example.com");
});

test("auto: a kimi older than 2.0.0 is refused before any route is chosen", () => {
  assert.throws(() => plan("anthropic/claude-sonnet-4-6", {}, undefined, "1.52.0"), {
    code: "ToolVersionTooOld",
  });
});

test("auto: an unreadable kimi version keeps the openai plan", () => {
  for (const model of ["anthropic/claude-sonnet-4-6", "cc/claude-opus-4-7"]) {
    assertOpenai(plan(model, {}, undefined, UNREADABLE));
  }
});

test("auto: a non-Claude model and a combo keep the openai protocol", () => {
  for (const model of ["openai/gpt-5.2", "my-combo"]) {
    assertOpenai(plan(model));
  }
});

test("override off (0, false, no, off): a Claude model keeps the openai protocol", () => {
  for (const value of ["0", "false", "no", "off", " FALSE "]) {
    for (const version of ["2.9.0", UNREADABLE]) {
      assertOpenai(
        plan("anthropic/claude-sonnet-4-6", { KIMI_ANTHROPIC_PROTOCOL: value }, undefined, version)
      );
    }
  }
});

test("override on (1, true, yes, on): Claude models use the anthropic protocol, even when the version is unreadable", () => {
  for (const value of ["1", "true", "yes", "on", " TRUE "]) {
    for (const version of ["2.9.0", UNREADABLE]) {
      const model = "cc/claude-opus-4-7";
      assertAnthropic(plan(model, { KIMI_ANTHROPIC_PROTOCOL: value }, undefined, version), model);
    }
  }
});

test("override on or off never moves a non-Claude model or a combo", () => {
  for (const value of ["1", "0"]) {
    for (const model of ["openai/gpt-5.2", "my-combo"]) {
      assertOpenai(plan(model, { KIMI_ANTHROPIC_PROTOCOL: value }));
    }
  }
});

test("an empty or unknown override value means auto", () => {
  for (const value of ["", "maybe"]) {
    assertAnthropic(
      plan("anthropic/claude-sonnet-4-6", { KIMI_ANTHROPIC_PROTOCOL: value }),
      "anthropic/claude-sonnet-4-6"
    );
    assertOpenai(
      plan("anthropic/claude-sonnet-4-6", { KIMI_ANTHROPIC_PROTOCOL: value }, undefined, UNREADABLE)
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
