import assert from "node:assert/strict";
import test from "node:test";

import {
  extractFinalResponseMessage,
  walkStrings,
} from "../../open-sse/executors/promptql/eventTree.ts";

test("walkStrings keeps nested paths and skips metadata and non-string leaves", () => {
  const events = [
    null,
    4,
    { text: "first", id: "01234567-89ab-cdef-0123-456789abcdef" },
    [false, "second"],
  ];
  assert.deepEqual(walkStrings({ events, created: "2026-01-02T03:04:05Z", empty: "" }), [
    { path: "events[2].text", text: "first" },
    { path: "events[3][1]", text: "second" },
  ]);
});

test("the last structured response takes precedence over the XML fallback", () => {
  const legacy = { response_text: "<final_response> legacy </final_response>" };
  assert.equal(extractFinalResponseMessage([legacy]), "legacy");
  assert.equal(
    extractFinalResponseMessage([
      { final_response: { message: "first" } },
      [{ final_response: { message: "last" } }],
      legacy,
    ]),
    "last"
  );
  assert.equal(extractFinalResponseMessage([null, { final_response: { message: 1 } }]), null);
});
