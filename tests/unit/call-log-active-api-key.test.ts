/**
 * Active (in-flight) and recently-completed in-memory rows of the call-log grid
 * showed "-" for the API key: the pending detail never carried it, and
 * buildCallLogListRows hard-coded apiKeyId/apiKeyName to null. That also made an
 * API-key filter drop every live row.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-call-log-active-key-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const usageHistory = await import("../../src/lib/usage/usageHistory.ts");
const callLogsRoute = await import("../../src/app/api/usage/call-logs/route.ts");

test.afterEach(() => {
  usageHistory.clearPendingRequests();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a tracked pending request keeps the API key id and name", () => {
  const id = usageHistory.trackPendingRequest("gpt-4.1", "openai", "conn-1", true, {
    clientEndpoint: "/v1/responses",
    correlationId: "cid-key",
    apiKeyId: "key-123",
    apiKeyName: "Mikhail",
  });
  assert.ok(id);
  const detail = usageHistory.getPendingById().get(String(id));
  assert.equal(detail?.apiKeyId, "key-123");
  assert.equal(detail?.apiKeyName, "Mikhail");
});

test("blank or non-string API key metadata normalizes to null", () => {
  const id = usageHistory.trackPendingRequest("gpt-4.1", "openai", "conn-2", true, {
    apiKeyId: "",
    apiKeyName: 42 as unknown as string,
  });
  const detail = usageHistory.getPendingById().get(String(id));
  assert.equal(detail?.apiKeyId, null);
  assert.equal(detail?.apiKeyName, null);
});

test("buildCallLogListRows shows the API key on active and completed in-memory rows", () => {
  const rows = callLogsRoute.buildCallLogListRows({
    logs: [],
    connections: [],
    pendingDetails: [
      {
        id: "pending-1",
        startedAt: Date.now() - 1000,
        clientEndpoint: "/v1/responses",
        model: "gpt-4.1",
        provider: "openai",
        connectionId: null,
        correlationId: "cid-pending",
        apiKeyId: "key-123",
        apiKeyName: "Mikhail",
      },
    ],
    completedDetails: [
      {
        id: "completed-1",
        startedAt: Date.now() - 2000,
        completedAt: Date.now() - 500,
        durationMs: 1500,
        clientEndpoint: "/v1/responses",
        model: "gpt-4.1",
        provider: "openai",
        connectionId: null,
        correlationId: "cid-completed",
        status: 200,
        error: null,
        apiKeyId: "key-456",
        apiKeyName: "Alexey",
      },
    ],
  });
  const pending = rows.find((row) => row.id === "pending-1");
  const completed = rows.find((row) => row.id === "completed-1");
  assert.equal(pending?.apiKeyId, "key-123");
  assert.equal(pending?.apiKeyName, "Mikhail");
  assert.equal(completed?.apiKeyId, "key-456");
  assert.equal(completed?.apiKeyName, "Alexey");
});

test("an API-key filter keeps the matching live row", () => {
  const rows = callLogsRoute.buildCallLogListRows({
    logs: [],
    connections: [],
    pendingDetails: [
      {
        id: "pending-mikhail",
        startedAt: Date.now() - 1000,
        clientEndpoint: "/v1/responses",
        model: "gpt-4.1",
        provider: "openai",
        connectionId: null,
        apiKeyId: "key-123",
        apiKeyName: "Mikhail",
      },
      {
        id: "pending-other",
        startedAt: Date.now() - 1000,
        clientEndpoint: "/v1/responses",
        model: "gpt-4.1",
        provider: "openai",
        connectionId: null,
        apiKeyId: "key-999",
        apiKeyName: "Other",
      },
    ],
    completedDetails: [],
    matchesLiveRow: (row) => callLogsRoute.rowMatchesFilter(row, { apiKey: "Mikhail" }),
  });
  assert.deepEqual(
    rows.map((row) => row.id),
    ["pending-mikhail"]
  );
});
