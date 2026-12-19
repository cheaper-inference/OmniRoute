import assert from "node:assert/strict";
import test from "node:test";

import { getUsageForProvider } from "../../open-sse/services/usage.ts";

const connection = { provider: "stencil", apiKey: "test-personal-key" };

function assertUsageMessage(result: unknown, message: RegExp) {
  const usage = result as { message?: string; quotas?: unknown };
  assert.equal(usage.quotas, undefined);
  assert.match(usage.message ?? "", message);
  assert.doesNotMatch(JSON.stringify(usage), /private-response-detail/);
}

test("Stencil dispatch returns only the two percentage windows, not account metadata or credits", async (t) => {
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async (_url: RequestInfo | URL, _init?: RequestInit) =>
      Response.json({
        plan: { name: "omp pass", status: "active" },
        workspaceId: "private-response-detail",
        pollAfter: 15,
        windows: {
          rolling5h: { usedFraction: 0.375, resetsAt: 1_700_000_000, state: "ok" },
          weekly7d: { usedFraction: 1.25, resetsAt: 1_700_086_400, state: "exhausted" },
        },
        resets: { available: 1, redeemable: 1, nextCreditId: "private-response-detail" },
      })
  );

  const usage = await getUsageForProvider({
    ...connection,
    apiKey: ` ${connection.apiKey} `,
    accessToken: "not-the-personal-key",
    providerSpecificData: { baseUrl: "https://not-stencil.example/v1" },
  });

  assert.deepEqual(usage, {
    quotas: {
      session: {
        used: 37.5,
        total: 100,
        remaining: 62.5,
        remainingPercentage: 62.5,
        resetAt: "2023-11-14T22:13:20.000Z",
        unlimited: false,
        displayName: "5 Hours Quota",
        isPercentageOnly: true,
      },
      weekly: {
        used: 100,
        total: 100,
        remaining: 0,
        remainingPercentage: 0,
        resetAt: "2023-11-15T22:13:20.000Z",
        unlimited: false,
        displayName: "Weekly Quota",
        isPercentageOnly: true,
      },
    },
  });
  assert.equal(fetchMock.mock.callCount(), 1);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  const headers = new Headers(init?.headers);
  assert.equal(String(url), "https://cloud.stencil.so/v1/usage");
  assert.equal(init?.method, "GET");
  assert.equal(init?.redirect, "error");
  assert.ok(init?.signal instanceof AbortSignal);
  assert.equal(headers.get("Authorization"), "Bearer test-personal-key");
  assert.equal(headers.get("Accept"), "application/json");
  assert.ok(headers.get("X-Stencil-Client"));
});

test("omp-pass dispatch keeps a valid zero reading when the other window and reset date are malformed", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      windows: {
        rolling5h: { usedFraction: "0.25", resetsAt: 1_700_000_000 },
        weekly7d: { usedFraction: 0, resetsAt: "not-a-date" },
      },
    })
  );

  assert.deepEqual(await getUsageForProvider({ ...connection, provider: "omp-pass" }), {
    quotas: {
      weekly: {
        used: 0,
        total: 100,
        remaining: 100,
        remainingPercentage: 100,
        resetAt: null,
        unlimited: false,
        displayName: "Weekly Quota",
        isPercentageOnly: true,
      },
    },
  });
});

test("Stencil uses the signed-in account for both quota windows", async (t) => {
  const calls: Request[] = [];
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    calls.push(new Request(url, init));
    return Response.json({
      windows: { rolling5h: { usedFraction: 0.2 }, weekly7d: { usedFraction: 0.5 } },
    });
  });
  const usage = await getUsageForProvider({
    ...connection,
    authType: "oauth",
    accessToken: "signed-in",
  });
  assert.equal(calls[0].headers.get("Authorization"), "Bearer signed-in");
  assert.ok(
    usage &&
      "quotas" in usage &&
      usage.quotas.session.remaining === 80 &&
      usage.quotas.weekly.remaining === 50
  );
});

test("Stencil does not send a different credential when the selected mode has none", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () => Response.json({}));
  assertUsageMessage(
    await getUsageForProvider({
      provider: "stencil",
      authType: "apikey",
      apiKey: "  ",
      accessToken: "login-token",
    }),
    /credential.*not available/i
  );
  assertUsageMessage(
    await getUsageForProvider({ ...connection, authType: "oauth", accessToken: "" }),
    /credential.*not available/i
  );
  assert.equal(fetchMock.mock.callCount(), 0);
});

test("Stencil reports HTTP errors without exposing the upstream body", async (t) => {
  t.mock.method(
    globalThis,
    "fetch",
    async () => new Response("private-response-detail", { status: 503 })
  );
  assertUsageMessage(await getUsageForProvider(connection), /HTTP 503/);
});

test("Stencil reports unavailable limits when no supported finite gauge is present", async (t) => {
  t.mock.method(
    globalThis,
    "fetch",
    async () =>
      new Response(
        '{"windows":{"rolling5h":{"usedFraction":1e999},"monthly":{"usedFraction":0}},' +
          '"resets":{"nextCreditId":"private-response-detail"}}'
      )
  );
  assertUsageMessage(await getUsageForProvider(connection), /no usable usage limits/i);
});

test("Stencil rejects malformed and oversized response bodies without exposing their contents", async (t) => {
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async () => new Response("private-response-detail: not JSON")
  );
  fetchMock.mock.mockImplementationOnce(async () =>
    Response.json({
      windows: { rolling5h: { usedFraction: 0.25 } },
      padding: "x".repeat(65 * 1024),
    })
  );
  assertUsageMessage(await getUsageForProvider(connection), /unable to read usage limits/i);
  assertUsageMessage(await getUsageForProvider(connection), /unable to read usage limits/i);
});

test("Stencil transport errors do not expose exception details", async (t) => {
  t.mock.method(globalThis, "fetch", async () => {
    throw new Error("private-response-detail");
  });
  assertUsageMessage(await getUsageForProvider(connection), /usage request failed/i);
});
