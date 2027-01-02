/**
 * Score the frozen set against one local model directory.
 *
 * A predicted span matches only when type, start and end are equal.
 * A line the model did not score is counted as not run, never as zero.
 * Prints no source text.
 */
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

function utf16ToCodePoint(text, units) {
  let seen = 0;
  let codePoints = 0;
  for (const char of text) {
    if (seen === units) return codePoints;
    seen += char.codePointAt(0) > 0xffff ? 2 : 1;
    codePoints += 1;
  }
  return codePoints;
}

const here = dirname(fileURLToPath(import.meta.url));
const modelDir = process.argv[2];
const setName = process.argv[3] ?? "../redaction-eval-set.json";
const truthName = process.argv[4] ?? "../redaction-eval-truth-v2.json";
const set = JSON.parse(readFileSync(join(here, setName), "utf8"));
const truth = JSON.parse(readFileSync(join(here, truthName), "utf8"));
const truthById = Object.fromEntries(truth.lines.map((line) => [line.id, line.spans]));
let matched = 0;
let predicted = 0;
let expected = 0;
let notRun = 0;
const started = Date.now();
for (const line of set.lines) {
  line.spans = truthById[line.id];
  const tokenized = spawnSync("python3", [join(here, "redaction-tokenize.py"), modelDir], {
    input: line.text,
    encoding: "utf8",
  });
  if (tokenized.status !== 0) {
    notRun += 1;
    process.stdout.write(`${line.id} not-run tokenizer\n`);
    continue;
  }
  const inferred = spawnSync(
    "node",
    ["--import", "tsx/esm", join(here, "redaction-infer.mjs"), modelDir],
    {
      input: JSON.stringify({ text: line.text, rows: JSON.parse(tokenized.stdout).rows }),
      encoding: "utf8",
    }
  );
  if (inferred.status !== 0) {
    notRun += 1;
    process.stdout.write(`${line.id} not-run model\n`);
    continue;
  }
  expected += line.spans.length;
  const got = [];
  for (const row of inferred.stdout.split("\n")) {
    if (!row || row === "spans: 0") continue;
    const [type, start, end, score] = row.split(" ");
    got.push({
      type,
      start: utf16ToCodePoint(line.text, Number(start)),
      end: utf16ToCodePoint(line.text, Number(end)),
      score: Number(score),
    });
  }
  predicted += got.length;
  const used = new Set();
  for (const want of line.spans) {
    const hit = got.findIndex(
      (span, index) =>
        !used.has(index) &&
        span.type === want.type &&
        span.start === want.start &&
        span.end === want.end
    );
    if (hit >= 0) {
      used.add(hit);
      matched += 1;
    }
  }
  const summary = got
    .map((span) => `${span.type}:${span.start}-${span.end}@${span.score.toFixed(3)}`)
    .join(",");
  process.stdout.write(
    `${line.id} predicted ${got.length} matched ${[...used].length} ${summary}\n`
  );
}
const elapsed = Date.now() - started;
process.stdout.write(
  `matched ${matched} predicted ${predicted} expected ${expected} not-run ${notRun} ms ${elapsed}\n`
);
if (expected === 0) {
  process.stdout.write("precision unavailable recall unavailable\n");
} else {
  const precision = predicted ? matched / predicted : 0;
  const recall = matched / expected;
  process.stdout.write(`precision ${precision.toFixed(3)} recall ${recall.toFixed(3)}\n`);
}
