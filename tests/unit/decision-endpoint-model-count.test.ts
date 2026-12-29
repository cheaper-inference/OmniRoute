import test from "node:test";
import assert from "node:assert/strict";
import { decisionEndpointModelCount } from "../../src/shared/constants/decisionEndpointModels.ts";
test("counts distinct compatible catalogue models only", () => {
  const models = [
    { id: "openai/gpt-6-luna" },
    { id: "gpt-6-luna", owned_by: "openai" },
    { id: "codex/gpt-6-luna" },
    { id: "typesafe/jev-preview" },
  ];
  for (const path of ["/v1/decisions", "/v1/systemone"]) {
    assert.equal(decisionEndpointModelCount(models, path), 1);
    assert.equal(decisionEndpointModelCount([], path), 0);
  }
});

test("System One counts every catalogue row served by /v1/systemone", () => {
  // Row shape written by upsertDecisionCatalogModel and appendDecisionsCatalogModels.
  const systemOne = { api_format: "systemone", supported_endpoints: ["decisions"] };
  const models = [
    { id: "subq/subq-snap-preview", owned_by: "subq", ...systemOne },
    { id: "eu-jev/eu-jeff-latest", owned_by: "eu-jev", ...systemOne },
    { id: "typesafe/jev-preview", owned_by: "typesafe", ...systemOne },
    { id: "openai/gpt-6-luna", owned_by: "openai" },
  ];
  assert.equal(decisionEndpointModelCount(models, "/v1/systemone"), 3);
  assert.equal(decisionEndpointModelCount(models, "/v1/decisions"), 1);
});
