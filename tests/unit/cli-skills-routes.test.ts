/** `omniroute skills get|enable|disable|execute` against the real /api/skills routes on a temp SQLite DB. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-skills-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
// the server logs to the stdout that these tests read
process.env.APP_LOG_LEVEL = "warn";

const core = await import("../../src/lib/db/core.ts");
const { skillRegistry } = await import("../../src/lib/skills/registry.ts");
const skillsRoute = await import("../../src/app/api/skills/route.ts");
const skillRoute = await import("../../src/app/api/skills/[id]/route.ts");
const executionsRoute = await import("../../src/app/api/skills/executions/route.ts");
const { skillExecutor } = await import("../../src/lib/skills/executor.ts");
const { runSkillsGet, runSkillsEnable, runSkillsDisable, runSkillsExecute } =
  await import("../../bin/cli/commands/skills.mjs");

const originalFetch = globalThis.fetch;
globalThis.fetch = (async (url: string | URL, init: RequestInit = {}) => {
  const { method = "GET", headers, body } = init;
  const request = new Request(url, { method, headers, body });
  const { pathname } = new URL(url);
  if (pathname === "/api/skills") return skillsRoute.GET(request);
  if (pathname === "/api/skills/executions") return executionsRoute.POST(request);
  const id = pathname.split("/api/skills/")[1];
  if (!id) return new Response(null, { status: 404 });
  if (method !== "PUT") return new Response(null, { status: 405 });
  return skillRoute.PUT(request, { params: Promise.resolve({ id: decodeURIComponent(id) }) });
}) as typeof fetch;

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const cmd = { optsWithGlobals: () => ({ output: "json", quiet: true }) };

async function run(command: () => Promise<void>) {
  let stdout = "";
  let stderr = "";
  const { exit } = process;
  const { write: writeOut } = process.stdout;
  const { write: writeErr } = process.stderr;
  // the test runner reports over stdout too, in binary chunks
  process.stdout.write = ((chunk: string | Uint8Array) => {
    if (typeof chunk !== "string") return writeOut.call(process.stdout, chunk);
    stdout += chunk;
    return true;
  }) as typeof writeOut;
  process.stderr.write = ((chunk: string) => ((stderr += chunk), true)) as typeof writeErr;
  process.exit = ((code: number) => {
    throw new Error(`exit ${code}: ${stderr}`);
  }) as typeof exit;
  try {
    await command();
    return stdout;
  } finally {
    process.exit = exit;
    process.stdout.write = writeOut;
    process.stderr.write = writeErr;
  }
}

function addSkill(name: string, apiKeyId = "local") {
  return skillRegistry.register({
    apiKeyId,
    name,
    version: "1.0.0",
    description: "a skill",
    schema: { input: {}, output: {} },
    handler: "echo",
    enabled: true,
  });
}

async function savedSkill(id: string) {
  skillRegistry.invalidateCache();
  await skillRegistry.loadFromDatabase();
  return skillRegistry.list().find((skill) => skill.id === id);
}

test("a toggle is not sent again when the server fails", async () => {
  const serve = globalThis.fetch;
  let sent = 0;
  globalThis.fetch = (async () => (sent++, new Response(null, { status: 503 }))) as typeof fetch;
  try {
    await assert.rejects(
      run(() => runSkillsEnable("some-skill", {}, cmd)),
      /exit 1/
    );
  } finally {
    globalThis.fetch = serve;
  }
  assert.equal(sent, 1);
});

test("skills disable and enable change the skill on the server", async () => {
  const { id } = await addSkill("toggled");

  assert.equal(await run(() => runSkillsDisable(id, { yes: true }, cmd)), `Disabled: ${id}\n`);
  assert.equal((await savedSkill(id))?.enabled, false);

  assert.equal(await run(() => runSkillsEnable(id, {}, cmd)), `Enabled: ${id}\n`);
  assert.equal((await savedSkill(id))?.enabled, true);
});

test("skills execute runs the skill of any owner and prints the result", async () => {
  skillExecutor.registerHandler("echo", async (input, context) => ({
    input,
    as: context.apiKeyId,
  }));
  for (const owner of ["local", "key-1"]) {
    const { id } = await addSkill("runner", owner);
    const out = JSON.parse(await run(() => runSkillsExecute(id, { input: '{"n":1}' }, cmd)));
    assert.equal(out.skillId, id);
    assert.equal(out.status, "success");
    assert.deepEqual(out.output, { input: { n: 1 }, as: owner });
  }
});

test("skills execute prints a failed run and exits with 1", async () => {
  const { id } = await addSkill("broken");
  const failures = {
    error: async () => {
      throw new Error("no such file");
    },
    timeout: () => new Promise<never>(() => {}),
  };
  skillExecutor.setTimeout(50);
  try {
    for (const [status, handler] of Object.entries(failures)) {
      skillExecutor.registerHandler("echo", handler);
      const out = JSON.parse(await run(() => runSkillsExecute(id, {}, cmd)));
      assert.equal(out.status, status);
      assert.ok(out.errorMessage);
      assert.equal(process.exitCode, 1);
      process.exitCode = undefined;
    }
  } finally {
    skillExecutor.setTimeout(30000);
    process.exitCode = undefined;
  }
});

test("skills execute reports a skill that is off or missing", async () => {
  const { id } = await addSkill("switched-off");
  await run(() => runSkillsDisable(id, { yes: true }, cmd));
  await assert.rejects(
    run(() => runSkillsExecute(id, {}, cmd)),
    /exit 1: Error: 503 Skill is disabled/
  );
  await assert.rejects(
    run(() => runSkillsExecute("missing", {}, cmd)),
    /exit 1: Not found: missing/
  );
});

test("a skill does not run again when the reply is lost", async () => {
  const { id } = await addSkill("once");
  const serve = globalThis.fetch;
  let sent = 0;
  globalThis.fetch = (async (url: string | URL, init?: RequestInit) => {
    if (init?.method !== "POST") return serve(url, init);
    sent++;
    return new Response(null, { status: 502 });
  }) as typeof fetch;
  try {
    await assert.rejects(
      run(() => runSkillsExecute(id, {}, cmd)),
      /exit 1: Error: 502/
    );
  } finally {
    globalThis.fetch = serve;
  }
  assert.equal(sent, 1);
});

test("skills get prints the skill, also when it is past the first page", async () => {
  for (let i = 0; i < 205; i++) await addSkill(`filler-${i}`);
  const skills = skillRegistry.list();
  const last = skills[skills.length - 1];

  assert.equal(JSON.parse(await run(() => runSkillsGet(last.id, {}, cmd))).name, last.name);
  await assert.rejects(
    run(() => runSkillsGet("missing", {}, cmd)),
    /exit 1: Not found: missing/
  );
});
