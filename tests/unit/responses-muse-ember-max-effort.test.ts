import assert from "node:assert/strict";
import test from "node:test";
import { resetDbInstance } from "@/lib/db/core.ts";
import { normalizeResponsesReasoningEffort } from "@omniroute/open-sse/translator/request/openai-responses/helpers.ts";
import { FORMATS } from "@omniroute/open-sse/translator/formats.ts";
import { translateRequest } from "@omniroute/open-sse/translator/index.ts";

test.after(() => resetDbInstance());

const MUSE_EMBER_MODELS = [
  "muse-ember-1.1",
  "muse-code/muse-ember-1.1",
  "mc/muse-ember-1.1",
  "MUSE-EMBER-1.1",
];

test("Muse Ember keeps a requested max effort, with or without the provider prefix", () => {
  for (const model of MUSE_EMBER_MODELS) {
    assert.equal(
      normalizeResponsesReasoningEffort("max", model, FORMATS.OPENAI_RESPONSES),
      "max",
      `${model} should keep max`
    );
  }
});

test("Muse Ember passes every lower effort through unchanged", () => {
  for (const effort of ["minimal", "low", "medium", "high", "xhigh"]) {
    assert.equal(
      normalizeResponsesReasoningEffort(effort, "muse-ember-1.1", FORMATS.OPENAI_RESPONSES),
      effort
    );
  }
});

test("max still clamps to xhigh for models that are not Muse Ember", () => {
  for (const model of [
    "muse-spark-1",
    "muse-code/muse-spark-1",
    "glm-5",
    "notmuse-ember-1.1",
    "",
  ]) {
    assert.equal(
      normalizeResponsesReasoningEffort("max", model, FORMATS.OPENAI_RESPONSES),
      "xhigh",
      `${model || "(empty)"} should clamp to xhigh`
    );
  }
});

test("Chat -> Responses translation forwards max for Muse Ember", () => {
  const translated = translateRequest(
    FORMATS.OPENAI,
    FORMATS.OPENAI_RESPONSES,
    "muse-ember-1.1",
    {
      model: "muse-ember-1.1",
      messages: [{ role: "user", content: "Reply OK" }],
      reasoning_effort: "max",
    },
    true,
    null,
    "muse-code"
  ) as { reasoning?: { effort?: string } };
  assert.equal(translated.reasoning?.effort, "max");
});
