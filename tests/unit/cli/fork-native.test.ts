import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import { createWorktree, previewWorktree } from "../../../bin/cli/fork/worktree.ts";
import { fixture, isolatedLauncher } from "../../fixtures/cli/fork-project.ts";

const { prepareLaunch, launch } = await isolatedLauncher();

function localSession(t: TestContext) {
  const o = fixture(t);
  const home = join(o.dataDir, "home");
  const profile = "review";
  const cwd = o.cwd;
  const key = process.platform === "win32" ? "USERPROFILE" : "HOME";
  const saved = process.env[key];
  process.env[key] = home;
  t.after(() => {
    if (saved === undefined) delete process.env[key];
    else process.env[key] = saved;
  });
  const config = join(home, ".claude", "profiles", profile);
  const project = join(config, "projects", cwd.replace(/[^a-zA-Z0-9]/g, "-"));
  mkdirSync(project, { recursive: true });
  const resume = randomUUID();
  const file = join(project, resume + ".jsonl");
  const ids = [randomUUID(), randomUUID(), randomUUID(), randomUUID()];
  const turns = ids.map((uuid, index) => {
    const type = index % 2 ? "assistant" : "user";
    return {
      type,
      uuid,
      cwd,
      parentUuid: ids[index - 1] ?? null,
      sessionId: resume,
      isSidechain: false,
      entrypoint: "cli",
      message: {
        role: type,
        stop_reason: type === "assistant" ? "end_turn" : undefined,
        content: [{ type: "text", text: "synthetic private turn " + index }],
      },
    };
  });
  const encode = () => turns.map((row) => JSON.stringify(row)).join("\n") + "\n";
  writeFileSync(file, encode(), { mode: 0o600 });
  const options = {
    cwd,
    profile,
    model: "cx/gpt-6.2-astra",
    baseUrl: "http://127.0.0.1:20128",
    apiKey: "fixture-value",
    resume,
    resumeSessionAt: ids[1],
  };
  const client = () => ({
    command: "fixture-client",
    version: "2.1.346",
    help: "--resume --fork-session --session-id",
    identity: "a",
  });
  return { o, client, options, file, config, turns, encode };
}

test("native Claude fork binds the selected earlier assistant turn to an independent child", async (t) => {
  const { client, options, file, config, encode, turns } = localSession(t);
  const preview = prepareLaunch(options, client);
  assert.equal(preview.session, "native-fork");
  assert.equal(preview.parent?.boundary, options.resumeSessionAt);
  assert.doesNotMatch(JSON.stringify(preview), /synthetic private|fixture-value|\.jsonl/);
  let child = "";
  const code = await launch(
    options,
    preview.confirmation,
    async ({ command, args, cwd, env }) => {
      child = args[args.indexOf("--session-id") + 1];
      assert.equal(command, "fixture-client");
      assert.notEqual(child, options.resume);
      assert.equal(args[args.indexOf("--resume") + 1], file);
      assert.ok(args.includes("--fork-session"));
      assert.equal(args[args.indexOf("--resume-session-at") + 1], options.resumeSessionAt);
      assert.equal(cwd, options.cwd);
      assert.equal(env.CLAUDE_CONFIG_DIR, config);
      assert.equal(env.ANTHROPIC_MODEL, options.model);
      assert.equal(env.ANTHROPIC_AUTH_TOKEN, options.apiKey);
      assert.doesNotMatch(
        JSON.stringify(args),
        /synthetic private|fixture-value|--settings|--allow-account-switch/
      );
      return 0;
    },
    client
  );
  assert.equal(code, 0);
  assert.ok(child);
  assert.equal(readFileSync(file, "utf8"), encode());
  const latest = prepareLaunch({ ...options, resumeSessionAt: undefined }, client);
  assert.equal(latest.parent?.boundary, turns.at(-1)?.uuid);
  assert.notEqual(latest.confirmation, preview.confirmation);
});

test("unsupported client, Playground ID, wrong workspace and ambiguous history explicitly offer handoff", (t) => {
  const { options, file, turns, encode, client } = localSession(t);
  const unsupported = () => ({ ...client(), version: "2.0.1", help: "--resume" });
  assert.throws(() => prepareLaunch(options, unsupported), /offerHandoff/);
  assert.throws(
    () => prepareLaunch({ ...options, resume: "playground-thread" }, client),
    /offerHandoff/
  );
  assert.throws(() => prepareLaunch({ ...options, resume: randomUUID() }, client), /offerHandoff/);
  assert.throws(() => prepareLaunch({ ...options, profile: "another" }, client), /offerHandoff/);
  assert.throws(() => prepareLaunch({ ...options, cwd: tmpdir() }, client), /offerHandoff/);
  assert.throws(
    () => prepareLaunch({ ...options, resumeSessionAt: turns[0].uuid }, client),
    /offerHandoff/
  );
  assert.throws(
    () => prepareLaunch({ ...options, handoff: "approved.json" }, client),
    /offerHandoff/
  );
  const base = encode();
  for (const invalid of [
    { cwd: tmpdir() },
    { sessionId: randomUUID() },
    { isSidechain: true },
    { parentUuid: randomUUID() },
    { message: { ...turns[1].message, stop_reason: "tool_use" } },
  ]) {
    writeFileSync(
      file,
      base.replace(JSON.stringify(turns[1]), JSON.stringify({ ...turns[1], ...invalid }))
    );
    assert.throws(() => prepareLaunch(options, client), /offerHandoff/);
  }
});

test("reconfirm a changed client, authorization, transcript or point before native launch", async (t) => {
  const { options, file, turns, encode, client } = localSession(t);
  const { confirmation } = prepareLaunch(options, client);
  let attempts = 0;
  const run = async () => ++attempts;
  await assert.rejects(
    launch(options, confirmation, run, () => ({ ...client(), identity: "new" })),
    /stale/
  );
  await assert.rejects(launch({ ...options, apiKey: "other" }, confirmation, run, client), /stale/);
  await assert.rejects(
    launch({ ...options, resumeSessionAt: turns[3].uuid }, confirmation, run, client),
    /stale/
  );
  writeFileSync(file, encode().replace("synthetic private", "different"));
  await assert.rejects(launch(options, confirmation, run, client), /stale/);
  assert.equal(attempts, 0);
});

test("a verified worktree keeps the parent in its source workspace and launches the child in the new checkout", async (t) => {
  const { o, client, options, file, encode } = localSession(t);
  createWorktree(o, previewWorktree(o).confirmation);
  const request = { ...o, ...options };
  const preview = prepareLaunch(request, client);
  assert.equal(preview.session, "native-fork");
  assert.equal(preview.cwd, o.destination);
  await launch(
    request,
    preview.confirmation,
    async ({ cwd, args }) => {
      assert.equal(cwd, o.destination);
      assert.equal(args[args.indexOf("--resume") + 1], file);
      assert.equal(args.includes("--worktree"), false);
      return 0;
    },
    client
  );
  assert.equal(readFileSync(file, "utf8"), encode());
});

test("a client without known point support can fork only the current complete turn", async (t) => {
  const { options, client } = localSession(t);
  const older = () => ({ ...client(), version: "2.1.300" });
  assert.throws(() => prepareLaunch(options, older), /offerHandoff/);
  const current = { ...options, resumeSessionAt: undefined };
  const preview = prepareLaunch(current, older);
  await launch(
    current,
    preview.confirmation,
    async ({ args }) => {
      assert.ok(args.includes("--fork-session"));
      assert.equal(args.includes("--resume-session-at"), false);
      return 0;
    },
    older
  );
});
