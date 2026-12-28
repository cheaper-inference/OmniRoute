// OpenCode adapter golden tests. Recipe lines come from the OpenCode docs (https://opencode.ai/docs):
// - binary `opencode`, install commands, min version 1.18.30 (--version), v2 feature
//   gate at 2.0.0, version string parsed as the last whitespace field minus a leading "v".
// - the whole config travels in OPENCODE_CONFIG_CONTENT (v1 shape with `provider`,
//   v2 shape with `providers`), OMNIROUTE_API_KEY only via env (omitted when keyless),
//   OPENCODE_DISABLE_AUTOUPDATE=1 always, OPENCODE_DISABLE_FREE_MODELS=1 on v2 only;
//   v2 prepends --standalone unless the user already passed --server or --standalone
//   ("--server together with --standalone is an error"); v1 passes --model unless the user
//   passed --model/-m, and warns when the user's model is not an omniroute/* ref;
//   --continue/-c or --session/-s on v2 note that a resumed session may keep its old model.
// - models map keyed by row id, limit.context/limit.output always emitted.
// - share:"disabled", autoupdate/update disabled.
import { test } from "node:test";
import assert from "node:assert/strict";
import { z } from "zod";

import type {
  LaunchErrorCode,
  LaunchPlan,
  LaunchModelRow,
} from "../../../../../bin/cli/launch/contract.d.ts";
import { CONFIG_BYTE_BUDGET } from "../../../../../bin/cli/launch/adapters/opencode.mjs";
import adapter from "../../../../../bin/cli/launch/adapters/opencode.mjs";
import { isLaunchError } from "../../../../../bin/cli/launch/contract.mjs";
import { FIXTURE_ROWS, fixtureCtx } from "../_helpers/fixtureCtx.mjs";
import { assertGolden, checkPlanInvariants } from "../_helpers/golden.mjs";

const view = adapter.capabilities.modelList.view;

const configV1 = z.object({
  model: z.string(),
  small_model: z.string(),
  provider: z.object({
    omniroute: z.object({
      npm: z.string(),
      options: z.object({ apiKey: z.string().optional() }),
      models: z.record(
        z.string(),
        z.object({ limit: z.looseObject({ context: z.number(), output: z.number() }) })
      ),
    }),
  }),
});
const configV2 = z.object({
  agents: z.object({ title: z.object({ model: z.string() }) }),
  providers: z.object({
    omniroute: z.object({
      package: z.string(),
      models: z.record(z.string(), z.unknown()),
    }),
  }),
});
const configSchema = z.union([configV2, configV1]);

function readConfig(plan: LaunchPlan) {
  const config = configSchema.parse(JSON.parse(plan.env.set.OPENCODE_CONFIG_CONTENT));
  const container = "providers" in config ? config.providers : config.provider;
  return { config, injectedIds: Object.keys(container.omniroute.models) };
}

function hasLaunchCode(code: LaunchErrorCode) {
  return (e: unknown) =>
    isLaunchError(e) && typeof e === "object" && e !== null && "code" in e && e.code === code;
}

function run(name: string, overrides: Parameters<typeof fixtureCtx>[0] = {}) {
  const ctx = fixtureCtx({ tool: adapter.id, viewSpec: view, version: "1.18.30", ...overrides });
  const plan = adapter.plan(ctx);
  const { config, injectedIds } = readConfig(plan);
  checkPlanInvariants(plan, ctx, { adapter, injectedIds });
  assertGolden(adapter.id, name, plan);
  return { plan, config };
}

test("opencode adapter declares its capabilities", () => {
  assert.ok(Object.isFrozen(adapter));
  assert.equal(adapter.id, "opencode");
  assert.ok("displayName" in adapter);
  assert.equal(adapter.displayName, "OpenCode");
  assert.deepEqual(adapter.binaries, ["opencode"]);
  assert.equal(adapter.capabilities.tier, "core");
  assert.equal(adapter.capabilities.modelList.strategy, "inject");
  assert.equal(adapter.capabilities.modelList.injectLimit, 300);
  assert.equal(adapter.capabilities.modelList.view.limit, 300);
  assert.equal(adapter.capabilities.modelList.view.spread, "provider");
  assert.deepEqual(adapter.contract, { major: 1, minor: 3 });
  assert.ok(adapter.capabilities.versionGate?.features);
  assert.equal(adapter.capabilities.versionGate.min, "1.18.30");
  assert.equal(adapter.capabilities.versionGate.features.v2, "2.0.0");
  assert.equal(adapter.capabilities.versionGate.recommended, undefined);
});

