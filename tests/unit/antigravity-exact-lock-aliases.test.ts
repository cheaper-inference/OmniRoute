import test from "node:test";
import assert from "node:assert/strict";

import { buildExactModelLockKey } from "../../open-sse/services/accountFallback/exactModelLock.ts";
import {
  clearAllModelLockouts,
  clearModelLock,
  getAllModelLockouts,
  isModelLocked,
  lockExactModel,
  recordModelLockoutFailure,
} from "../../open-sse/services/accountFallback.ts";
import { clearModelUnavailability } from "../../src/domain/modelAvailability.ts";

test.afterEach(() => clearAllModelLockouts());

test("Antigravity aliases and their upstream model ids use one exact lock key", () => {
  for (const [display, upstream] of [
    ["gemini-4-hydrogen", "gemini-4-hydrogen-high"],
    ["gemini-4-carbon", "gemini-4-carbon-medium"],
    ["gemini-4-neon", "gemini-4-neon-high"],
    ["gemini-3-pro-image-preview", "gemini-3-pro-image"],
  ]) {
    assert.equal(
      buildExactModelLockKey("antigravity", "account-1", display),
      buildExactModelLockKey("antigravity", "account-1", upstream),
      display
    );
    assert.equal(
      buildExactModelLockKey("antigravity", "account-1", `agy/${display}`),
      buildExactModelLockKey("antigravity", "account-1", upstream),
      "qualified alias " + display
    );
  }
});

test("exact Antigravity locks still distinguish different real upstream tiers/accounts", () => {
  assert.notEqual(
    buildExactModelLockKey("antigravity", "account-1", "gemini-4-hydrogen-low"),
    buildExactModelLockKey("antigravity", "account-1", "gemini-4-hydrogen-high")
  );
  assert.notEqual(
    buildExactModelLockKey("antigravity", "account-1", "gemini-4-hydrogen-high"),
    buildExactModelLockKey("antigravity", "account-2", "gemini-4-hydrogen-high")
  );
});

test("an exact lockout follows the model across its Antigravity display and wire ids", () => {
  for (const [display, upstream] of [
    ["gemini-4-hydrogen", "gemini-4-hydrogen-high"],
    ["gemini-4-carbon", "gemini-4-carbon-medium"],
    ["gemini-3-pro-image-preview", "gemini-3-pro-image"],
  ]) {
    lockExactModel("antigravity", "account-1", display, "server_error", 60_000);

    assert.equal(isModelLocked("antigravity", "account-1", upstream), true, display);
    assert.equal(isModelLocked("antigravity", "account-1", `agy/${display}`), true, display);
    assert.equal(isModelLocked("antigravity", "account-2", upstream), false, display);
    assert.deepEqual(
      getAllModelLockouts().map((entry) => entry.model),
      [upstream]
    );

    assert.equal(clearModelLock("antigravity", "account-1", upstream), true, display);
    assert.equal(isModelLocked("antigravity", "account-1", display), false, display);

    lockExactModel("antigravity", "account-1", upstream, "server_error", 60_000);
    assert.equal(isModelLocked("antigravity", "account-1", display), true, upstream);
    assert.equal(clearModelLock("antigravity", "account-1", display), true, upstream);
  }
});

test("unblocking a model by any Antigravity id clears its exact lockout", () => {
  for (const [locked, requested] of [
    ["gemini-4-hydrogen", "gemini-4-hydrogen"],
    ["gemini-4-hydrogen", "gemini-4-hydrogen-high"],
    ["gemini-4-hydrogen-high", "gemini-4-hydrogen"],
    ["gemini-4-hydrogen", "agy/gemini-4-hydrogen"],
    ["gemini-4-neon-low", "gemini-4-neon-low"],
  ]) {
    lockExactModel("antigravity", "account-1", locked, "server_error", 60_000);
    lockExactModel("antigravity", "account-2", locked, "server_error", 60_000);

    assert.equal(clearModelUnavailability("antigravity", requested), true, requested);
    assert.equal(isModelLocked("antigravity", "account-1", locked), false, requested);
    assert.equal(isModelLocked("antigravity", "account-2", locked), false, requested);
  }
});

test("unblocking one Antigravity model leaves a different tier locked", () => {
  lockExactModel("antigravity", "account-1", "gemini-4-hydrogen-low", "server_error", 60_000);

  assert.equal(clearModelUnavailability("antigravity", "gemini-4-hydrogen"), false);
  assert.equal(isModelLocked("antigravity", "account-1", "gemini-4-hydrogen-low"), true);
});

test("repeated failures escalate one cooldown across Antigravity aliases", () => {
  const record = (model: string) =>
    recordModelLockoutFailure("antigravity", "account-1", model, "server_error", 503, 1_000);

  assert.equal(record("gemini-4-hydrogen").failureCount, 1);
  assert.equal(record("gemini-4-hydrogen-high").failureCount, 2);
});

test("non-Antigravity providers do not rewrite model aliases", () => {
  assert.equal(
    buildExactModelLockKey("claude", "account-1", "agy/gemini-4-hydrogen"),
    "claude:account-1:exact:agy/gemini-4-hydrogen"
  );
  assert.notEqual(
    buildExactModelLockKey("claude", "account-1", "gemini-4-hydrogen"),
    buildExactModelLockKey("claude", "account-1", "gemini-4-hydrogen-high")
  );
});
