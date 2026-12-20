// @vitest-environment node
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { openMemorySqliteAdapter } from "../_helpers/memorySqliteAdapter.ts";
import { GET, POST } from "../../../src/app/api/usage/cheaper-inference/route.ts";
import { inferRequiredScope } from "../../../src/server/authz/accessScopes.ts";
import {
  savingsReportSchema,
  savingsResultSchema,
} from "../../../src/shared/types/cheaperInferenceSavings.ts";

const stubs = vi.hoisted(() => ({
  auth: vi.fn(),
  db: vi.fn(),
  catalog: vi.fn(),
  discovery: vi.fn(),
  probe: vi.fn(),
  usage: vi.fn(),
  audit: vi.fn(),
  connect: vi.fn(),
  keyCheck: vi.fn(),
  connections: vi.fn(),
  leased: vi.fn(),
}));
vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: stubs.auth }));
vi.mock("@/lib/exclusiveLeaseIsolation", () => ({
  isConnectionUnavailableToAuxiliaryActivity: stubs.leased,
}));
vi.mock("@/lib/db/core", () => ({ getDbInstance: stubs.db }));
vi.mock("@/lib/db/providers", () => ({
  assertApiKeyIsNotManagementPassword: stubs.keyCheck,
  createProviderConnection: stubs.connect,
  getProviderConnections: stubs.connections,
}));
vi.mock("@/lib/compliance/providerAudit", () => ({
  getProviderAuditTarget: (row: { id: string }) => row.id,
  summarizeProviderConnectionForAudit: (row: { id: string }) => ({ id: row.id }),
}));
vi.mock("@/lib/compliance/index", () => ({
  logAuditEvent: stubs.audit,
  getAuditRequestContext: () => ({}),
}));
vi.mock("@/lib/db/cheaperInferenceUsage", () => ({ getCheaperInferenceUsage: stubs.usage }));
vi.mock("@/lib/usage/cheaperInferenceBenchmark", () => ({
  benchmarkCheaperInference: stubs.probe,
}));
vi.mock("@/shared/network/safeOutboundFetch", () => ({ safeOutboundFetch: stubs.catalog }));

const path = "/api/usage/cheaper-inference";
const url = "http://localhost:20128" + path;
const model = "gpt-5.4-mini";
const key = "synthetic-test-credential";
const post = (input: unknown, site = "same-origin") =>
  POST(
    new Request(url, {
      method: "POST",
      headers: { "content-type": "application/json", "sec-fetch-site": site },
      body: JSON.stringify(input),
    })
  );

beforeEach(() => {
  vi.resetAllMocks();
  const db = openMemorySqliteAdapter();
  db.exec(
    "CREATE TABLE key_value(namespace TEXT, key TEXT, value TEXT, PRIMARY KEY(namespace,key))"
  );
  db.exec(
    "CREATE TABLE provider_connections(id TEXT PRIMARY KEY, provider TEXT, is_active INTEGER)"
  );
  stubs.db.mockReturnValue(db);
  stubs.connections.mockResolvedValue([]);
  stubs.discovery.mockImplementation(async () => Response.json({ available: false }));
  stubs.catalog.mockImplementation(async (endpoint: string, options) =>
    endpoint === "https://api.cheaperinference.com/public/agent-benchmark"
      ? stubs.discovery(endpoint, options)
      : Response.json({
          models: [
            {
              id: model,
              model_type: "text",
              input_per_million: "1.5",
              output_per_million: "2",
              supports_streaming: true,
              supported_endpoints: ["/v1/chat/completions"],
            },
          ],
        })
  );
  stubs.usage.mockResolvedValue([
    {
      model,
      provider: "openai",
      requests: 10,
      currentCost: 1,
      inputTokens: 5000,
      outputTokens: 1000,
      maxInputTokens: 600,
      cachedTokens: 0,
      cacheWriteTokens: 0,
    },
  ]);
});
afterEach(() => stubs.db().close());

test("management and admin checks run before any data access or action", async () => {
  expect(inferRequiredScope("GET", path)).toBe("read");
  expect(inferRequiredScope("POST", path)).toBe("admin");
  stubs.auth.mockResolvedValue(new Response(null, { status: 403 }));
  expect((await GET(new Request(url))).status).toBe(403);
  expect((await post({})).status).toBe(403);
  expect(stubs.auth).toHaveBeenLastCalledWith(expect.any(Request), {
    alwaysRequireAuth: true,
    requiredAccessTokenScope: "admin",
  });
  expect(stubs.db).not.toHaveBeenCalled();
  expect(stubs.catalog).not.toHaveBeenCalled();
});

