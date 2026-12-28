/** `omniroute skills get|enable|disable` against the real /api/skills routes on a temp SQLite DB. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-skills-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const { skillRegistry } = await import("../../src/lib/skills/registry.ts");
const skillsRoute = await import("../../src/app/api/skills/route.ts");
const skillRoute = await import("../../src/app/api/skills/[id]/route.ts");
const { runSkillsGet, runSkillsEnable, runSkillsDisable } =
  await import("../../bin/cli/commands/skills.mjs");

const originalFetch = globalThis.fetch;
globalThis.fetch = (async (url: string | URL, init: RequestInit = {}) => {
  const { method = "GET", headers, body } = init;
  const request = new Request(url, { method, headers, body });
  const { pathname } = new URL(url);
  if (pathname === "/api/skills") return skillsRoute.GET(request);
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

function addSkill(name: string) {
  return skillRegistry.register({
    apiKeyId: "local",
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
