import assert from "node:assert/strict";
import test from "node:test";
import { createAppendOnlyCatalogModelIndex } from "../../src/app/api/v1/models/catalogModelIndex.ts";

test("append-only catalog index retains first row references and original duplicate ordering", () => {
  const first = { id: "audio", subtype: "transcription", name: "original" };
  const duplicate = { id: "audio", subtype: "speech", name: "duplicate" };
  const newRow = { id: "chat", subtype: "chat", name: "new" };
  const rows = [first, duplicate];
  const index = createAppendOnlyCatalogModelIndex(rows);

  assert.equal(index.get("audio"), first);
  Object.assign(index.get("audio")!, { name: "updated" });
  assert.equal(index.has("chat"), false);
  assert.equal(index.get("chat"), undefined);
  index.append(newRow);
  index.append({ id: "chat", subtype: "chat", name: "second" });

  assert.equal(index.get("chat"), newRow);
  assert.equal(index.has("chat"), true);
  assert.equal(index.get("audio"), first);
  assert.equal(first.name, "updated");
  assert.equal(duplicate.name, "duplicate");
  assert.deepEqual(
    rows.map((row) => row.name),
    ["updated", "duplicate", "new", "second"]
  );
});

test("index reads each row ID once, independent of repeated lookups", () => {
  let reads = 0;
  const row = (id: string) => ({
    get id() {
      reads++;
      return id;
    },
  });
  const rows = Array.from({ length: 4096 }, (_, i) => row(String(i)));
  const index = createAppendOnlyCatalogModelIndex(rows);
  assert.equal(reads, 4096);
  index.append(row("4096"));
  index.append(row("4096"));
  for (let i = 0; i <= 4096; i++) {
    assert.ok(index.get(String(i)));
    assert.ok(index.has(String(i)));
  }
  assert.equal(reads, 4098);
  assert.equal(rows.length, 4098);
});
