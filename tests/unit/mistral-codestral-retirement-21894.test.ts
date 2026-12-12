import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// modelDeprecation.ts can read operator aliases; keep it off the real data dir.
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-21894-"));

const { getModelLifecycleDecision, formatModelLifecycleMessage } =
  await import("../../open-sse/services/modelLifecycle.ts");
const { resolveModelAlias } = await import("../../open-sse/services/modelDeprecation.ts");
const { MODEL_ROUTING_MAP, OMNIROUTE_BUILTIN_GROUPS, resolveTargetModel } =
  await import("../../bin/antigravity-bridge.mjs");

// Mistral retires Codestral 25.08 (codestral-2508, alias codestral-latest) on 2026-12-31
// with no replacement: https://docs.mistral.ai/getting-started/models/ (#21894).
const BEFORE = new Date("2026-12-01T12:00:00.000Z");
const ON_SHUTDOWN = new Date("2026-12-31T00:00:00.000Z");

const CODESTRAL_ROUTES = [
  ["mistral", "codestral-latest"],
  ["mistral", "codestral-2508"],
  ["codestral", "codestral-2508"],
  ["codestral", "codestral-latest"],
] as const;

test("Codestral on Mistral's own providers warns until 2026-12-31 (#21894)", () => {
  for (const [provider, model] of CODESTRAL_ROUTES) {
    const decision = getModelLifecycleDecision(provider, model, BEFORE);
    assert.equal(decision.status, "deprecated", `${provider}/${model}`);
    assert.equal(decision.action, "warn", `${provider}/${model}`);
    assert.equal(decision.shutdownAt, "2026-12-31", `${provider}/${model}`);
    assert.equal(decision.replacement, null, `${provider}/${model}`);
  }
});

test("Codestral on Mistral's own providers is rejected from 2026-12-31 (#21894)", () => {
  for (const [provider, model] of CODESTRAL_ROUTES) {
    const decision = getModelLifecycleDecision(provider, model, ON_SHUTDOWN);
    assert.equal(decision.status, "shutdown", `${provider}/${model}`);
    assert.equal(decision.action, "reject", `${provider}/${model}`);
    assert.match(formatModelLifecycleMessage(decision) || "", /shut down on 2026-12-31/);
  }
});

test("the codestral short aliases land on a tracked id, so they are rejected too (#21894)", () => {
  for (const provider of ["mistral", "codestral"]) {
    const resolved = resolveModelAlias("codestral", provider);
    const decision = getModelLifecycleDecision(provider, resolved, ON_SHUTDOWN);
    assert.equal(decision.action, "reject", `${provider}: codestral → ${resolved}`);
  }
  const legacy = resolveModelAlias("codestral-2405", "codestral");
  assert.equal(getModelLifecycleDecision("codestral", legacy, ON_SHUTDOWN).action, "reject");
});

test("the Codestral shutdown does not leak onto resellers that serve the id (#21894)", () => {
  const later = new Date("2027-01-15T00:00:00.000Z");
  assert.equal(
    getModelLifecycleDecision("xkiro", "mistralai/codestral-2508", later).action,
    "allow"
  );
  assert.equal(getModelLifecycleDecision("onomeo", "codestral-latest", later).action, "allow");
});

test("Antigravity bridge coding routes no longer point at Codestral (#21894)", () => {
  for (const [source, target] of Object.entries(MODEL_ROUTING_MAP)) {
    assert.doesNotMatch(String(target), /codestral/i, `${source} → ${target}`);
  }
  for (const group of OMNIROUTE_BUILTIN_GROUPS) {
    assert.doesNotMatch(group.id, /codestral/i, group.id);
  }
  for (const route of [
    "auto/best-coding",
    "auto/coding:pro",
    "auto/coding:reliable",
    "auto/claude-sonnet",
    "Auto: Best Coding (OmniRoute)",
    "Auto: Coding Pro (OmniRoute)",
    "Auto: Coding Reliable (OmniRoute)",
    "Auto: Claude Sonnet (OmniRoute)",
  ]) {
    assert.equal(resolveTargetModel(route), "mistral/mistral-large-4", route);
  }
});

test("Antigravity bridge self-heals a pinned Codestral id to Mistral Large 4 (#21894)", () => {
  assert.equal(resolveTargetModel("mistral/codestral-latest"), "mistral/mistral-large-4");
  assert.equal(resolveTargetModel("mistral/codestral-2508"), "mistral/mistral-large-4");
});
