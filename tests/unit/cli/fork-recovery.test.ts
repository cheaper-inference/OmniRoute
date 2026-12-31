import assert from "node:assert/strict";
import { execFile, spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { context } from "../../../bin/cli/fork/receipt.ts";
import {
  createWorktree,
  previewWorktree,
  readWorktree,
  restoreWorktree,
} from "../../../bin/cli/fork/worktree.ts";
import { buildSafeCliLaunchEnv } from "../../../bin/cli/launch-env.mjs";
import { nativeCoverageArgs } from "../../_helpers/nativeCoverageArgs.ts";
import { change, fixture, git, source } from "../../fixtures/cli/fork-project.ts";

function crash(options: ReturnType<typeof fixture>, phase: string) {
  const child = spawnSync(
    process.execPath,
    [
      ...nativeCoverageArgs(),
      "--import",
      "tsx/esm",
      fileURLToPath(new URL("../../fixtures/cli/fork-crash.ts", import.meta.url)),
      JSON.stringify(options),
      phase,
    ],
    { env: buildSafeCliLaunchEnv(), timeout: 30000, encoding: "utf8" }
  );
  assert.equal(child.status, 77, child.stderr);
}

test("hard exit before reservation releases only the abandoned worktree claim", (t) => {
  const o = fixture(t);
  const plan = previewWorktree(o);
  crash(o, "setup");
  const before = source(o.cwd);
  assert.equal(createWorktree(o, plan.confirmation).state, "ready");
  assert.deepEqual(source(o.cwd), before);
  assert.deepEqual(readdirSync(context(o).activity), []);
});

for (const phase of ["register", "registered", "publish", "linked", "verify", "receipt"]) {
  test(
    "hard exit at " + phase + " restores the one registered checkout and approved bytes",
    (t) => {
      const o = { ...fixture(t), include: ["note.txt", "文章 space.txt"] };
      change(o.cwd);
      const before = source(o.cwd);
      crash(o, phase);
      assert.equal(readWorktree(o).state, "incomplete");
      let contended = false;
      const result = restoreWorktree(o, (step) => {
        if (step !== "restore") return;
        assert.throws(() => restoreWorktree(o), /busy/);
        contended = true;
      });
      assert.equal(contended, true);
      assert.equal(result.state, "ready");
      assert.deepEqual(source(o.cwd), before);
      assert.deepEqual(readdirSync(context(o).activity), []);
      assert.equal(git(o.cwd, "worktree", "list", "--porcelain").split("worktree ").length, 3);
      assert.equal(readFileSync(join(o.destination, "note.txt"), "utf8"), "updated\nnew\n");
      assert.equal(readFileSync(join(o.destination, "文章 space.txt"), "utf8"), "hello\n");
      assert.equal(
        readdirSync(o.destination).some((name) => name.startsWith(".omni-")),
        false
      );
    }
  );
}

test("a hard exit and dirty checkout never permit a competing edit to be overwritten", (t) => {
  const o = { ...fixture(t), include: ["note.txt"] };
  change(o.cwd);
  crash(o, "verify");
  const edit = join(o.destination, "note.txt");
  writeFileSync(edit, "keep this edit\n");
  assert.throws(() => restoreWorktree(o), /changed/);
  assert.equal(readFileSync(edit, "utf8"), "keep this edit\n");
  assert.deepEqual(readdirSync(context(o).activity), []);
});

test("unknown owners, old locks and a live restart need review before a transition", (t) => {
  const o = fixture(t);
  const ctx = context(o);
  const code = previewWorktree(o).confirmation;
  mkdirSync(ctx.folder, { recursive: true });
  const oldLock = ctx.file + ".lock";
  writeFileSync(oldLock, "123");
  assert.throws(() => createWorktree(o, code), /review/);
  assert.equal(readFileSync(oldLock, "utf8"), "123");
  unlinkSync(oldLock);
  const restart = join(o.dataDir, "desktop-restart");
  mkdirSync(restart);
  const owner = join(restart, process.pid + "-e76c0e11-2761-40f9-9bae-341c763f500b");
  writeFileSync(owner, "");
  assert.throws(() => createWorktree(o, code), /restart/);
  assert.equal(existsSync(o.destination), false);
  assert.deepEqual(readdirSync(ctx.activity), []);
  unlinkSync(owner);
  crash(o, "setup");
  const claim = join(ctx.activity, readdirSync(ctx.activity)[0]);
  const generation = join(claim, readdirSync(claim)[0]);
  const record = JSON.parse(readFileSync(generation, "utf8"));
  assert.equal(record.phase, "setup");
  assert.equal(record.version, 1);
  assert.match(record.operation, /^[0-9a-f]{64}$/);
  assert.equal(generation, join(claim, record.generation));
  writeFileSync(generation, JSON.stringify({ ...record, pid: process.pid, start: null }));
  assert.throws(() => createWorktree(o, code), /busy|review/);
  writeFileSync(generation, "{}");
  assert.throws(() => createWorktree(o, code), /review/);
  assert.equal(readFileSync(generation, "utf8"), "{}");
  assert.equal(existsSync(o.destination), false);
});

test("a live successor keeps its own generation when an older release runs", (t) => {
  const ctx = context(fixture(t));
  let successor = "";
  assert.throws(
    () =>
      ctx.transition(() => {
        const claim = join(ctx.activity, readdirSync(ctx.activity)[0]);
        const saved = JSON.parse(readFileSync(join(claim, readdirSync(claim)[0]), "utf8"));
        renameSync(claim, join(ctx.folder, "previous"));
        mkdirSync(claim);
        const generation = randomUUID();
        successor = join(claim, generation);
        writeFileSync(successor, JSON.stringify({ ...saved, generation }));
      }),
    /review/
  );
  assert.equal(existsSync(successor), true);
});

test("a reused PID with another start time needs review before a retry", (t) => {
  const o = fixture(t);
  const ctx = context(o);
  crash(o, "setup");
  const claim = join(ctx.activity, readdirSync(ctx.activity)[0]);
  const file = join(claim, readdirSync(claim)[0]);
  const record = JSON.parse(readFileSync(file, "utf8"));
  writeFileSync(file, JSON.stringify({ ...record, pid: process.pid, start: "f".repeat(64) }));
  assert.throws(() => ctx.transition(() => assert.fail()), /review/);
  assert.equal(existsSync(file), true);
});

test("a replaced staging file after a hard exit stays in the checkout for review", (t) => {
  const o = { ...fixture(t), include: ["note.txt"] };
  change(o.cwd);
  crash(o, "publish");
  const name = readdirSync(o.destination).find((entry) => entry.startsWith(".omni-"));
  assert.ok(name);
  const file = join(o.destination, name);
  writeFileSync(file, "new data");
  assert.throws(() => restoreWorktree(o), /review/);
  assert.equal(readFileSync(file, "utf8"), "new data");
  assert.deepEqual(readdirSync(context(o).activity), []);
});

test("two simultaneous recoveries cannot create a second worktree", async (t) => {
  const o = fixture(t);
  crash(o, "register");
  const run = promisify(execFile);
  const restore = () =>
    run(
      process.execPath,
      [
        ...nativeCoverageArgs(),
        "--import",
        "tsx/esm",
        fileURLToPath(new URL("../../fixtures/cli/fork-crash.ts", import.meta.url)),
        JSON.stringify(o),
        "retry",
      ],
      { env: buildSafeCliLaunchEnv(), timeout: 30000 }
    );
  const replies = await Promise.allSettled([restore(), restore()]);
  assert.ok(replies.some((reply) => reply.status === "fulfilled"));
  assert.equal(readWorktree(o).state, "ready");
  assert.equal(git(o.cwd, "worktree", "list", "--porcelain").split("worktree ").length, 3);
  assert.deepEqual(readdirSync(context(o).activity), []);
});
