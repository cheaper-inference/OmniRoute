// The /v1/vscode/<key>/... endpoints take the API key in the path. Once the key has been moved to
// the request headers, the rest of the pipeline (request log, usage history, console) must see a
// path that no longer carries it, and the key must keep working with a client that also sends
// credentials of its own.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("vscode-path-request-url");
const { core, callLogsDb, buildOpenAIResponse, resetStorage, seedApiKey, seedConnection } = harness;

const groupedChat = await import("../../src/app/api/v1/vscode/[token]/chat/completions/route.ts");
const groupedV1Chat =
  await import("../../src/app/api/v1/vscode/[token]/v1/chat/completions/route.ts");
const groupedOllamaChat = await import("../../src/app/api/v1/vscode/[token]/api/chat/route.ts");
const groupedResponses = await import("../../src/app/api/v1/vscode/[token]/responses/route.ts");
const rawChat = await import("../../src/app/api/v1/vscode/raw/[token]/chat/completions/route.ts");
const rawResponses = await import("../../src/app/api/v1/vscode/raw/[token]/responses/route.ts");

type ChatRoute = {
  POST: (request: Request, context: { params: { token: string } }) => Promise<Response>;
};

const ROUTES: Array<[string, ChatRoute, (key: string) => string]> = [
  ["grouped chat", groupedChat as ChatRoute, (key) => `vscode/${key}/chat/completions`],
  ["grouped v1 chat", groupedV1Chat as ChatRoute, (key) => `vscode/${key}/v1/chat/completions`],
  ["grouped ollama chat", groupedOllamaChat as ChatRoute, (key) => `vscode/${key}/api/chat`],
  ["grouped responses", groupedResponses as ChatRoute, (key) => `vscode/${key}/responses`],
  ["raw chat", rawChat as ChatRoute, (key) => `vscode/raw/${key}/chat/completions`],
  ["raw responses", rawResponses as ChatRoute, (key) => `vscode/raw/${key}/responses`],
];

const CONSOLE_METHODS = ["log", "info", "warn", "error", "debug"] as const;

function captureOutput() {
  const lines: string[] = [];
  const originals = CONSOLE_METHODS.map((method) => [method, console[method]] as const);
  for (const [method] of originals) {
    console[method] = (...args: unknown[]) => {
      lines.push(
        args.map((arg) => (typeof arg === "string" ? arg : JSON.stringify(arg))).join(" ")
      );
    };
  }
  const stdoutWrite = process.stdout.write.bind(process.stdout);
  process.stdout.write = ((chunk: string | Uint8Array, ...rest: never[]) => {
    lines.push(typeof chunk === "string" ? chunk : Buffer.from(chunk).toString("utf8"));
    return stdoutWrite(chunk, ...rest);
  }) as typeof process.stdout.write;
  return {
    lines,
    restore() {
      for (const [method, original] of originals) console[method] = original;
      process.stdout.write = stdoutWrite;
    },
  };
}

function filesContaining(root: string, needle: string): string[] {
  const hits: string[] = [];
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const full = path.join(root, entry.name);
    if (entry.isDirectory()) hits.push(...filesContaining(full, needle));
    else if (!/\.sqlite/.test(entry.name) && fs.readFileSync(full).includes(needle))
      hits.push(full);
  }
  return hits;
}

/** Every stored text column that holds the needle, except the table the keys live in. */
function columnsContaining(needle: string): string[] {
  const db = core.getDbInstance();
  const tables = db
    .prepare(
      "SELECT name FROM sqlite_master WHERE type = 'table' AND sql NOT LIKE 'CREATE VIRTUAL%'"
    )
    .all() as Array<{ name: string }>;
  const hits: string[] = [];
  for (const { name } of tables) {
    if (name === "api_keys") continue;
    const columns = db.prepare(`PRAGMA table_info("${name}")`).all() as Array<{ name: string }>;
    for (const column of columns) {
      const row = db
        .prepare(
          `SELECT 1 FROM "${name}" WHERE instr(CAST("${column.name}" AS TEXT), ?) > 0 LIMIT 1`
        )
        .get(needle);
      if (row) hits.push(`${name}.${column.name}`);
    }
  }
  return hits;
}

// One database for the whole file: every case has its own key, and rows are read back by key id.
test.before(async () => {
  await resetStorage();
  process.env.REQUIRE_API_KEY = "true";
  await harness.settingsDb.updateSettings({ call_log_pipeline_enabled: true });
  await seedConnection("openai", { apiKey: "sk-upstream-fixture" });
  globalThis.fetch = async () => buildOpenAIResponse("hello");
});

test.after(async () => {
  process.env.REQUIRE_API_KEY = "false";
  await harness.cleanup();
});

async function callAndLog(
  route: ChatRoute,
  key: { id: string; key: string },
  pathAfterV1: string,
  headers: Record<string, string> = {}
) {
  const prompt = `hi from ${key.id}`;
  const response = await route.POST(
    new Request(`http://localhost/api/v1/${pathAfterV1}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        stream: false,
        ...(pathAfterV1.endsWith("/responses")
          ? { input: prompt }
          : { messages: [{ role: "user", content: prompt }] }),
      }),
    }),
    { params: { token: key.key } }
  );
  await response.text();
  const findRow = async () =>
    (await callLogsDb.getCallLogs({ limit: 50 })).find((row) => row.apiKeyId === key.id);
  await harness.waitFor(async () => Boolean(await findRow()));
  await callLogsDb.waitForCallLogSaves(10_000);
  return { status: response.status, row: await findRow() };
}

/** The call succeeds, is attributed to the key in the path, and leaves no copy of that key. */
async function assertUsedButNotRecorded(
  route: ChatRoute,
  key: { id: string; key: string },
  buildPath: (key: string) => string,
  headers?: Record<string, string>
) {
  const output = captureOutput();
  let result: Awaited<ReturnType<typeof callAndLog>>;
  try {
    result = await callAndLog(route, key, buildPath(encodeURIComponent(key.key)), headers);
  } finally {
    output.restore();
  }

  assert.equal(result.status, 200);
  assert.ok(result.row, "the call stays attributed to the key in the path");
  assert.equal(result.row.path, `/api/v1/${buildPath("[redacted]")}`);
  assert.deepEqual(columnsContaining(key.key), []);
  assert.deepEqual(filesContaining(harness.TEST_DATA_DIR, key.key), []);
  assert.equal(
    output.lines.some((line) => line.includes(key.key)),
    false,
    "the key was printed"
  );
}

for (const [name, route, buildPath] of ROUTES) {
  test(`${name}: the key in the path is used but not recorded`, async () => {
    await assertUsedButNotRecorded(route, await seedApiKey({ name }), buildPath);
  });
}

const CLIENT_HEADERS: Array<[string, Record<string, string>]> = [
  ["its own bearer token", { authorization: "Bearer client-session-token" }],
  ["a non-bearer authorization", { authorization: "token client-session-token" }],
  [
    "its own bearer token and x-api-key",
    { authorization: "Bearer client-session-token", "x-api-key": "client-placeholder" },
  ],
];

for (const [name, headers] of CLIENT_HEADERS) {
  test(`the key in the path is used but not recorded when the client sends ${name}`, async () => {
    const [, route, buildPath] = ROUTES[0];
    await assertUsedButNotRecorded(route, await seedApiKey({ name }), buildPath, headers);
  });
}
