import assert from "node:assert/strict";
import test from "node:test";

import {
  __resetAntigravityLeaseWidthWarningsForTests,
  ANTIGRAVITY_LEASE_MAX_WIDTH,
  readAntigravityLeaseWidth,
  asAntigravityConfigRecord,
  ownAntigravityConfigValue,
} from "../../src/sse/services/antigravityLeaseWidth.ts";

test("invalid and capped widths share the warning budget across repeated evictions", (t) => {
  __resetAntigravityLeaseWidthWarningsForTests();
  t.after(__resetAntigravityLeaseWidthWarningsForTests);
  const warn = t.mock.method(console, "warn", () => {});
  const read = (value: unknown) => readAntigravityLeaseWidth(value, "same label");

  assert.equal(read("bad"), null);
  for (let i = 1; i <= 63; i++) {
    assert.equal(read(ANTIGRAVITY_LEASE_MAX_WIDTH + i), ANTIGRAVITY_LEASE_MAX_WIDTH);
  }
  assert.equal(warn.mock.callCount(), 64);
  assert.equal(read(2), 2);
  assert.equal(read(ANTIGRAVITY_LEASE_MAX_WIDTH + 1), ANTIGRAVITY_LEASE_MAX_WIDTH);
  assert.equal(warn.mock.callCount(), 64);

  read("another");
  read("bad");
  read(ANTIGRAVITY_LEASE_MAX_WIDTH + 1);
  assert.equal(warn.mock.callCount(), 66);
  read(ANTIGRAVITY_LEASE_MAX_WIDTH + 2);
  assert.equal(warn.mock.callCount(), 67);
});

test("configuration reads keep data values but skip inherited and accessor properties", () => {
  const record = asAntigravityConfigRecord('{"width": 0, "nested": [1]}');
  assert.ok(record);
  assert.equal(ownAntigravityConfigValue(record, "width"), 0);
  assert.deepEqual(ownAntigravityConfigValue(record, "nested"), [1]);
  assert.equal(ownAntigravityConfigValue(record, "toString"), undefined);
  let reads = 0;
  Object.defineProperty(record, "computed", {
    get() {
      reads++;
      return 3;
    },
  });
  assert.equal(ownAntigravityConfigValue(record, "computed"), undefined);
  assert.equal(reads, 0);
  assert.equal(asAntigravityConfigRecord([]), null);
});
