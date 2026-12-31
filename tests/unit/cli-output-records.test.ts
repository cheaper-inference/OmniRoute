import assert from "node:assert/strict";
import test from "node:test";
import { parse } from "csv-parse/sync";
import {
  emit,
  printError,
  printHeading,
  printInfo,
  printSuccess,
  printWarning,
} from "../../bin/cli/output.mjs";

function capture(stream: NodeJS.WriteStream, run: () => void) {
  const write = stream.write;
  let output = "";
  stream.write = (chunk: string | Uint8Array) => {
    output += typeof chunk === "string" ? chunk : Buffer.from(chunk).toString();
    return true;
  };
  try {
    run();
    return output;
  } finally {
    stream.write = write;
  }
}

test("CSV infers columns from items and preserves multiline fields and nested data", () => {
  const label = 'one, "two"\nthree';
  const items = [
    { label, details: { count: 0 } },
    { details: null, label: "end" },
  ];
  const csv = capture(process.stdout, () =>
    emit({ items, total: 2 }, { output: "csv", json: true })
  );
  assert.deepEqual(parse(csv), [
    ["label", "details"],
    [label, '{"count":0}'],
    ["end", ""],
  ]);
});

test("empty CSV and JSONL results contain no records", () => {
  assert.equal(
    capture(process.stdout, () => emit({ items: [] }, { output: "csv" })),
    "\n"
  );
  assert.equal(
    capture(process.stdout, () => emit({ items: [] }, { output: "jsonl" })),
    ""
  );
});

test("JSON keeps the envelope while JSONL emits individual records and wraps scalars", () => {
  const data = { items: [{ id: 1 }, { id: 2 }], total: 2 };
  assert.deepEqual(JSON.parse(capture(process.stdout, () => emit(data, { json: true }))), data);
  const lines = capture(process.stdout, () => {
    for (const value of [data, { id: 3 }, false, null]) emit(value, { output: "jsonl" });
  });
  assert.deepEqual(
    lines
      .trimEnd()
      .split("\n")
      .map((line) => JSON.parse(line)),
    [...data.items, { id: 3 }, { value: false }, { value: null }]
  );
});

test("quiet output suppresses progress but keeps warnings off the data stream", () => {
  const stdout = capture(process.stdout, () => {
    const stderr = capture(process.stderr, () => {
      printHeading("heading", true);
      printInfo("progress", true);
      printSuccess("complete", true);
      printWarning("partial result");
      emit({ count: 0 }, { output: "jsonl", quiet: true });
    });
    assert.match(stderr, /partial result/);
    assert.doesNotMatch(stderr, /heading|progress|complete/);
  });
  assert.equal(stdout, '{"count":0}\n');
});

test("normal diagnostics stay on stderr in order alongside a structured result", () => {
  const stdout = capture(process.stdout, () => {
    const stderr = capture(process.stderr, () => {
      printHeading("Summary");
      printInfo("Reading rows");
      printError("Skipped row");
      emit({ count: 1 }, { output: "csv" });
      printSuccess("Finished");
    });
    assert.match(stderr, /Summary.*Reading rows.*Skipped row.*Finished/s);
  });
  assert.deepEqual(parse(stdout), [["count"], ["1"]]);
});
