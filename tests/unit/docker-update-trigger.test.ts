import assert from "node:assert/strict";
import { mkdir, mkdtemp, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";

import {
  isTriggerDirWritable,
  writeDockerUpdateRequest,
} from "../../src/lib/system/dockerUpdateTrigger.ts";

async function temporaryDirectory(t: TestContext) {
  const dir = await mkdtemp(join(tmpdir(), "docker-trigger-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  return dir;
}

test("missing trigger directories use the nearest writable ancestor within the data directory", async (t) => {
  const dir = await temporaryDirectory(t);
  const missing = join(dir, "missing");
  const target = join(missing, "nested", "request.json");
  assert.equal(await isTriggerDirWritable(dir, target), true);
  assert.equal(await isTriggerDirWritable(missing, target), false);
  assert.deepEqual(await readdir(dir), []);
});

test("a non-directory component does not fall back to a writable parent", async (t) => {
  const dir = await temporaryDirectory(t);
  await writeFile(join(dir, "file"), "");
  assert.equal(await isTriggerDirWritable(dir, join(dir, "file", "nested", "request.json")), false);
});

test("a failed rename removes the temporary file and returns a fixed error", async (t) => {
  const dir = await temporaryDirectory(t);
  const target = join(dir, "request.json");
  await mkdir(target);
  t.mock.method(console, "error", () => {});
  assert.deepEqual(await writeDockerUpdateRequest(dir, target, "1.2.3"), {
    ok: false,
    error: "Failed to write the Docker update request file.",
  });
  assert.deepEqual(await readdir(dir), ["request.json"]);
});