test("default", () => {
  const { plan, config } = run("default");
  assert.ok("provider" in config);
  assert.equal(config.provider.omniroute.npm, "@ai-sdk/openai-compatible");
  assert.equal(config.model, "omniroute/anthropic/claude-sonnet-4-6");
  assert.equal(config.small_model, "omniroute/anthropic/claude-sonnet-4-6");
  assert.deepEqual(plan.argv.slice(0, 2), ["--model", "omniroute/anthropic/claude-sonnet-4-6"]);
  assert.equal(plan.env.set.OPENCODE_DISABLE_AUTOUPDATE, "1");
  assert.equal(plan.env.set.OPENCODE_DISABLE_FREE_MODELS, undefined);
  assert.equal(plan.env.set.OMNIROUTE_API_KEY, "${TOKEN}");
});

test("v2", () => {
  const { plan, config } = run("v2", { version: "2.3.0", features: { v2: true } });
  assert.ok("providers" in config);
  assert.equal(config.providers.omniroute.package, "@opencode/ai/providers/openai-compatible");
  assert.equal(config.agents.title.model, "omniroute/anthropic/claude-sonnet-4-6");
  assert.deepEqual(plan.argv.slice(0, 1), ["--standalone"]);
  assert.equal(plan.env.set.OPENCODE_DISABLE_FREE_MODELS, "1");
  assert.deepEqual(plan.warnings, []);
});

test("v2-below-recommended", () => {
  const { plan } = run("v2-below-recommended", { version: "2.1.0", features: { v2: true } });
  assert.ok(
    plan.warnings.some(
      (w) =>
        w ===
        "OpenCode 2.1.0 is untested below 2.3.0; upgrade if the model list or provider is missing"
    )
  );
});

test("unknown-context", () => {
  const { config } = run("unknown-context", { model: "mystery/unknown-context" });
  assert.ok("provider" in config);
  const row = config.provider.omniroute.models["mystery/unknown-context"];
  assert.deepEqual(row.limit, { context: 128000, output: 32000 });
});

test("no-model", () => {
  const { plan } = run("no-model", { model: null });
  assert.ok(plan.notes.some((n) => n.startsWith("No model chosen")));
});

test("win32", () => {
  run("win32", { platform: "win32", rootUrl: "http://127.0.0.1:20128" });
});

test("passthrough", () => {
  const { plan } = run("passthrough", { args: ["-m", "openai/gpt-4o", "--print-logs"] });
  assert.ok(!plan.argv.includes("--model"));
  assert.deepEqual(plan.argv, ["-m", "openai/gpt-4o", "--print-logs"]);
  assert.ok(
    plan.warnings.some(
      (w) =>
        w ===
        "--model openai/gpt-4o is not an OmniRoute model; that provider is not routed through OmniRoute"
    )
  );
});

test("passthrough-v2", () => {
  const { plan } = run("passthrough-v2", {
    version: "2.3.0",
    features: { v2: true },
    args: ["--server", "http://x"],
  });
  assert.ok(!plan.argv.includes("--standalone"));
  assert.deepEqual(plan.argv, ["--server", "http://x"]);
});

test("v2 resumed session note", () => {
  const { plan } = run("v2-resume-note", {
    version: "2.3.0",
    features: { v2: true },
    args: ["--continue"],
  });
  assert.ok(
    plan.notes.some(
      (n) => n === "A resumed session may keep its earlier model over the OmniRoute default"
    )
  );
});

test("keyless", () => {
  const base = fixtureCtx({ tool: adapter.id, viewSpec: view, version: "1.18.30" });
  const ctx = { ...base, auth: { ...base.auth, source: "none" } };
  const plan = adapter.plan(ctx);
  const { config, injectedIds } = readConfig(plan);
  checkPlanInvariants(plan, ctx, { adapter, injectedIds });
  assertGolden(adapter.id, "keyless", plan);
  assert.equal(plan.env.set.OMNIROUTE_API_KEY, undefined);
  assert.ok("provider" in config);
  assert.equal(config.provider.omniroute.options.apiKey, undefined);
  assert.deepEqual(plan.secretSites, []);
});

