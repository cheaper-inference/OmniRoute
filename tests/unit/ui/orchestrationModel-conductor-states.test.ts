import assert from "node:assert/strict";
import { test } from "node:test";

import { fromConductor } from "../../../src/app/(dashboard)/dashboard/orchestration/model/fromConductor.ts";

test("offline takes precedence over draining and idle runners remain queued", () => {
  const runners = [
    { id: "offline", online: false, draining: true },
    { id: "draining", online: true, draining: true },
    { id: "idle", online: true, draining: false },
  ].map((r) => ({ ...r, name: r.id, clis: ["cli"] }));
  const { nodes, edges } = fromConductor({ offline: false, runners, tasks: [] });
  assert.deepEqual(nodes[0].counts, { failed: 1, cancelled: 1, queued: 1 });
  assert.deepEqual(
    nodes.slice(1).map((n) => [n.label, n.state]),
    [
      ["offline", "failed"],
      ["draining", "cancelled"],
      ["idle", "queued"],
    ]
  );
  assert.equal(edges.length, 3);
  assert.ok(edges.every((e) => !e.active));
});

test("hub status aliases control work totals, active edges and completion timestamps", () => {
  const stamp = "2026-01-03T12:00:00Z";
  const cases = [
    ["PENDING", "queued", stamp, undefined],
    ["Working", "running", stamp, undefined],
    ["scheduled", "running", stamp, undefined],
    ["completed", "succeeded", stamp, stamp],
    ["ERROR", "failed", stamp, stamp],
    ["cancelled", "cancelled", stamp, stamp],
    ["canceled", "cancelled", null, undefined],
  ] as const;
  const tasks = cases.map(([status, , updated_at], i) => ({
    id: "task-" + i,
    status,
    mode: "review",
    repo: null,
    summary: null,
    runner: null,
    branch: null,
    error: null,
    updated_at,
  }));
  const { nodes, edges } = fromConductor({ offline: false, runners: [], tasks });
  assert.deepEqual(nodes[0].counts, {
    queued: 1,
    running: 2,
    succeeded: 1,
    failed: 1,
    cancelled: 2,
  });
  for (const [i, [status, state, updated, ended]] of cases.entries()) {
    const id = "conductor:task:" + tasks[i].id;
    const node = nodes.find((n) => n.id === id);
    assert.ok(node, status);
    assert.equal(node.state, state, status);
    assert.equal(node.label, tasks[i].id);
    assert.equal(node.sublabel, "review");
    assert.equal(node.updatedAt, updated ?? undefined, status);
    assert.equal(node.endedAt, ended, status);
    assert.equal(edges.find((e) => e.to === id)?.active, state === "running", status);
  }
});
