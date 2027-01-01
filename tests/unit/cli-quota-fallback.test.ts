import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { runQuotaCommand } from "../../bin/cli/commands/quota.mjs";
import { t as translate } from "../../bin/cli/i18n.mjs";

async function quota(
  t: TestContext,
  options: { json?: boolean; output?: string; provider?: string },
  response: Response,
  expectedExit = 0
) {
  const paths: string[] = [];
  const lines: string[] = [];
  const errors: string[] = [];
  t.mock.method(console, "log", (line: string) => lines.push(line));
  t.mock.method(console, "error", (line: string) => errors.push(line));
  t.mock.method(globalThis, "fetch", async (input: string | URL | Request) => {
    const path = new URL(input instanceof Request ? input.url : input).pathname;
    paths.push(path);
    return path === "/api/health" ? Response.json({ ok: true }) : response;
  });
  assert.equal(await runQuotaCommand(options), expectedExit);
  assert.deepEqual(paths, ["/api/health", "/api/usage/quota"]);
  if (!expectedExit) assert.deepEqual(errors, []);
  return { output: lines.join("\n"), errors };
}

const zero = {
  provider: "Alpha",
  name: "Alpha",
  quotaUsed: 0,
  quotaTotal: 10,
  percentRemaining: 0,
  resetAt: null,
};

test("quota distinguishes zero remaining from an unknown allowance", async (t) => {
  const { output } = await quota(
    t,
    {},
    Response.json({
      providers: [
        zero,
        { ...zero, name: "Backup", quotaTotal: null, percentRemaining: null, resetAt: "tomorrow" },
      ],
    })
  );
  assert.match(output, /Alpha\s+0\/10\s+0%\s+N\/A/);
  assert.match(output, /Alpha \(Backup\)\s+0\s+unknown\s+tomorrow/);
  assert.match(output, /Total: 2 accounts/);
});

test("quota preserves zero counters and other metadata when filtering JSON output", async (t) => {
  const { output } = await quota(
    t,
    { output: "json", provider: "PHA" },
    Response.json({
      providers: [zero, { ...zero, provider: "Beta" }],
      meta: { totalProviders: 2, filters: { active: true } },
    })
  );
  assert.deepEqual(JSON.parse(output), {
    providers: [zero],
    meta: { totalProviders: 1, filters: { active: true, provider: "PHA" } },
  });
});

test("quota falls back to the localized empty state for missing providers", async (t) => {
  const { output } = await quota(t, {}, Response.json({}));
  assert.equal(output, translate("quota.noData"));
});

test("quota reports malformed JSON without printing a misleading fallback table", async (t) => {
  const { output, errors } = await quota(t, {}, new Response("{"), 1);
  assert.equal(output, "");
  assert.equal(errors.length, 1);
  assert.match(errors[0], /JSON/i);
});
