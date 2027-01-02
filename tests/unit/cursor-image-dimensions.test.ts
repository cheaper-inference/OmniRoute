import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const previousDataDir = process.env.DATA_DIR;
const dir = mkdtempSync(join(tmpdir(), "cursor-dimensions-"));
process.env.DATA_DIR = dir;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
test.after(() => {
  resetDbInstance();
  if (previousDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previousDataDir;
  rmSync(dir, { recursive: true, force: true });
});

const { sniffCursorImageDimensions, sniffCursorImageFormat } =
  await import("../../open-sse/utils/cursorImages.ts");

const cases = [
  ["png", "89504e470d0a1a0a0000000d494844520000012300000045"],
  ["gif", "47494638396123014500"],
  ["webp", "524946461600000057454250565038580a00000000000000220100440000"],
  ["jpeg", "ffd8ffc0000b0800450123"],
] as const;

for (const [format, header] of cases) {
  test(`sniffCursorImageDimensions reads a complete ${format} header only`, () => {
    const bytes = Buffer.from(header, "hex");
    assert.equal(sniffCursorImageFormat(bytes), format);
    assert.deepEqual(sniffCursorImageDimensions(bytes), { width: 291, height: 69 });

    const truncated = bytes.subarray(0, -1);
    assert.equal(sniffCursorImageFormat(truncated), format);
    assert.equal(sniffCursorImageDimensions(truncated), undefined);

    bytes[0] = 0;
    assert.equal(sniffCursorImageFormat(bytes), undefined);
    assert.equal(sniffCursorImageDimensions(bytes), undefined);
  });
}
