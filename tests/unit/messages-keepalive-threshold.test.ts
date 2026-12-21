import test from "node:test";
import assert from "node:assert/strict";

const {
  resolveMessagesKeepaliveThreshold,
  resolveKeepaliveThreshold,
  isClaudeCodeClient,
  SLOW_KEEPALIVE_PROVIDERS,
  CLAUDE_CODE_KEEPALIVE_THRESHOLD_ENV,
} = await import("../../open-sse/utils/keepaliveThreshold.ts");

const CC = new Headers({ "x-app": "cli" });
const CC_UA = new Headers({ "user-agent": "claude-cli/2.1.300 (external, cli)" });
const OTHER = new Headers({ "user-agent": "omp/1.0" });
const SLOW_PREFIX = [...SLOW_KEEPALIVE_PROVIDERS][0];

function withEnv(value: string | undefined, fn: () => void) {
  const saved = process.env[CLAUDE_CODE_KEEPALIVE_THRESHOLD_ENV];
  if (value === undefined) delete process.env[CLAUDE_CODE_KEEPALIVE_THRESHOLD_ENV];
  else process.env[CLAUDE_CODE_KEEPALIVE_THRESHOLD_ENV] = value;
  try {
    fn();
  } finally {
    if (saved === undefined) delete process.env[CLAUDE_CODE_KEEPALIVE_THRESHOLD_ENV];
    else process.env[CLAUDE_CODE_KEEPALIVE_THRESHOLD_ENV] = saved;
  }
}

test("Claude Code is recognized by x-app: cli or its user agent", () => {
  assert.equal(isClaudeCodeClient(CC), true);
  assert.equal(isClaudeCodeClient(CC_UA), true);
  assert.equal(isClaudeCodeClient(new Headers({ "user-agent": "claude-code/1.0" })), true);
  assert.equal(isClaudeCodeClient(OTHER), false);
  assert.equal(isClaudeCodeClient(null), false);
});

test("Claude Code is held 15 s by default; other clients keep the per-model threshold", () => {
  withEnv(undefined, () => {
    assert.equal(resolveMessagesKeepaliveThreshold("claude/x", CC), 15_000);
    assert.equal(resolveMessagesKeepaliveThreshold("claude/x", CC_UA), 15_000);
    assert.equal(resolveMessagesKeepaliveThreshold("claude/x", OTHER), 1_000);
    assert.equal(resolveMessagesKeepaliveThreshold("claude/x", null), 1_000);
  });
});

test("0 restores the per-model threshold: 1 s, or 15 s for a slow-provider prefix", () => {
  assert.ok(SLOW_PREFIX, "at least one slow-provider prefix is registered");
  assert.equal(resolveKeepaliveThreshold(`${SLOW_PREFIX}/m`), 15_000);
  withEnv("0", () => {
    assert.equal(resolveMessagesKeepaliveThreshold("claude/x", CC), 1_000);
    assert.equal(resolveMessagesKeepaliveThreshold(`${SLOW_PREFIX}/m`, CC), 15_000);
  });
  withEnv("not-a-number", () => {
    assert.equal(resolveMessagesKeepaliveThreshold("claude/x", CC), 1_000);
  });
});

test("a positive value never goes below the per-model threshold and is capped at 60 s", () => {
  withEnv("500", () => {
    assert.equal(resolveMessagesKeepaliveThreshold("claude/x", CC), 1_000);
    assert.equal(resolveMessagesKeepaliveThreshold(`${SLOW_PREFIX}/m`, CC), 15_000);
  });
  withEnv("30000", () => {
    assert.equal(resolveMessagesKeepaliveThreshold("claude/x", CC), 30_000);
  });
  withEnv("600000", () => {
    assert.equal(resolveMessagesKeepaliveThreshold("claude/x", CC), 60_000);
  });
});
