import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  buildReasoningRequestFields,
  extractPersistentOutputText,
  isPersistentActiveStatus,
  resolveReasoningControls,
} from "../../src/app/(dashboard)/dashboard/playground/components/reasoningControlUtils.ts";

test("resolveReasoningControls hides Persistent when incompatible and surfaces unavailable reason", () => {
  const hidden = resolveReasoningControls({
    supportsThinking: false,
    supportsPersistent: false,
    persistentUnavailableReason: "Codex CLI >= 0.178.0 required",
  });
  assert.equal(hidden.show, false);
  assert.equal(hidden.supportsPersistent ?? false, false);
  assert.equal(hidden.persistentUnavailableReason, "Codex CLI >= 0.178.0 required");
});

test("buildReasoningRequestFields keeps ordinary effort/thinking unchanged and emits opt-in Persistent without fixed effort", () => {
  const specOpenAI = resolveReasoningControls({
    supportsThinking: true,
    effort_tiers: ["low", "medium", "high"],
    supportsPersistent: true,
    persistentTransport: "openai-responses",
  });
  assert.equal(specOpenAI.supportsPersistent, true);

  assert.deepEqual(
    buildReasoningRequestFields({ effort: "high", thinking: true, persistent: false }, specOpenAI),
    { effort: "high", thinking: true }
  );

  assert.deepEqual(
    buildReasoningRequestFields({ effort: "high", thinking: true, persistent: true }, specOpenAI),
    {
      persistent_mode: true,
      background: true,
      reasoning: { experimental: { persistent: { deadline: "24h" } } },
      tools: [{ type: "clock" }],
    }
  );

  const specAppServer = resolveReasoningControls({
    supportsThinking: true,
    effort_tiers: ["medium", "high"],
    supportsPersistent: true,
    persistentTransport: "codex-app-server",
  });
  assert.deepEqual(
    buildReasoningRequestFields({ effort: "high", persistent: true }, specAppServer),
    { persistent_mode: true, background: true }
  );
});

test("Persistent task status and output text helpers handle active and completed responses", () => {
  assert.equal(isPersistentActiveStatus("queued"), true);
  assert.equal(isPersistentActiveStatus("in_progress"), true);
  assert.equal(isPersistentActiveStatus("completed"), false);
  assert.equal(isPersistentActiveStatus("cancelled"), false);

  assert.equal(
    extractPersistentOutputText({
      output: [{ type: "message", content: [{ type: "output_text", text: "Done!" }] }],
    }),
    "Done!"
  );
});

test("en.json includes all Playground Persistent mode UI translation keys", () => {
  const enPath = path.resolve(process.cwd(), "src/i18n/messages/en.json");
  const messages = JSON.parse(fs.readFileSync(enPath, "utf8")) as {
    playground: Record<string, string>;
  };
  for (const key of [
    "persistentMode",
    "persistentModeHint",
    "persistentModeStatus",
    "persistentModeCancel",
  ]) {
    assert.equal(typeof messages.playground[key], "string", `missing playground.${key}`);
    assert.ok(messages.playground[key].length > 0);
  }
});
