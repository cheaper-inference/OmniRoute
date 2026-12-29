/**
 * The lists that nodes, policy, sessions, cloud, eval, memory, skills, translator and sync tokens
 * print, plus `memory get`, `eval run` and `policy export`, show what their routes answer.
 *
 * The commands run in process and the real route handlers answer them on a test database, so each
 * table is checked against the shape the API sends, and a route that drifts from it fails here.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { stripVTControlCharacters } from "node:util";
import { Command } from "commander";
import { stringify } from "csv-stringify/sync";

// Set before the imports below, so an explicit DATA_DIR never receives the fixtures.
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-lists-"));
process.env.DATA_DIR = dataDir;
// Away from UTC, so a date read in the wrong zone shows.
process.env.TZ = "America/New_York";
// The local server without a login, whatever this machine has set.
delete process.env.OMNIROUTE_BASE_URL;
delete process.env.INITIAL_PASSWORD;

const { registerNodes } = await import("../../bin/cli/commands/nodes.mjs");
const { registerPolicy } = await import("../../bin/cli/commands/policy.mjs");
const { registerSessions } = await import("../../bin/cli/commands/sessions.mjs");
const { registerCloud } = await import("../../bin/cli/commands/cloud.mjs");
const { registerEval } = await import("../../bin/cli/commands/eval.mjs");
const { registerMemory } = await import("../../bin/cli/commands/memory.mjs");
const { registerSkills } = await import("../../bin/cli/commands/skills.mjs");
const { registerSync } = await import("../../bin/cli/commands/sync.mjs");
const { registerTranslator } = await import("../../bin/cli/commands/translator.mjs");

const { resetDbInstance, getDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderNode } = await import("../../src/lib/db/providers/nodes.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { saveCustomEvalSuite, saveEvalRun } = await import("../../src/lib/db/evals.ts");
const { listSuites } = await import("../../src/lib/evals/evalRunner.ts");
const { createCloudAgentTaskTable, insertCloudAgentTask, updateCloudAgentTask } =
  await import("../../src/lib/cloudAgent/db.ts");
const { recordFailedAttempt } = await import("../../src/domain/lockoutPolicy.ts");
const { createSyncTokenRecord, revokeSyncToken, touchSyncTokenLastUsed } =
  await import("../../src/lib/db/syncTokens.ts");
const { AUTHZ_HEADER_AUTH_KIND, AUTHZ_HEADER_AUTH_LABEL } =
  await import("../../src/server/authz/headers.ts");
const { createMemory } = await import("../../src/lib/memory/store.ts");
const { MemoryType } = await import("../../src/lib/memory/types.ts");
const { skillRegistry } = await import("../../src/lib/skills/registry.ts");
const { logTranslationEvent } = await import("../../src/lib/translatorEvents.ts");
const { touchSession } = await import("../../open-sse/services/sessionManager.ts");

type Handler = (request: Request, context?: unknown) => Promise<Response>;
const memoryItem = await import("../../src/app/api/memory/[id]/route.ts");
const routes = {
  "/api/provider-nodes": await import("../../src/app/api/provider-nodes/route.ts"),
  "/api/policies": await import("../../src/app/api/policies/route.ts"),
  "/api/sessions": await import("../../src/app/api/sessions/route.ts"),
  "/api/v1/agents/tasks": await import("../../src/app/api/v1/agents/tasks/route.ts"),
  "/api/evals": await import("../../src/app/api/evals/route.ts"),
  "/api/memory": await import("../../src/app/api/memory/route.ts"),
  "/api/skills": await import("../../src/app/api/skills/route.ts"),
  "/api/skills/executions": await import("../../src/app/api/skills/executions/route.ts"),
  "/api/skills/marketplace": await import("../../src/app/api/skills/marketplace/route.ts"),
  "/api/sync/tokens": await import("../../src/app/api/sync/tokens/route.ts"),
  "/api/translator/history": await import("../../src/app/api/translator/history/route.ts"),
} as unknown as Record<string, Record<string, Handler>>;

await createProviderNode({
  id: "openai-compatible-chat-5f0c1a52-7d0e-4c55-9a0e-1f6f2b7f9a01",
  type: "openai-compatible",
  name: "Local vLLM",
  prefix: "vllm",
  apiType: "chat",
  baseUrl: "http://192.0.2.10:8000/v1",
});
await createProviderNode({
  id: "anthropic-compatible-0c8d6f3e-2b1a-4e7f-8d55-6a9b3c2d1e0f",
  type: "anthropic-compatible",
  name: "Team proxy",
  prefix: "team",
  baseUrl: "https://proxy.example.com/v1",
});

const LOCK = { maxAttempts: 1, attemptWindowMs: 60_000, lockoutDurationMs: 600_000 };
recordFailedAttempt("203.0.113.7", LOCK);
recordFailedAttempt("2001:db8:85a3:8d3:1319:8a2e:370:7348", LOCK);

const SESSION = "ext:4b1f0c62-6f0e-4a55-8f43-0d2a7d1c9e11";
const realNow = Date.now;
Date.now = () => realNow() - 90_000;
touchSession(SESSION, "conn-1");
Date.now = realNow;
touchSession(SESSION, "conn-1");
touchSession("0f1e2d3c4b5a6978");

const TASK = {
  external_id: null,
  source: JSON.stringify({ repoName: "acme/app", repoUrl: "https://github.com/acme/app" }),
  options: "{}",
  result: null,
  activities: "[]",
  error: null,
  completed_at: null,
};
createCloudAgentTaskTable();
insertCloudAgentTask({
  ...TASK,
  id: "task_7c9e6679-7425-40de-944b-e07fc1f90ae7",
  provider_id: "codex-cloud",
  status: "running",
  prompt: "Fix the login test\nthen open a PR",
  created_at: "2026-12-24T10:00:00.000Z",
  updated_at: "2026-12-24T10:00:00.000Z",
});
insertCloudAgentTask({
  ...TASK,
  id: "task_16fd2706-8baf-433b-82eb-8c7fada847da",
  provider_id: "codex-cloud",
  status: "running",
  prompt: "Bump the lockfile",
  created_at: "2026-12-23T09:30:00.000Z",
  updated_at: "2026-12-23T09:30:00.000Z",
});
// An update stamps the row with SQLite's datetime('now'): UTC, without a zone.
updateCloudAgentTask("task_16fd2706-8baf-433b-82eb-8c7fada847da", { status: "completed" });
insertCloudAgentTask({
  ...TASK,
  id: "task_1b4e28ba-2fa1-41d2-883f-0016d3cca427",
  provider_id: "jules",
  status: "completed",
  prompt: "Write the release notes",
  created_at: "2026-12-22T08:00:00.000Z",
  updated_at: "2026-12-22T08:00:00.000Z",
});

for (const [model, passed, createdAt] of [
  ["openai/gpt-4o", 9, "2026-12-24T10:00:00.000Z"],
  ["anthropic/claude-sonnet-4-6", 8, "2026-12-24T09:00:00.000Z"],
] as const) {
  saveEvalRun({
    suiteId: "golden-set",
    suiteName: "Golden Set",
    target: { type: "model", id: model, label: `Model: ${model}` },
    avgLatencyMs: 812,
    summary: { total: 10, passed, failed: 10 - passed, passRate: passed * 10 },
    results: [],
    createdAt,
  });
}
const suite = saveCustomEvalSuite({
  name: "Smoke",
  cases: [
    {
      name: "Greets",
      input: { messages: [{ role: "user", content: "Say hello" }] },
      expected: { strategy: "contains", value: "hello" },
    },
  ],
});

const memories = [];
for (const [type, content] of [
  [MemoryType.FACTUAL, "Prefers dark mode"],
  [MemoryType.PROCEDURAL, "Deploys with dark launches\nfrom the main branch"],
] as const) {
  memories.push(
    await createMemory({
      apiKeyId: "key-1",
      sessionId: "",
      type,
      key: type,
      content,
      metadata: {},
      expiresAt: null,
    })
  );
}

// Created before their last change, so one date does not pass for the other.
getDbInstance().prepare("UPDATE memories SET created_at = ?").run("2026-12-20T10:00:00.000Z");

const SKILL = { version: "1.0.0", schema: { input: {}, output: {} }, handler: "// noop" };
const search = await skillRegistry.register({
  ...SKILL,
  name: "web-search",
  description: "Searches the web",
  apiKeyId: "key-1",
  enabled: true,
  sourceProvider: "skillsmp",
});
await skillRegistry.register({
  ...SKILL,
  name: "file-reader",
  description: "Reads a file",
  apiKeyId: "key-1",
  enabled: false,
});
const addExecution = getDbInstance().prepare(
  `INSERT INTO skill_executions
     (id, skill_id, api_key_id, input, status, error_message, duration_ms, created_at)
   VALUES (?, ?, 'key-1', '{}', ?, ?, ?, ?)`
);
for (const [id, status, error, duration, createdAt] of [
  ["3f2504e0-4f89-41d3-9a0c-0305e82c3301", "error", "Sandbox timed out", 30000, "10:00:00"],
  ["9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d", "success", null, 120, "09:00:00"],
] as const) {
  addExecution.run(id, search.id, status, error, duration, `2026-12-24T${createdAt}.000Z`);
}

const laptop = await createSyncTokenRecord({
  name: "laptop",
  tokenHash: "hash-1",
  expiresAt: "2027-01-24T10:00:00.000Z",
});
await touchSyncTokenLastUsed(laptop.id, "2026-12-24T10:00:00.000Z");
const oldServer = await createSyncTokenRecord({ name: "old server", tokenHash: "hash-2" });
await revokeSyncToken(oldServer.id);

await updateSettings({ skillsmpApiKey: "test-key" });
/** One entry of SkillsMP's answer (https://skillsmp.com/openapi.json, schema Skill). */
const SKILLSMP_SKILL = {
  id: "acme-skills-git-helper-skill-md",
  name: "git-helper",
  author: "acme",
  description: "Writes commit messages",
  githubUrl: "https://github.com/acme/skills",
  skillUrl: "https://skillsmp.com/skills/acme-skills-git-helper-skill-md",
  stars: 1234,
  updatedAt: 1765000000,
};

