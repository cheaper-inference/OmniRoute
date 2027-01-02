import assert from "node:assert/strict";
import test from "node:test";

import { mergeMuseCodeModelListings } from "../../open-sse/services/museCodeModels.ts";

test("mixed catalog rows retain usable model order and only nonempty string modalities", () => {
  const usable = { data: [null, { id: "bare" }, { id: 123 }, { id: "art" }, { id: "bare" }] };
  const catalog = {
    data: [
      false,
      { id: "other" },
      {
        id: "art",
        metadata: {
          "muse-code": {
            modalities: {
              input: ["text", null, ["audio"], "", false, "image"],
              output: [42, "image"],
            },
          },
        },
      },
    ],
  };
  assert.deepEqual(mergeMuseCodeModelListings(usable, catalog), [
    { id: "bare", owned_by: "meta" },
    { id: "art", owned_by: "meta", input_modalities: ["text", "image"], type: "image" },
  ]);
});

test("array-like inputs are ignored and mixed text and image output stays a chat model", () => {
  const row = {
    id: "chat",
    metadata: {
      "muse-code": { modalities: { input: { 0: "text", length: 1 }, output: ["image", "text"] } },
    },
  };
  const listing = { data: [row] };
  assert.deepEqual(mergeMuseCodeModelListings(listing, listing), [
    { id: "chat", owned_by: "meta" },
  ]);
  assert.deepEqual(mergeMuseCodeModelListings({ data: { 0: row, length: 1 } }, listing), []);
});
