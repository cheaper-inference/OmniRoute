import assert from "node:assert/strict";
import { inspect } from "node:util";
import test from "node:test";
import { RequestTokenVault, getLiveTokenVaultCount } from "../../open-sse/utils/piiTokenVault.ts";

const original = ["fixture", "example.invalid"].join("@");
const pair = { token: "<<PII_EMAIL_ABCDEFGH_1>>", value: original };

test("temporary WS vault imports empty and inherited pairs without exposing serialization", () => {
  const before = getLiveTokenVaultCount();
  const vault = new RequestTokenVault({ nonce: "IJKLMNOP" });
  try {
    vault.importTransfer({ version: 1, entries: [] });
    assert.deepEqual(vault.exportTransfer(), { version: 1, entries: [] });
    vault.importTransfer({ version: 1, entries: [pair] });
    assert.equal(vault.tokenize("email", original), pair.token);
    assert.equal(vault.resolve(pair.token), original);
    assert.equal(vault.tokenize("email", "another value"), "<<PII_EMAIL_IJKLMNOP_1>>");
    assert.deepEqual(vault.exportTransfer().entries[0], pair);
    assert.equal(JSON.stringify(vault), '{"size":2}');
    assert.equal(inspect(vault).includes(original), false);
    const exported = vault.exportTransfer();
    exported.entries[0].value = "changed";
    assert.equal(vault.resolve(pair.token), original);
  } finally {
    vault.dispose();
  }
  assert.equal(getLiveTokenVaultCount(), before);
});

for (const [name, transfer] of Object.entries({
  version: { version: 2, entries: [pair] },
  token: { version: 1, entries: [{ ...pair, token: "partial" }] },
  value: { version: 1, entries: [{ ...pair, value: "" }] },
  oversized: { version: 1, entries: [{ ...pair, value: "a".repeat(257) }] },
  duplicateToken: { version: 1, entries: [pair, pair] },
  duplicateValue: { version: 1, entries: [pair, { ...pair, token: "<<PII_EMAIL_ABCDEFGH_2>>" }] },
  entryCount: {
    version: 1,
    entries: Array.from({ length: 1001 }, (_, i) => ({
      token: `<<PII_EMAIL_ABCDEFGH_${i + 1}>>`,
      value: `value-${i}`,
    })),
  },
  totalUnits: {
    version: 1,
    entries: Array.from({ length: 257 }, (_, i) => ({
      token: `<<PII_EMAIL_ABCDEFGH_${i + 1}>>`,
      value: String(i).padStart(256, "x"),
    })),
  },
})) {
  test(`temporary WS vault rejects ${name} atomically`, () => {
    const vault = new RequestTokenVault({ nonce: "IJKLMNOP" });
    try {
      assert.throws(() => vault.importTransfer(transfer), /PII request context invalid/);
      assert.equal(vault.size, 0);
    } finally {
      vault.dispose();
    }
  });
}

test("imported values still reuse when only new allocation is exhausted", () => {
  const vault = new RequestTokenVault({
    nonce: "IJKLMNOP",
    limits: { maxEntries: 1, maxTotalBytes: original.length },
  });
  try {
    vault.importTransfer({ version: 1, entries: [pair] });
    assert.equal(vault.tokenize("email", original), pair.token);
    assert.equal(vault.tokenize("email", "new value"), null);
  } finally {
    vault.dispose();
  }
});
