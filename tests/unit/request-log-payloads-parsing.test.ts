import assert from "node:assert/strict";
import test from "node:test";

import { parseStoredPayload } from "../../src/lib/usage/parseStoredPayload.ts";

test("empty and non-string stored values have no payload", () => {
  for (const value of [undefined, null, false, 0, {}, "", " \t\r\n"]) {
    assert.equal(parseStoredPayload(value), null);
  }
});

test("malformed stored JSON keeps the exact original text including whitespace", () => {
  const text = '  {"items":[1,2,\r\n';
  assert.deepEqual(parseStoredPayload(text), { _rawText: text });
});

test("valid falsy JSON scalars retain their types when read from storage", () => {
  assert.equal(parseStoredPayload(" false "), false);
  assert.equal(parseStoredPayload("0"), 0);
  assert.equal(parseStoredPayload('""'), "");
});