for (const [provider, model, targetFormat, statusCode] of [
  ["anthropic", "claude-sonnet-4-6", "claude", 200],
  ["openai", "gpt-4o", "openai", 429],
] as const) {
  logTranslationEvent({
    provider,
    model,
    sourceFormat: "openai",
    targetFormat,
    status: statusCode === 200 ? "success" : "error",
    statusCode,
    latency: 321,
    endpoint: "/v1/chat/completions",
    connectionId: "conn-1",
    comboName: null,
  });
}

/** The server: its own routes, and SkillsMP behind the marketplace route. */
async function answer(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const request = new Request(input, init);
  // The authz pipeline checks the CLI's machine token and stamps the request for the route.
  request.headers.set(AUTHZ_HEADER_AUTH_KIND, "management_key");
  request.headers.set(AUTHZ_HEADER_AUTH_LABEL, "local-cli-token");
  const { host, pathname } = new URL(request.url);
  if (host === "skillsmp.com") {
    return Response.json({ success: true, data: { skills: [SKILLSMP_SKILL] } });
  }
  const id = pathname.match(/^\/api\/memory\/(.+)$/)?.[1];
  if (id) return memoryItem.GET(request, { params: Promise.resolve({ id }) });
  const handler = routes[pathname]?.[request.method];
  return handler ? handler(request) : new Response(null, { status: 405 });
}

