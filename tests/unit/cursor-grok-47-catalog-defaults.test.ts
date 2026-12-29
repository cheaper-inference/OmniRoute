import assert from "node:assert/strict";
import test from "node:test";

import { cursorGrok47Catalog } from "../../src/lib/providerModels/cursorGrok47Catalog.ts";

function variant(context: string, effort: string) {
  return {
    params: [
      { id: "context", value: context },
      { id: "reasoning_effort", value: effort },
      { id: "fast", value: "false" },
    ],
  };
}

test("the selected variant determines context while effort tiers retain their first-seen order", () => {
  const catalog = cursorGrok47Catalog({
    id: "grok-4.7",
    variants: [
      variant("256k", "high"),
      { ...variant("500k", "low"), isDefault: true },
      variant("500k", "high"),
    ],
  });
  assert.equal(catalog?.contextLength, 500_000);
  assert.deepEqual(catalog?.supportedThinkingEfforts, ["high", "low"]);
  assert.equal(catalog?.variants.length, 3);
});

test("an unavailable default falls back to the first valid variant", () => {
  const catalog = cursorGrok47Catalog({
    id: "grok-4.7",
    variants: [
      { ...variant("256k", "high"), isDefault: true, blocked_by_admin_allowlist: true },
      variant("1m", "high"),
      variant("500k", "medium"),
      variant("256k", "low"),
    ],
  });
  assert.equal(catalog?.contextLength, 500_000);
  assert.deepEqual(
    catalog?.variants.map((item) => item.id),
    ["cursor-grok-4.7-medium-500k", "cursor-grok-4.7-low-256k"]
  );
});

test("a recognized catalog without usable variants differs from an invalid catalog", () => {
  assert.equal(cursorGrok47Catalog({ id: "grok-4.6", variants: [] }), null);
  assert.equal(cursorGrok47Catalog({ id: "grok-4.7", variants: null }), null);
  assert.deepEqual(
    cursorGrok47Catalog({ id: "grok-4.7", variants: [null, variant("256k", "unknown")] }),
    {
      variants: [],
      contextLength: 256_000,
      supportedThinkingEfforts: [],
    }
  );
});
