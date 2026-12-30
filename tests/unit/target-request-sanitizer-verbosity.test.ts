import test, { after } from "node:test";
import assert from "node:assert/strict";

const { sanitizeRequestForResolvedTarget, targetSupportsVerbosity } =
  await import("../../open-sse/services/targetRequestSanitizer.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

after(() => resetDbInstance());

// GPT-6 ids share the GPT-5.6 capability sets in the provider catalog and accept
// Responses `text.verbosity` upstream; the sanitizer must not strip it for them.
const VERBOSITY_TARGETS = [
  "gpt-6",
  "gpt-6-sol",
  "gpt-6.1-terra",
  "gpt-6.2-astra",
  "codex/gpt-6-luna-high",
  "gpt-5.2",
];

const NON_VERBOSITY_TARGETS = ["glm-5.2", "gpt-4.1", "gpt-60", "claude-opus-4"];

for (const model of VERBOSITY_TARGETS) {
  test(`keeps text.verbosity for resolved target ${model}`, () => {
    const body = {
      model,
      input: [{ role: "user", content: "hi" }],
      text: { verbosity: "low" },
    };
    const snapshot = structuredClone(body);
    const out = sanitizeRequestForResolvedTarget(body, { provider: "codex", model });
    assert.equal(targetSupportsVerbosity(model), true);
    assert.deepEqual(out.text, { verbosity: "low" });
    assert.deepEqual(body, snapshot, "sanitizer must not mutate the caller's body");
  });
}

test("keeps top-level verbosity for a gpt-6 Chat Completions target", () => {
  const body = {
    model: "gpt-6",
    messages: [{ role: "user", content: "hi" }],
    verbosity: "high",
  };
  const out = sanitizeRequestForResolvedTarget(body, { provider: "openai", model: "gpt-6" });
  assert.equal(out.verbosity, "high");
});

for (const model of NON_VERBOSITY_TARGETS) {
  test(`still strips verbosity for resolved target ${model}`, () => {
    const body = {
      model,
      messages: [{ role: "user", content: "hi" }],
      verbosity: "low",
      text: { verbosity: "low", format: { type: "text" } },
    };
    const out = sanitizeRequestForResolvedTarget(body, { provider: "openai", model });
    assert.equal(targetSupportsVerbosity(model), false);
    assert.equal(Object.hasOwn(out, "verbosity"), false);
    assert.deepEqual(out.text, { format: { type: "text" } });
  });
}
