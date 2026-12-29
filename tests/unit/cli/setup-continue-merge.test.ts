import assert from "node:assert/strict";
import { test } from "node:test";

import { mergeContinueConfig } from "../../../bin/cli/commands/setup-continue.mjs";

const apiBase = "https://gateway.test/v1";
const fresh = [
  { model: "first", apiBase },
  { model: "second", apiBase },
];

test("Continue initializes a missing or scalar config with the supplied models", () => {
  for (const input of [null, "invalid"]) {
    assert.deepEqual(mergeContinueConfig(input, fresh, apiBase), {
      name: "OmniRoute Config",
      version: "1.0",
      schema: "v1",
      models: fresh,
    });
  }
});

test("Continue replaces a malformed model list without resetting user metadata", () => {
  const metadata = {
    name: "Workspace",
    version: "2.4",
    schema: "custom",
    rules: ["Use concise replies"],
  };
  const existing = Object.freeze({ ...metadata, models: "invalid" });
  assert.deepEqual(mergeContinueConfig(existing, fresh, apiBase), { ...metadata, models: fresh });
});

test("repeated Continue updates only replace models at the exact endpoint and preserve order", () => {
  const sibling = { model: "elsewhere", apiBase: apiBase + "/other" };
  const local = { model: "local", provider: "ollama" };
  const prior = Object.freeze([
    { model: "old", apiBase },
    sibling,
    { model: "older", apiBase },
    local,
  ]);
  const existing = Object.freeze({ models: prior });
  const merged = mergeContinueConfig(existing, fresh, apiBase);
  assert.deepEqual(merged.models, [sibling, local, ...fresh]);
  assert.deepEqual(mergeContinueConfig(merged, fresh, apiBase), merged);
  assert.deepEqual(mergeContinueConfig(merged, [], apiBase).models, [sibling, local]);
});
