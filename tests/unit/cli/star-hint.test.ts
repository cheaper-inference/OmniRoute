import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { getLocale, setLocale } from "../../../bin/cli/i18n.mjs";
import { maybePrintStarHint } from "../../../bin/cli/starHint.mjs";
import { OMNIROUTE_REPO_URL } from "../../../src/shared/constants/projectLinks";

test("prints the localized repository link once per installation", (t) => {
  const locale = getLocale();
  setLocale("en");
  t.after(() => setLocale(locale));

  const dataDir = join(process.env.DATA_DIR!, "first-installation");
  const lines: string[] = [];
  const deps = { isTTY: true, dataDir, write: (line: string) => lines.push(line) };
  assert.equal(maybePrintStarHint({}, deps), true);
  assert.equal(maybePrintStarHint({}, deps), false);
  assert.deepEqual(lines, [
    `★ OmniRoute is free. If it helped, a star helps others find it: ${OMNIROUTE_REPO_URL}`,
  ]);
  assert.ok(existsSync(join(dataDir, ".star-hint-shown")));

  assert.equal(
    maybePrintStarHint({}, { ...deps, dataDir: join(dataDir, "other-installation") }),
    true
  );
});

test("leaves the hint available after quiet, structured, or non-TTY invocations", () => {
  const dataDir = join(process.env.DATA_DIR!, "suppressed");
  const write = () => assert.fail("unexpected star hint");
  for (const opts of [
    { json: true },
    { output: "json" },
    { output: "jsonl" },
    { output: "csv" },
    { quiet: true },
  ]) {
    assert.equal(maybePrintStarHint(opts, { isTTY: true, dataDir, write }), false);
  }
  assert.equal(maybePrintStarHint({}, { isTTY: false, dataDir, write }), false);
  assert.equal(existsSync(join(dataDir, ".star-hint-shown")), false);
});

test("a failure to claim the marker leaves command output alone", () => {
  const dataDir = join(process.env.DATA_DIR!, "marker-unavailable");
  mkdirSync(dataDir);
  const filePath = join(dataDir, "file");
  writeFileSync(filePath, "");

  assert.equal(
    maybePrintStarHint(
      {},
      {
        isTTY: true,
        dataDir: filePath,
        write: () => assert.fail("unexpected star hint"),
      }
    ),
    false
  );
});

test("table output shares the configured installation marker with explicit callers", (t) => {
  const root = mkdtempSync(join(tmpdir(), "star-hint-"));
  const previous = process.env.DATA_DIR;
  t.after(() => {
    if (previous === undefined) delete process.env.DATA_DIR;
    else process.env.DATA_DIR = previous;
    rmSync(root, { recursive: true, force: true });
  });

  const dataDir = join(root, "first");
  process.env.DATA_DIR = dataDir;
  const lines: string[] = [];
  t.mock.method(console, "log", (line: string) => lines.push(line));

  assert.equal(maybePrintStarHint({ output: "table" }, { isTTY: true }), true);
  assert.ok(existsSync(join(dataDir, ".star-hint-shown")));
  assert.equal(maybePrintStarHint({}, { isTTY: true, dataDir }), false);
  assert.equal(lines.length, 1);
  assert.ok(lines[0].includes(OMNIROUTE_REPO_URL));

  process.env.DATA_DIR = join(root, "second");
  assert.equal(maybePrintStarHint({}, { isTTY: true }), true);
  assert.deepEqual(lines, [lines[0], lines[0]]);
});
