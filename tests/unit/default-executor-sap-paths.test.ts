import assert from "node:assert/strict";
import test from "node:test";

import {
  buildSapChatUrl,
  buildSapModelsUrl,
  getSapResourceGroup,
  isSapDeploymentUrl,
  normalizeSapBaseUrl,
  SAP_DEFAULT_BASE_URL,
} from "../../open-sse/config/sap.ts";

const root = "https://gateway.example/team";
const deployment = root + "/v2/lm/deployments/demo";
const chat = deployment + "/chat/completions";

test("sap model discovery removes the deployment and keeps the gateway prefix", () => {
  for (const url of [deployment, chat + "/"]) {
    assert.equal(isSapDeploymentUrl(url), true);
    assert.equal(buildSapModelsUrl(url), root + "/v2/lm/scenarios/foundation-models/models");
  }
  assert.equal(isSapDeploymentUrl(root), false);
});

test("sap chat drops query and fragment without repeating the operation", () => {
  assert.equal(buildSapChatUrl(chat + "?version=1#section"), chat);
  assert.equal(buildSapChatUrl("/proxy/chat/completions/"), "/proxy/chat/completions");
});

test("sap missing and blank base addresses use the default deployment", () => {
  for (const value of [undefined, "  "]) {
    assert.equal(normalizeSapBaseUrl(value), SAP_DEFAULT_BASE_URL);
  }
});

test("sap resource groups use the first nonblank string across supported spellings", () => {
  assert.equal(
    getSapResourceGroup({ resourceGroup: " primary ", aiResourceGroup: "other" }),
    "primary"
  );
  assert.equal(
    getSapResourceGroup({
      resourceGroup: " ",
      aiResourceGroup: " team ",
      resource_group: "legacy",
    }),
    "team"
  );
  assert.equal(getSapResourceGroup({ resourceGroup: 42, resource_group: " legacy " }), "legacy");
  assert.equal(getSapResourceGroup(null, "local"), "local");
});
