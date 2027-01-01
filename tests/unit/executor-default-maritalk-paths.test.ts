import assert from "node:assert/strict";
import test from "node:test";

import {
  buildMaritalkChatUrl,
  buildMaritalkModelsUrl,
  MARITALK_DEFAULT_BASE_URL,
} from "../../open-sse/config/maritalk.ts";

test("MariTalk discovery replaces only the terminal chat operation on a proxy path", () => {
  const base = "https://gateway.example/chat/inference/team/api";
  for (const operation of ["chat/completions", "CHAT/INFERENCE"]) {
    assert.equal(buildMaritalkModelsUrl(`  ${base}/${operation}///  `), base + "/models");
  }
});

test("MariTalk chat and model discovery share the default base for missing or blank settings", () => {
  for (const base of [undefined, "  ", "///"]) {
    assert.equal(buildMaritalkChatUrl(base), MARITALK_DEFAULT_BASE_URL + "/chat/completions");
    assert.equal(buildMaritalkModelsUrl(base), MARITALK_DEFAULT_BASE_URL + "/models");
  }
});