/** Runs a command and returns what it printed and the body the server answered. */
async function run(
  output: string,
  args: string[],
  server: typeof fetch = answer
): Promise<{ out: string; body: string }> {
  const chunks: string[] = [];
  let body = "";
  const realFetch = globalThis.fetch;
  const realWrite = process.stdout.write;
  const realExit = process.exit;
  globalThis.fetch = (async (input, init) => {
    const response = await server(input, init);
    body = await response.clone().text();
    return response;
  }) as typeof fetch;
  process.exit = ((code) => {
    throw new Error(`the command exited with ${code}; the server answered ${body}`);
  }) as typeof process.exit;
  process.stdout.write = ((chunk: string | Uint8Array) => {
    // The test runner reports through stdout too, in binary.
    if (typeof chunk !== "string") return realWrite.call(process.stdout, chunk);
    chunks.push(chunk);
    return true;
  }) as typeof process.stdout.write;
  try {
    const program = new Command().option("--output <format>");
    registerNodes(program);
    registerPolicy(program);
    registerSessions(program);
    registerCloud(program);
    registerEval(program);
    registerMemory(program);
    registerSkills(program);
    registerSync(program);
    registerTranslator(program);
    await program.parseAsync(["--output", output, ...args], { from: "user" });
  } finally {
    process.exit = realExit;
    process.stdout.write = realWrite;
    globalThis.fetch = realFetch;
  }
  return { out: chunks.join(""), body };
}

