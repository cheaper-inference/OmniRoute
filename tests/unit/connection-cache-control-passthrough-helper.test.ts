import test from "node:test";
import assert from "node:assert/strict";
import {
  OPENAI_FORMAT_CACHE_CONTROL,
  hasOpenAIFormatCacheControl,
  withConnectionCacheControlPassthrough,
} from "../../src/app/(dashboard)/dashboard/providers/[id]/components/modals/connectionCacheControlPassthrough.ts";

const PROVIDER = "openai-compatible-chat-kea-10332";

test("reads the saved openai-format override", () => {
  assert.equal(
    hasOpenAIFormatCacheControl({ cache: { cacheControlPassthrough: "openai-format" } }),
    true
  );
  assert.equal(hasOpenAIFormatCacheControl({ cache: { cacheControlPassthrough: "other" } }), false);
  assert.equal(hasOpenAIFormatCacheControl({ cache: [] }), false);
  assert.equal(hasOpenAIFormatCacheControl(undefined), false);
});

test("enabling sets the value and keeps the other cache keys", () => {
  const out = withConnectionCacheControlPassthrough(PROVIDER, { baseUrl: "x" }, true, { ttl: 5 });
  assert.deepEqual(out, {
    baseUrl: "x",
    cache: { ttl: 5, cacheControlPassthrough: OPENAI_FORMAT_CACHE_CONTROL },
  });
});

test("disabling removes only the override and sends the cache block to replace the saved one", () => {
  const saved = { ttl: 5, cacheControlPassthrough: "openai-format" };
  const out = withConnectionCacheControlPassthrough(PROVIDER, {}, false, saved);
  assert.deepEqual(out, { cache: { ttl: 5 } });
});

test("disabling with nothing saved leaves the payload untouched", () => {
  const psd = { baseUrl: "x" };
  assert.equal(withConnectionCacheControlPassthrough(PROVIDER, psd, false, undefined), psd);
});

test("providers that are not openai-compatible are left untouched", () => {
  const psd = { baseUrl: "x" };
  assert.equal(withConnectionCacheControlPassthrough("openai", psd, true, undefined), psd);
});
