import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { parse as parseCsv } from "csv-parse/sync";

// The command runs against the real route handlers: only the network is replaced.
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-audit-"));
process.env.DATA_DIR = TEST_DATA_DIR;
delete process.env.INITIAL_PASSWORD;

const core = await import("../../src/lib/db/core.ts");
const compliance = await import("../../src/lib/compliance/index.ts");
const complianceRoute = await import("../../src/app/api/compliance/audit-log/route.ts");
const mcpRoute = await import("../../src/app/api/mcp/audit/route.ts");
const mcpAudit = await import("../../open-sse/mcp-server/audit.ts");
const cli = await import("../../bin/cli/commands/audit.mjs");

const originalFetch = globalThis.fetch;
type Row = Record<string, unknown>;
type Handler = (url: URL) => Promise<Response> | Response;

const realRoutes: Handler = (url) => {
  const request = new Request(url);
  if (url.pathname === "/api/mcp/audit") return mcpRoute.GET(request);
  if (url.pathname === "/api/compliance/audit-log") return complianceRoute.GET(request);
  return new Response("{}", { status: 404 });
};

function serve(handler: Handler) {
  globalThis.fetch = (async (input: string | URL | Request) =>
    handler(new URL(input instanceof Request ? input.url : String(input)))) as typeof fetch;
}

const cmdFor = (output: string) => ({ optsWithGlobals: () => ({ output }) });

/** Runs the command and returns what it printed and the exit code it asked for. */
async function run(fn: () => Promise<unknown>) {
  const out: string[] = [];
  const err: string[] = [];
  const stdout = process.stdout.write;
  const stderr = process.stderr.write;
  process.stdout.write = ((chunk: string) => out.push(String(chunk)) > 0) as typeof stdout;
  process.stderr.write = ((chunk: string) => err.push(String(chunk)) > 0) as typeof stderr;
  try {
    await fn();
    return { out: out.join(""), err: err.join(""), exitCode: process.exitCode };
  } finally {
    process.stdout.write = stdout;
    process.stderr.write = stderr;
    process.exitCode = undefined;
  }
}

async function exportTo(name: string, opts: Row) {
  const target = path.join(TEST_DATA_DIR, name);
  const result = await run(() => cli.runAuditExport(target, opts, cmdFor("json")));
  return { ...result, text: fs.existsSync(target) ? fs.readFileSync(target, "utf8") : null };
}

const LAST = 1203;

test.before(() => {
  const db = core.getDbInstance();
  compliance.initAuditLog();
  const start = Date.UTC(2026, 5, 1);
  db.transaction(() => {
    for (let i = 1; i <= LAST; i++) {
      compliance.logAuditEvent({
        action: "provider.update",
        actor: "admin@example.com",
        target: i === LAST ? "=1+1" : `openai-${i}`,
        status: i === LAST ? "failed" : "success",
        details: { note: 'comma, "quote"\nand line' },
        createdAt: new Date(start + i * 1000).toISOString(),
      });
    }
  })();
  const insert = db.prepare(
    "INSERT INTO mcp_tool_audit (tool_name, input_hash, output_summary, duration_ms, api_key_id, success, error_code, created_at) VALUES (?, 'h', 'done', 5, 'key-1', ?, ?, ?)"
  );
  insert.run("omniroute_ok", 1, null, "2026-06-02 10:00:00");
  insert.run("omniroute_bad", 0, "timeout", "2026-06-02 11:00:00");
});

test.beforeEach(() => serve(realRoutes));

