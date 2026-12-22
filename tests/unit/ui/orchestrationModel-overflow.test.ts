import assert from "node:assert/strict";
import { test } from "node:test";

import { mergeSnapshot } from "../../../src/app/(dashboard)/dashboard/orchestration/model/mergeSnapshot.ts";
import {
  MAX_WORK_NODES,
  type OrchNode,
} from "../../../src/app/(dashboard)/dashboard/orchestration/model/orchestrationTypes.ts";

test("only the source above its share folds undated work into overflow", () => {
  const now = Date.UTC(2026, 0, 1);
  const share = Math.floor(MAX_WORK_NODES / 2);
  function partition(source: "a2a" | "cloud-agent") {
    const nodes: OrchNode[] = [{ id: "source:" + source, kind: "source", source, label: source }];
    for (let i = 0; i < share; i++) {
      nodes.push({
        id: source + ":" + i,
        kind: "work",
        source,
        label: String(i),
        state: "running",
        updatedAt: new Date(now - i * 1000).toISOString(),
      });
    }
    return nodes;
  }
  const cloud = partition("cloud-agent");
  const dated = partition("a2a");
  const unknown: OrchNode = { id: "a2a:unknown", kind: "work", source: "a2a", label: "Unknown" };
  const running: OrchNode = { ...unknown, id: "a2a:running", state: "running", label: "Running" };
  const parts = {
    cloudAgent: { nodes: cloud, edges: [] },
    conductor: { nodes: [], edges: [] },
    a2a: {
      nodes: [dated[0], unknown, ...dated.slice(1), running],
      edges: [
        {
          id: "incoming",
          from: "source:a2a",
          to: unknown.id,
          kind: "owns" as const,
          active: false,
        },
        { id: "outgoing", from: running.id, to: "a2a:0", kind: "owns" as const, active: true },
      ],
    },
  };
  const original = structuredClone(parts);
  const { nodes, edges } = mergeSnapshot(parts, [], { now });
  assert.deepEqual(parts, original);
  assert.deepEqual(
    nodes.filter((n) => n.kind === "work"),
    [...cloud.slice(1), ...dated.slice(1)]
  );
  const overflow = nodes.filter((n) => n.kind === "overflow");
  assert.deepEqual(
    overflow.map((n) => n.id),
    ["overflow:a2a"]
  );
  assert.equal(overflow[0].label, "+2 more");
  assert.deepEqual(overflow[0].counts, { running: 1 });
  assert.deepEqual(overflow[0].droppedByState, { running: 1 });
  assert.notEqual(overflow[0].counts, overflow[0].droppedByState);
  assert.deepEqual(
    edges
      .filter((e) => e.from !== "orchestrator")
      .map(({ from, to, kind, active }) => ({ from, to, kind, active })),
    [{ from: "source:a2a", to: "overflow:a2a", kind: "owns", active: false }]
  );
});
