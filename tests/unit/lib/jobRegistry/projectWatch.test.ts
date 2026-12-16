import { test } from "node:test";
import { strict as assert } from "node:assert";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import {
  mkdirSync,
  writeFileSync,
  mkdtempSync,
  rmSync,
  renameSync,
  unlinkSync,
  symlinkSync,
} from "node:fs";
import * as worker from "../../../../src/lib/jobRegistry/projectWorker.ts";

test("watch untracked bytes, renames and staged changes while enforcing a bounded local scope", async (t) => {
  const dir = mkdtempSync(join(tmpdir(), "watch فارسی "));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const repo = join(dir, "fixture");
  mkdirSync(repo);
  const git = (...args: string[]) => execFileSync("git", args, { cwd: repo });
  git("init", "-q");
  const inspect = async () => (await worker.gitCheck(repo, Date.now() + 15000)).fingerprint;
  const initial = await inspect();
  const a = join(repo, "a.txt"),
    b = join(repo, "b.txt");
  writeFileSync(a, "hello");
  const first = await inspect();
  assert.ok(first);
  assert.notEqual(initial, first);
  assert.equal(await inspect(), first);
  writeFileSync(a, "world");
  const second = await inspect();
  assert.notEqual(second, first);
  renameSync(a, b);
  assert.notEqual(await inspect(), second);
  unlinkSync(b);
  assert.equal(await inspect(), initial);
  writeFileSync(a, "world");
  git("add", "a.txt");
  const staged = await inspect();
  assert.notEqual(staged, second);
  writeFileSync(a, "hello");
  git("add", "a.txt");
  assert.notEqual(await inspect(), staged);
  writeFileSync(join(repo, ".gitignore"), "ignored\n");
  const prior = await inspect();
  writeFileSync(join(repo, "ignored"), "ignored");
  assert.equal(await inspect(), prior);
  writeFileSync(b, Buffer.alloc(1024 * 1024 + 1));
  assert.equal(await inspect(), undefined);
  unlinkSync(b);
  if (process.platform !== "win32") {
    const outside = join(dir, "outside");
    writeFileSync(outside, "private");
    symlinkSync(outside, b);
    assert.equal(await inspect(), undefined);
  }
});
