// `omniroute skills skillssh list` reads GET /api/skills/skillssh, which answers
// { skills: [{ id, skillId, name, installs, source }] } — not { items }.
import test from "node:test";
import assert from "node:assert/strict";

const SKILLS = [
  {
    id: "supabase/agent-skills/supabase-postgres-best-practices",
    skillId: "supabase-postgres-best-practices",
    name: "supabase-postgres-best-practices",
    installs: 1200,
    source: "supabase/agent-skills",
  },
  { id: "acme/tools/pdf", skillId: "pdf", name: "pdf", installs: 7, source: "acme/tools" },
];

async function runList(output: string, response: unknown, status = 200) {
  const origFetch = globalThis.fetch;
  const origWrite = process.stdout.write;
  const origErr = process.stderr.write;
  const origExit = process.exit;
  const out: string[] = [];
  const err: string[] = [];
  let exitCode: number | undefined;
  const exitSignal = new Error("exit");
  globalThis.fetch = async () => Response.json(response, { status });
  process.stdout.write = (chunk: string | Uint8Array) => {
    out.push(String(chunk));
    return true;
  };
  process.stderr.write = (chunk: string | Uint8Array) => {
    err.push(String(chunk));
    return true;
  };
  process.exit = (code) => {
    exitCode = code === undefined ? undefined : Number(code);
    throw exitSignal;
  };
  try {
    const { runSkillsshList } = await import("../../bin/cli/commands/skills.mjs");
    await runSkillsshList(
      {},
      {
        optsWithGlobals: () => ({ output, quiet: output !== "table" }),
      }
    );
  } catch (error: unknown) {
    if (error !== exitSignal) throw error;
  } finally {
    globalThis.fetch = origFetch;
    process.stdout.write = origWrite;
    process.stderr.write = origErr;
    process.exit = origExit;
  }
  return { out: out.join(""), err: err.join(""), exitCode };
}

test("skillssh list emits the skills array, not the response envelope", async () => {
  const { out, err } = await runList("json", { skills: SKILLS });
  const parsed: unknown = JSON.parse(out);
  assert.deepEqual(parsed, SKILLS);
  assert.equal(err, "");
});

test("skillssh list table shows the skills.sh columns", async () => {
  const { out } = await runList("table", { skills: SKILLS });
  assert.match(out, /supabase\/agent-skills/);
  assert.match(out, /1200/);
  assert.doesNotMatch(out, /Last Run/, "local-skill columns do not apply to skills.sh results");
});

test("skillssh list still accepts an { items } payload", async () => {
  const { out, err } = await runList("json", { items: SKILLS });
  const parsed: unknown = JSON.parse(out);
  assert.deepEqual(parsed, SKILLS);
  assert.equal(err, "");
});

test("skillssh list surfaces the server error and exits 1", async () => {
  const { exitCode, err } = await runList("json", { error: "Unauthorized" }, 401);
  assert.equal(exitCode, 1);
  assert.match(err, /401/);
  assert.match(err, /Unauthorized/);
});
