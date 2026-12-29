import assert from "node:assert/strict";
import { test } from "node:test";

import { resolveOutputStyleSelection } from "../../../open-sse/services/compression/outputStyles/backCompat.ts";

test("enabled legacy mode defaults to full when the stored intensity is missing", () => {
  assert.deepEqual(resolveOutputStyleSelection({ cavemanOutputMode: { enabled: true } }), [
    { id: "terse-prose", level: "full" },
  ]);
});

test("an empty style list preserves the legacy intensity only while legacy mode is enabled", () => {
  const config = {
    outputStyles: [],
    cavemanOutputMode: { enabled: true, intensity: "lite" as const },
  };
  assert.deepEqual(resolveOutputStyleSelection(config), [{ id: "terse-prose", level: "lite" }]);
  config.cavemanOutputMode.enabled = false;
  assert.deepEqual(resolveOutputStyleSelection(config), []);
  assert.deepEqual(config.outputStyles, []);
});
