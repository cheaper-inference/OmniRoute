import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import {
  codePointToUtf16,
  decodeOffsetConsistent,
  previewRedaction,
  scoreReport,
  tallyLine,
  utf16ToCodePoint,
  RedactionPreview,
  type RedactionRecognizer,
} from "../../src/lib/guardrails/redactionPreview.ts";

test("rebuilding the decoder matches the committed file", () => {
  const committed = "scripts/dev/redaction-preview/redaction-decode.mjs";
  const scratch = mkdtempSync(join(tmpdir(), "redaction-decode-"));
  const built = join(scratch, "redaction-decode.mjs");
  try {
    const run = spawnSync("node", ["scripts/dev/redaction-preview/build-decode.mjs", built], {
      encoding: "utf8",
    });
    assert.equal(run.status, 0);
    const same = createHash("sha256").update(readFileSync(committed)).digest("hex");
    const fresh = createHash("sha256").update(readFileSync(built)).digest("hex");
    assert.equal(fresh, same);
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
});

const sample = "Ada Lovelace lives on Pine Street.";

const names: RedactionRecognizer = (text) => {
  const at = text.indexOf("Ada Lovelace");
  return at < 0 ? [] : [{ type: "name", start: at, end: at + "Ada Lovelace".length }];
};

test("a preview stays empty until it is enabled", () => {
  const preview = new RedactionPreview();
  preview.note("email", 2);
  assert.equal(preview.enabled, false);
  assert.deepEqual(preview.summary(), []);
});

test("an enabled preview counts types and drops the text", () => {
  const preview = new RedactionPreview();
  preview.enable();
  preview.note("email", 1);
  preview.note("email", 2);
  preview.note("phone", 0);
  preview.note("", 4);
  assert.deepEqual(preview.summary(), [{ type: "email", count: 3 }]);
  assert.equal(JSON.stringify(preview.summary()).includes("@"), false);
});

test("the count stops at one million", () => {
  const preview = new RedactionPreview();
  preview.enable();
  preview.note("email", 1_000_000);
  preview.note("email", 5);
  assert.deepEqual(preview.summary(), [{ type: "email", count: 1_000_000 }]);
});

function scores(width: number, marks: Array<[number, number]>): number[] {
  const logits = new Array(width).fill(-40);
  for (const [index, label] of marks) logits[index] = label;
  return logits;
}

test("a final entity survives when the row count is below the model width", () => {
  const width = 21;
  const logits = new Array(width).fill(-20);
  logits[1] = 10;
  const spans = decodeOffsetConsistent(logits, [[0, 4]]);
  assert.equal(spans.length, 1);
  assert.equal(spans[0].end, 4);
});

test("an overlapping token extends the span to the union end", () => {
  const logits = scores(42, [
    [13, 10],
    [21, 4],
    [21 + 14, 3],
  ]);
  const spans = decodeOffsetConsistent(logits, [
    [0, 1],
    [0, 3],
  ]);
  assert.deepEqual(
    spans.map((span) => [span.type, span.start, span.end]),
    [["common_secret", 0, 3]]
  );
});

test("a strong outside score drops the fragment", () => {
  const logits = scores(42, [
    [0, 0],
    [13, 2],
    [21, 10],
    [21 + 14, 0],
  ]);
  assert.deepEqual(
    decodeOffsetConsistent(logits, [
      [0, 1],
      [0, 4],
    ]),
    []
  );
});

test("a tied final label keeps the later one and averages the probability", () => {
  const logits = scores(42, [
    [1, 0],
    [21, 0],
    [21 + 2, 0],
  ]);
  const spans = decodeOffsetConsistent(logits, [
    [0, 2],
    [2, 4],
  ]);
  assert.equal(spans.length, 1);
  assert.equal(spans[0].type, "email");
  assert.equal(spans[0].end, 4);
  assert.ok(Math.abs(spans[0].score - 0.75) < 1e-6);
});

test("hits are masked in position order, not input order", () => {
  const out = previewRedaction(
    "Ada Bob",
    () => [
      { type: "name", start: 4, end: 7 },
      { type: "name", start: 0, end: 3 },
    ],
    true
  );
  assert.equal(out.text, "[name] [name]");
  assert.deepEqual(out.counts, [{ type: "name", count: 2 }]);
});

test("an overlapping hit still masks the part it covers", () => {
  const out = previewRedaction(
    "Ada Bob",
    () => [
      { type: "name", start: 0, end: 3 },
      { type: "name", start: 2, end: 7 },
    ],
    true
  );
  assert.equal(out.text.includes("Ada"), false);
  assert.equal(out.text.includes("Bob"), false);
});

test("the default scoring files exist and the README names them", () => {
  const dir = "scripts/dev";
  const readme = readFileSync("scripts/dev/redaction-preview/README.md", "utf8");
  const setName = "redaction-eval-v3-literals.json";
  const truthName = "redaction-eval-v3-truth.json";
  assert.equal(existsSync(`${dir}/${setName}`), true);
  assert.equal(existsSync(`${dir}/${truthName}`), true);
  const scorer = readFileSync("scripts/dev/redaction-preview/redaction-eval.mjs", "utf8");
  assert.equal(scorer.includes(`"../${setName}"`), true);
  assert.equal(scorer.includes(`"../${truthName}"`), true);
  assert.equal(readme.includes(`../${setName}`), true);
  assert.equal(readme.includes(`../${truthName}`), true);
  const set = JSON.parse(readFileSync(`${dir}/${setName}`, "utf8"));
  const truth = JSON.parse(readFileSync(`${dir}/${truthName}`, "utf8"));
  assert.deepEqual(
    set.lines.map((line: { id: string }) => line.id),
    truth.lines.map((line: { id: string }) => line.id)
  );
  assert.equal(
    set.lines.every(
      (line: { text?: string }) => typeof line.text === "string" && line.text.trim() !== ""
    ),
    true
  );
  const spans = truth.lines.reduce(
    (sum: number, line: { spans: unknown[] }) => sum + line.spans.length,
    0
  );
  assert.equal(spans, 39);
});

test("a run with a line that did not run is marked incomplete", () => {
  const done = scoreReport({
    lines: 2,
    spans: 2,
    scored: 2,
    notRun: 0,
    matched: 2,
    predicted: 2,
    expected: 2,
  });
  assert.equal(
    done.some((line) => line.startsWith("conditional precision")),
    true
  );
  assert.equal(done.includes("overall incomplete"), false);
  const partial = scoreReport({
    lines: 2,
    spans: 2,
    scored: 1,
    notRun: 1,
    matched: 1,
    predicted: 1,
    expected: 1,
  });
  assert.equal(partial.includes("overall incomplete"), true);
  assert.equal(partial[0], "lines 2 spans 2 scored 1 not-run 1");
  const empty = scoreReport({
    lines: 2,
    spans: 0,
    scored: 2,
    notRun: 0,
    matched: 0,
    predicted: 0,
    expected: 0,
  });
  assert.equal(empty.includes("conditional precision 0.000 recall 0.000"), true);
  const none = scoreReport({
    lines: 2,
    spans: 2,
    scored: 0,
    notRun: 2,
    matched: 0,
    predicted: 0,
    expected: 0,
  });
  assert.equal(none.includes("precision unavailable recall unavailable"), true);
  assert.equal(none.includes("overall incomplete"), true);
});

test("a line that matches counts once and a miss counts as predicted only", () => {
  const hit = tallyLine(
    [{ type: "email", start: 0, end: 3 }],
    [{ type: "email", start: 0, end: 3 }]
  );
  assert.deepEqual(hit, { matched: 1, predicted: 1, expected: 1 });
  const miss = tallyLine(
    [{ type: "email", start: 0, end: 3 }],
    [{ type: "email", start: 1, end: 4 }]
  );
  assert.deepEqual(miss, { matched: 0, predicted: 1, expected: 1 });
  const none = tallyLine([], []);
  assert.deepEqual(none, { matched: 0, predicted: 0, expected: 0 });
});

test("a UTF-16 offset past an emoji maps back to the code point", () => {
  const text = "A \u{1f600} B";
  assert.equal(utf16ToCodePoint(text, 0), 0);
  assert.equal(utf16ToCodePoint(text, 2), 2);
  assert.equal(utf16ToCodePoint(text, 4), 3);
  assert.equal([...text][2], "\u{1f600}");
});

test("an emoji counts as two UTF-16 units", () => {
  const text = "Ada 😀 Lovelace";
  assert.equal(codePointToUtf16(text, 0), 0);
  assert.equal(codePointToUtf16(text, 4), 4);
  assert.equal(codePointToUtf16(text, 5), 6);
  assert.equal(text.slice(4, 6), "😀");
  assert.equal(codePointToUtf16(text, [...text].length), text.length);
});

test("a disabled preview returns the sample unchanged", () => {
  const out = previewRedaction(sample, names, false);
  assert.equal(out.available, false);
  assert.equal(out.text, sample);
  assert.deepEqual(out.counts, []);
});

test("an enabled preview replaces the name and counts it", () => {
  const out = previewRedaction(sample, names, true);
  assert.equal(out.available, true);
  assert.equal(out.text, "[name] lives on Pine Street.");
  assert.deepEqual(out.counts, [{ type: "name", count: 1 }]);
  assert.equal(out.text.includes("Ada"), false);
});

test("a recogniser that throws leaves the text unchanged", () => {
  const broken: RedactionRecognizer = () => {
    throw new Error("recogniser unavailable");
  };
  const out = previewRedaction(sample, broken, true);
  assert.equal(out.available, false);
  assert.equal(out.text, sample);
});

function runCli(args: string[], stdin?: string): string {
  const run = spawnSync("node", ["scripts/dev/redaction-preview/redaction-preview.mjs", ...args], {
    input: stdin,
    encoding: "utf8",
  });
  return run.stdout;
}

test("the cli reports unavailable without echoing the input", () => {
  const line = "the quick brown fox";
  const out = runCli(["--unavailable"], line);
  assert.match(out, /^status: unavailable\n/);
  assert.equal(out.includes(line), false);
});

test("a missing model directory is unavailable and prints no input", () => {
  const line = "the quick brown fox";
  const out = runCli(["--model", "/tmp/no-such-redaction-model"], line);
  assert.match(out, /^status: unavailable\n/);
  assert.match(out, /reason: model directory/);
  assert.equal(out.includes(line), false);
});

test("a directory without the model files is unavailable", () => {
  const dir = mkdtempSync(join(tmpdir(), "redaction-model-"));
  const line = "the quick brown fox";
  try {
    const out = runCli(["--model", dir], line);
    assert.match(out, /^status: unavailable\n/);
    assert.match(out, /reason: model directory/);
    assert.equal(out.includes(line), false);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("a model directory with a broken tokenizer fails and prints no input", () => {
  const dir = mkdtempSync(join(tmpdir(), "redaction-model-"));
  const line = "the quick brown fox";
  try {
    for (const name of [
      "tokenizer.json",
      "labels.json",
      "model_int8.onnx",
      "model_int8.onnx_data",
    ]) {
      spawnSync("sh", ["-c", `printf '{}\n' > "$1"`, "sh", join(dir, name)]);
    }
    const out = runCli(["--model", dir], line);
    assert.match(out, /^status: failed\n/);
    assert.match(out, /reason: tokenizer/);
    assert.equal(out.includes(line), false);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("a local model that finds a span reports evaluated and hides the input", (t) => {
  const modelDir = process.env.REDACTION_MODEL_DIR;
  if (!modelDir) {
    t.skip("REDACTION_MODEL_DIR is not set");
    return;
  }
  const line = "Zhang lives in Haidian";
  const out = runCli(["--model", modelDir], line);
  assert.match(out, /^status: evaluated\n/);
  const spans = Number(out.match(/^spans: (\d+)$/m)?.[1] ?? "0");
  assert.equal(spans > 0, true);
  assert.equal(out.includes(line), false);
});

test("a local model that finds nothing reports evaluated with zero spans", (t) => {
  const modelDir = process.env.REDACTION_MODEL_DIR;
  if (!modelDir) {
    t.skip("REDACTION_MODEL_DIR is not set");
    return;
  }
  const line = "The weather is fine today.";
  const out = runCli(["--model", modelDir, "--show-text"], line);
  assert.match(out, /^status: evaluated\n/);
  assert.match(out, /^spans: 0$/m);
  assert.equal(out.includes("text:"), false);
  assert.equal(out.includes(line), false);
});

test("no model counts the copied rules and does not print the input", () => {
  const line = ["ada", "example.com"].join("@");
  const out = runCli([], "write to " + line + " today");
  assert.match(out, /^status: ok\n/);
  assert.match(out, /count: email 1/);
  assert.equal(out.includes(line), false);
});

test("a non-numeric model offset fails instead of returning the input", () => {
  const out = previewRedaction(
    "keep hidden",
    () => [{ type: "name", start: Number.NaN, end: 4 }],
    true
  );
  assert.equal(out.text, "keep hidden");
  assert.deepEqual(out.counts, []);
});

test("reset clears the counts and keeps the switch", () => {
  const preview = new RedactionPreview();
  preview.enable();
  preview.note("email", 1);
  preview.reset();
  assert.equal(preview.enabled, true);
  assert.deepEqual(preview.summary(), []);
});