test("below the minimum version throws ToolVersionTooOld", () => {
  const ctx = fixtureCtx({ tool: adapter.id, viewSpec: view, version: "1.18.0" });
  assert.throws(() => adapter.plan(ctx), hasLaunchCode("ToolVersionTooOld"));
});

test("empty view throws ModelNotFound", () => {
  const ctx = fixtureCtx({ tool: adapter.id, viewSpec: view, version: "1.18.30", rows: [] });
  assert.throws(() => adapter.plan(ctx), hasLaunchCode("ModelNotFound"));
});

test("small explicit model throws ModelUnsuitable", () => {
  const ctx = fixtureCtx({
    tool: adapter.id,
    version: "1.18.30",
    rows: [
      {
        id: "tiny/ctx-16k",
        label: "Tiny 16k",
        contextTokens: 16000,
        capabilities: ["tool_calling"],
        kind: "model",
      },
      ...FIXTURE_ROWS,
    ],
    viewSpec: { name: "opencode", filter: {}, order: "catalog" },
    model: "tiny/ctx-16k",
  });
  assert.throws(() => adapter.plan(ctx), hasLaunchCode("ModelUnsuitable"));
});

const fixtureView = z.object({ view: z.object({ rows: z.array(z.object({ id: z.string() })) }) });

function bulkRows(perProvider: Record<string, number>, idPad = 0) {
  const rows: LaunchModelRow[] = [];
  for (const [provider, count] of Object.entries(perProvider)) {
    for (let i = 0; i < count; i += 1) {
      rows.push({
        id: `${provider}/${"x".repeat(idPad)}model-${String(i).padStart(4, "0")}`,
        label: `${provider} model ${i} ${"y".repeat(idPad)}`,
        contextTokens: 64000,
        capabilities: ["tool_calling"],
        kind: "model" as const,
      });
    }
  }
  return rows;
}

test("view spread: every provider keeps rows and the view has exactly the cap", () => {
  const rows = bulkRows({ big: 900, mid: 40, small: 10 });
  const ctx = fixtureCtx({ tool: adapter.id, viewSpec: view, version: "1.18.30", rows });
  const rowsInView = fixtureView.parse(ctx).view.rows;
  assert.equal(rowsInView.length, 300);
  const providers = new Set(rowsInView.map((r) => r.id.split("/")[0]));
  assert.deepEqual([...providers].sort(), ["big", "mid", "small"]);
});

test("config at the cap with realistic long ids stays under the byte budget", () => {
  const rows = bulkRows({ a: 200, b: 200, c: 200 }, 40);
  for (const overrides of [{}, { version: "2.3.0", features: { v2: true } }]) {
    const ctx = fixtureCtx({
      tool: adapter.id,
      viewSpec: view,
      version: "1.18.30",
      rows,
      ...overrides,
    });
    const plan = adapter.plan(ctx);
    const { injectedIds } = readConfig(plan);
    checkPlanInvariants(plan, ctx, { adapter, injectedIds });
    assert.equal(injectedIds.length, 300);
    assert.ok(Buffer.byteLength(plan.env.set.OPENCODE_CONFIG_CONTENT) < CONFIG_BYTE_BUDGET);
    assert.deepEqual(
      plan.warnings.filter((w) => w.includes("Dropped")),
      []
    );
  }
});

test("over-budget config drops rows from the end and warns", () => {
  const rows = bulkRows({ a: 150, b: 150 }, 400);
  const ctx = fixtureCtx({ tool: adapter.id, viewSpec: view, version: "1.18.30", rows });
  const plan = adapter.plan(ctx);
  const { injectedIds: ids } = readConfig(plan);
  assert.ok(ids.length < 300 && ids.length >= 1);
  assert.deepEqual(
    ids,
    fixtureView
      .parse(ctx)
      .view.rows.slice(0, ids.length)
      .map((r) => r.id)
  );
  assert.ok(Buffer.byteLength(plan.env.set.OPENCODE_CONFIG_CONTENT) <= CONFIG_BYTE_BUDGET);
  assert.ok(plan.warnings.some((w) => w.includes(`Dropped ${300 - ids.length} of 300`)));
  assert.equal(plan.modelList.injected, ids.length);
});
