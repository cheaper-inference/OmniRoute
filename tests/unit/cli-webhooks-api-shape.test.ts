/**
 * `omniroute webhooks list|get|add|update` print what the webhook routes answer.
 *
 * The commands run in process and the real route handlers answer them on a test database, so the
 * table is checked against the shape the API sends: `{ webhooks, total }` and `{ webhook }`.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Command } from "commander";

// Set before the imports below, so an explicit DATA_DIR never receives the fixtures.
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-webhooks-"));
process.env.DATA_DIR = dataDir;

const { registerWebhooks } = await import("../../bin/cli/commands/webhooks.mjs");
const collection = await import("../../src/app/api/webhooks/route.ts");
const item = await import("../../src/app/api/webhooks/[id]/route.ts");
const { createWebhook, getWebhook, recordWebhookDelivery } =
  await import("../../src/lib/db/webhooks.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

// Public IP literals, so the URL guard needs no DNS lookup.
const URL_A = "https://203.0.113.5/a";
const URL_B = "https://203.0.113.5/b";

async function answer(url: string, init: RequestInit = {}): Promise<Response> {
  const request = new Request(url, init);
  const method = (init.method ?? "GET") as "GET" | "POST" | "PUT";
  const id = new URL(url).pathname.split("/")[3];
  if (!id) return method === "POST" ? collection.POST(request) : collection.GET(request);
  const context = { params: Promise.resolve({ id }) };
  return method === "PUT" ? item.PUT(request, context) : item.GET(request, context);
}

async function run(output: string, ...args: string[]): Promise<string> {
  const chunks: string[] = [];
  const origFetch = globalThis.fetch;
  const origWrite = process.stdout.write;
  globalThis.fetch = answer as typeof fetch;
  process.stdout.write = ((chunk: string | Uint8Array) => {
    if (typeof chunk === "string") chunks.push(chunk);
    return true;
  }) as typeof process.stdout.write;
  try {
    const program = new Command().option("--output <format>");
    registerWebhooks(program);
    await program.parseAsync(["--output", output, "webhooks", ...args], { from: "user" });
  } finally {
    process.stdout.write = origWrite;
    globalThis.fetch = origFetch;
  }
  return chunks.join("");
}

/** The body rows of the printed table, one array of trimmed cells per row. */
async function tableRows(...args: string[]): Promise<string[][]> {
  const lines = (await run("table", ...args)).split("\n").filter((line) => line.startsWith("|"));
  return lines.slice(1).map((line) =>
    line
      .slice(1, -1)
      .split("|")
      .map((cell) => cell.trim())
  );
}

test.after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("the webhook tables show the webhooks that the API returns", async (t) => {
  // Away from UTC, so a delivery time read in the wrong zone shows.
  const previousTimeZone = process.env.TZ;
  process.env.TZ = "America/New_York";
  t.after(() => {
    if (previousTimeZone === undefined) delete process.env.TZ;
    else process.env.TZ = previousTimeZone;
  });
  const delivered = createWebhook({ url: URL_A, events: ["request.completed"] });
  recordWebhookDelivery(delivered.id, 204, true);
  // SQLite stores UTC as "YYYY-MM-DD HH:MM:SS", without a zone.
  const stored = String(getWebhook(delivered.id)?.last_triggered_at);
  const when = new Date(`${stored.replace(" ", "T")}Z`).toLocaleString();
  const row = [delivered.id, URL_A, "request.completed", "✓", "***", when, "204"];

  assert.deepEqual(await tableRows("get", delivered.id), [row]);
  assert.deepEqual(await tableRows("list"), [row]);

  const added = await tableRows("add", "--url", URL_B, "--events", "request.failed");
  assert.equal(added.length, 1);
  assert.deepEqual(added[0].slice(1), [URL_B, "request.failed", "✓", "***", "", ""]);

  const updated = await tableRows("update", added[0][0], "--enabled", "false");
  assert.deepEqual(updated, [[added[0][0], URL_B, "request.failed", "✗", "***", "", ""]]);
  assert.equal((await tableRows("list")).length, 2);
});

test("the webhook JSON is the list or the webhook itself", async () => {
  const { id } = createWebhook({ url: URL_A, events: ["*"] });
  const list = JSON.parse(await run("json", "list"));
  assert.ok(Array.isArray(list), "webhooks list prints an array");
  assert.ok(list.some((webhook: { id: string }) => webhook.id === id));
  assert.equal(JSON.parse(await run("json", "get", id)).id, id);
});
