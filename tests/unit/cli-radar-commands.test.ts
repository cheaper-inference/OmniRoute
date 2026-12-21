import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { randomBytes } from "node:crypto";
import { once } from "node:events";
import fs from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { promisify } from "node:util";

function makeResponse(data: unknown, status = 200): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: new Headers(),
    json: async () => data,
    text: async () => JSON.stringify(data),
  } as Response;
}

async function captureStdout(fn: () => Promise<number>): Promise<{ output: string; code: number }> {
  const chunks: string[] = [];
  const original = process.stdout.write.bind(process.stdout);
  process.stdout.write = ((chunk: string | Uint8Array) => {
    if (typeof chunk === "string") chunks.push(chunk);
    return true;
  }) as typeof process.stdout.write;
  try {
    const code = await fn();
    return { output: chunks.join(""), code };
  } finally {
    process.stdout.write = original;
  }
}

test("radar status is GET-only, read-only, and prints no secret", async () => {
  const originalFetch = globalThis.fetch;
  let method = "GET";
  let url = "";
  globalThis.fetch = (async (input, init) => {
    url = String(input);
    method = init?.method ?? "GET";
    return makeResponse({
      settings: { optIn: true },
      feeds: { catalog: { available: true, version: "2026.08.09.1", tier: "live" } },
    });
  }) as typeof fetch;
  try {
    const { runRadarStatusCommand } = await import("../../bin/cli/commands/radar.mjs");
    const result = await captureStdout(() => runRadarStatusCommand({ output: "json" }));
    assert.equal(result.code, 0);
    assert.match(url, /\/api\/radar\/status$/);
    assert.equal(method, "GET");
    assert.ok(!result.output.includes("omr_"));
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("radar sync posts only to the local aggregate route and prints per-feed results", async () => {
  const originalFetch = globalThis.fetch;
  let method = "";
  let url = "";
  globalThis.fetch = (async (input, init) => {
    url = String(input);
    method = init?.method ?? "GET";
    return makeResponse({
      catalog: { status: "updated", version: "2026.08.09.1" },
      referrals: { status: "stale" },
      offers: { status: "updated", version: "2026.08.09.1" },
      intel: { status: "stale" },
    });
  }) as typeof fetch;
  try {
    const { runRadarSyncCommand } = await import("../../bin/cli/commands/radar.mjs");
    const result = await captureStdout(() => runRadarSyncCommand({ output: "json" }));
    assert.equal(result.code, 0);
    assert.match(url, /\/api\/radar\/sync-all$/);
    assert.equal(method, "POST");
    const parsed = JSON.parse(result.output) as Record<string, unknown>;
    assert.deepEqual(Object.keys(parsed).sort(), ["catalog", "intel", "offers", "referrals"]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("CLI registry exposes nested radar star, status, and sync commands", async () => {
  const { createProgram } = await import("../../bin/cli/program.mjs");
  const program = createProgram();
  const radar = program.commands.find((command) => command.name() === "radar");
  assert.ok(radar);
  assert.deepEqual(radar.commands.map((command) => command.name()).sort(), [
    "star",
    "status",
    "sync",
  ]);

  for (const locale of ["en", "pt-BR"]) {
    const messages = JSON.parse(
      fs.readFileSync(path.resolve(process.cwd(), `bin/cli/locales/${locale}.json`), "utf8")
    ) as { radar?: Record<string, unknown> };
    assert.equal(typeof messages.radar?.description, "string");
    assert.equal(typeof messages.radar?.status, "string");
    assert.equal(typeof messages.radar?.sync, "string");
  }
});

test("the CLI binary keeps radar star JSON parseable when loading a local env file", async (t) => {
  const dataDir = fs.mkdtempSync(path.join(tmpdir(), "omniroute-radar-star-cli-"));
  t.after(() => fs.rmSync(dataDir, { recursive: true, force: true }));
  fs.writeFileSync(path.join(dataDir, ".env"), "APP_LOG_TO_FILE=false\n");

  const state = { state: "locked", login: null, expiresAt: null, enforceAfter: null };
  const requests: string[] = [];
  const server = createServer((request, response) => {
    requests.push(`${request.method} ${request.url}`);
    response.writeHead(200, { "content-type": "application/json", connection: "close" });
    response.end(JSON.stringify({ star: state }));
  });
  t.after(() => {
    server.close();
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();
  assert.ok(address && typeof address !== "string");

  const { stdout, stderr } = await promisify(execFile)(
    process.execPath,
    [
      path.resolve("bin/omniroute.mjs"),
      "--base-url",
      `http://127.0.0.1:${address.port}`,
      "radar",
      "star",
      "--status",
      "--json",
    ],
    {
      cwd: dataDir,
      env: {
        ...process.env,
        CI: "1",
        DATA_DIR: dataDir,
        OMNIROUTE_CLI_SKIP_DEFAULT_DATA_ENV: "1",
        OMNIROUTE_CLI_SKIP_REPO_ENV: "1",
        STORAGE_ENCRYPTION_KEY: randomBytes(32).toString("hex"),
      },
      timeout: 120_000,
    }
  );
  assert.deepEqual(requests, ["GET /api/radar/status"]);
  assert.deepEqual(JSON.parse(stdout), state);
  assert.match(stderr, /Loaded env from/);
});
