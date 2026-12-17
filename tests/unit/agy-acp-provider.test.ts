/**
 * The `agy-acp` connection type is the product shape of the ACP transport: a
 * provider sibling of `antigravity`, not a marker on it. This pins the registry
 * contract so a later refactor cannot silently fold it back into the HTTP entry.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { REGISTRY } from "../../open-sse/config/providers/index.ts";
import { agyModelId } from "../../open-sse/executors/agyCliExecutor.ts";
import { resolveAgyTransport } from "../../open-sse/services/agyTransport.ts";
import { OAUTH_PROVIDERS } from "../../src/shared/constants/providers/oauth.ts";
import { isSupportedUsageConnection } from "../../src/lib/usage/providerLimits.ts";

test("agy-acp is a distinct provider that shares the antigravity executor", () => {
  const entry = REGISTRY["agy-acp"];
  assert.ok(entry, "the provider is registered");
  assert.equal(entry.executor, "antigravity");
  assert.equal(entry.format, "antigravity");
  assert.equal(entry.authType, "none");
  assert.equal(entry.passthroughModels, true);
});

test("the existing antigravity entry is untouched", () => {
  const entry = REGISTRY.antigravity;
  assert.ok(entry);
  assert.equal(entry.authType, "oauth");
  assert.notEqual(entry.id, "agy-acp");
});

test("the provider type alone resolves to ACP", () => {
  assert.equal(resolveAgyTransport({}, {}, "agy-acp"), "acp");
  assert.equal(resolveAgyTransport({}, {}, "antigravity"), "http");
});

test("an agy-acp model prefix is stripped before the CLI sees it", () => {
  assert.equal(agyModelId("agy-acp/gemini-4-hydrogen-high"), "gemini-4-hydrogen-high");
  assert.equal(agyModelId("agy/gemini-4-hydrogen-high"), "gemini-4-hydrogen-high");
  assert.equal(agyModelId("gemini-4-hydrogen-high"), "gemini-4-hydrogen-high");
});

test("an agy-acp row with a usable home reports usage whichever way it signed in", () => {
  const home = "0123456789abcdef";
  for (const authType of ["none", "oauth"]) {
    assert.equal(
      isSupportedUsageConnection({
        id: `acp-${authType}`,
        provider: "agy-acp",
        authType,
        providerSpecificData: { transport: "acp", agyHome: home },
      }),
      true,
      authType
    );
  }
  assert.equal(
    isSupportedUsageConnection({
      id: "acp-no-home",
      provider: "agy-acp",
      authType: "oauth",
      providerSpecificData: { transport: "acp" },
    }),
    false
  );
});

test("the provider catalog carries a display entry", () => {
  assert.ok(OAUTH_PROVIDERS["agy-acp"]);
});