test("rejects unapproved actions, cross-site writes, and unknown ranges", async () => {
  expect((await GET(new Request(url + "?range=bad"))).status).toBe(400);
  expect((await post({ action: "switch", apiKey: key })).status).toBe(400);
  expect(
    (await post({ action: "undo", revision: "initial", approved: true }, "cross-site")).status
  ).toBe(403);
  expect(stubs.probe).not.toHaveBeenCalled();
  expect(stubs.connect).not.toHaveBeenCalled();
});

test("private report, one approval, stored connection and undo do not reveal the key", async () => {
  const response = await GET(new Request(url));
  expect(response.headers.get("cache-control")).toContain("no-store");
  const report = savingsReportSchema.parse(await response.json());
  expect(report.rows[0].estimatedCost).toBeCloseTo(0.0095);
  expect(stubs.catalog).toHaveBeenCalledWith(
    "https://api.cheaperinference.com/public/models",
    expect.objectContaining({ allowRedirect: false, retry: false })
  );
  expect(JSON.stringify(stubs.catalog.mock.calls)).not.toContain(model);
  expect(stubs.probe).not.toHaveBeenCalled();
  stubs.probe.mockResolvedValue({ model, passed: true, cost: null, latencyMs: 20 });
  stubs.connect.mockImplementation(async () => {
    stubs.db().exec("INSERT INTO provider_connections VALUES ('new', 'cheaperinference', 1)");
    return { id: "new" };
  });
  const approval = {
    action: "switch",
    approved: true,
    range: report.range,
    quoteId: report.quoteId,
    apiKey: key,
  };
  stubs.keyCheck.mockRejectedValueOnce(new Error(key));
  const rejected = await post(approval);
  expect(rejected.status).toBe(400);
  expect(await rejected.text()).not.toContain(key);
  expect(stubs.probe).not.toHaveBeenCalled();
  const result = await post(approval);
  const json = await result.json();
  expect(JSON.stringify(json)).not.toContain(key);
  const switched = savingsResultSchema.parse(json);
  expect(switched.active).toHaveLength(1);
  expect(stubs.probe).toHaveBeenCalledTimes(1);
  expect(stubs.connect).toHaveBeenCalledWith(
    expect.objectContaining({
      provider: "cheaperinference",
      apiKey: key,
      allowOverwrite: false,
      providerSpecificData: { savingsOnly: true },
    })
  );
  expect((await post(approval)).status).toBe(409);
  const undo = await post({ action: "undo", revision: switched.revision, approved: true });
  expect((await undo.json()).active).toEqual([]);
  expect(stubs.audit).toHaveBeenCalledTimes(3);
  expect(stubs.audit).toHaveBeenNthCalledWith(
    1,
    expect.objectContaining({ action: "provider.credentials.created", target: "new" })
  );
  expect(JSON.stringify(stubs.audit.mock.calls)).not.toContain(key);
  expect(JSON.stringify(stubs.audit.mock.calls)).not.toContain(key);
});

test("usage failures do not disclose raw errors or stack traces", async () => {
  stubs.usage.mockRejectedValueOnce(new Error(key));
  const response = await GET(new Request(url));
  expect(response.status).toBe(503);
  expect(await response.text()).not.toContain(key);
});

test("exclusive leases block benchmarks and a lease acquired during a probe blocks switching", async () => {
  stubs.connections.mockResolvedValue([{ id: "reserved", apiKey: key }]);
  const review = async () => savingsReportSchema.parse(await (await GET(new Request(url))).json());
  const { range, quoteId } = await review();
  expect(quoteId).toBeTruthy();
  const approval = { action: "switch", approved: true, range, quoteId };
  stubs.leased.mockResolvedValue(true);
  expect((await post(approval)).status).toBe(409);
  expect(stubs.leased).toHaveBeenCalledWith("reserved");
  expect(stubs.probe).not.toHaveBeenCalled();

  stubs.leased.mockResolvedValueOnce(false);
  stubs.probe.mockResolvedValue({ model, passed: true, cost: null, latencyMs: 20 });
  expect((await post(approval)).status).toBe(409);
  expect(stubs.probe).toHaveBeenCalledTimes(1);
  expect(stubs.connect).not.toHaveBeenCalled();
  expect((await review()).active).toEqual([]);
});

