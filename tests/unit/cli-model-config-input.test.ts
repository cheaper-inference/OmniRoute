import assert from "node:assert/strict";
import test from "node:test";

import { readCliModelConfig } from "../../src/app/api/cli-tools/_lib/readCliModelConfig";

function read(body: string) {
  return readCliModelConfig(new Request("http://localhost/", { method: "POST", body }));
}

test("CLI model settings preserve validation order and the selected key id", async (t) => {
  const prior = process.env.CLI_ALLOW_CONFIG_WRITES;
  t.after(() => {
    if (prior === undefined) delete process.env.CLI_ALLOW_CONFIG_WRITES;
    else process.env.CLI_ALLOW_CONFIG_WRITES = prior;
  });
  process.env.CLI_ALLOW_CONFIG_WRITES = "false";
  for (const [body, status] of [
    ["{", 400],
    ["{}", 403],
  ] as const) {
    const response = await read(body);
    assert.ok(response instanceof Response);
    assert.equal(response.status, status);
  }
  process.env.CLI_ALLOW_CONFIG_WRITES = "true";
  const invalid = await read("{}");
  assert.ok(invalid instanceof Response);
  assert.equal(invalid.status, 400);
  const data = { model: "example", baseUrl: "https://example.com" };
  assert.deepEqual(await read(JSON.stringify({ ...data, keyId: " selected " })), {
    keyId: "selected",
    data,
  });
  assert.deepEqual(await read(JSON.stringify({ ...data, keyId: 123 })), { keyId: null, data });
});
