/**
 * The ChatGPT backend gates a model on the `Version` header OmniRoute announces:
 * below the model's `minimal_client_version` (openai/codex
 * codex-rs/models-manager/models.json) the request fails with a misleading
 * `400 model_not_in_accessible_catalog`, the same body it returns when the
 * account lacks the model (#22287).
 *
 * gpt-6.2-sol and gpt-6.2-astra declare 0.166.0 while the pinned default is
 * 0.165.0, so a caller that sends no Codex version fell into that gate. The
 * cases below pin the floor itself, not the shipped pin, so they stay valid when
 * the pin catches up.
 */
import test from "node:test";
import assert from "node:assert/strict";
import semver from "semver";

import { CodexExecutor } from "../../open-sse/executors/codex.ts";
import { setCliVersionOverrides } from "../../open-sse/config/cliVersions.ts";
import { DEFAULT_CODEX_CLIENT_VERSION } from "../../src/shared/constants/codexClient.ts";

const GPT_62_FLOOR = "0.166.0";
// The pin the issue was reported against. Setting it explicitly keeps the floor
// case exercising the raise instead of silently passing once the pin is bumped.
const STALE_PIN = "0.165.0";

function buildHeaders(
  model?: string,
  clientHeaders?: Record<string, string>
): Record<string, string> {
  return new CodexExecutor().buildHeaders(
    { accessToken: "test-access-token" } as never,
    true,
    clientHeaders,
    model
  );
}

async function withEnv<T>(entries: Record<string, string | undefined>, fn: () => T): Promise<T> {
  const previous = new Map<string, string | undefined>();
  for (const [key, value] of Object.entries(entries)) {
    previous.set(key, process.env[key]);
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  try {
    return fn();
  } finally {
    for (const [key, value] of previous.entries()) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
}

test("buildHeaders raises a stale configured version to gpt-6.2-sol's floor", async () => {
  await withEnv({ CODEX_CLIENT_VERSION: STALE_PIN }, () => {
    const headers = buildHeaders("gpt-6.2-sol");

    assert.equal(headers.Version, GPT_62_FLOOR);
    assert.ok(headers["User-Agent"].startsWith(`codex-cli/${GPT_62_FLOOR} `));
  });
});

test("buildHeaders announces at least the floor when no version is configured at all", () => {
  const { Version } = buildHeaders("gpt-6.2-sol");

  assert.equal(semver.gte(Version, GPT_62_FLOOR), true);
});

test("buildHeaders announces the floor for gpt-6.2-astra too", async () => {
  await withEnv({ CODEX_CLIENT_VERSION: STALE_PIN }, () => {
    assert.equal(buildHeaders("gpt-6.2-astra").Version, GPT_62_FLOOR);
  });
});

test("buildHeaders resolves the floor through an effort-suffixed GPT-6.2 selector", async () => {
  await withEnv({ CODEX_CLIENT_VERSION: STALE_PIN }, () => {
    assert.equal(buildHeaders("gpt-6.2-sol-high").Version, GPT_62_FLOOR);
    assert.equal(buildHeaders("gpt-6.2-sol(max)").Version, GPT_62_FLOOR);
  });
});

test("buildHeaders forwards the caller's own version verbatim, even below the floor", () => {
  const headers = buildHeaders("gpt-6.2-sol", {
    "user-agent": "codex_cli_rs/0.160.2 (Mac OS 26.6.2; arm64)",
  });

  assert.equal(headers.Version, "0.160.2");
  assert.equal(headers["User-Agent"], "codex-cli/0.160.2 (Windows 10.0.26200; x64)");
});

test("buildHeaders never lowers a newer configured version", async () => {
  await withEnv({ CODEX_CLIENT_VERSION: "0.174.0" }, () => {
    assert.equal(buildHeaders("gpt-6.2-sol").Version, "0.174.0");
  });
});

test("buildHeaders leaves a configured version that is not a dotted triple untouched", async () => {
  // CODEX_CLIENT_VERSION accepts any safe header token; only dotted triples are comparable.
  await withEnv({ CODEX_CLIENT_VERSION: "0.165.0-beta" }, () => {
    assert.equal(buildHeaders("gpt-6.2-sol").Version, "0.165.0-beta");
  });
});

test("buildHeaders keeps the configured version for models whose floor it already satisfies", () => {
  for (const model of ["gpt-6.1-sol", "gpt-6-sol", "gpt-6-astra", "gpt-5.6-luna"]) {
    assert.equal(buildHeaders(model).Version, DEFAULT_CODEX_CLIENT_VERSION, model);
  }
  // Other call sites build headers without a model; the configured version stays the answer.
  assert.equal(buildHeaders().Version, DEFAULT_CODEX_CLIENT_VERSION);
});

test("buildHeaders floors the dashboard override for a GPT-6.2 model", () => {
  setCliVersionOverrides({ codex: "0.165.0" });
  try {
    assert.equal(buildHeaders("gpt-6.2-sol").Version, GPT_62_FLOOR);
    // The override still outranks the caller, as before.
    assert.equal(buildHeaders("gpt-6.2-sol", { version: "0.160.2" }).Version, GPT_62_FLOOR);
  } finally {
    setCliVersionOverrides({});
  }
});
