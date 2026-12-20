import { test } from "node:test";
import assert from "node:assert/strict";

const LOCAL_KEY = "OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS";
const ENV_KEYS = [
  LOCAL_KEY,
  "OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS",
  "OUTBOUND_SSRF_GUARD_ENABLED",
];

async function withFlagState<T>(
  envOverrides: Record<string, string | undefined>,
  dbOverrides: Record<string, string | undefined>,
  fn: () => Promise<T> | T
): Promise<T> {
  const { setFeatureFlagOverride, removeFeatureFlagOverride } =
    await import("../../src/lib/db/featureFlags.ts");
  const savedEnv: Record<string, string | undefined> = {};
  for (const k of ENV_KEYS) {
    savedEnv[k] = process.env[k];
    delete process.env[k];
    removeFeatureFlagOverride(k);
  }
  for (const [k, v] of Object.entries(envOverrides)) {
    if (v !== undefined) process.env[k] = v;
  }
  for (const [k, v] of Object.entries(dbOverrides)) {
    if (v !== undefined) setFeatureFlagOverride(k, v);
  }
  try {
    return await fn();
  } finally {
    for (const k of ENV_KEYS) {
      removeFeatureFlagOverride(k);
      if (savedEnv[k] === undefined) delete process.env[k];
      else process.env[k] = savedEnv[k];
    }
  }
}

test("#9123: setting ONLY OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS=true should relax the guard used for search-provider outbound calls (currently does not)", async () => {
  const { areLocalProviderUrlsAllowed, getProviderOutboundGuard } =
    await import("../../src/shared/network/outboundUrlGuardPolicy.ts");

  await withFlagState({ [LOCAL_KEY]: "true" }, {}, () => {
    assert.equal(areLocalProviderUrlsAllowed(), true);
    assert.notEqual(
      getProviderOutboundGuard(),
      "public-only",
      "BUG #9123: OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS should relax getProviderOutboundGuard() " +
        "(used for search-provider outbound calls) the same way it already relaxes " +
        "getProviderValidationGuard() for regular chat providers — it currently has no effect."
    );
  });
});

test("#9123 control: OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS=true DOES relax the same guard", async () => {
  const { getProviderOutboundGuard } =
    await import("../../src/shared/network/outboundUrlGuardPolicy.ts");
  await withFlagState({ OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS: "true" }, {}, () => {
    assert.equal(getProviderOutboundGuard(), "none");
  });
});

test("non-Firecrawl providers keep local-first default and DB > env precedence for OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS", async () => {
  const { areLocalProviderUrlsAllowed, getProviderOutboundGuard, getProviderValidationGuard } =
    await import("../../src/shared/network/outboundUrlGuardPolicy.ts");
  const { validateProviderNodeBaseUrl } =
    await import("../../src/app/api/provider-nodes/urlGuard.ts");

  // Default (no DB override, no env): non-Firecrawl providers stay local-first (block-metadata).
  await withFlagState({}, {}, () => {
    assert.equal(areLocalProviderUrlsAllowed(), true);
    assert.equal(getProviderOutboundGuard(), "block-metadata");
    assert.equal(getProviderValidationGuard(), "block-metadata");
    assert.equal(validateProviderNodeBaseUrl("http://192.168.1.50:1234/v1"), null);
    assert.equal(getProviderOutboundGuard({ allowLocalByDefault: false }), "public-only");
  });

  // DB "false" overrides env "true" for non-Firecrawl and opt-in callers alike.
  await withFlagState({ [LOCAL_KEY]: "true" }, { [LOCAL_KEY]: "false" }, () => {
    assert.equal(areLocalProviderUrlsAllowed(), false);
    assert.equal(getProviderOutboundGuard(), "public-only");
    assert.equal(getProviderValidationGuard(), "public-only");
    assert.equal(validateProviderNodeBaseUrl("http://192.168.1.50:1234/v1")?.status, 400);
    assert.equal(getProviderOutboundGuard({ allowLocalByDefault: false }), "public-only");
  });

  // DB "true" overrides env "false" for non-Firecrawl and opt-in callers alike.
  await withFlagState({ [LOCAL_KEY]: "false" }, { [LOCAL_KEY]: "true" }, () => {
    assert.equal(areLocalProviderUrlsAllowed(), true);
    assert.equal(getProviderOutboundGuard(), "block-metadata");
    assert.equal(getProviderValidationGuard(), "block-metadata");
    assert.equal(validateProviderNodeBaseUrl("http://192.168.1.50:1234/v1"), null);
    assert.equal(getProviderOutboundGuard({ allowLocalByDefault: false }), "block-metadata");
  });

  // Empty DB override falls through to env.
  await withFlagState({ [LOCAL_KEY]: "true" }, { [LOCAL_KEY]: "" }, () => {
    assert.equal(areLocalProviderUrlsAllowed(), true);
    assert.equal(getProviderOutboundGuard({ allowLocalByDefault: false }), "block-metadata");
  });
});

// The DB overrides above open the SQLite singleton; release it so the runner can exit.
test.after(async () => {
  const { resetDbInstance } = await import("../../src/lib/db/core.ts");
  resetDbInstance();
});
