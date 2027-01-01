import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { stripVTControlCharacters } from "node:util";
import { runComboListCommand } from "../../bin/cli/commands/combo.mjs";
import { t as translate } from "../../bin/cli/i18n.mjs";

async function list(
  t: TestContext,
  combos: Response,
  settings: Response,
  options: { json?: boolean; output?: string } = {}
) {
  const previous = process.env.OMNIROUTE_CLI_TOKEN;
  process.env.OMNIROUTE_CLI_TOKEN = "";
  t.after(() => {
    if (previous === undefined) delete process.env.OMNIROUTE_CLI_TOKEN;
    else process.env.OMNIROUTE_CLI_TOKEN = previous;
  });
  const calls: string[] = [];
  t.mock.method(globalThis, "fetch", async (url: string) => {
    const path = new URL(url).pathname;
    calls.push(path);
    if (path === "/api/health") return Response.json({ ok: true });
    if (path === "/api/combos") return combos;
    if (path === "/api/settings") return settings;
    throw new Error("Unexpected request");
  });
  const lines: string[] = [];
  const errors: string[] = [];
  t.mock.method(console, "log", (line: string) => lines.push(stripVTControlCharacters(line)));
  t.mock.method(console, "error", (line: string) => errors.push(line));
  const code = await runComboListCommand(options);
  assert.deepEqual(calls.sort(), ["/api/combos", "/api/health", "/api/settings"]);
  return { code, output: lines.join("\n"), errors };
}

test("combo list matches the active ID even when the displayed name differs", async (t) => {
  const result = await list(
    t,
    Response.json({
      combos: [
        { id: "a", name: "Fast", strategy: "weighted" },
        { id: "b", isActive: false },
      ],
    }),
    Response.json({ activeCombo: "a" })
  );
  assert.equal(result.code, 0);
  assert.match(result.output, /● Fast\s+\[weighted\s*\] enabled/);
  assert.match(result.output, /○ b\s+\[priority\s*\] disabled/);
});

test("combo list keeps bare rows when active settings are unavailable", async (t) => {
  const combos = [{ id: "sample" }];
  const result = await list(t, Response.json(combos), new Response(null, { status: 503 }), {
    output: "json",
  });
  assert.equal(result.code, 0);
  assert.deepEqual(JSON.parse(result.output), { combos, active: null, error: null });
});

test("combo list reports HTTP failure without claiming the configuration is empty", async (t) => {
  const result = await list(t, new Response(null, { status: 502 }), Response.json({}));
  assert.equal(result.code, 1);
  assert.match(result.errors.join(" "), /HTTP 502/);
  assert.ok(!result.output.includes(translate("combo.noCombos")));
});

test("combo list includes the failure status and known selection in JSON", async (t) => {
  const result = await list(
    t,
    new Response(null, { status: 503 }),
    Response.json({ activeCombo: "Fast" }),
    { json: true }
  );
  assert.equal(result.code, 1);
  assert.deepEqual(JSON.parse(result.output), { combos: [], active: "Fast", error: "HTTP 503" });
});

test("combo list reports a successful empty catalog without an error", async (t) => {
  const result = await list(t, Response.json([]), Response.json({}));
  assert.equal(result.code, 0);
  assert.deepEqual(result.errors, []);
  assert.ok(result.output.includes(translate("combo.noCombos")));
});
