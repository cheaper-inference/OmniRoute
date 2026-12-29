import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// The active context's token belongs to the server that issued it. A `--remote` on another
// origin must not take it: setup-omp sends it to that URL and writes it next to that URL in the
// OMP config. Same rule as the other setup-* commands (contextCredentialFor).
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "setup-omp-context-"));
const saved = {
  DATA_DIR: process.env.DATA_DIR,
  OMNIROUTE_CONTEXT: process.env.OMNIROUTE_CONTEXT,
  OMNIROUTE_API_KEY: process.env.OMNIROUTE_API_KEY,
  OMNIROUTE_CONTEXT_KEYCHAIN_DISABLED: process.env.OMNIROUTE_CONTEXT_KEYCHAIN_DISABLED,
};
process.env.DATA_DIR = dataDir;
process.env.OMNIROUTE_CONTEXT_KEYCHAIN_DISABLED = "1";
delete process.env.OMNIROUTE_CONTEXT;
delete process.env.OMNIROUTE_API_KEY;
fs.writeFileSync(
  path.join(dataDir, "config.json"),
  JSON.stringify({
    version: 1,
    currentContext: "work",
    contexts: { work: { baseUrl: "https://ctx.example", accessToken: "ctx-token" } },
  })
);

const { resolveOmpTarget } = await import("../../../bin/cli/commands/setup-omp.mjs");

test.after(() => {
  for (const [name, value] of Object.entries(saved)) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
  fs.rmSync(dataDir, { recursive: true, force: true });
});

test("--remote on another origin never takes the active context's token", () => {
  const target = resolveOmpTarget({ remote: "https://other.example:20128/" });
  assert.equal(target.baseUrl, "https://other.example:20128");
  assert.equal(target.apiKey, "", "the context token must not go to another origin");
});

test("the context's own server still receives its token", () => {
  assert.deepEqual(resolveOmpTarget({}), { baseUrl: "https://ctx.example", apiKey: "ctx-token" });
  assert.equal(resolveOmpTarget({ remote: "https://ctx.example/" }).apiKey, "ctx-token");
});

test("an explicit --api-key or OMNIROUTE_API_KEY still applies to any origin", () => {
  assert.equal(
    resolveOmpTarget({ remote: "https://other.example", apiKey: "sk-explicit" }).apiKey,
    "sk-explicit"
  );
  process.env.OMNIROUTE_API_KEY = "sk-env";
  try {
    assert.equal(resolveOmpTarget({ remote: "https://other.example" }).apiKey, "sk-env");
  } finally {
    delete process.env.OMNIROUTE_API_KEY;
  }
});
