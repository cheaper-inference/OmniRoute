import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";

async function runtime(t: TestContext) {
  const root = mkdtempSync(join(tmpdir(), "runtime-build-"));
  const previous = process.env.OMNIROUTE_BUILD_SHA;
  delete process.env.OMNIROUTE_BUILD_SHA;
  t.after(() => {
    if (previous === undefined) delete process.env.OMNIROUTE_BUILD_SHA;
    else process.env.OMNIROUTE_BUILD_SHA = previous;
    rmSync(root, { recursive: true, force: true });
  });

  // Each simulated startup needs a fresh module-level cache.
  const url = new URL("../../src/lib/monitoring/buildSha.ts", import.meta.url);
  url.searchParams.set("scenario", t.name);
  const { readRunningBuildSha }: typeof import("../../src/lib/monitoring/buildSha.ts") =
    await import(url.href);
  function stamp(directory: string, value: string) {
    mkdirSync(join(root, directory), { recursive: true });
    writeFileSync(join(root, directory, "BUILD_SHA"), value);
  }
  return { stamp, read: () => readRunningBuildSha(root) };
}

test("runtime prefers a trimmed environment SHA and retains it after startup", async (t) => {
  const { stamp, read } = await runtime(t);
  stamp("dist", "abc1234");
  process.env.OMNIROUTE_BUILD_SHA = "  def5678\n";
  assert.equal(read(), "def5678");
  delete process.env.OMNIROUTE_BUILD_SHA;
  assert.equal(read(), "def5678");
});

test("distribution SHA takes precedence over standalone and root files", async (t) => {
  const { stamp, read } = await runtime(t);
  process.env.OMNIROUTE_BUILD_SHA = " ";
  stamp(".", "aaa1111");
  stamp(".build/next/standalone", "bbb2222");
  stamp("dist", "ccc3333\n");
  assert.equal(read(), "ccc3333");
});

test("an empty distribution file falls through to the standalone SHA", async (t) => {
  const { stamp, read } = await runtime(t);
  stamp("dist", "\n");
  stamp(".build/next/standalone", "bbb2222\n");
  stamp(".", "aaa1111");
  assert.equal(read(), "bbb2222");
});

test("runtime reads the root SHA when package directories are absent", async (t) => {
  const { stamp, read } = await runtime(t);
  stamp(".", "aaa1111\n");
  assert.equal(read(), "aaa1111");
});

test("a missing build identity stays unknown even if a file appears later", async (t) => {
  const { stamp, read } = await runtime(t);
  assert.equal(read(), null);
  stamp("dist", "abc1234");
  assert.equal(read(), null);
});
