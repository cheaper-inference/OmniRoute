import assert from "node:assert/strict";
import test from "node:test";

import { normalizeHeaders } from "../../open-sse/utils/headers.ts";

test("normalization retains partial reads and falls back on a malformed entry", () => {
  class PartialHeaders {
    "X-Fallback" = null;
    forEach(visit: (value: string, key: string) => void) {
      visit("first", "X-First");
      throw new TypeError("reader closed");
    }
    *entries() {
      yield ["X-Second", 2];
      yield null;
      yield ["X-Skipped", 3];
    }
  }
  assert.deepEqual(normalizeHeaders(new PartialHeaders()), {
    "x-first": "first",
    "x-second": "2",
    "x-fallback": "",
  });
});

test("non-iterable entries and invalid keys use plain header fields", () => {
  for (const result of [{}, [[42, "not a header"]]]) {
    const source = Object.defineProperty({ "Retry-After": 7 }, "entries", { value: () => result });
    assert.deepEqual(normalizeHeaders(source), { "retry-after": "7" });
  }
});

test("a successful entries reader keeps its receiver and skips plain fields", () => {
  const source = {
    value: 15,
    *entries() {
      yield ["Retry-After", this.value];
    },
  };
  assert.deepEqual(normalizeHeaders(source), { "retry-after": "15" });
});

test("entry keys with their own lower-case conversion keep their receiver", () => {
  const name = {
    text: "X-Example",
    toLowerCase() {
      return this.text.toLowerCase();
    },
  };
  const headers = { entries: () => [[name, 1]] };
  assert.deepEqual(normalizeHeaders(headers), { "x-example": "1" });
});
