import assert from "node:assert/strict";
import { after, test } from "node:test";
import { createTempDataDir } from "../_setup/tempDataDir";

const { cleanup } = createTempDataDir("omniroute-context-token-test-");
const { measureContextTokenCounts } =
  await import("../../open-sse/handlers/chatCore/contextTokenMeasurement");
const { estimateTokens } = await import("../../open-sse/services/contextManager");
const { saveCallLog } = await import("../../src/lib/usageDb");
const { closeCallLogSaves } = await import("../../src/lib/usage/callLogs");
const { GET } = await import("../../src/app/api/analytics/compression/route");

after(async () => {
  await closeCallLogSaves();
  await cleanup();
});

async function query(window: string) {
  const response = await GET(
    new Request(`http://localhost/api/analytics/compression?tokenWindow=${window}`)
  );
  assert.equal(response.status, 200);
  return (await response.json()).tokenBreakdown;
}

test("returns category totals and per-request averages over the day, week and latest session", async () => {
  const ago = (hours: number) => new Date(Date.now() - hours * 3_600_000).toISOString();
  const base = { status: 200, provider: "openai", model: "model", noLog: true };
  await saveCallLog({
    ...base,
    timestamp: ago(1),
    sessionTag: "recent",
    tokens: { prompt_tokens: 100, completion_tokens: 8 },
    contextTokenCounts: {
      messages: 20,
      context: 10,
      tools: 6,
      mcp: 4,
      skills: 3,
      memory: 2,
      deferred: 15,
    },
  });
  await saveCallLog({
    ...base,
    timestamp: ago(2),
    sessionTag: "other",
    tokens: { prompt_tokens: 90, completion_tokens: 4 },
    contextTokenCounts: {
      messages: 10,
      context: 4,
      tools: 2,
      mcp: 0,
      skills: 0,
      memory: 0,
      deferred: 0,
    },
  });
  await saveCallLog({
    ...base,
    timestamp: ago(30),
    sessionTag: "recent",
    tokens: { prompt_tokens: 80, completion_tokens: 12 },
    contextTokenCounts: {
      messages: 8,
      context: 2,
      tools: 0,
      mcp: 0,
      skills: 0,
      memory: 0,
      deferred: 0,
    },
  });
  await saveCallLog({
    ...base,
    timestamp: ago(3),
    sessionTag: "recent",
    tokens: { prompt_tokens: 500, completion_tokens: 200 },
  });
  await saveCallLog({
    ...base,
    timestamp: ago(4),
    sessionTag: "other",
    status: 502,
    contextTokenCounts: { messages: 500 },
  });
  await saveCallLog(
    {
      ...base,
      timestamp: ago(1),
      sessionTag: "recent",
      requestType: "upstream_http_attempt",
      tokens: { completion_tokens: 50 },
      contextTokenCounts: { messages: 50 },
    },
    true
  );

  assert.deepEqual(await query("day"), {
    requests: 2,
    totals: {
      input: 61,
      output: 12,
      messages: 30,
      context: 14,
      tools: 8,
      mcp: 4,
      skills: 3,
      memory: 2,
      deferred: 15,
    },
    averages: {
      input: 30.5,
      output: 6,
      messages: 15,
      context: 7,
      tools: 4,
      mcp: 2,
      skills: 1.5,
      memory: 1,
      deferred: 7.5,
    },
  });
  assert.equal((await query("week")).totals.input, 71);
  const session = await query("session");
  assert.equal(session.totals.input, 55);
  assert.equal(session.requests, 2);
});

test("keeps deferred and injected tokens in a single category without dropping Responses history", () => {
  const memoryText = "Memory context: remembered preference";
  const messages = [
    { role: "user", content: "Use the preference" },
    { type: "function_call", name: "lookup", arguments: '{"limit":2}' },
  ];
  const tool = { type: "function", name: "lookup" };
  const mcp = { type: "function", name: "mcp__calendar__lookup" };
  const skill = { name: "proxy_my_skill" };
  const memory = { name: "memory_search" };
  const deferred = { name: "mcp__calendar__archive", defer_loading: true };
  const instructions = `Read carefully.\n${memoryText}`;
  const provenance = {
    memoryText,
    memoryToolNames: ["memory_search"],
    skillToolNames: ["my_skill"],
  };
  assert.deepEqual(
    measureContextTokenCounts(
      { input: messages, instructions, tools: [tool, mcp, skill, memory, deferred] },
      provenance
    ),
    {
      messages: estimateTokens(messages[0]) + estimateTokens(messages[1]),
      context: estimateTokens(instructions) - estimateTokens(memoryText),
      tools: estimateTokens(tool),
      mcp: estimateTokens(mcp),
      skills: estimateTokens(skill),
      memory: estimateTokens(memoryText) + estimateTokens(memory),
      deferred: estimateTokens(deferred),
    }
  );

  const compacted = measureContextTokenCounts({ input: "Read carefully." }, provenance);
  assert.equal(compacted?.memory, 0);
});

test("rejects an invalid token window", async () => {
  const response = await GET(
    new Request("http://localhost/api/analytics/compression?tokenWindow=month")
  );
  assert.equal(response.status, 400);
});

test("restores categorized counts when the call log column is missing", async () => {
  const { getDbInstance } = await import("../../src/lib/db/core");
  const { ensureCallLogsColumns } = await import("../../src/lib/db/schemaColumns");
  const db = getDbInstance();
  db.exec("ALTER TABLE call_logs DROP COLUMN context_token_counts");
  ensureCallLogsColumns(db);
  await saveCallLog({
    status: 200,
    provider: "openai",
    model: "model",
    noLog: true,
    timestamp: new Date().toISOString(),
    sessionTag: "healed",
    tokens: { completion_tokens: 3 },
    contextTokenCounts: {
      messages: 7,
      context: 1,
      tools: 0,
      mcp: 0,
      skills: 0,
      memory: 0,
      deferred: 4,
    },
  });
  const row = db
    .prepare("SELECT context_token_counts AS counts FROM call_logs WHERE session_tag = ?")
    .get("healed") as { counts: string };
  const counts = JSON.parse(row.counts) as { messages: number; deferred: number };
  assert.equal(counts.messages, 7);
  assert.equal(counts.deferred, 4);
});
