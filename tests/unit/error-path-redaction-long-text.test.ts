import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import {
  redactErrorPaths,
  stripErrorStackTail,
  stripRecognizedErrorStackTail,
} from "../../open-sse/utils/errorPathRedaction.ts";

const REDACTED: Array<[text: string, expected: string]> = [
  // A folder after a backslash is a path when the token goes on, or with a file extension.
  ["open \\reports\\2026\\sales failed", "open <path> failed"],
  ["open '\\reports\\sales' failed", "open '<path>' failed"],
  ["open \\sales.csv failed", "open <path> failed"],
  ["open \\Temp failed", "open <path> failed"],
  ["open \\reports failed", "open \\reports failed"],
  ["open \\reports\\ failed", "open \\reports\\ failed"],
  ["open \\reports failed, see \\notes too", "open \\reports failed, see \\notes too"],
  // A path only starts at a boundary.
  ["a/b/c stays, path=/srv/app/a.ts:1:2, retry", "a/b/c stays, path=<path>, retry"],
  // Prose ends a path, unless a later token has a separator.
  ["read /home/a/notes failed when idle", "read <path> failed when idle"],
  ["read /home/a/my notes failed when opening docs/july", "read <path>"],
  ["read /home/a/notes failed but docs/july failed when idle", "read <path> failed when idle"],
  [
    "read /home/a/notes failed, then GET /v1/models failed",
    "read <path> failed, then GET /v1/models failed",
  ],
];

for (const [text, expected] of REDACTED) {
  test(`redactErrorPaths: ${text}`, () => {
    assert.equal(redactErrorPaths(text), expected);
  });
}

// Written with \n for a line break; the serialized form keeps the backslash.
const STACKS: Array<[text: string, expected: string]> = [
  ["stopped\n\n  \r\n at run (/srv/app/a.ts:1:2)", "stopped"],
  ["stopped\nretry\nrun@/srv/app/a.ts:1:2", "stopped\nretry"],
  ["stopped\nrun@home next\nrun@/x/a.ts:1:2.", "stopped\nrun@home next"],
  ["one\n\n\ntwo\n\nthree", "one\n\n\ntwo\n\nthree"],
];
const serialized = (text: string) => JSON.stringify(text).slice(1, -1);

for (const [text, expected] of STACKS) {
  test(`stack frames are cut from ${serialized(text)}`, () => {
    assert.equal(stripRecognizedErrorStackTail(text), expected);
    assert.equal(stripErrorStackTail(serialized(text)), serialized(expected));
  });
}

test("long error texts with many separators are cleaned within the limit", () => {
  const fixture = fileURLToPath(
    new URL("./fixtures/error-path-redaction-long-text.fixture.ts", import.meta.url)
  );
  // A child process, so that the test can stop it. The limit is many times what the texts
  // need, and each of them alone goes past it when the search starts over at every separator.
  const child = spawnSync(process.execPath, ["--import", "tsx/esm", fixture], {
    encoding: "utf8",
    timeout: 60_000,
    killSignal: "SIGKILL",
  });
  const result = /^RESULT (.*)$/m.exec(child.stdout ?? "")?.[1];
  assert.ok(result, `no answer (${child.signal ?? child.status}): ${child.stderr?.slice(-2_000)}`);
  assert.deepEqual(
    JSON.parse(result),
    [150_000, 150_000, 337_491, 192_856, 6, 150_000, 147_948, 150_000]
  );
});
