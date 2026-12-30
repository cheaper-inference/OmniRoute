import { execFileSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import { buildSafeCliLaunchEnv } from "../../../bin/cli/launch-env.mjs";

export async function isolatedLauncher() {
  // The launcher's context store opens during import. Never hydrate the operator's profile in a test.
  const testData = mkdtempSync(join(tmpdir(), "fork-context-"));
  const isolated = {
    DATA_DIR: testData,
    OMNIROUTE_CONTEXT: "default",
    OMNIROUTE_CONTEXT_KEYCHAIN_DISABLED: "1",
  };
  const previous = new Map(Object.keys(isolated).map((k) => [k, process.env[k]]));
  Object.assign(process.env, isolated);
  test.after(() => {
    for (const [key, value] of previous) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
    rmSync(testData, { recursive: true, force: true });
  });
  return import("../../../bin/cli/fork/launch.ts");
}

export function git(cwd: string, ...args: string[]) {
  return execFileSync("git", ["-c", "core.longpaths=true", ...args], {
    cwd,
    env: buildSafeCliLaunchEnv(),
    encoding: "utf8",
    stdio: "pipe",
  }).trim();
}

export function fixture(t: TestContext) {
  const base = realpathSync(mkdtempSync(join(tmpdir(), "fork-")));
  t.after(() => rmSync(base, { recursive: true, force: true }));
  const cwd = join(base, "work 日本");
  const dataDir = join(base, "private");
  mkdirSync(cwd);
  git(cwd, "init", "--initial-branch=main");
  execFileSync("git", ["fast-import", "--quiet"], {
    cwd,
    env: buildSafeCliLaunchEnv(),
    stdio: "pipe",
    input: [
      "commit refs/heads/main",
      "committer Tester <fixture@example.invalid> 1234567890 +0000",
      "data 4",
      "test",
      "M 100644 inline note.txt",
      "data 4",
      "old\n",
      "M 100644 inline delete.txt",
      "data 2",
      "x\n",
      "M 100644 inline .gitignore",
      "data 11",
      "*.disabled\n",
      "",
      "done",
      "",
    ].join("\n"),
  });
  git(cwd, "read-tree", "HEAD");
  git(cwd, "checkout-index", "-a");
  return { cwd, dataDir, name: "example", destination: join(base, "other 🌿") };
}

export function change(cwd: string) {
  writeFileSync(join(cwd, "note.txt"), "updated\n");
  git(cwd, "update-index", "note.txt");
  writeFileSync(join(cwd, "note.txt"), "updated\nnew\n");
  unlinkSync(join(cwd, "delete.txt"));
  writeFileSync(join(cwd, "文章 space.txt"), "hello\n");
  writeFileSync(join(cwd, "leave.txt"), "extra\n");
}

export function source(cwd: string) {
  return [
    git(cwd, "rev-parse", "HEAD"),
    git(cwd, "diff", "HEAD"),
    git(cwd, "diff", "--cached"),
    readdirSync(cwd),
    readFileSync(join(cwd, ".git/index")),
  ];
}
