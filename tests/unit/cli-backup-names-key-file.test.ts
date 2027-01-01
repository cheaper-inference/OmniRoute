import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { runBackupCommand } from "../../bin/cli/commands/backup.mjs";

const KEY = ["sk", "test", "0000", "storage"].join("-");

async function backupOutput(
  envFiles: Record<string, string>,
  activeKey?: string,
  homeEnvFile?: string
) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-backup-key-"));
  const dataDir = path.join(root, "data");
  fs.mkdirSync(dataDir);
  fs.writeFileSync(path.join(dataDir, "settings.json"), "{}");
  const homeEnvPath = path.join(root, ".omniroute", ".env");
  if (homeEnvFile) {
    fs.mkdirSync(path.dirname(homeEnvPath));
    fs.writeFileSync(homeEnvPath, homeEnvFile);
  }
  for (const [name, text] of Object.entries(envFiles)) {
    fs.writeFileSync(path.join(dataDir, name), text);
  }
  const names = ["HOME", "DATA_DIR", "XDG_CONFIG_HOME", "STORAGE_ENCRYPTION_KEY"];
  const before = names.map((name) => [name, process.env[name]] as const);
  // HOME moves too: the command also looks in the default data folder under it.
  Object.assign(process.env, { HOME: root, DATA_DIR: dataDir });
  delete process.env.XDG_CONFIG_HOME;
  delete process.env.STORAGE_ENCRYPTION_KEY;
  if (activeKey) process.env.STORAGE_ENCRYPTION_KEY = activeKey;

  const lines: string[] = [];
  const log = console.log;
  console.log = (...args: unknown[]) => void lines.push(args.join(" "));
  try {
    assert.equal(await runBackupCommand({}), 0);
  } finally {
    console.log = log;
    for (const [name, value] of before) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
    fs.rmSync(root, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
  const output = lines.join("\n");
  assert.ok(!output.includes(KEY), "the key itself is never printed");
  return { output, dataDir, homeEnvPath };
}

test("backup names the .env file that holds the storage key", async () => {
  const { output, dataDir } = await backupOutput({
    ".env": `STORAGE_ENCRYPTION_KEY="${KEY}"\n`,
  });
  assert.ok(output.includes(path.join(dataDir, ".env")), output);
});

test("backup names server.env when .env holds no storage key", async () => {
  const { output, dataDir } = await backupOutput({
    ".env": "PORT=20128\nSTORAGE_ENCRYPTION_KEY=\n",
    "server.env": `STORAGE_ENCRYPTION_KEY=${KEY}\n`,
  });
  assert.ok(output.includes(path.join(dataDir, "server.env")), output);
  assert.ok(!output.includes(path.join(dataDir, ".env")), output);
});

test("backup names no file when the key in use comes from the environment only", async () => {
  const { output, dataDir } = await backupOutput(
    { ".env": "STORAGE_ENCRYPTION_KEY=sk-test-old\n" },
    KEY
  );
  assert.ok(!output.includes(path.join(dataDir, ".env")), output);
});

test("backup names the home .env only when the key in use came from it", async () => {
  const line = `STORAGE_ENCRYPTION_KEY=${KEY}\n`;
  const loaded = await backupOutput({}, KEY, line);
  assert.ok(loaded.output.includes(loaded.homeEnvPath), loaded.output);

  // No key in this process: another data folder's file says nothing about this one.
  const notLoaded = await backupOutput({}, undefined, line);
  assert.ok(!notLoaded.output.includes(notLoaded.homeEnvPath), notLoaded.output);
});
