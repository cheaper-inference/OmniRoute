/**
 * tests/unit/ui/orchestration-filter-conductor-activity.test.ts
 * Run: node --import tsx/esm --test tests/unit/ui/orchestration-filter-conductor-activity.test.ts
 *
 * The task a Conductor runner is executing is drawn as that runner's activity node, and its id
 * (`conductor:task:<id>`) does not contain the runner's id. The filter must still keep it with
 * its runner. The snapshot comes from the real mappers, so the ids and edges are the real ones.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  EMPTY_FILTER,
  filterSnapshot,
  type OrchFilter,
} from "../../../src/app/(dashboard)/dashboard/orchestration/model/filterSnapshot.ts";
import { fromConductor } from "../../../src/app/(dashboard)/dashboard/orchestration/model/fromConductor.ts";
import { mergeSnapshot } from "../../../src/app/(dashboard)/dashboard/orchestration/model/mergeSnapshot.ts";
import type { OrchSnapshot } from "../../../src/app/(dashboard)/dashboard/orchestration/model/orchestrationTypes.ts";
import type { FleetRunner, FleetSnapshot } from "../../../src/lib/conductor/hubProxy.ts";

const RUNNER = "conductor:runner:r1";
const TASK = "conductor:task:t1";

const busy: FleetRunner = {
  id: "r1",
  name: "builder-one",
  clis: ["claude"],
  online: true,
  draining: false,
};
const idle: FleetRunner = { ...busy, id: "r2", name: "builder-two" };
const fleet: FleetSnapshot = {
  offline: false,
  runners: [busy, idle],
  tasks: [
    {
      id: "t1",
      status: "running",
      mode: "auto",
      repo: "acme/app",
      runner: "r1",
      summary: "Refactor auth",
      branch: null,
      error: null,
      updated_at: "2026-08-30T10:00:00Z",
    },
  ],
};
const none = { nodes: [], edges: [] };
const snap: OrchSnapshot = mergeSnapshot(
  { cloudAgent: none, a2a: none, conductor: fromConductor(fleet) },
  [{ source: "conductor", ok: true }],
  { now: Date.parse("2026-08-30T10:01:00Z") }
);

function visible(over: Partial<OrchFilter>) {
  const out = filterSnapshot(snap, { ...EMPTY_FILTER, ...over });
  return {
    ids: out.nodes.map((n) => n.id).filter((id) => id.startsWith("conductor:")),
    linked: out.edges.some((e) => e.from === RUNNER && e.to === TASK),
  };
}

const keepsRunner: Array<[string, Partial<OrchFilter>]> = [
  ["search", { q: "builder-one" }],
  ["state", { states: new Set(["running"]) }],
];
for (const [name, filter] of keepsRunner) {
  test(`${name} filter keeps the running task of a runner that stays`, () => {
    assert.deepEqual(visible(filter), { ids: [RUNNER, TASK], linked: true });
  });
}

test("source filter keeps every runner and the running task", () => {
  assert.deepEqual(visible({ sources: new Set(["conductor"]) }), {
    ids: [RUNNER, TASK, "conductor:runner:r2"],
    linked: true,
  });
});

test("the running task leaves with its runner", () => {
  assert.deepEqual(visible({ q: "builder-two" }), {
    ids: ["conductor:runner:r2"],
    linked: false,
  });
});
