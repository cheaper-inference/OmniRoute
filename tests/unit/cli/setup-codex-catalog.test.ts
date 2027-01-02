import assert from "node:assert/strict";
import { test } from "node:test";

import {
  fallbackCodexProfile,
  isCodexCompatibleTextModel,
  profileNameFromModelId,
} from "../../../bin/cli/commands/setup-codex.mjs";

test("Codex profile names stay distinct when long model ids share the displayed prefix", () => {
  const prefix = "a".repeat(96);
  assert.equal(profileNameFromModelId(prefix), prefix);
  const first = profileNameFromModelId(prefix + "/first");
  const second = profileNameFromModelId(prefix + "/second");
  assert.notEqual(first, second);
  assert.equal(first, profileNameFromModelId(prefix + ":FIRST"));
  assert.ok(first.length <= 96);
  assert.match(first, /^a+-[a-z0-9]+$/);
  assert.equal(profileNameFromModelId("---///"), "model");
});

test("Codex rejects mixed media output and output lists without text even for chat models", () => {
  const model = { id: "local/chat", type: "CHAT" };
  for (const output_modalities of [["text", "AUDIO"], ["video", "text"], ["vector"]]) {
    assert.equal(fallbackCodexProfile(model.id, { ...model, output_modalities }), null);
  }
  assert.equal(isCodexCompatibleTextModel({ ...model, output_modalities: ["TEXT"] }), true);
});

test("Codex uses the first positive finite catalog limits and floors the compact threshold", () => {
  assert.deepEqual(
    fallbackCodexProfile("local/chat", {
      id: "local/chat",
      context_length: Infinity,
      max_context_window_tokens: 10001,
      max_input_tokens: 50000,
      max_output_tokens: 0,
      output_token_limit: 12000,
    }),
    { name: "local-chat", ctx: 10001, compact: 8500, summary: false, toolLimit: 12000 }
  );
  const small = fallbackCodexProfile("local/chat", {
    max_input_tokens: 32000,
    max_output_tokens: 512,
  });
  assert.equal(small?.ctx, 32000);
  assert.equal(small?.toolLimit, 8192);
});

test("bare model ids and unusable catalog limits both select the default Codex budget", () => {
  for (const model of [
    "local/chat",
    { id: "local/chat", context_length: -1, max_output_tokens: NaN },
  ]) {
    assert.deepEqual(fallbackCodexProfile("local/chat", model), {
      name: "local-chat",
      ctx: 128000,
      compact: 108800,
      summary: false,
      toolLimit: 16384,
    });
  }
});
