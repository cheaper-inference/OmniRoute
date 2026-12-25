import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

test("chat requests answer when the provider returns a long error text", () => {
  const fixture = fileURLToPath(new URL("./fixtures/long-error-text.fixture.ts", import.meta.url));
  // A child process, so that the test can stop it. The limit is CPU time, which a busy machine
  // does not use up, and several times what the requests need.
  const child = spawnSync(
    "sh",
    ["-c", 'ulimit -t 300; exec "$@"', "sh", process.execPath, "--import", "tsx/esm", fixture],
    { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }
  );
  const result = /^RESULT (.*)$/m.exec(child.stdout ?? "")?.[1];
  assert.ok(result, `no answer (${child.signal ?? child.status}): ${child.stderr?.slice(-2_000)}`);
  assert.deepEqual(JSON.parse(result), {
    statuses: [400, 400, 400],
    calls: 3,
    matches: [false, true, false, false, false, false, false],
  });
});
