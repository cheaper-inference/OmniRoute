import assert from "node:assert/strict";
import test from "node:test";

import {
  assignCcCompatibleRequestDefaults,
  mergeCcCompatibleRequestDefaults,
} from "../../../src/app/(dashboard)/dashboard/providers/[id]/components/modals/ccCompatibleRequestDefaults.ts";

const disabled = {
  ccCompatibleContext1m: false,
  ccCompatibleRedactThinking: false,
  ccCompatibleSummarizeThinking: false,
};

test("new connections omit empty defaults and include only enabled request options", () => {
  const target = { region: "local" };
  assignCcCompatibleRequestDefaults(target, disabled);
  assert.deepEqual(target, { region: "local" });
  assignCcCompatibleRequestDefaults(target, {
    ...disabled,
    ccCompatibleContext1m: true,
    ccCompatibleSummarizeThinking: true,
  });
  assert.deepEqual(target, {
    region: "local",
    requestDefaults: { context1m: true, summarizeThinking: true },
  });
});

test("edits remove disabled options without mutating unrelated saved defaults", () => {
  const saved = Object.freeze({
    context1m: true,
    summarizeThinking: true,
    temperature: 0,
    metadata: { label: "example" },
  });
  const form = { ...disabled, ccCompatibleRedactThinking: true };
  const edited = mergeCcCompatibleRequestDefaults(saved, form);
  assert.deepEqual(edited, {
    redactThinking: true,
    temperature: 0,
    metadata: { label: "example" },
  });
  assert.deepEqual(mergeCcCompatibleRequestDefaults(edited, form), edited);
  assert.deepEqual(mergeCcCompatibleRequestDefaults(edited, disabled), {
    temperature: 0,
    metadata: { label: "example" },
  });
});

test("clearing the final option removes the defaults and invalid records cannot add stray keys", () => {
  assert.equal(mergeCcCompatibleRequestDefaults({ context1m: true }, disabled), undefined);
  for (const saved of [null, undefined, "invalid", ["invalid"]]) {
    assert.equal(mergeCcCompatibleRequestDefaults(saved, disabled), undefined);
    assert.deepEqual(
      mergeCcCompatibleRequestDefaults(saved, {
        ...disabled,
        ccCompatibleContext1m: true,
      }),
      { context1m: true }
    );
  }
});
