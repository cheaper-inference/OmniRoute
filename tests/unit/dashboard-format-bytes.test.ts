import assert from "node:assert/strict";
import test from "node:test";
import {
  formatFileBytes,
  formatResponseBytes,
} from "../../src/app/(dashboard)/dashboard/formatBytes.ts";

test("dashboard sizes share byte and kilobyte precision", () => {
  for (const format of [formatFileBytes, formatResponseBytes]) {
    assert.equal(format(0), "0 B");
    assert.equal(format(1023), "1023 B");
    assert.equal(format(1024), "1.0 KB");
    assert.equal(format(1536), "1.5 KB");
    assert.equal(format(1024 * 1024 - 1), "1024.0 KB");
  }
});
test("file sizes switch to two decimal places in MB while response sizes stay in KB", () => {
  assert.equal(formatFileBytes(1024 * 1024), "1.00 MB");
  assert.equal(formatFileBytes(1280 * 1024), "1.25 MB");
  assert.equal(formatResponseBytes(1280 * 1024), "1280.0 KB");
});