/** The header and the rows of a printed table, one array of trimmed cells per line. */
function tableCells(out: string): string[][] {
  const lines = stripVTControlCharacters(out).split("\n");
  return lines
    .filter((line) => line.startsWith("|"))
    .map((line) =>
      line
        .slice(1, -1)
        .split("|")
        .map((cell) => cell.trim())
    );
}

/**
 * Table and csv print `columns` and, for each of the `count` entries of the answer, the cells that
 * `rows` picks from it. Each column has a value in some entry, so a field that leaves the answer
 * fails here. json and jsonl print the answer as it came, or the part that `listed` picks.
 */
async function check<Body>(
  args: string[],
  columns: string[],
  count: number,
  rows: (body: Body) => string[][],
  listed: (body: Body) => unknown = (body) => body
): Promise<void> {
  const expected = (body: string): string[][] => {
    const cells = rows(JSON.parse(body));
    assert.equal(cells.length, count, "the server answers the entries of the fixture");
    const blank = columns.filter((_, index) =>
      cells.every((row) => !row[index] || /undefined|Invalid Date/.test(row[index]))
    );
    assert.deepEqual(blank, [], "columns without a value");
    return [columns, ...cells];
  };
  const table = await run("table", args);
  // A table row is one line, so a line break in a value shows as a space.
  const oneLine = expected(table.body).map((row) => row.map((cell) => cell.replaceAll("\n", " ")));
  assert.deepEqual(tableCells(table.out), oneLine);

  const csv = await run("csv", args);
  assert.equal(csv.out, stringify(expected(csv.body)));

  const json = await run("json", args);
  assert.equal(json.out, `${JSON.stringify(listed(JSON.parse(json.body)), null, 2)}\n`);
  const jsonl = await run("jsonl", args);
  const lines = [listed(JSON.parse(jsonl.body))]
    .flat()
    .map((entry) => `${JSON.stringify(entry)}\n`);
  assert.equal(jsonl.out, lines.join(""));
}

const local = (when: string | number) => new Date(when).toLocaleString();

test.after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("nodes list shows the provider nodes", async () => {
  type Node = { id: string; type: string; name: string; baseUrl: string };
  const columns = ["Node ID", "Type", "Name", "Base URL"];
  await check<{ nodes: Node[] }>(["nodes", "list"], columns, 2, ({ nodes }) =>
    nodes.map((node) => [node.id, node.type, node.name, node.baseUrl])
  );
});

test("policy list shows the identifiers that the server has locked", async () => {
  type Lock = { identifier: string; lockedUntil: number; remainingMs: number };
  const columns = ["Locked Identifier", "Locked Until", "Remaining"];
  await check<{ lockedIdentifiers: Lock[] }>(["policy", "list"], columns, 2, (body) =>
    body.lockedIdentifiers.map((lock) => [
      lock.identifier,
      local(lock.lockedUntil),
      `${Math.ceil(lock.remainingMs / 1000)}s`,
    ])
  );
});

test("policy export counts the locked identifiers that it writes", async () => {
  const file = path.join(dataDir, "policies.json");
  const { out, body } = await run("table", ["policy", "export", file]);
  assert.deepEqual(JSON.parse(fs.readFileSync(file, "utf8")), JSON.parse(body));
  assert.equal(out, `Exported 2 locked identifiers to ${file}\n`);
});

