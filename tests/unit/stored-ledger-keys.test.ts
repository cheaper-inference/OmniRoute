import assert from "node:assert/strict";
import test from "node:test";
import { storedLedgerKeys } from "../../src/lib/quota/percentLedger.ts";

test("stored token counts are copied without unrelated fields", () => {
  const valid = { startTokens: 17, note: "ignored" };
  const result = storedLedgerKeys({ valid, zero: { startTokens: 0 } });
  assert.deepEqual(result, { valid: { startTokens: 17 }, zero: { startTokens: 0 } });
  assert.notEqual(result.valid, valid);
});

test("stored token counts skip malformed entries without dropping valid ones", () => {
  assert.deepEqual(
    storedLedgerKeys({
      missing: null,
      empty: {},
      text: { startTokens: "8" },
      negative: { startTokens: -1 },
      infinite: { startTokens: Infinity },
      nan: { startTokens: NaN },
      array: Object.assign([], { startTokens: 1 }),
      valid: { startTokens: 9 },
    }),
    { valid: { startTokens: 9 } }
  );
});

test("only records supply stored ledger keys", () => {
  for (const raw of [null, undefined, 42, "x", [{ startTokens: 1 }]])
    assert.deepEqual(storedLedgerKeys(raw), {});
});