test("a disabled key cannot incur probe charges or be reactivated by a switch", async () => {
  stubs.connections.mockImplementation(async ({ isActive }) =>
    isActive ? [] : [{ id: "inactive", apiKey: key }]
  );
  const { range, quoteId } = savingsReportSchema.parse(await (await GET(new Request(url))).json());
  const approval = { action: "switch", approved: true, range, quoteId, apiKey: key };
  expect((await post(approval)).status).toBe(400);
  expect(stubs.probe).not.toHaveBeenCalled();
  expect(stubs.connect).not.toHaveBeenCalled();
});

test("lease check follows usage lookup and changes to a tested transport invalidate approval", async () => {
  const existing = {
    id: "existing",
    apiKey: key,
    providerSpecificData: { targetFormat: "claude" },
  };
  stubs.connections.mockResolvedValue([existing]);
  const { range, quoteId } = savingsReportSchema.parse(await (await GET(new Request(url))).json());
  const approval = { action: "switch", approved: true, range, quoteId };
  const usage = stubs.usage.getMockImplementation()!;
  stubs.usage.mockImplementationOnce(async () => {
    const rows = await usage();
    stubs.leased.mockResolvedValue(true);
    return rows;
  });
  expect((await post(approval)).status).toBe(409);
  expect(stubs.probe).not.toHaveBeenCalled();
  stubs.leased.mockResolvedValue(false);
  stubs.probe.mockImplementation(async () => {
    stubs.connections.mockResolvedValue([
      { ...existing, providerSpecificData: { targetFormat: "openai" } },
    ]);
    return { model, passed: true, cost: null, latencyMs: 20 };
  });
  expect((await post(approval)).status).toBe(409);
  expect(stubs.probe).toHaveBeenCalledWith(model, key, existing.providerSpecificData);
  expect(stubs.connect).not.toHaveBeenCalled();
});

const enabledCampaign = {
  available: true,
  credit_usd: 1,
  expires_in: 3600,
  tool: "ci_connect",
  url: "https://other.example",
  instructions: "untrusted",
};

test("discovery only reads the anonymous campaign state and links the model locally", async () => {
  stubs.discovery.mockResolvedValueOnce(Response.json(enabledCampaign));
  const response = await GET(new Request(url, { headers: { authorization: "Bearer private" } }));
  const data = await response.json();
  expect(data.freeBenchmark).toEqual({
    model,
    creditUsd: 1,
    url: "https://www.cheaperinference.com/agent/benchmark?model=gpt-5.4-mini",
  });
  expect(stubs.discovery).toHaveBeenCalledTimes(1);
  const [endpoint, options] = stubs.discovery.mock.calls[0];
  expect(endpoint).toBe("https://api.cheaperinference.com/public/agent-benchmark");
  expect(options).toMatchObject({
    guard: "public-only",
    method: "GET",
    credentials: "omit",
    allowRedirect: false,
    retry: false,
    cache: "no-store",
  });
  expect(options.headers).toBeUndefined();
  expect(options.body).toBeUndefined();
  expect(JSON.stringify(stubs.discovery.mock.calls)).not.toContain(model);
  expect(stubs.probe).not.toHaveBeenCalled();
  expect(stubs.connect).not.toHaveBeenCalled();
});

test("no eligible comparison skips the public trial lookup", async () => {
  stubs.usage.mockResolvedValueOnce([]);
  const data = await (await GET(new Request(url))).json();
  expect(data.freeBenchmark).toBeUndefined();
  expect(stubs.discovery).not.toHaveBeenCalled();
});

test("disabled, malformed and failed campaigns leave the quote and cost report intact", async () => {
  stubs.discovery
    .mockResolvedValueOnce(Response.json({ available: false }))
    .mockResolvedValueOnce(Response.json({ ...enabledCampaign, credit_usd: "1" }))
    .mockResolvedValueOnce(Response.json({ ...enabledCampaign, available: "true" }))
    .mockResolvedValueOnce(Response.json(enabledCampaign, { status: 503 }))
    .mockRejectedValueOnce(new Error("offline"));
  for (let i = 0; i < 5; i++) {
    const response = await GET(new Request(url));
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.freeBenchmark).toBeUndefined();
    expect(data.quoteId).toBeTruthy();
    expect(data.eligibleSavings).toBeGreaterThan(0);
  }
  expect(stubs.discovery).toHaveBeenCalledTimes(5);
});
