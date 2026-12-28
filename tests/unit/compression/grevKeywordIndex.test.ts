import { it } from "node:test";
import assert from "node:assert/strict";
import {
  indexReference,
  keywords,
  selectReferences,
} from "../../../open-sse/services/compression/engines/appendPreservingCcr/keywordIndex.ts";
it("scans a 32,000-character unbroken section without quadratic backtracking", () => {
  const section = "x".repeat(32_000);
  const start = performance.now();
  assert.equal(keywords(section), "");
  indexReference("long-section", "one", section, section);
  assert.ok(performance.now() - start < 1000, "a single section took a second or longer");
});

it("excludes entire addresses, URLs and credentials while retaining nearby words", () => {
  const long = "x".repeat(32_000);
  assert.equal(
    keywords(
      `Birchwood alice@example.org ${long}@hidden.dev https://example.org/${long}/hidden sk-${long}-secret password : privateValue token=secretValue`
    ),
    "Birchwood"
  );
  indexReference("address", "two", "", "alice@private.example");
  assert.deepEqual(selectReferences("address", new Set(["two"]), "Recall private.example"), []);
});

const docs = [
  "Reading 7, chapter 7, part 1/2. A blue house",
  "Reading 7, chapter 7, part 2/2. A second house",
  "Reading 70, chapter 70, part 1/2. A third house",
  "For each page quote exactly the final words. Reading 7, chapter 7, part 1/2",
  "scene.json v1.2.3 contains the export presets",
  "scene.json v1.2.4 contains the updated presets",
  "Issue 8: kettle",
  "Issue 81: heat",
  "render.ini has maxSamples",
  "PR-27: changed pipeline",
];
const allowed = new Set(
  docs.map((s, i) => {
    indexReference("owner", String(i), s, s);
    return String(i);
  })
);
const pick = (q: string) => selectReferences("owner", allowed, q);
it("routes separate identifiers and ignores repeated requests", () => {
  assert.deepEqual(
    pick(
      "Quote exactly the last 12 words.\n1. Reading 7, chapter 7, part 2/2\n2. Reading 70, chapter 70, part 1/2\n3. Reading 7, chapter 7, part 1/2"
    ),
    ["1", "2", "0"]
  );
  assert.deepEqual(pick("Recall issue 8 and issue 81"), ["6", "7"]);
  assert.deepEqual(pick("Look up scene.json v1.2.4"), ["5"]);
  assert.deepEqual(pick("What changed in PR-27?"), ["9"]);
  assert.deepEqual(pick("Quote render.ini and PR-27"), ["8", "9"]);
});
it("does not trigger for uploads, unrelated input, or out-of-scope identifiers", () => {
  for (const q of [
    "Book test xx. Reading 7, chapter 7, part 1/2. Who was in the house?",
    "Translate issue 81?",
    "What is 2 + 2?",
    "Write render.ini",
    "Recall issue 82",
    "Recall " + "x".repeat(1200),
  ])
    assert.deepEqual(pick(q), []);
  assert.deepEqual(selectReferences("other", allowed, "Recall issue 81"), []);
  assert.deepEqual(selectReferences("owner", new Set(["7"]), "Recall issue 8"), []);
});
