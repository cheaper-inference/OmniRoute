import assert from "node:assert/strict";
import test from "node:test";

import { getProvider } from "../../src/lib/oauth/providers.ts";
import { agy } from "../../src/lib/oauth/providers/agy.ts";

test("the ACP transport resolves through the agy OAuth handler", () => {
  const acp = getProvider("agy-acp");
  assert.equal(acp.flowType, agy.flowType);
  assert.equal(acp.config, agy.config);
  assert.equal(typeof acp.buildAuthUrl, "function");
});
