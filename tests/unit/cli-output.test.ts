import test from "node:test";
import assert from "node:assert/strict";

function captureStdout(fn: () => void): string {
  const chunks: string[] = [];
  const originalWrite = process.stdout.write.bind(process.stdout);
  process.stdout.write = (chunk: string | Uint8Array) => {
    chunks.push(typeof chunk === "string" ? chunk : chunk.toString());
    return true;
  };
  try {
    fn();
  } finally {
    process.stdout.write = originalWrite;
  }
  return chunks.join("");
}

test("emit json format outputs valid JSON", async () => {
  const { emit } = await import("../../bin/cli/output.mjs");
  const data = [{ id: "m1", provider: "openai" }];
  const out = captureStdout(() => emit(data, { output: "json" }));
  const parsed = JSON.parse(out);
  assert.deepEqual(parsed, data);
});

test("emit jsonl format outputs one JSON per line", async () => {
  const { emit } = await import("../../bin/cli/output.mjs");
  const data = [{ id: "m1" }, { id: "m2" }];
  const out = captureStdout(() => emit(data, { output: "jsonl" }));
  const lines = out.trim().split("\n").filter(Boolean);
  assert.equal(lines.length, 2);
  assert.equal(JSON.parse(lines[0]).id, "m1");
  assert.equal(JSON.parse(lines[1]).id, "m2");
});

test("emit csv format outputs header + rows", async () => {
  const { emit } = await import("../../bin/cli/output.mjs");
  const schema = [
    { key: "id", header: "Model" },
    { key: "provider", header: "Provider" },
  ];
  const data = [{ id: "gpt-4", provider: "openai" }];
  const out = captureStdout(() => emit(data, { output: "csv" }, schema));
  const lines = out.trim().split("\n");
  assert.equal(lines[0], "Model,Provider");
  assert.equal(lines[1], "gpt-4,openai");
});

test("emit table format outputs non-empty content", async () => {
  const { emit } = await import("../../bin/cli/output.mjs");
  const data = [{ id: "m1", provider: "anthropic" }];
  const out = captureStdout(() => emit(data, { output: "table" }));
  assert.ok(out.length > 0);
  assert.ok(out.includes("m1"));
  assert.ok(out.includes("anthropic"));
});

test("emit auto-detects json when stdout is not TTY", async () => {
  const { emit } = await import("../../bin/cli/output.mjs");
  const data = [{ id: "x" }];
  const origIsTTY = process.stdout.isTTY;
  // @ts-ignore
  process.stdout.isTTY = false;
  const out = captureStdout(() => emit(data, {}));
  // @ts-ignore
  process.stdout.isTTY = origIsTTY;
  const parsed = JSON.parse(out);
  assert.ok(Array.isArray(parsed));
});

test("emit empty array outputs (empty) for table", async () => {
  const { emit } = await import("../../bin/cli/output.mjs");
  const out = captureStdout(() => emit([], { output: "table" }));
  assert.ok(out.includes("empty"));
});

test("emit shows the rows inside an answer in table and csv, and prints the answer as json", async () => {
  const { emit } = await import("../../bin/cli/output.mjs");
  const schema = [{ key: "id", header: "Node" }];
  const answer = { nodes: [{ id: "n1" }, { id: "n2" }], total: 2 };
  const print = (output: string, rows: unknown) =>
    captureStdout(() => emit(answer, { output, quiet: true }, schema, rows));

  assert.equal(print("table", answer.nodes), "------\n| n1   |\n| n2   |\n------\n");
  assert.equal(print("csv", answer.nodes), "Node\nn1\nn2\n");
  // One item is one row.
  assert.equal(print("csv", answer.nodes[1]), "Node\nn2\n");

  assert.equal(print("json", answer.nodes), `${JSON.stringify(answer, null, 2)}\n`);
  assert.equal(print("jsonl", answer.nodes), `${JSON.stringify(answer)}\n`);
});

test("emit table prints a value with control characters on one line, and keeps formatter colors", async () => {
  const { emit } = await import("../../bin/cli/output.mjs");
  const schema = [
    { key: "text", header: "Text" },
    { key: "target", header: "Target", formatter: (v: { label: string }) => v.label },
    { key: "status", header: "Status", formatter: (v: string) => `\x1b[32m${v}\x1b[0m` },
  ];
  const text = "one\r\n\x1b[31mtwo\x1b[0m\x1b[2J\u009b2J";
  const rows = [{ text, target: { label: "a\nb" }, status: "ok" }];
  const out = captureStdout(() => emit(rows, { output: "table", quiet: true }, schema));
  assert.equal(out.split("\n")[1], "| one two [2J 2J | a b    | \x1b[32mok\x1b[0m     |");
});

test("emit csv of an empty list prints the header of its columns", async () => {
  const { emit } = await import("../../bin/cli/output.mjs");
  const schema = [
    { key: "id", header: "Node" },
    { key: "name", header: "Name" },
  ];
  assert.equal(
    captureStdout(() => emit([], { output: "csv" }, schema)),
    "Node,Name\n"
  );
  assert.equal(
    captureStdout(() => emit([], { output: "csv" })),
    "\n"
  );
});

test("emit csv leaves out colors and control characters, and quotes line breaks", async () => {
  const { emit } = await import("../../bin/cli/output.mjs");
  const schema = [
    { key: "text", header: "Text" },
    { key: "status", header: "Status", formatter: (v: string) => `\x1b[32m${v}\x1b[0m` },
    // The formatter of a CLI plugin may return a number.
    { key: "status", header: "Length", formatter: (v: string) => v.length },
  ];
  const rows = [{ text: "one\ttwo\r\nthree\x07\x1b[2J\u009b", status: "ok" }];
  const out = captureStdout(() => emit(rows, { output: "csv" }, schema));
  assert.equal(out, 'Text,Status,Length\n"one\ttwo\r\nthree[2J",ok,2\n');
});

test("emit without a schema prints the text of the answer as it came", async () => {
  const { emit } = await import("../../bin/cli/output.mjs");
  const text = "one\n\x1b[31mtwo\x1b[0m";
  const table = captureStdout(() => emit({ text }, { output: "table" }));
  assert.ok(table.includes(`| ${text} |`), table);
  const csv = captureStdout(() => emit({ text }, { output: "csv" }));
  assert.equal(csv, `text\n"${text}"\n`);
});

test("maskSecret redacts sk- keys", async () => {
  const { maskSecret } = await import("../../bin/cli/output.mjs");
  const masked = maskSecret("prefix sk-abcdefgh1234 suffix");
  assert.ok(!masked.includes("sk-abcdefgh1234"));
  assert.ok(masked.includes("sk-ab***1234"));
});
