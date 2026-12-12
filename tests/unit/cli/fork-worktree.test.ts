import assert from "node:assert/strict";
import { execFile, execFileSync } from "node:child_process";
import {
  existsSync,
  chmodSync,
  statSync,
  renameSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  symlinkSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { promisify } from "node:util";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import {
  createWorktree,
  previewWorktree,
  readWorktree,
  restoreWorktree,
} from "../../../bin/cli/fork/worktree.ts";
import { nativePath } from "../../../bin/cli/fork/git.ts";

import { buildSafeCliLaunchEnv } from "../../../bin/cli/launch-env.mjs";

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
const { prepareLaunch, launch } = await import("../../../bin/cli/fork/launch.ts");

function git(cwd: string, ...args: string[]) {
  return execFileSync("git", ["-c", "core.longpaths=true", ...args], {
    cwd,
    env: buildSafeCliLaunchEnv(),
    encoding: "utf8",
    stdio: "pipe",
  }).trim();
}

function fixture(t: TestContext) {
  const base = mkdtempSync(join(tmpdir(), "fork-"));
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

function change(cwd: string) {
  writeFileSync(join(cwd, "note.txt"), "updated\n");
  git(cwd, "update-index", "note.txt");
  writeFileSync(join(cwd, "note.txt"), "updated\nnew\n");
  unlinkSync(join(cwd, "delete.txt"));
  writeFileSync(join(cwd, "文章 space.txt"), "hello\n");
  writeFileSync(join(cwd, "leave.txt"), "extra\n");
}

function source(cwd: string) {
  return [
    git(cwd, "rev-parse", "HEAD"),
    git(cwd, "diff", "HEAD"),
    git(cwd, "diff", "--cached"),
    readdirSync(cwd),
    readFileSync(join(cwd, ".git/index")),
  ];
}

test("clean fork preserves index and files, checks the exact remote ref despite a local namesake", (t) => {
  const o = fixture(t);
  const { cwd } = o;
  change(cwd);
  git(cwd, "symbolic-ref", "refs/remotes/origin/HEAD", "refs/remotes/origin/main");
  git(cwd, "update-ref", "refs/remotes/origin/main", "HEAD");
  const before = source(cwd);
  const opts = { ...o, compare: "origin" };
  const plan = previewWorktree(opts);
  assert.equal(plan.pending.files, 4);
  assert.equal(plan.selected.files, 0);
  assert.equal(plan.comparison?.ref, "refs/remotes/origin/main");
  assert.equal(plan.comparison?.head, before[0]);
  assert.equal(existsSync(o.destination), false);
  const result = createWorktree(opts, plan.confirmation);
  assert.equal(result.state, "ready");
  assert.equal(result.tracked, 3);
  assert.equal(git(o.destination, "status", "--porcelain"), "");
  assert.deepEqual(source(cwd), before);
});

test("only approved worktree versions, including a deletion and an untracked file, are transferred", (t) => {
  const o = { ...fixture(t), include: ["note.txt", "delete.txt", "文章 space.txt"] };
  change(o.cwd);
  const before = source(o.cwd);
  const plan = previewWorktree(o);
  assert.deepEqual(plan.selected, { files: 3, added: 3, removed: 2 });
  const result = createWorktree(o, plan.confirmation);
  assert.equal(result.state, "ready");
  assert.equal(git(o.destination, "diff", "--numstat", "HEAD"), "0\t1\tdelete.txt\n2\t1\tnote.txt");
  assert.equal(readFileSync(join(o.destination, "文章 space.txt"), "utf8"), "hello\n");
  assert.equal(existsSync(join(o.destination, "leave.txt")), false);
  assert.deepEqual(source(o.cwd), before);
  writeFileSync(join(o.destination, "note.txt"), "local edit\n");
  assert.equal(readWorktree(o).state, "changed");
  assert.throws(() => restoreWorktree(o));
  assert.equal(readFileSync(join(o.destination, "note.txt"), "utf8"), "local edit\n");
});

test("Git must be available, the remote must exist and the destination must be outside all worktrees", (t) => {
  const o = fixture(t);
  assert.throws(() => previewWorktree({ ...o, cwd: tmpdir() }));
  assert.throws(() => previewWorktree({ ...o, compare: "missing" }));
  assert.throws(() => previewWorktree({ ...o, destination: join(o.cwd, "nested") }));
  assert.throws(() => previewWorktree({ ...o, name: "../no" }));
  git(o.cwd, "worktree", "add", "--detach", o.destination);
  assert.throws(() => previewWorktree(o));
  assert.throws(() => previewWorktree({ ...o, destination: join(o.destination, "nested") }));
  assert.equal(readFileSync(join(o.destination, "note.txt"), "utf8"), "old\n");
});

test("stale base, selected bytes or branch identity require fresh review", (t) => {
  const o = { ...fixture(t), include: ["note.txt"] };
  change(o.cwd);
  const plan = previewWorktree(o);
  writeFileSync(join(o.cwd, "note.txt"), "updated\nabc\n");
  assert.throws(() => createWorktree(o, plan.confirmation));
  const again = previewWorktree(o);
  git(o.cwd, "branch", "elsewhere");
  git(o.cwd, "symbolic-ref", "HEAD", "refs/heads/elsewhere");
  assert.throws(() => createWorktree(o, again.confirmation));
  const latest = previewWorktree(o);
  git(o.cwd, "update-ref", "-d", "refs/heads/elsewhere");
  assert.throws(() => createWorktree(o, latest.confirmation));
  assert.equal(existsSync(o.destination), false);
});

test("private and generated paths, nested repositories and symbolic links are ineligible", (t) => {
  const o = fixture(t);
  for (const dir of [".claude", "target", "nested"]) mkdirSync(join(o.cwd, dir));
  git(join(o.cwd, "nested"), "init", "--initial-branch=main");
  const paths = [
    ".env.local",
    ".claude/settings.local.json",
    "target/asset.js",
    "nested/change",
    "ignore.disabled",
  ];
  for (const path of paths) writeFileSync(join(o.cwd, path), "private");
  if (process.platform !== "win32") {
    symlinkSync("note.txt", join(o.cwd, "link"));
    paths.push("link");
  }
  for (const item of [...paths, "../note.txt", "note.txt", ":(glob)*"])
    assert.throws(() => previewWorktree({ ...o, include: [item] }));
});

test("an interrupted checkout is retained, locked out and restored only after the lock is released", (t) => {
  const o = fixture(t);
  let lock = "";
  const plan = previewWorktree(o);
  assert.throws(() =>
    createWorktree(o, plan.confirmation, (phase) => {
      if (phase === "checkout") {
        assert.equal(readdirSync(join(o.dataDir, "desktop-activity")).length, 1);
        lock = join(git(o.destination, "rev-parse", "--absolute-git-dir"), "index.lock");
        writeFileSync(lock, "owned elsewhere");
      }
    })
  );
  assert.equal(readWorktree(o).state, "incomplete");
  assert.throws(() => restoreWorktree(o));
  assert.equal(readFileSync(lock, "utf8"), "owned elsewhere");
  unlinkSync(lock);
  const result = restoreWorktree(o);
  assert.equal(result.state, "ready");
  assert.equal(result.lastVerified?.head, plan.head);
  assert.deepEqual(readdirSync(join(o.dataDir, "desktop-activity")), []);
});

test("parallel branches stay independent and a partial transfer keeps its verified snapshot", (t) => {
  const o = fixture(t);
  change(o.cwd);
  const b = { ...o, name: "parallel", destination: o.destination + " 2", include: ["note.txt"] };
  const a = previewWorktree(o),
    next = previewWorktree(b);
  createWorktree(o, a.confirmation);
  assert.throws(() =>
    createWorktree(b, next.confirmation, (phase) => {
      if (phase === "transfer") throw Error("interrupted");
    })
  );
  assert.equal(readWorktree(b).lastVerified?.head, next.head);
  assert.equal(readWorktree(b).state, "incomplete");
  assert.equal(restoreWorktree(b).state, "ready");
  assert.equal(readWorktree(o).state, "ready");
  assert.notEqual(
    git(o.destination, "branch", "--show-current"),
    git(b.destination, "branch", "--show-current")
  );
});

test("Windows long drive paths and WSL paths remain platform-specific", () => {
  for (const drive of ["C", "D"]) {
    const path = drive + ":\\Path with spaces\\" + "X\\".repeat(160) + "日本";
    assert.equal(nativePath(path, "win32"), path);
    assert.throws(() => nativePath(path, "linux"));
  }
  assert.throws(() => nativePath("/mnt/c/repos", "win32"));
  assert.equal(nativePath("/mnt/c/repos", "linux"), "/mnt/c/repos");
});

test("chat only hands off a verified visible prefix to a fresh session, no Git required", async (t) => {
  const o = fixture(t);
  const handoff = join(o.cwd, "prefix.json");
  const turn = { role: "user", id: "turn", text: "test visible context" };
  const prefix = { version: 1, parentId: "parent", anchorId: "turn", turns: [turn] };
  writeFileSync(handoff, JSON.stringify(prefix));
  const opts = {
    cwd: tmpdir(),
    profile: "review",
    model: "example",
    handoff,
    baseUrl: "http://localhost:20128",
    apiKey: "fixture-value",
  };
  const plan = prepareLaunch(opts);
  assert.doesNotMatch(JSON.stringify(plan), /test visible context|fixture-value/);
  let called = false;
  const code = await launch(opts, plan.confirmation, async (input) => {
    assert.equal(input.env.ANTHROPIC_MODEL, "example");
    assert.equal(input.env.ANTHROPIC_AUTH_TOKEN, "fixture-value");
    assert.doesNotMatch(
      JSON.stringify(input.args),
      /test visible context|--resume|--fork-session|--worktree/
    );
    called = true;
    return 0;
  });
  assert.equal(code, 0);
  assert.ok(called);
  writeFileSync(handoff, JSON.stringify({ ...prefix, turns: [{ ...turn, text: "new" }] }));
  await assert.rejects(launch(opts, plan.confirmation, async () => 0));
  for (const turns of [
    [turn, turn],
    [turn, { ...turn, id: "later" }],
    [{ ...turn, role: "tool" }],
    [{ ...turn, approval: true }],
  ]) {
    writeFileSync(handoff, JSON.stringify({ ...prefix, turns }));
    assert.throws(() => prepareLaunch(opts));
  }
});

test("a fresh local preview never provisions a server key, including with global flags", async () => {
  const { shouldProvisionStorageKey } =
    await import("../../../bin/cli/utils/storageKeyProvision.mjs");
  const argv = ["node", "omniroute"];
  assert.equal(
    shouldProvisionStorageKey([...argv, "--output", "json", "--quiet", "fork", "worktree", "test"]),
    false
  );
  assert.equal(shouldProvisionStorageKey([...argv, "--context", "fork", "serve"]), true);
  assert.equal(shouldProvisionStorageKey([...argv, "--context=fork", "serve"]), true);
  assert.equal(shouldProvisionStorageKey([...argv, "--output=json", "fork", "chat"]), false);
  assert.equal(shouldProvisionStorageKey([...argv, "--", "fork", "status", "notes"]), false);
  assert.equal(shouldProvisionStorageKey([...argv, "--", "serve", "fork"]), true);
});

test("worktree launch checks the destination, selected profile and source identity again", async (t) => {
  const o = fixture(t);
  createWorktree(o, previewWorktree(o).confirmation);
  const options = {
    ...o,
    profile: "review",
    model: "example",
    apiKey: "fixture",
    baseUrl: "http://127.0.0.1:20128",
  };
  const plan = prepareLaunch(options);
  let called = false;
  const runner = async () => {
    called = true;
    return 0;
  };
  await assert.rejects(launch({ ...options, profile: "other" }, plan.confirmation, runner));
  git(o.cwd, "branch", "other");
  git(o.cwd, "symbolic-ref", "HEAD", "refs/heads/other");
  await assert.rejects(launch(options, plan.confirmation, runner));
  const next = prepareLaunch(options);
  writeFileSync(join(o.destination, "note.txt"), "different\n");
  await assert.rejects(launch(options, next.confirmation, runner));
  assert.equal(called, false);
});

test("unknown profile contexts and plain HTTP external gateways are rejected before launch", (t) => {
  const o = fixture(t);
  createWorktree(o, previewWorktree(o).confirmation);
  const options = { ...o, profile: "review", model: "example", baseUrl: "http://example.invalid" };
  assert.throws(() => prepareLaunch(options));
  assert.throws(() =>
    prepareLaunch({ ...options, context: "absent-fixture", baseUrl: "http://127.0.0.1:20128" })
  );
});

test("the startup hook checks session, source, directory and approval before delivering only visible text", async (t) => {
  const o = fixture(t);
  const handoff = join(o.cwd, "prefix.json");
  const prefix = {
    version: 1,
    parentId: "parent-id",
    anchorId: "turn-id",
    turns: [{ role: "user", id: "turn-id", text: "visible text" }],
  };
  writeFileSync(handoff, JSON.stringify(prefix));
  const options = {
    cwd: o.cwd,
    profile: "review",
    model: "example",
    handoff,
    apiKey: "fixture",
    baseUrl: "http://localhost:20128",
  };
  const preview = prepareLaunch(options);
  await launch(options, preview.confirmation, async ({ args, cwd }) => {
    const settings = JSON.parse(args[args.indexOf("--settings") + 1]);
    const hook = settings.hooks.SessionStart[0].hooks[0];
    const session_id = args[args.indexOf("--session-id") + 1];
    const event = { session_id, hook_event_name: "SessionStart", source: "startup", cwd };
    const run = (payload: object) =>
      JSON.parse(
        execFileSync(hook.command, hook.args, {
          cwd,
          encoding: "utf8",
          input: JSON.stringify(payload),
        })
      );
    const text = run(event).hookSpecificOutput.additionalContext;
    assert.match(text, /visible text/);
    assert.doesNotMatch(text, /parent-id|turn-id/);
    assert.equal(run({ ...event, session_id: "other" }).continue, false);
    assert.equal(run({ ...event, source: "resume" }).continue, false);
    assert.equal(run({ ...event, cwd: tmpdir() }).continue, false);
    writeFileSync(handoff, JSON.stringify({ ...prefix, parentId: "other" }));
    assert.equal(run(event).continue, false);
    return 0;
  });
});

test("two local controllers create different branches concurrently with long Unicode paths", async (t) => {
  const o = fixture(t);
  const before = source(o.cwd);
  const parent = join(
    o.dataDir,
    "deep 例".repeat(14),
    "different".repeat(12),
    "letters".repeat(14)
  );
  mkdirSync(parent, { recursive: true });
  const plans = ["alpha", "beta"].map((name) => {
    const opts = { ...o, name, destination: join(parent, "branch " + name) };
    return { opts, confirmation: previewWorktree(opts).confirmation };
  });
  const moduleUrl = new URL("../../../bin/cli/fork/worktree.ts", import.meta.url);
  const run = promisify(execFile);
  const children = await Promise.allSettled(
    plans.map(({ opts, confirmation }) =>
      run(
        process.execPath,
        [
          "--import",
          import.meta.resolve("tsx/esm"),
          "--input-type=module",
          "--eval",
          "const {createWorktree}=await import(process.argv[1]);createWorktree(JSON.parse(process.argv[2]),process.argv[3]);",
          moduleUrl.href,
          JSON.stringify(opts),
          confirmation,
        ],
        { env: buildSafeCliLaunchEnv(), timeout: 30000 }
      )
    )
  );
  assert.deepEqual(
    children.map((row) => row.status),
    ["fulfilled", "fulfilled"]
  );
  for (const { opts } of plans) assert.equal(readWorktree(opts).state, "ready");
  assert.deepEqual(source(o.cwd), before);
});

test("gitlinks stop preview before Git can create an empty submodule checkout", (t) => {
  const o = fixture(t);
  const parent = git(o.cwd, "rev-parse", "HEAD");
  execFileSync("git", ["fast-import", "--quiet"], {
    cwd: o.cwd,
    env: buildSafeCliLaunchEnv(),
    stdio: "pipe",
    input: [
      "commit refs/heads/main",
      "committer Tester <fixture@example.invalid> 1234567891 +0000",
      "data 4",
      "link",
      "from " + parent,
      "M 160000 " + parent + " nested",
      "",
      "done",
      "",
    ].join("\n"),
  });
  assert.throws(() => previewWorktree(o), /submodules/);
  assert.equal(existsSync(o.destination), false);
});

test("Git remote names with slashes work while redirects outside that remote are denied", (t) => {
  const o = { ...fixture(t), compare: "team/upstream" };
  const ref = "refs/remotes/team/upstream/main";
  git(o.cwd, "update-ref", ref, "HEAD");
  git(o.cwd, "symbolic-ref", "refs/remotes/team/upstream/HEAD", ref);
  assert.equal(previewWorktree(o).comparison?.ref, ref);
  git(o.cwd, "symbolic-ref", "refs/remotes/team/upstream/HEAD", "refs/heads/main");
  assert.throws(() => previewWorktree(o), /remote/);
  assert.throws(() => previewWorktree({ ...o, compare: "../other" }));
});

test("metadata cannot be redirected to the source checkout", (t) => {
  for (const subdir of ["worktree-forks", "desktop-activity"]) {
    const o = fixture(t);
    const approval = previewWorktree(o).confirmation;
    mkdirSync(o.dataDir);
    symlinkSync(o.cwd, join(o.dataDir, subdir), "junction");
    const before = source(o.cwd);
    assert.throws(() => createWorktree(o, approval), /storage/);
    assert.equal(existsSync(o.destination), false);
    assert.deepEqual(source(o.cwd), before);
  }
});

test("a recreated staged deletion has one delta against HEAD and leaves the original index untouched", (t) => {
  const o = { ...fixture(t), include: ["note.txt"] };
  git(o.cwd, "update-index", "--force-remove", "note.txt");
  writeFileSync(join(o.cwd, "note.txt"), "old\nnew\n");
  const before = source(o.cwd);
  const plan = previewWorktree(o);
  assert.deepEqual(plan.pending, { files: 1, added: 1, removed: 0 });
  assert.equal(plan.untracked, 0);
  assert.deepEqual(plan.selected, plan.pending);
  createWorktree(o, plan.confirmation);
  assert.equal(readFileSync(join(o.destination, "note.txt"), "utf8"), "old\nnew\n");
  assert.deepEqual(source(o.cwd), before);
});

test(
  "mode-only changes transfer even with Git core.filemode off on POSIX",
  { skip: process.platform === "win32" },
  (t) => {
    const o = { ...fixture(t), include: ["note.txt"] };
    git(o.cwd, "config", "core.filemode", "false");
    chmodSync(join(o.cwd, "note.txt"), 0o755);
    const plan = previewWorktree(o);
    assert.deepEqual(plan.selected, { files: 1, added: 0, removed: 0 });
    createWorktree(o, plan.confirmation);
    assert.equal(statSync(join(o.destination, "note.txt")).mode & 0o111, 0o111);
    assert.equal(readWorktree(o).state, "ready");
  }
);

test("a staged replacement fails safely and restore can retry without truncating the original", (t) => {
  for (const selected of ["note.txt", "文章 space.txt"]) {
    const o = { ...fixture(t), include: [selected] };
    change(o.cwd);
    assert.throws(() =>
      createWorktree(o, previewWorktree(o).confirmation, (phase) => {
        if (phase === "publish") throw Error("interrupted");
      })
    );
    assert.equal(readFileSync(join(o.destination, "note.txt"), "utf8"), "old\n");
    assert.equal(existsSync(join(o.destination, "文章 space.txt")), false);
    assert.equal(git(o.destination, "status", "--porcelain"), "");
    assert.equal(restoreWorktree(o).state, "ready");
  }
});

test("a competing destination edit is left intact during transfer and retry", (t) => {
  for (const selected of ["note.txt", "文章 space.txt"]) {
    const o = { ...fixture(t), include: [selected] };
    change(o.cwd);
    const competing = join(o.destination, selected);
    assert.throws(
      () =>
        createWorktree(o, previewWorktree(o).confirmation, (phase) => {
          if (phase === "publish") writeFileSync(competing, "other\n");
        }),
      /changed/
    );
    assert.throws(() => restoreWorktree(o), /changed/);
    assert.equal(readFileSync(competing, "utf8"), "other\n");
  }
});

test("status reports a busy index separately from edits", (t) => {
  const o = fixture(t);
  createWorktree(o, previewWorktree(o).confirmation);
  const lock = join(git(o.destination, "rev-parse", "--absolute-git-dir"), "index.lock");
  writeFileSync(lock, "other");
  assert.throws(() => readWorktree(o), /locked/);
  assert.equal(readFileSync(lock, "utf8"), "other");
});

test("reservation rechecks the confirmed parent immediately before Git runs", (t) => {
  const o = fixture(t);
  const parent = o.destination + " parent";
  mkdirSync(parent);
  o.destination = join(parent, "child");
  const plan = previewWorktree(o);
  assert.throws(
    () =>
      createWorktree(o, plan.confirmation, (phase) => {
        if (phase === "reserve") {
          renameSync(parent, parent + " old");
          mkdirSync(parent);
        }
      }),
    /stale/
  );
  assert.equal(existsSync(o.destination), false);
  assert.equal(git(o.cwd, "branch", "--list", "omni/example"), "");
});

test("restore recovers confirmed reservations before or after Git registration", (t) => {
  for (const interruption of ["register", "registered"]) {
    const o = fixture(t);
    assert.throws(() =>
      createWorktree(o, previewWorktree(o).confirmation, (phase) => {
        if (phase === interruption) throw Error("interrupted");
      })
    );
    assert.equal(readWorktree(o).state, "incomplete");
    assert.equal(restoreWorktree(o).state, "ready");
    assert.equal(git(o.cwd, "worktree", "list", "--porcelain").includes("locked"), false);
  }
});

test("restore never adopts a different owner's registered checkout", (t) => {
  const o = fixture(t);
  assert.throws(() =>
    createWorktree(o, previewWorktree(o).confirmation, (phase) => {
      if (phase === "registered") throw Error("interrupted");
    })
  );
  git(o.cwd, "worktree", "unlock", o.destination);
  git(o.cwd, "worktree", "lock", "--reason", "externally owned", o.destination);
  assert.throws(() => restoreWorktree(o), /changed/);
  assert.match(git(o.cwd, "worktree", "list", "--porcelain"), /externally owned/);
});

test("restore explains when the saved branch or base must be restored", (t) => {
  const o = fixture(t);
  assert.throws(() =>
    createWorktree(o, previewWorktree(o).confirmation, (phase) => {
      if (phase === "checkout") throw Error("interrupted");
    })
  );
  git(o.cwd, "branch", "other");
  git(o.cwd, "symbolic-ref", "HEAD", "refs/heads/other");
  assert.throws(() => restoreWorktree(o), /restoreSource/);
});

test("fork always checks its supported runtime without provisioning a server key", async () => {
  const { shouldValidateCliRuntime, shouldProvisionStorageKey } =
    await import("../../../bin/cli/utils/storageKeyProvision.mjs");
  const args = ["node", "cli", "--output", "json", "fork", "worktree", "sample"];
  assert.equal(shouldValidateCliRuntime(args), true);
  assert.equal(shouldProvisionStorageKey(args), false);
  assert.equal(shouldValidateCliRuntime(["node", "cli", "--help"]), false);
});
