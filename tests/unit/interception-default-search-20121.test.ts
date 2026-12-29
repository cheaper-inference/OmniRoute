/**
 * #20121 follow-up: the provider page's "Intercept web_search" switch showed off for GitHub
 * Copilot when no interception rule was stored, while the pipeline converts its built-in
 * web_search tool to the omniroute_web_search fallback on every route. The GET now reports
 * that default, and it has to agree with supportsNativeWebSearchFallbackBypass(). The whole
 * registry is compared in web-search-interception-default-matches-pipeline.test.ts.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-interception-default-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
const ORIGINAL_API_KEY_SECRET = process.env.API_KEY_SECRET;
const ORIGINAL_JWT_SECRET = process.env.JWT_SECRET;
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET ?? "interception-default-test-secret";

const { createManagementSessionHeaders } = await import("../helpers/managementSession.ts");
const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const { setInterceptionRules } = await import("../../src/lib/db/interceptionRules.ts");
const route = await import("../../src/app/api/providers/[id]/interception-rules/route.ts");
const { supportsNativeWebSearchFallbackBypass } =
  await import("../../open-sse/services/webSearchFallback.ts");
const { resolveWebSearchInterceptionDefault } =
  await import("../../open-sse/handlers/chatCore/webSearchDefault.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

async function getRules(provider: string): Promise<Record<string, unknown>> {
  const headers = await createManagementSessionHeaders();
  const res = await route.GET(
    new Request(`http://localhost/api/providers/${provider}/interception-rules`, { headers }),
    { params: Promise.resolve({ id: provider }) }
  );
  assert.equal(res.status, 200);
  return (await res.json()) as Record<string, unknown>;
}

test.after(() => {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  if (ORIGINAL_API_KEY_SECRET === undefined) delete process.env.API_KEY_SECRET;
  else process.env.API_KEY_SECRET = ORIGINAL_API_KEY_SECRET;
  if (ORIGINAL_JWT_SECRET === undefined) delete process.env.JWT_SECRET;
  else process.env.JWT_SECRET = ORIGINAL_JWT_SECRET;
});

test("GET reports web_search interception on by default for github and minimax", async () => {
  for (const provider of ["github", "minimax"]) {
    const body = await getRules(provider);
    assert.deepEqual(body.defaults, { interceptSearch: "on" }, provider);
    assert.equal("interceptSearch" in body, false, `${provider}: no stored rule`);
  }
});

test("GET reports the native web_search path of a provider, for all clients or for some", async () => {
  for (const [provider, interceptSearch] of [
    ["anthropic", "client"],
    ["gemini", "off"],
    ["codex", "client"],
  ]) {
    const body = await getRules(provider);
    assert.deepEqual(body.defaults, { interceptSearch }, provider);
  }
});

test("a stored rule is returned as stored, next to the default", async () => {
  setInterceptionRules("github", { interceptSearch: false, interceptFetch: true });
  const body = await getRules("github");
  assert.equal(body.interceptSearch, false);
  assert.equal(body.interceptFetch, true);
  assert.deepEqual(body.defaults, { interceptSearch: "on" });
});

test("the default agrees with the pipeline's native-bypass decision", () => {
  const routes = [
    { sourceFormat: FORMATS.CLAUDE, targetFormat: FORMATS.CLAUDE },
    { sourceFormat: FORMATS.CLAUDE, targetFormat: FORMATS.OPENAI },
    { sourceFormat: FORMATS.OPENAI, targetFormat: FORMATS.OPENAI },
  ];
  for (const provider of ["github", "minimax"]) {
    assert.equal(resolveWebSearchInterceptionDefault(provider), "on", provider);
    for (const formats of routes) {
      assert.equal(
        supportsNativeWebSearchFallbackBypass({
          provider,
          nativeCodexPassthrough: false,
          ...formats,
        }),
        false,
        `${provider} ${formats.sourceFormat}->${formats.targetFormat} keeps the fallback`
      );
    }
  }
  assert.equal(resolveWebSearchInterceptionDefault("anthropic"), "client");
  assert.equal(
    supportsNativeWebSearchFallbackBypass({
      provider: "anthropic",
      nativeCodexPassthrough: false,
      sourceFormat: FORMATS.CLAUDE,
      targetFormat: FORMATS.CLAUDE,
    }),
    true
  );
  assert.equal(
    supportsNativeWebSearchFallbackBypass({
      provider: "anthropic",
      nativeCodexPassthrough: false,
      sourceFormat: FORMATS.OPENAI,
      targetFormat: FORMATS.CLAUDE,
    }),
    false
  );
  assert.equal(resolveWebSearchInterceptionDefault("gemini"), "off");
});
