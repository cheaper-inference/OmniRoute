import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { processRtkText } from "../../../open-sse/services/compression/engines/rtk/index.ts";

type Intensity = "minimal" | "standard" | "aggressive";

const lines = (count: number, at: (index: number) => string = (index) => `line ${index}`) =>
  Array.from({ length: count }, (_, index) => at(index)).join("\n");

/** A command no filter claims by name: only the engine's own final cap decides the result. */
const cap = (text: string, maxLinesPerResult: number, maxCharsPerResult = 0) =>
  processRtkText(text, {
    command: "customtool --list",
    config: { enabled: true, intensity: "standard", maxLinesPerResult, maxCharsPerResult },
  }).text.split("\n");

describe("RTK final cap: maxLinesPerResult", () => {
  it("fits the kept lines, marker included, to a small limit", () => {
    const result = cap(lines(100), 10);

    assert.equal(result.length, 10);
    assert.deepEqual(result.slice(0, 5), [
      "line 0",
      "line 1",
      "line 2",
      "line 3",
      "[rtk:truncated 91 lines]",
    ]);
    assert.equal(result.at(-1), "line 99");
  });

  it("keeps the first and the last line when the limit has no room for both", () => {
    for (const limit of [1, 2, 3]) {
      assert.deepEqual(
        cap(lines(100), limit),
        ["line 0", "[rtk:truncated 98 lines]", "line 99"],
        `limit ${limit}`
      );
    }
  });

  it("keeps the full head and tail when the limit is 0", () => {
    const result = cap(lines(100), 0);

    assert.equal(result.length, 49);
    assert.equal(result[23], "line 23");
    assert.equal(result[24], "[rtk:truncated 52 lines]");
    assert.equal(result[25], "line 76");
  });

  it("changes nothing once the head and tail already fit", () => {
    assert.equal(cap(lines(100), 49).length, 49);
    assert.equal(cap(lines(100), 60).length, 49);
  });

  it("keeps diagnostics from the middle outside a small line limit", () => {
    const result = cap(
      lines(100, (index) => (index % 20 === 10 ? `ERROR step ${index}` : `line ${index}`)),
      5
    );

    assert.deepEqual(
      result.filter((line) => line.startsWith("ERROR")),
      ["ERROR step 10", "ERROR step 30", "ERROR step 50", "ERROR step 70", "ERROR step 90"]
    );
  });

  it("does not drop the diagnostics when a small character limit binds too", () => {
    // Six errors among 100 lines are a minority of the output, but a majority of the few lines a
    // three-line limit leaves for the character pass.
    const text = lines(100, (index) =>
      index >= 47 && index < 53 ? `ERROR ${index}` : `line ${index} `.padEnd(100, "abcdefghij")
    );
    const errors = (limit: number) =>
      cap(text, limit, 100).filter((line) => line.startsWith("ERROR"));

    assert.deepEqual(errors(3), ["ERROR 47", "ERROR 48", "ERROR 49", "ERROR 50"]);
    assert.deepEqual(errors(3), errors(10));
  });
});

describe("RTK shipped filters: the final cap leaves their own slices alone", () => {
  const run = (intensity: Intensity) =>
    processRtkText(
      lines(500, (index) => `item ${index} plain text`),
      { command: "make all", config: { enabled: true, intensity } }
    ).text.split("\n");

  it("keeps the aggressive result at 16 head and 16 tail lines", () => {
    // The make filter asks for 30 + 40 lines, over its halved budget of 60. That overflow is what
    // makes the final cap run and cut to 16 / 16, so shrinking the filter's slices would nearly
    // double what the aggressive level returns.
    const result = run("aggressive");

    assert.equal(result.filter((line) => line.startsWith("item ")).length, 32);
    assert.equal(result[15], "item 15 plain text");
    assert.match(result[16], /^\[rtk:truncated \d+ lines\]$/);
    assert.equal(result.at(-16), "item 484 plain text");
  });

  it("keeps the filter's own head and tail at minimal and standard", () => {
    for (const intensity of ["minimal", "standard"] as const) {
      assert.equal(run(intensity).length, 71, intensity);
    }
  });
});
