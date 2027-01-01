import assert from "node:assert/strict";
import { access, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

test("backup rotation removes only the oldest excess file and its metadata per basename", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "backup-rotation-"));
  const previous = process.env.DATA_DIR;
  process.env.DATA_DIR = root;
  t.after(async () => {
    if (previous === undefined) delete process.env.DATA_DIR;
    else process.env.DATA_DIR = previous;
    await rm(root, { recursive: true, force: true });
  });

  const { createBackup } = await import("../../src/shared/services/backupService.ts");
  async function save(name: string, day: number) {
    const source = join(root, name);
    await writeFile(source, String(day));
    const backup = await createBackup("rotation", source, { at: new Date(Date.UTC(2026, 0, day)) });
    assert.ok(backup);
    return backup;
  }

  const other = await save("other.json", 1);
  const oldest = await save("settings.json", 2);
  const retained: string[] = [];
  for (const day of [6, 4, 5, 3]) retained.push(await save("settings.json", day));
  await access(oldest);
  await access(oldest + ".meta.json");
  retained.push(await save("settings.json", 7));

  await assert.rejects(access(oldest), { code: "ENOENT" });
  await assert.rejects(access(oldest + ".meta.json"), { code: "ENOENT" });
  assert.equal(await readFile(other, "utf8"), "1");
  await access(other + ".meta.json");
  for (const file of retained) {
    await access(file);
    await access(file + ".meta.json");
  }
});
