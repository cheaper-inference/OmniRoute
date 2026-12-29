import assert from "node:assert/strict";
import test from "node:test";

import {
  buildOciChatUrl,
  buildOciModelsUrl,
  normalizeOciBaseUrl,
  OCI_DEFAULT_BASE_URL,
} from "../../open-sse/config/oci.ts";

const gateway = "https://gateway.example/team/openai";
const api = gateway + "/v1";

test("oci switches between operations without nesting endpoints", () => {
  const responses = buildOciChatUrl(api + "/chat/completions/", "responses");
  assert.equal(responses, api + "/responses");
  const models = buildOciModelsUrl(responses);
  assert.equal(models, api + "/models");
  assert.equal(buildOciChatUrl(models), api + "/chat/completions");
});

test("oci completes the OpenAI prefix and clears query and fragment on custom paths", () => {
  for (const base of [gateway, gateway + "?page=2#section"]) {
    assert.equal(buildOciModelsUrl(base), api + "/models");
  }
  assert.equal(
    normalizeOciBaseUrl("https://gateway.example/team/?page=1"),
    "https://gateway.example/team"
  );
});

test("oci distinguishes empty settings from a relative proxy path", () => {
  assert.equal(normalizeOciBaseUrl(null), OCI_DEFAULT_BASE_URL);
  assert.equal(normalizeOciBaseUrl("   "), OCI_DEFAULT_BASE_URL);
  assert.equal(buildOciChatUrl("/proxy/models", "responses"), "/proxy/responses");
});
