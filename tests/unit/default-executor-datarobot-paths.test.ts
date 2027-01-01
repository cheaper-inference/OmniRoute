import assert from "node:assert/strict";
import test from "node:test";

import {
  buildDataRobotCatalogUrl,
  buildDataRobotChatUrl,
  DATAROBOT_DEFAULT_BASE_URL,
  normalizeDataRobotBaseUrl,
} from "../../open-sse/config/datarobot.ts";

const host = "https://gateway.example/team";
const api = host + "/api/v2";

test("DataRobot deployment endpoints support chat without catalog discovery", () => {
  const deployment = api + "/deployments/demo";
  const chat = deployment + "/chat/completions";
  for (const url of [deployment, chat]) {
    assert.equal(buildDataRobotChatUrl(url + "/"), chat);
    assert.equal(buildDataRobotCatalogUrl(url), null);
  }
});

test("DataRobot completes partial gateway paths without duplicating segments", () => {
  const gateway = api + "/genai/llmgw";
  for (const url of [api, gateway, gateway + "/chat"]) {
    assert.equal(buildDataRobotChatUrl(url), gateway + "/chat/completions/");
  }
});

test("DataRobot catalog discovery retains the gateway prefix and clears request parameters", () => {
  const catalog = host + "/genai/llmgw/catalog/";
  assert.equal(buildDataRobotCatalogUrl(host), catalog);
  assert.equal(buildDataRobotCatalogUrl(api + "?page=2#result"), api + "/genai/llmgw/catalog/");
});

test("DataRobot uses the default host for omitted and blank settings", () => {
  for (const value of [undefined, "  "]) {
    assert.equal(normalizeDataRobotBaseUrl(value), DATAROBOT_DEFAULT_BASE_URL);
  }
});
