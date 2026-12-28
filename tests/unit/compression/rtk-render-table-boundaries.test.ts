import test from "node:test";
import assert from "node:assert/strict";
import { renderStructuredTable } from "../../../open-sse/services/compression/engines/rtk/renderers/structuredTable.ts";

const det: Parameters<typeof renderStructuredTable>[1] = {
  type: "kubectl",
  command: "kubectl get pods -o json",
  confidence: 1,
  category: "cloud",
  matchedPatterns: [],
};

test("embedded arrays preserve false and zero and leave missing cells blank", () => {
  const rows = [
    { count: 0, name: "first", active: false, status: null, nested: { value: 1 } },
    { count: 2, name: "second", status: "ready" },
  ];
  const result = renderStructuredTable("header\n" + JSON.stringify(rows) + "\nfooter", det);
  assert.deepEqual(result, {
    changed: true,
    renderer: "structured-table",
    text: "name\tstatus\tcount\tactive\nfirst\t\t0\tfalse\nsecond\tready\t2\t",
  });
});

test("unusable arrays preserve the original input verbatim", () => {
  for (const input of [
    "  prefix [invalid] suffix  ",
    '[{"name":"only"}]',
    '[{"name":"first"},null]',
    '[{"name":"first"},[]]',
    '[{"x":{}},{"x":[]}]',
    '[{"a":1},{"b":2},{"c":3},{"d":4}]',
  ]) {
    assert.deepEqual(renderStructuredTable(input, det), {
      text: input,
      changed: false,
      renderer: "",
    });
  }
});

test("row and column limits keep priority fields and count only omitted records", () => {
  const rows = Array.from({ length: 202 }, (_, id) => ({
    extra: "unused",
    kind: "job",
    type: "batch",
    status: "ready",
    id,
    name: "task",
  }));
  const lines = renderStructuredTable(JSON.stringify(rows), det).text.split("\n");
  assert.equal(lines.length, 202);
  assert.equal(lines[0], "name\tid\tstatus\ttype\tkind");
  assert.equal(lines[200], "task\t199\tready\tbatch\tjob");
  assert.equal(lines[201], "… (+2 more)");
});
