// A provider whose base URL still holds a {placeholder} (Snowflake: https://{account}....) has no
// static upstream endpoint: the Bifrost sidecar cannot call it, so it must stay on the TS path.
import assert from "node:assert/strict";
import test from "node:test";

import { generateProviderPluginManifestFromRegistry } from "../../open-sse/config/providerPluginManifest.ts";
import type { RegistryEntry } from "../../open-sse/config/providers/shared.ts";
import { REGISTRY } from "../../open-sse/config/providerRegistry.ts";
import { snowflakeProvider } from "../../open-sse/config/providers/registry/snowflake/index.ts";
import { shouldTryBifrostForRequest } from "../../src/shared/services/bifrost/bifrostRouting.ts";

const plain: RegistryEntry = {
  id: "plain",
  alias: "plain",
  format: "openai",
  executor: "default",
  baseUrl: "https://api.example.com/v1/chat/completions",
  authType: "apikey",
  authHeader: "bearer",
  models: [{ id: "m", name: "M" }],
};

const manifestOf = (entries: Record<string, RegistryEntry>) =>
  generateProviderPluginManifestFromRegistry(entries);

test("a templated baseUrl is not sidecar-eligible and says why", () => {
  const entry = manifestOf({ snowflake: snowflakeProvider }).providers[0];
  assert.equal(entry.sidecar.eligible, false, JSON.stringify(entry.sidecar));
  assert.ok(
    entry.sidecar.reasons.some((reason) => /templated/i.test(reason)),
    JSON.stringify(entry.sidecar.reasons)
  );
  assert.equal(entry.capabilities.includes("sidecar-candidate"), false);
});

test("a templated entry in baseUrls or responsesBaseUrl is not sidecar-eligible", () => {
  const manifest = manifestOf({
    a: {
      ...plain,
      id: "a",
      alias: "a",
      baseUrl: undefined,
      baseUrls: ["https://ok.example.com/v1", "https://{tenant}.example.com/v1"],
    },
    b: {
      ...plain,
      id: "b",
      alias: "b",
      responsesBaseUrl: "https://{region}.example.com/v1/responses",
    },
  });
  for (const entry of manifest.providers) {
    assert.equal(entry.sidecar.eligible, false, `${entry.id}: ${JSON.stringify(entry.sidecar)}`);
  }
});

test("a plain static baseUrl stays sidecar-eligible", () => {
  const entry = manifestOf({ plain }).providers[0];
  assert.equal(entry.sidecar.eligible, true, JSON.stringify(entry.sidecar));
  assert.deepEqual(entry.sidecar.reasons, []);
});

test("the relay route in auto mode keeps a templated provider on the TS path", () => {
  const config = {
    enabled: true,
    baseUrl: "http://127.0.0.1:1",
    timeoutMs: 1,
    streamingEnabled: true,
  };
  // Default lookup: the same registry-backed manifest entry the relay route reads.
  const decision = shouldTryBifrostForRequest("auto", config, {
    model: "snowflake/claude-3-5-sonnet",
  });
  assert.equal(decision.tryBifrost, false);
  assert.equal(decision.fallbackReason, "bifrost-ineligible");
});

test("only providers with a templated URL changed eligibility in the real registry", () => {
  const { providers } = generateProviderPluginManifestFromRegistry(REGISTRY);
  const templated = providers.filter((entry) =>
    entry.sidecar.reasons.includes("templated base URL")
  );
  assert.deepEqual(
    templated.map((entry) => entry.id),
    ["snowflake"]
  );
});
