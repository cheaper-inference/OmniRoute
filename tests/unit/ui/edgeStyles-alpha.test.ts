import assert from "node:assert/strict";
import test from "node:test";

import { edgeStyle, flowColorAlpha } from "../../../src/shared/components/flow/edgeStyles.ts";

test("flow backgrounds and glows keep the selected theme token inside the color mix", () => {
  const active = edgeStyle(true, false, false);
  const failed = edgeStyle(true, true, true);
  const last = edgeStyle(false, true, false);

  assert.equal(
    flowColorAlpha(active.stroke, 13),
    "color-mix(in srgb, var(--ci-flow-edge-active) 13%, transparent)"
  );
  assert.equal(
    flowColorAlpha(failed.stroke, 13),
    "color-mix(in srgb, var(--ci-flow-edge-error) 13%, transparent)"
  );
  assert.equal(
    flowColorAlpha(last.stroke, 25),
    "color-mix(in srgb, var(--ci-flow-edge-warning) 25%, transparent)"
  );
});
