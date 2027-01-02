import assert from "node:assert/strict";
import test from "node:test";

import {
  checkLifecycle,
  resolveLifecycle,
} from "../../open-sse/handlers/chatCore/modelLifecyclePolicy.ts";

const model = "computer-use-preview";
const shutdown = Date.parse("2026-07-23T00:00:00.000Z");

test("before shutdown only resolution warns and the original model remains callable", (t) => {
  t.mock.method(Date, "now", () => shutdown - 1);
  const warnings: string[] = [];
  const log = { warn: (tag: string, message: string) => warnings.push(tag + " " + message) };

  assert.equal(checkLifecycle("openai", model, log), null);
  assert.deepEqual(warnings, []);
  assert.deepEqual(resolveLifecycle("openai", model, log), [model, model, null]);
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /^MODEL_LIFECYCLE .*computer-use-preview.*deprecated.*2026-07-23/);
});

test("at UTC shutdown both checks reject the requested model instead of routing to its replacement", (t) => {
  t.mock.method(Date, "now", () => shutdown);
  const [resolved, effective, failure] = resolveLifecycle("openai", model);
  assert.equal(resolved, model);
  assert.equal(effective, model);
  for (const result of [checkLifecycle("openai", model), failure]) {
    assert.ok(result);
    assert.equal(result.success, false);
    assert.equal(result.status, 410);
    assert.equal(result.errorCode, "model_shutdown");
    assert.match(result.error, /computer-use-preview/);
  }
});

test("resolution reports an alias only when the provider requires a rewrite", () => {
  const aliases: string[] = [];
  const log = { info: (tag: string, message: string) => aliases.push(tag + " " + message) };
  resolveLifecycle("qwen-cloud-token-plan", "qwen3.8-max", log);
  assert.equal(aliases.length, 0);
  resolveLifecycle("qoder", "qwen3.8-max", log);
  assert.equal(aliases.length, 1);
  assert.match(aliases[0], /^ALIAS .*qwen3\.8-max .*qwen3\.8-max-preview/);
});
