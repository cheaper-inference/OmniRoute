import test from "node:test";
import type { TestContext } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const { runUpdateCommand } = await import("../../bin/cli/commands/update.mjs");
const pkg = JSON.parse(readFileSync(new URL("../../package.json", import.meta.url), "utf8"));
const releaseLink = `Changelog: ${pkg.repository.url}/releases/tag/v3.8.99`;

/** Runs `update --changelog` with an npm that answers `view omniroute changelog` as told. */
async function changelogOutput(t: TestContext, onChangelog: string) {
  const fakeBin = mkdtempSync(path.join(tmpdir(), "omniroute-cli-update-changelog-"));
  const origPath = process.env.PATH;
  t.after(() => {
    if (origPath === undefined) delete process.env.PATH;
    else process.env.PATH = origPath;
    rmSync(fakeBin, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  });
  writeFileSync(
    path.join(fakeBin, "npm"),
    `#!/bin/sh\nif [ "$3" = "version" ]; then echo "3.8.99"; exit 0; fi\n${onChangelog}\n`,
    { mode: 0o755 }
  );
  process.env.PATH = fakeBin + path.delimiter + (origPath ?? "");
  const lines: string[] = [];
  t.mock.method(console, "log", (...args: unknown[]) => {
    lines.push(args.map(String).join(" "));
  });
  assert.equal(await runUpdateCommand({ changelog: true }), 0);
  return lines;
}

test("update --changelog links to this repository when npm has no changelog field", async (t) => {
  assert.deepEqual(await changelogOutput(t, "exit 0"), [releaseLink]);
});

test("update --changelog links to this repository when the changelog lookup fails", async (t) => {
  assert.deepEqual(await changelogOutput(t, "exit 1"), [releaseLink]);
});

test("update --changelog prints the changelog when npm has one", async (t) => {
  assert.deepEqual(await changelogOutput(t, 'echo "3.8.99: fixes"'), ["3.8.99: fixes"]);
});
