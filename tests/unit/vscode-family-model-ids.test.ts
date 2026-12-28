import assert from "node:assert/strict";
import test from "node:test";

import {
  getFamilyFirstPublishedModelId,
  getFamilyFirstModelCandidates,
  resolveFamilyFirstPublishedModelId,
} from "../../src/lib/vscode/familyFirstModelIds.ts";

test("family-first aliases round trip and preserve candidate preference with and without a tier", () => {
  for (const [family, suffix] of [
    ["claude-sonnet", ""],
    ["gpt-5.6-sol", "__tier_flex"],
    ["claude-opus", "__tier_priority"],
  ] as const) {
    const actual = "test-provider/" + family + suffix;
    const published = family + "__provider_test-provider" + suffix;
    assert.equal(getFamilyFirstPublishedModelId(actual, " " + family + " "), published);
    assert.equal(resolveFamilyFirstPublishedModelId(published), actual);
    assert.deepEqual(getFamilyFirstModelCandidates(actual, family), [
      actual,
      published,
      family + suffix,
    ]);
  }
});

test("incomplete or mismatched provider paths never acquire a published alias", () => {
  for (const actual of ["gpt-5", "/gpt-5", "test/", "test/group/gpt-5", "test/gpt-5-mini"]) {
    assert.equal(getFamilyFirstPublishedModelId(actual, "gpt-5"), actual);
  }
  assert.deepEqual(getFamilyFirstModelCandidates("gpt-5", "gpt-5"), ["gpt-5"]);
  assert.deepEqual(getFamilyFirstModelCandidates("test/gpt-5-mini__tier_flex", "gpt-5"), [
    "test/gpt-5-mini__tier_flex",
    "gpt-5__tier_flex",
  ]);
});

test("missing and unsupported families leave only the original candidate", () => {
  for (const family of [null, undefined, "  ", "other"]) {
    assert.deepEqual(getFamilyFirstModelCandidates("test/other", family), ["test/other"]);
  }
});

test("resolution trims input and normalizes known tiers without rewriting malformed aliases", () => {
  for (const input of [null, undefined, "  "])
    assert.equal(resolveFamilyFirstPublishedModelId(input), "");
  assert.equal(
    resolveFamilyFirstPublishedModelId(" gpt-5__provider_test__tier_FLEX "),
    "test/gpt-5__tier_flex"
  );
  for (const id of [
    "other__provider_test",
    "gpt-5__provider_",
    "gpt-5__provider_test__tier_unknown",
  ]) {
    assert.equal(resolveFamilyFirstPublishedModelId(" " + id + " "), id);
  }
});
