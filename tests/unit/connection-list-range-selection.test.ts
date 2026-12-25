/**
 * Provider connection list: display sort, then Shift+click over the rows that
 * are actually on screen (health filter, search, current page, tag groups).
 */
import assert from "node:assert/strict";
import test from "node:test";

import {
  applyConnectionRangeSelection,
  buildConnectionListView,
  priorityNeighbor,
  sortProviderConnections,
} from "../../src/app/(dashboard)/dashboard/providers/[id]/connectionListSelection.ts";
import type { ConnectionRowConnection } from "../../src/app/(dashboard)/dashboard/providers/[id]/components/ConnectionRow.tsx";

type Row = ConnectionRowConnection & { id: string };

function row(partial: Row): Row {
  return partial;
}

const MIXED: Row[] = [
  row({ id: "err", name: "Zed", priority: 1, isActive: true, testStatus: "error" }),
  row({ id: "ok", name: "Amy", priority: 2, isActive: true, testStatus: "success" }),
  row({ id: "off", name: "Bea", priority: 3, isActive: false, testStatus: "success" }),
  row({ id: "ban", name: "Cam", priority: 4, isActive: true, testStatus: "banned" }),
  row({ id: "dee", name: "Dee", priority: 5, isActive: true, testStatus: "active" }),
];

function ids(connections: readonly { id?: string }[]): string[] {
  return connections.map((connection) => connection.id ?? "");
}

test("priority sort is the manual order and does not mutate the input", () => {
  const input = [row({ id: "b", priority: 2 }), row({ id: "a" }), row({ id: "c", priority: 0 })];
  const snapshot = input.map((connection) => connection.id);
  assert.deepEqual(ids(sortProviderConnections(input, "priority")), ["a", "c", "b"]);
  assert.deepEqual(
    input.map((connection) => connection.id),
    snapshot
  );
});

test("status sorts keep priority as the tie-break", () => {
  assert.deepEqual(ids(sortProviderConnections(MIXED, "active-first")), [
    "err",
    "ok",
    "ban",
    "dee",
    "off",
  ]);
  assert.deepEqual(ids(sortProviderConnections(MIXED, "disabled-first")), [
    "off",
    "err",
    "ok",
    "ban",
    "dee",
  ]);
  assert.deepEqual(ids(sortProviderConnections(MIXED, "healthy-first")), [
    "ok",
    "dee",
    "err",
    "off",
    "ban",
  ]);
  assert.deepEqual(ids(sortProviderConnections(MIXED, "error-first")), [
    "err",
    "off",
    "ban",
    "ok",
    "dee",
  ]);
  assert.deepEqual(ids(sortProviderConnections(MIXED, "name")), ["ok", "off", "ban", "dee", "err"]);
});

test("shift selects and deselects the visible page after sort, filter, and search", () => {
  const page = buildConnectionListView(MIXED, {
    sort: "active-first",
    healthFilter: "active",
    query: "",
    page: 0,
    pageSize: 2,
  });
  // Healthy rows in active-first order: ok, dee, then the rest are hidden.
  // Page size 2 keeps both healthy rows and drops err/off/ban.
  assert.deepEqual(ids(page.visibleItems), ["ok", "dee"]);

  const selected = applyConnectionRangeSelection(ids(page.visibleItems), ["err"], {
    id: "dee",
    anchorId: "ok",
    checked: true,
    shiftKey: true,
  });
  assert.deepEqual(selected, ["ok", "dee", "err"]);

  const otherPage = buildConnectionListView(MIXED, {
    sort: "active-first",
    healthFilter: "all",
    query: "bea",
    page: 0,
    pageSize: 10,
  });
  assert.deepEqual(ids(otherPage.visibleItems), ["off"]);
  const narrowed = applyConnectionRangeSelection(ids(otherPage.visibleItems), selected, {
    id: "off",
    anchorId: "ok",
    checked: true,
    shiftKey: true,
  });
  // Anchor left the visible list, so only the clicked row joins. Hidden selections stay.
  assert.deepEqual(narrowed, ["off", "ok", "dee", "err"]);

  const deselected = applyConnectionRangeSelection(["ok", "dee"], narrowed, {
    id: "ok",
    anchorId: "dee",
    checked: false,
    shiftKey: true,
  });
  assert.deepEqual(deselected, ["off", "err"]);
});

test("shift follows tag-group screen order on the current page, in both directions", () => {
  const tagged: Row[] = [
    row({
      id: "b1",
      name: "Beta",
      priority: 1,
      isActive: true,
      testStatus: "success",
      providerSpecificData: { tag: "beta" },
    }),
    row({
      id: "u1",
      name: "Untagged",
      priority: 2,
      isActive: true,
      testStatus: "success",
      providerSpecificData: {},
    }),
    row({
      id: "a1",
      name: "Alpha",
      priority: 3,
      isActive: false,
      testStatus: "error",
      providerSpecificData: { tag: "alpha" },
    }),
    row({
      id: "u2",
      name: "Also",
      priority: 4,
      isActive: false,
      testStatus: "error",
      providerSpecificData: { tag: "  " },
    }),
  ];
  const view = buildConnectionListView(tagged, {
    sort: "active-first",
    healthFilter: "all",
    query: "",
    page: 0,
    pageSize: 2,
  });
  // Filtered order is b1, u1, a1, u2. The page slice is regrouped: untagged, then beta.
  assert.deepEqual(ids(view.visibleItems), ["u1", "b1"]);

  const forward = applyConnectionRangeSelection(ids(view.visibleItems), [], {
    id: "b1",
    anchorId: "u1",
    checked: true,
    shiftKey: true,
  });
  const backward = applyConnectionRangeSelection(ids(view.visibleItems), [], {
    id: "u1",
    anchorId: "b1",
    checked: true,
    shiftKey: true,
  });
  assert.deepEqual(forward, ["u1", "b1"]);
  assert.deepEqual(backward, ["u1", "b1"]);
});

test("a click without shift changes only that row", () => {
  const visible = ["ok", "dee", "err"];
  assert.deepEqual(
    applyConnectionRangeSelection(visible, ["ok"], {
      id: "err",
      anchorId: "ok",
      checked: true,
      shiftKey: false,
    }),
    ["ok", "err"]
  );
  assert.deepEqual(
    applyConnectionRangeSelection(visible, ["ok", "err"], {
      id: "err",
      checked: false,
    }),
    ["ok"]
  );
});

test("a click on a row that is not on screen leaves the selection alone", () => {
  assert.deepEqual(
    applyConnectionRangeSelection(["ok"], ["ok", "gone"], {
      id: "gone",
      anchorId: "ok",
      checked: true,
      shiftKey: true,
    }),
    ["ok", "gone"]
  );
});

test("priority neighbors ignore the display sort", () => {
  const byName = sortProviderConnections(MIXED, "name");
  assert.equal(priorityNeighbor(byName, "off", -1)?.id, "ok");
  assert.equal(priorityNeighbor(byName, "off", 1)?.id, "ban");
  assert.equal(priorityNeighbor(byName, "err", -1), undefined);
});
