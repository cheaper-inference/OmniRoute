import assert from "node:assert/strict";
import { test } from "node:test";

import { postProcessOpencodeConfig } from "../../../bin/cli/commands/setup-opencode.mjs";

test("OpenCode reports the JSONC error and offset for a missing property value", () => {
  assert.throws(() => postProcessOpencodeConfig('{"provider":}'), {
    message: "Failed to parse generated OpenCode config: ValueExpected at offset 12",
  });
});

test("OpenCode rejects valid non-object roots without inventing syntax errors", () => {
  for (const raw of ["null", "true", '"text"', "[]"]) {
    assert.throws(() => postProcessOpencodeConfig(raw), {
      message: "Failed to parse generated OpenCode config",
    });
  }
});

test("OpenCode leaves another provider's JSONC untouched when filtering without OmniRoute", () => {
  const raw = '{\n  // keep this provider\n  "provider": {"other": {"models": {"a": {}}}},\n}\n';
  assert.deepEqual(postProcessOpencodeConfig(raw, { only: ["missing"] }), {
    json: raw,
    modelCount: 0,
  });
});

test("OpenCode distinguishes an empty filter from one matching no model", () => {
  const config = {
    provider: { omniroute: { name: "local", models: { "local/chat": { name: "Chat" } } } },
  };
  const raw = JSON.stringify(config);
  assert.deepEqual(postProcessOpencodeConfig(raw, { only: [] }), {
    json: raw + "\n",
    modelCount: 1,
  });
  const filtered = postProcessOpencodeConfig(raw, { only: ["missing"] });
  assert.equal(filtered.modelCount, 0);
  assert.deepEqual(JSON.parse(filtered.json), {
    provider: { omniroute: { name: "local", models: {} } },
  });
});