test.after(() => {
  globalThis.fetch = originalFetch;
  mcpAudit.closeAuditDb();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

for (const [name, start] of [
  ["tail", () => cli.runAuditTail({ source: "all", limit: 10 }, cmdFor("json"))],
  ["search", () => cli.runAuditSearch("openai", { source: "all", limit: 10 }, cmdFor("json"))],
] as const) {
  test(`${name} reads both logs by default, newest first`, async () => {
    const { out } = await run(start);
    const entries = JSON.parse(out) as Row[];
    assert.deepEqual(
      entries.slice(0, 3).map((e) => [e.source, e.action, e.timestamp]),
      [
        ["mcp", "omniroute_bad", "2026-06-02T11:00:00.000Z"],
        ["mcp", "omniroute_ok", "2026-06-02T10:00:00.000Z"],
        ["compliance", "provider.update", "2026-06-01T00:20:03.000Z"],
      ]
    );
  });
}

test("the table shows the resource and the result of both logs", async () => {
  const { out } = await run(() => cli.runAuditTail({ source: "all", limit: 4 }, cmdFor("table")));
  const line = (text: string) => out.split("\n").find((l) => l.includes(text)) ?? "";
  assert.match(line("openai-1202"), /✓/);
  assert.match(line("=1+1"), /failed/);
  assert.match(line("omniroute_ok"), /✓/);
  assert.match(line("omniroute_bad"), /failed.*timeout/);
});

test("export writes every entry, one JSON object per line", async () => {
  const { text, exitCode, out } = await exportTo("all.jsonl", { source: "all", format: "jsonl" });
  const rows = (text ?? "")
    .trimEnd()
    .split("\n")
    .map((l) => JSON.parse(l) as Row);
  assert.equal(rows.length, LAST);
  assert.equal(new Set(rows.map((r) => r.id)).size, LAST);
  assert.equal(exitCode, undefined);
  assert.match(out, /Exported 1203 compliance entries/);
});

test("export --format csv writes a CSV that reads back", async () => {
  const { text } = await exportTo("all.csv", { source: "compliance", format: "csv" });
  const rows = parseCsv(text ?? "", { columns: true }) as Record<string, string>[];
  assert.equal(rows.length, LAST);
  assert.equal(rows[1].target, "openai-1202");
  assert.equal(rows[1].status, "success");
  assert.deepEqual(JSON.parse(rows[1].details), { note: 'comma, "quote"\nand line' });
  // A spreadsheet must show this cell, not calculate it.
  assert.equal(rows[0].target, "'=1+1");
});

test("export --source mcp writes the MCP log", async () => {
  const { text } = await exportTo("mcp.csv", { source: "mcp", format: "csv" });
  const rows = parseCsv(text ?? "", { columns: true }) as Record<string, string>[];
  assert.deepEqual(
    rows.map((r) => [r.toolName, r.success, r.errorCode]),
    [
      ["omniroute_bad", "false", "timeout"],
      ["omniroute_ok", "true", ""],
    ]
  );
});

test("export says so and fails when the route cannot reach every entry", async () => {
  // Same paging as the route: 500 a page, and an offset that stops at 10,000.
  const TOTAL = 10_700;
  serve((url) => {
    const limit = Math.min(500, Number(url.searchParams.get("limit") ?? 50));
    const offset = Math.min(10_000, Number(url.searchParams.get("offset") ?? 0));
    const count = Math.max(0, Math.min(limit, TOTAL - offset));
    const page = Array.from({ length: count }, (_, i) => ({ id: TOTAL - offset - i }));
    return Response.json(page, {
      headers: { "x-total-count": String(TOTAL), "x-page-offset": String(offset) },
    });
  });
  const { text, err, exitCode } = await exportTo("cut.jsonl", { source: "compliance" });
  assert.equal((text ?? "").trimEnd().split("\n").length, 10_500);
  assert.match(err, /Incomplete export: 10500 of 10700 entries/);
  assert.equal(exitCode, 1);
});

test("export leaves no file behind when the server refuses", async () => {
  serve(() => new Response("{}", { status: 403 }));
  const { text, err, exitCode } = await exportTo("refused.jsonl", { source: "compliance" });
  assert.equal(text, null);
  assert.match(err, /Error fetching compliance: 403/);
  assert.equal(exitCode, 4);
});

test("export refuses a format it does not write", async () => {
  const { text, exitCode } = await exportTo("x.xml", { source: "compliance", format: "xml" });
  assert.equal(text, null);
  assert.equal(exitCode, 2);
});