test("sessions list shows the active sessions, with their times in milliseconds", async () => {
  type Session = {
    sessionId: string;
    connectionId: string | null;
    requestCount: number;
    createdAt: number;
    lastActive: number;
  };
  const columns = ["Session ID", "Connection", "Requests", "Created", "Last Active"];
  await check<{ sessions: Session[] }>(["sessions", "list"], columns, 2, ({ sessions }) =>
    sessions.map((session) => [
      session.sessionId,
      session.connectionId ?? "",
      String(session.requestCount),
      local(session.createdAt),
      local(session.lastActive),
    ])
  );
});

test("cloud task list shows the tasks of its agent, with both date formats read as UTC", async () => {
  type Task = {
    id: string;
    providerId: string;
    status: string;
    prompt: string;
    createdAt: string;
    updatedAt: string;
  };
  const columns = ["Task ID", "Agent", "Status", "Prompt", "Created", "Updated"];
  const cells = ({ data }: { data: Task[] }) =>
    data.map((task) => [
      task.id,
      task.providerId,
      task.status,
      task.prompt,
      local(task.createdAt),
      local(task.updatedAt.includes("T") ? task.updatedAt : `${task.updatedAt}Z`),
    ]);
  await check<{ data: Task[] }>(["cloud", "codex", "task", "list"], columns, 2, (body) => {
    assert.match(body.data[1].updatedAt, /^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/);
    return cells(body);
  });
  await check(["cloud", "jules", "task", "list"], columns, 1, cells);
  await check(["cloud", "codex", "task", "list", "--status", "completed"], columns, 1, cells);
});

test("eval suites list shows the built-in suites and the custom ones", async () => {
  type Suite = {
    id: string;
    name: string;
    caseCount: number;
    source: string;
    updatedAt?: string;
  };
  const columns = ["Suite ID", "Name", "Cases", "Source", "Updated"];
  await check<{ suites: Suite[] }>(
    ["eval", "suites", "list"],
    columns,
    listSuites().length,
    ({ suites }) =>
      suites.map((entry) => [
        entry.id,
        entry.name,
        String(entry.caseCount),
        entry.source,
        entry.updatedAt ? local(entry.updatedAt) : "",
      ]),
    ({ suites }) => suites
  );
});

type EvalRun = {
  id: string;
  suiteId: string;
  target: { label: string };
  summary: { passRate: number };
  avgLatencyMs: number;
  createdAt: string;
};
const RUN_COLUMNS = ["Run ID", "Suite", "Target", "Score", "Avg Latency", "Created"];
const runCells = (runs: EvalRun[]) =>
  runs.map((entry) => [
    entry.id,
    entry.suiteId,
    entry.target.label,
    `${entry.summary.passRate}%`,
    `${entry.avgLatencyMs}ms`,
    local(entry.createdAt),
  ]);

test("eval list shows the recent runs", async () => {
  await check<{ recentRuns: EvalRun[] }>(["eval", "list"], RUN_COLUMNS, 2, ({ recentRuns }) =>
    runCells(recentRuns)
  );
});

// It adds a run and a session, so it comes after the tests that list them.
test("eval run shows the run it started", async () => {
  await check<{ runs: EvalRun[] }>(["eval", "run", suite.id], RUN_COLUMNS, 1, ({ runs }) =>
    runCells(runs)
  );
});

type Memory = { id: string; type: string; content: string; createdAt: string };
const MEMORY_COLUMNS = ["ID", "Type", "Content", "Created"];
const memoryCells = (entries: Memory[]) =>
  entries.map((memory) => [memory.id, memory.type, memory.content, local(memory.createdAt)]);

test("memory list and memory search show the memories", async () => {
  for (const args of [
    ["memory", "list"],
    ["memory", "search", "dark"],
  ]) {
    await check<{ data: Memory[] }>(args, MEMORY_COLUMNS, 2, ({ data }) => memoryCells(data));
  }
});

test("memory get shows the memory", async () => {
  const args = ["memory", "get", memories[1].id];
  await check<{ memory: Memory }>(args, MEMORY_COLUMNS, 1, ({ memory }) => memoryCells([memory]));
});

