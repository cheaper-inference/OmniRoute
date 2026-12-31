import assert from "node:assert/strict";
import test from "node:test";

import { createPlan, LaunchError } from "../../../../bin/cli/launch/contract.mjs";
import {
  gateWarnings,
  planWithWarnings,
  startBinaryProbe,
} from "../../../../bin/cli/launch/core/pipeline/plan-step.mjs";
import { fixtureCtx } from "./_helpers/fixtureCtx.mjs";

test("planWithWarnings delivers probe warnings in order before propagating a plan error", () => {
  const failure = new LaunchError("ConfigConflict", "incompatible settings");
  const events: string[] = [];
  const launch = {
    adapter: {
      id: "fixture-tool",
      plan() {
        throw failure;
      },
    },
    deps: {},
    warn: (message: string) => events.push(message),
  };
  assert.throws(
    () =>
      planWithWarnings(launch, fixtureCtx(), { warnings: ["old version", "feature unavailable"] }),
    (error) => {
      assert.deepEqual(events, ["old version", "feature unavailable"]);
      return error === failure;
    }
  );
});

test("planWithWarnings retains adapter warnings and emits only independent probe warnings", () => {
  const ctx = fixtureCtx();
  const emitted: string[] = [];
  const launch = {
    adapter: {
      id: "fixture-tool",
      capabilities: {
        modelList: { strategy: "inject", injectLimit: 3 },
        versionGate: { recommended: "2.0.0" },
      },
      plan: () =>
        createPlan("fixture-tool", {
          modelList: {
            strategy: "inject",
            viewHash: ctx.view.hash,
            injected: 3,
          },
          warnings: ["upgrade to 2.0.0", "shared warning"],
        }),
    },
    deps: {},
    warn: (message: string) => emitted.push(message),
  };
  const { plan } = planWithWarnings(launch, ctx, {
    warnings: ["2.0.0 or newer is recommended", "shared warning", "feature unavailable"],
  });
  assert.deepEqual(plan.warnings, ["upgrade to 2.0.0", "shared warning"]);
  assert.deepEqual(emitted, ["feature unavailable"]);
});

test("gateWarnings without a recommendation drops exact duplicates only", () => {
  const generic = "2.0.0 or newer is recommended";
  assert.deepEqual(gateWarnings({}, [generic, "same"], ["upgrade to 2.0.0", "same"]), [generic]);
  assert.deepEqual(gateWarnings({}), []);
});

test("startBinaryProbe skips the version check after synchronous resolution failure", async () => {
  const failure = new Error("not installed");
  let probes = 0;
  const { binResult, probeResult } = startBinaryProbe({
    adapter: {},
    platform: "linux",
    flags: {},
    deps: {
      resolveBinary() {
        throw failure;
      },
      probeTool() {
        probes++;
      },
    },
  });
  const result = await binResult;
  assert.deepEqual(result, { ok: false, error: failure });
  assert.equal(await probeResult, result);
  assert.equal(probes, 0);
});
