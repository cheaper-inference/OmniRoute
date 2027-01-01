import assert from "node:assert/strict";
import { test } from "node:test";

import {
  FALLBACK_COLOR_PALETTE,
  getFallbackProviderColor,
} from "../../src/shared/utils/providerFallbackColor";

test("getFallbackProviderColor uses the first palette entry for an empty id", () => {
  assert.equal(getFallbackProviderColor(""), FALLBACK_COLOR_PALETTE[0]);
});

test("getFallbackProviderColor keeps non-ASCII provider ids within the palette", () => {
  for (const id of ["openai-compatible-東京", "café", "🪐"]) {
    assert.ok(FALLBACK_COLOR_PALETTE.includes(getFallbackProviderColor(id)), id);
  }
});