test("skills list shows the installed skills", async () => {
  type Skill = {
    id: string;
    name: string;
    sourceProvider?: string;
    version: string;
    enabled: boolean;
  };
  const columns = ["ID", "Name", "Source", "Ver", "Enabled"];
  await check<{ data: Skill[] }>(["skills", "list"], columns, 2, ({ data }) =>
    data.map((skill) => [
      skill.id,
      skill.name,
      skill.sourceProvider ?? "",
      skill.version,
      skill.enabled ? "✓" : "✗",
    ])
  );
});

test("skills executions shows the executions", async () => {
  type Execution = {
    id: string;
    skillId: string;
    status: string;
    createdAt: string;
    durationMs: number;
    errorMessage: string | null;
  };
  const columns = ["Exec ID", "Skill", "Status", "Started", "Duration", "Error"];
  await check<{ data: Execution[] }>(["skills", "executions"], columns, 2, ({ data }) =>
    data.map((execution) => [
      execution.id,
      execution.skillId,
      execution.status,
      local(execution.createdAt),
      `${execution.durationMs}ms`,
      execution.errorMessage ?? "",
    ])
  );
});

test("skills marketplace search shows the packages that SkillsMP finds", async () => {
  type Package = { id: string; name: string; author: string; stars: number; description: string };
  const columns = ["Package ID", "Name", "Author", "Stars", "Description"];
  const args = ["skills", "marketplace", "search", "git"];
  await check<{ skills: Package[] }>(args, columns, 1, ({ skills }) =>
    skills.map((entry) => [
      entry.id,
      entry.name,
      entry.author,
      String(entry.stars),
      entry.description,
    ])
  );
});

test("skills marketplace featured and search without a term show the popular list", async () => {
  type Popular = { name: string; description: string };
  for (const args of [
    ["skills", "marketplace", "featured"],
    ["skills", "marketplace", "search"],
    // The route trims the term.
    ["skills", "marketplace", "search", " "],
  ]) {
    await check<{ skills: Popular[] }>(args, ["Name", "Description"], 5, ({ skills }) =>
      skills.map((entry) => [entry.name, entry.description])
    );
  }
});

test("sync tokens list shows the tokens, and which ones are revoked", async () => {
  type Token = {
    id: string;
    name: string;
    createdAt: string;
    expiresAt: string | null;
    lastUsedAt: string | null;
    revokedAt: string | null;
  };
  const columns = ["Token ID", "Name", "Created", "Expires", "Last Used", "Revoked"];
  const when = (value: string | null) => (value ? local(value) : "");
  await check<{ tokens: Token[] }>(["sync", "tokens", "list"], columns, 2, ({ tokens }) =>
    tokens.map((token) => [
      token.id,
      token.name,
      local(token.createdAt),
      when(token.expiresAt),
      when(token.lastUsedAt),
      when(token.revokedAt),
    ])
  );
});

test("translator history shows one row per event", async () => {
  type Event = {
    timestamp: string;
    provider: string;
    model: string;
    sourceFormat: string;
    targetFormat: string;
    statusCode: number;
    latency: number;
    endpoint: string;
  };
  const columns = ["Time", "Provider", "Model", "From", "To", "Status", "Latency", "Endpoint"];
  await check<{ events: Event[] }>(["translator", "history"], columns, 2, ({ events }) =>
    events.map((event) => [
      local(event.timestamp),
      event.provider,
      event.model,
      event.sourceFormat,
      event.targetFormat,
      String(event.statusCode),
      `${event.latency}ms`,
      event.endpoint,
    ])
  );
});

test("an error of the server ends the command, and policy export writes no file", async () => {
  const file = path.join(dataDir, "not-written.json");
  const refuse = async () => new Response(null, { status: 403 });
  for (const args of [
    ["eval", "suites", "list"],
    ["sync", "tokens", "list"],
    ["policy", "export", file],
  ]) {
    await assert.rejects(run("table", args, refuse), /the command exited with 1/, args.join(" "));
  }
  assert.equal(fs.existsSync(file), false);
});
