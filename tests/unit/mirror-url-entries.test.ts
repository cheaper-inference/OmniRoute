import assert from "node:assert/strict";
import test from "node:test";

import {
  coerceMirrorUrls,
  parseMirrorUrls,
  restoreRedactedMirrors,
} from "../../src/lib/proxySubscription/mirrorUrls";

const primary = "https://primary.example";
const mirror = "https://mirror.example";

test("stored lists keep string entries verbatim until coercion", () => {
  const values = [null, 42, [mirror], {}, false, "", " " + mirror + " ", primary, mirror];
  const parsed = parseMirrorUrls(JSON.stringify(values));
  assert.deepEqual(parsed, ["", " " + mirror + " ", primary, mirror]);
  assert.deepEqual(coerceMirrorUrls(values, primary), [mirror]);
  assert.deepEqual(coerceMirrorUrls(parsed, primary), [mirror]);
});
test("invalid storage and absent input remain distinct from an empty submitted list", () => {
  for (const raw of [null, undefined, "{", "null", "{}", 42]) {
    assert.deepEqual(parseMirrorUrls(raw), []);
    assert.equal(coerceMirrorUrls(raw, primary), null);
  }
  assert.deepEqual(coerceMirrorUrls([false, null, {}], primary), []);
});
test("restoration preserves unmatched strings and non-string entries for later coercion", () => {
  const other = { url: mirror };
  const values = [other, null, " " + mirror + " "];
  assert.deepEqual(restoreRedactedMirrors(values, []), values);
  assert.equal(restoreRedactedMirrors(other, []), other);
});
