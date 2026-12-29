import assert from "node:assert/strict";
import test from "node:test";

import {
  buildWatsonxChatUrl,
  buildWatsonxModelsUrl,
  normalizeWatsonxBaseUrl,
  WATSONX_DEFAULT_BASE_URL,
} from "../../open-sse/config/watsonx.ts";

const gateway = "https://gateway.example/team/ml/gateway";

test("watsonx replaces configured operation suffixes when listing models", () => {
  for (const operation of ["chat/completions", "completions", "embeddings", "models"]) {
    assert.equal(buildWatsonxModelsUrl(` ${gateway}/v1/${operation}/ `), gateway + "/v1/models");
  }
});

test("watsonx completes gateway versions and clears query and fragment from custom paths", () => {
  for (const base of [gateway, gateway + "?page=2#section"]) {
    assert.equal(buildWatsonxChatUrl(base), gateway + "/v1/chat/completions");
  }
  assert.equal(
    buildWatsonxModelsUrl("https://gateway.example/custom/?page=2#section"),
    "https://gateway.example/custom/models"
  );
});

test("watsonx uses its default gateway for missing or whitespace-only settings", () => {
  for (const value of [null, "   "]) {
    assert.equal(normalizeWatsonxBaseUrl(value), WATSONX_DEFAULT_BASE_URL);
  }
});

test("watsonx keeps a relative proxy prefix when removing a chat operation", () => {
  assert.equal(normalizeWatsonxBaseUrl("/proxy/team/chat/completions/"), "/proxy/team");
});
