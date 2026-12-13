import { stripVTControlCharacters } from "node:util";

type Data = Record<string, unknown>;
type Outcome =
  "passed" | "check_failed" | "check_incomplete" | "execution_metadata_missing" | "outcome_unknown";

// Claude reports shell failures on the first line of PostToolUseFailure.error.
// An absent or conflicting exit status is never positive evidence.
function exitStatus(data: Data, error?: string) {
  const line = /^Exit code (\d{1,9})(?:\r?\n|$)/.exec(error ?? "");
  const supplied = [data.exitCode, data.exit_code, line ? Number(line[1]) : undefined].filter(
    (value) => value !== undefined
  );
  if (!supplied.length) return undefined;
  const code = supplied[0];
  return typeof code === "number" && Number.isSafeInteger(code) && supplied.every((v) => v === code)
    ? code
    : null;
}

function unresolved(data: Data) {
  return (
    data.backgroundTaskId ||
    data.signal ||
    data.timedOut ||
    data.cancelled ||
    data.canceled ||
    (data.status !== undefined &&
      !["completed", "success", "succeeded", "passed", "ok"].includes(String(data.status)))
  );
}

export function checkResult(
  command: string,
  data: Data,
  failure: boolean,
  error?: string
): Outcome {
  const code = exitStatus(data, error);
  if (code === null || unresolved(data)) return "outcome_unknown";
  if (code === undefined) return failure ? "outcome_unknown" : "execution_metadata_missing";
  if (code !== 0) return "check_failed";
  if (failure || error) return "outcome_unknown";
  const output = [data.stdout, data.stderr].filter((v) => v !== undefined);
  if (output.some((v) => typeof v !== "string") || data.truncated || data.isTruncated)
    return "check_incomplete";
  return completeSummary(command, output) ? "passed" : "check_incomplete";
}

const contrary =
  /^(?:not ok\b|bail out!|fail\b|error:|no test(?:s| files)\b)|\b[1-9]\d* (?:failed|cancelled|canceled|ignored|pending|skipped|todo|filtered out)\b|\b(?:cancelled|canceled|skipped|todo|fail) [1-9]\d*\b|\[\d+ characters truncated\]/i;
const reporters = [
  { marker: /^(?:#|ℹ) (?:tests|suites|pass|fail|cancelled|skipped|todo)\b/, parse: nodeSummary },
  { marker: /^test result:/, parse: cargoSummary },
  { marker: /^(?:Test Files|Test Suites|Tests)\b/, parse: jsSummary },
  { marker: /^(?:=+ )?\d+ passed in /, parse: pytestSummary },
];

function expectedReporter(command: string) {
  if (/^node(?:\.exe)?\s/.test(command) && /(?:^|\s)--test(?:\s|$)/.test(command))
    return nodeSummary;
  if (/^cargo(?:\.exe)?\s+test\b/.test(command)) return cargoSummary;
  if (/^(?:npx\s+)?(?:jest|vitest)\b/.test(command)) return jsSummary;
  if (/^pytest\b/.test(command)) return pytestSummary;
}

// A wrapper such as npm can select different runners. Require one complete
// report on a single stream. Neither stream may contradict it.
function completeSummary(command: string, output: unknown[]) {
  let accepted = false;
  const expected = expectedReporter(command);
  for (const stream of output) {
    if (typeof stream !== "string" || stream.length > 1024 * 1024) return false;
    const lines = stripVTControlCharacters(stream)
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    if (lines.some((line) => contrary.test(line))) return false;
    for (const { marker, parse } of reporters) {
      if (!lines.some((line) => marker.test(line))) continue;
      if (accepted || (expected && expected !== parse) || !parse(lines)) return false;
      accepted = true;
    }
  }
  return accepted;
}

function nodeSummary(lines: string[]) {
  const start = lines.findIndex((line) =>
    /^(?:#|ℹ) (?:tests|suites|pass|fail|cancelled|skipped|todo)\b/.test(line)
  );
  if (start < 0) return false;
  const prefix = lines[start][0] + " ";
  const total = /^(?:#|ℹ) tests ([1-9]\d{0,8})$/.exec(lines[start])?.[1];
  if (!total) return false;
  let cursor = start + 1;
  if (lines[cursor]?.startsWith(prefix) && /^(?:#|ℹ) suites \d{1,9}$/.test(lines[cursor])) cursor++;
  for (const row of ["pass " + total, "fail 0", "cancelled 0", "skipped 0", "todo 0"]) {
    if (lines[cursor++] !== prefix + row) return false;
  }
  return (
    cursor === lines.length ||
    (cursor === lines.length - 1 &&
      lines[cursor].startsWith(prefix) &&
      /^(?:#|ℹ) duration_ms \d{1,12}(?:\.\d{1,12})?$/.test(lines[cursor]))
  );
}

function cargoSummary(lines: string[]) {
  let expected: number | undefined;
  let total = 0;
  for (const line of lines) {
    if (/^running\b/.test(line)) {
      const count = /^running (\d{1,9}) tests?$/.exec(line);
      if (!count || expected !== undefined) return false;
      expected = Number(count[1]);
    } else if (/^test result:/.test(line)) {
      const result =
        /^test result: ok\. (\d{1,9}) passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in \d{1,9}(?:\.\d{1,9})?s$/.exec(
          line
        );
      if (!result || Number(result[1]) !== expected) return false;
      total += expected;
      expected = undefined;
    }
  }
  // Cargo also emits empty harnesses for targets such as doctests.
  return expected === undefined && total > 0;
}

function jsSummary(lines: string[]) {
  const totals = lines.filter((line) => /^(?:Test Files|Test Suites|Tests)\b/.test(line));
  if (totals.length !== 2) return false;
  const [suites, tests] = totals;
  return (
    (/^Test Files\s+([1-9]\d{0,8}) passed \(\1\)$/.test(suites) &&
      /^Tests\s+([1-9]\d{0,8}) passed \(\1\)$/.test(tests)) ||
    (/^Test Suites:\s+([1-9]\d{0,8}) passed, \1 total$/.test(suites) &&
      /^Tests:\s+([1-9]\d{0,8}) passed, \1 total$/.test(tests))
  );
}

function pytestSummary(lines: string[]) {
  const summaries = lines.filter((line) => /^(?:=+ )?\d+ passed\b/.test(line));
  if (summaries.length !== 1 || summaries[0] !== lines.at(-1)) return false;
  const result = /^(?:(=+) )?([1-9]\d{0,8}) passed in \d{1,9}(?:\.\d{1,9})?s(?: (=+))?$/.exec(
    summaries[0]
  );
  if (!result || Boolean(result[1]) !== Boolean(result[3])) return false;
  return lines.every(
    (line) =>
      !line.startsWith("collected ") || /^collected (\d+) items?$/.exec(line)?.[1] === result[2]
  );
}
