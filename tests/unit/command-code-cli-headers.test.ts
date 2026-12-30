import test from "node:test";
import assert from "node:assert/strict";

// The default-version checks below must not depend on the developer's
// environment: COMMAND_CODE_VERSION is a supported override, read once at
// module load, so clear it before this file's (per-process) import.
delete process.env.COMMAND_CODE_VERSION;

const { COMMAND_CODE_VERSION, buildCommandCodeCliHeaders, isCommandCodeCliFallbackEnabled } =
  await import("../../open-sse/executors/commandCode.ts");

// The /alpha/generate fallback and the API-key probe mimic the official Command
// Code CLI. The CLI moved to `x-cli-environment: production` and `x-cli-surface: cli`
// at 1.88.0 and keeps that shape in 1.96.2; OmniRoute once announced 1.15.1 / external,
// which the upstream can fingerprint as a stale client.

test("COMMAND_CODE_VERSION defaults to the current CLI 1.96.2", () => {
  assert.equal(COMMAND_CODE_VERSION, "1.96.2");
});

test("CLI fallback headers announce production, the cli surface and no taste learning", () => {
  const key = ["sk", "commandcode", "probe"].join("-");
  const headers = buildCommandCodeCliHeaders(key, "session-1");
  assert.equal(headers["x-command-code-version"], "1.96.2");
  assert.equal(headers["x-cli-environment"], "production");
  assert.equal(headers["x-cli-surface"], "cli");
  assert.equal(headers["x-taste-learning"], "false");
  assert.equal(headers["x-co-flag"], "false");
  assert.equal(headers["x-project-slug"], "pi-cc");
  assert.equal(headers["x-session-id"], "session-1");
  assert.equal(headers.Authorization, `Bearer ${key}`);
  assert.equal(headers["Content-Type"], "application/json");
});

test("the CLI identity User-Agent is opt-in: absent by default, sent when enabled", () => {
  const key = ["sk", "commandcode", "probe"].join("-");
  const plain = buildCommandCodeCliHeaders(key, "session-1");
  assert.equal(plain["User-Agent"], undefined, "default must not present the CLI identity");

  const opted = buildCommandCodeCliHeaders(key, "session-1", { cliFallback: true });
  assert.equal(opted["User-Agent"], "cli");
  // everything else stays the shipped wire format
  assert.equal(opted["x-command-code-version"], COMMAND_CODE_VERSION);
  assert.equal(opted["x-cli-environment"], "production");
  assert.equal(opted["x-cli-surface"], "cli");
  assert.equal(opted.Authorization, `Bearer ${key}`);
});

test("isCommandCodeCliFallbackEnabled: off by default, env opts in, per-connection boolean wins", () => {
  delete process.env.COMMAND_CODE_CLI_FALLBACK;
  assert.equal(isCommandCodeCliFallbackEnabled(undefined), false);
  assert.equal(isCommandCodeCliFallbackEnabled({}), false);

  process.env.COMMAND_CODE_CLI_FALLBACK = "1";
  try {
    assert.equal(isCommandCodeCliFallbackEnabled(undefined), true);
    assert.equal(isCommandCodeCliFallbackEnabled({}), true);
    assert.equal(
      isCommandCodeCliFallbackEnabled({ cliFallback: false }),
      false,
      "an explicit per-connection false must beat the env var"
    );
    assert.equal(isCommandCodeCliFallbackEnabled({ cliFallback: true }), true);
  } finally {
    delete process.env.COMMAND_CODE_CLI_FALLBACK;
  }
});
