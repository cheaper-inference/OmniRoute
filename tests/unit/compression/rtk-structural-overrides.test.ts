import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  resolveRtkStructuralFlag,
  rtkRenderersMayRun,
  RTK_STRUCTURAL_RENDERERS_FLAG,
} from "../../../open-sse/services/compression/engines/rtk/structuralFlag.ts";

describe("RTK step overrides", () => {
  it("uses explicit decisions even when the environment requests the opposite", (t) => {
    const previous = process.env[RTK_STRUCTURAL_RENDERERS_FLAG];
    t.after(() => {
      if (previous === undefined) delete process.env[RTK_STRUCTURAL_RENDERERS_FLAG];
      else process.env[RTK_STRUCTURAL_RENDERERS_FLAG] = previous;
    });
    process.env[RTK_STRUCTURAL_RENDERERS_FLAG] = "true";
    assert.equal(resolveRtkStructuralFlag(false), false);
    process.env[RTK_STRUCTURAL_RENDERERS_FLAG] = "false";
    assert.equal(resolveRtkStructuralFlag(true), true);
  });

  it("requires rendering and tool compression on the same RTK step", () => {
    const defaults = { enableRenderers: true, applyToToolResults: false };
    const steps = [
      { engine: "lite", config: { applyToToolResults: true } },
      { engine: "rtk" },
      { engine: "rtk", config: { enableRenderers: false, applyToToolResults: true } },
    ];
    assert.equal(rtkRenderersMayRun(defaults, steps), false);
    assert.equal(
      rtkRenderersMayRun(defaults, [
        ...steps,
        { engine: "rtk", config: { applyToToolResults: true } },
      ]),
      true
    );
    assert.deepEqual(defaults, { enableRenderers: true, applyToToolResults: false });
  });
});
