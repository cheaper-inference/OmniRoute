// Pi adapter golden tests. Recipe from the tool's own docs and source:
// - binary `pi`, install commands, min version 0.85.1 (--version).
// - api "openai-completions" against <root>/v1.
// - `-e <state>/omniroute.ts --provider omniroute --model <id>`, key via env
//   OMNIROUTE_API_KEY ("$OMNIROUTE_API_KEY" in the file), sentinel when auth is off,
//   PI_SKIP_VERSION_CHECK=1, skip our --provider/--model when the user passes either.
// - model fields (reasoning, input, zero cost, contextWindow 128000, maxTokens).
// - no NO_PROXY (open item), no -ne/-nc/--no-session/--offline.

import { test } from "node:test";
import assert from "node:assert/strict";
import { z } from "zod";

import type {
  LaunchContext,
  LaunchPlan,
  LaunchErrorCode,
} from "../../../../../bin/cli/launch/contract.d.ts";
import adapter from "../../../../../bin/cli/launch/adapters/pi.mjs";
import { isLaunchError } from "../../../../../bin/cli/launch/contract.mjs";
import { FIXTURE_ROWS, fixtureCtx } from "../_helpers/fixtureCtx.mjs";
import { assertGolden, checkPlanInvariants } from "../_helpers/golden.mjs";

const view = adapter.capabilities.modelList.view;

function hasLaunchCode(code: LaunchErrorCode) {
  return (e: unknown) =>
    isLaunchError(e) && typeof e === "object" && e !== null && "code" in e && e.code === code;
}

const modelsSchema = z.array(
  z.object({
    id: z.string(),
    contextWindow: z.number(),
    maxTokens: z.number(),
  })
);

function readModels(plan: LaunchPlan) {
  const text = plan.tempFiles[0]?.contents;
  assert.ok(typeof text === "string");
  const marker = "const MODELS = ";
  const offset = text.indexOf(marker);
  assert.notEqual(offset, -1, "Missing Pi model list");
  const start = offset + marker.length;
  const end = text.indexOf(";\n\nexport default", start);
  assert.ok(end > start, "Missing end of Pi model list");
  return modelsSchema.parse(JSON.parse(text.slice(start, end)));
}

function run(
  name: string,
  overrides: Parameters<typeof fixtureCtx>[0] = {},
  mutate: (ctx: LaunchContext) => LaunchContext = (c) => c
) {
  const ctx = mutate(
    fixtureCtx({ tool: adapter.id, viewSpec: view, version: "0.85.1", ...overrides })
  );
  const plan = adapter.plan(ctx);
  const models = readModels(plan);
  checkPlanInvariants(plan, ctx, { adapter, injectedIds: models.map((m) => m.id) });
  assertGolden(adapter.id, name, plan);
  return { plan, models };
}

test("pi adapter declares its capabilities", () => {
  assert.ok(Object.isFrozen(adapter));
  assert.equal(adapter.id, "pi");
  assert.ok("displayName" in adapter);
  assert.equal(adapter.displayName, "Pi");
  assert.deepEqual(adapter.binaries, ["pi"]);
  assert.equal(adapter.capabilities.tier, "core");
  assert.equal(adapter.capabilities.modelList.strategy, "inject");
  assert.equal(adapter.capabilities.modelList.injectLimit, undefined);
  assert.equal(adapter.capabilities.versionGate?.min, "0.85.1");
});

test("default", () => {
  const { plan } = run("default");
  assert.deepEqual(plan.argv.slice(0, 6), [
    "-e",
    "${STATE}/omniroute.ts",
    "--provider",
    "omniroute",
    "--model",
    "anthropic/claude-sonnet-4-6",
  ]);
  assert.ok(typeof plan.tempFiles[0].contents === "string");
  assert.ok(!plan.tempFiles[0].contents.includes("${TOKEN}"));
});

test("unknown-context", () => {
  const { models } = run("unknown-context", { model: "mystery/unknown-context" });
  const row = models.find((m) => m.id === "mystery/unknown-context");
  assert.ok(row);
  assert.equal(row.contextWindow, 128000);
  assert.equal(row.maxTokens, 16384);
});

test("no-model", () => {
  const { plan } = run("no-model", { model: null });
  assert.ok(plan.notes.some((n) => n.startsWith("No model chosen")));
});

test("win32", () => {
  run("win32", { platform: "win32" });
});

test("passthrough", () => {
  const { plan } = run("passthrough", {
    args: ["--model", "openai/gpt-5.2", "--thinking", "high"],
  });
  assert.ok(!plan.argv.includes("--provider"));
  assert.deepEqual(plan.argv.slice(0, 2), ["-e", "${STATE}/omniroute.ts"]);
  assert.deepEqual(plan.argv.slice(-4), ["--model", "openai/gpt-5.2", "--thinking", "high"]);
});

test("keyless", () => {
  const { plan } = run("keyless", {}, (base) => ({
    ...base,
    auth: { ...base.auth, source: "none" },
  }));
  assert.equal(plan.env.set.OMNIROUTE_API_KEY, "omniroute-no-auth");
  assert.deepEqual(plan.secretSites, []);
});

test("below the minimum version throws ToolVersionTooOld", () => {
  const ctx = fixtureCtx({ tool: adapter.id, viewSpec: view, version: "0.84.0" });
  assert.throws(() => adapter.plan(ctx), hasLaunchCode("ToolVersionTooOld"));
});

test("empty view throws ModelNotFound", () => {
  const ctx = fixtureCtx({ tool: adapter.id, viewSpec: view, version: "0.85.1", rows: [] });
  assert.throws(() => adapter.plan(ctx), hasLaunchCode("ModelNotFound"));
});

test("small explicit model throws ModelUnsuitable", () => {
  const ctx = fixtureCtx({
    tool: adapter.id,
    version: "0.85.1",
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
    viewSpec: { name: "pi", filter: {}, order: "catalog" },
    model: "tiny/ctx-16k",
  });
  assert.throws(() => adapter.plan(ctx), hasLaunchCode("ModelUnsuitable"));
});
