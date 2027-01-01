import assert from "node:assert/strict";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { SignJWT } from "jose";
import { MockAgent, getGlobalDispatcher, setGlobalDispatcher } from "undici";

const directory = fs.mkdtempSync(path.join(os.tmpdir(), "verified-end-user-usage-"));
process.env.DATA_DIR = directory;
process.env.API_KEY_SECRET = "synthetic-gateway-key-secret";
process.env.JWT_SECRET = "synthetic-gateway-session-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES = "true";
process.env.REQUIRE_API_KEY = "true";
process.env.APP_LOG_LEVEL = "error";
const secret = "synthetic-verified-user-signing-secret-for-tests";
const firstUser = "00000000-0000-4000-8000-000000000001";
const secondUser = "00000000-0000-4000-8000-000000000002";
const profileEmail = "synthetic-profile@example.invalid";
const assertionHeader = "X-OpenWebUI-User-Jwt";

const earlier = Date.now() - 3_600_000;
const startDate = new Date(earlier).toISOString();
const endDate = new Date(earlier + 60_000).toISOString();
const originalFetch = globalThis.fetch;
const originalDispatcher = getGlobalDispatcher();
const dispatcher = new MockAgent();
dispatcher.disableNetConnect();
setGlobalDispatcher(dispatcher);
const outbound = new Map<string, () => Response>();
let requestsMocked = 0;
let socketAttempts = 0;
const sockets = test.mock.method(net.Socket.prototype, "connect", () => {
  socketAttempts++;
  throw new Error("Sockets are forbidden in this fixture");
});
const mockFetch: typeof fetch = async (target, options) => {
  const url = target instanceof Request ? target.url : String(target);
  const headers = new Headers(
    options?.headers || (target instanceof Request ? target.headers : undefined)
  );
  assert.ok(![...headers.keys()].some((name) => name.startsWith("x-openwebui-user-")));
  const mock = outbound.get(url);
  assert.ok(mock, "unexpected outbound request blocked");
  requestsMocked++;
  return mock();
};
globalThis.fetch = mockFetch;

const { getDbInstance, resetDbInstance } = await import("@/lib/db/core");
const { runMigrations } = await import("@/lib/db/migrationRunner");
const { ensureUsageHistoryColumns } = await import("@/lib/db/schemaColumns");
const { createApiKey, resetApiKeyState, updateApiKeyPermissions } =
  await import("@/lib/db/apiKeys");
const { createAccessToken } = await import("@/lib/db/accessTokens");
const { upsertKeyQuotaLimits } = await import("@/lib/db/keyQuota");
const { createProviderConnection, getProviderConnections, updateProviderConnection } =
  await import("@/lib/db/providers");
const { updateSettings } = await import("@/lib/db/settings");
const { mergeModelCompatOverride } = await import("@/lib/db/models");
const { createCombo } = await import("@/lib/db/combos");
const { saveRequestUsage } = await import("@/lib/usage/usageHistory");
const { waitForCallLogSaves } = await import("@/lib/usage/callLogs");
const { recordGateRejection } = await import("@/sse/handlers/quotaParkedSkipUsage");
const { withEndUserAttribution } = await import("@/lib/usage/verifiedEndUser");
const { bindEndUserAttribution, getVerifiedEndUserId } =
  await import("@omniroute/open-sse/utils/endUserAttributionContext.ts");
const { enforceApiKeyPolicy } = await import("@/shared/utils/apiKeyPolicy");
const { enforceClientApiRouteAuth } = await import("@/shared/utils/clientApiRouteAuth");
const { runWithDirectFetchContext } = await import("@omniroute/open-sse/utils/proxyFetch.ts");
const { createRequestLogger } = await import("@omniroute/open-sse/utils/requestLogger.ts");
const { GET: report } = await import("@/app/api/usage/analytics/route");
const { POST: chat } = await import("@/app/api/v1/chat/completions/route");
const { POST: embeddings } = await import("@/app/api/v1/embeddings/route");
globalThis.fetch = mockFetch;

const shared = await createApiKey("Synthetic shared key", "synthetic-client");
const other = await createApiKey("Synthetic separate key", "synthetic-client");
const reader = createAccessToken({ name: "Synthetic report reader", scope: "read" });
const otherReader = createAccessToken({ name: "Synthetic other reader", scope: "read" });
process.env.OPENWEBUI_USAGE_SIGNING_SECRET = secret;
process.env.OPENWEBUI_USAGE_API_KEY_IDS = shared.id;
process.env.OPENWEBUI_USAGE_REPORTING_TOKEN_ID = reader.record.id;

test.after(async () => {
  await waitForCallLogSaves(10_000);
  resetApiKeyState();
  resetDbInstance();
  sockets.mock.restore();
  setGlobalDispatcher(originalDispatcher);
  globalThis.fetch = originalFetch;
  await dispatcher.close();
  fs.rmSync(directory, { recursive: true, force: true });
  assert.equal(socketAttempts, 0);
});

function assertion(sub: string, claims: Record<string, unknown> = {}, signingSecret = secret) {
  const now = Math.floor(Date.now() / 1000);
  return new SignJWT({
    iss: "open-webui",
    sub,
    iat: now,
    exp: now + 60,
    email: profileEmail,
    role: "admin",
    ...claims,
  })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .sign(new TextEncoder().encode(signingSecret));
}

function post(
  endpoint: string,
  key: string,
  proof: string | null,
  body: unknown,
  additionalHeaders: Record<string, string> = {}
) {
  return new Request("http://localhost/api/v1/" + endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + key,
      ...(proof ? { [assertionHeader]: proof } : {}),
      "X-OpenWebUI-User-Id": "unsigned-wrong-user",
      "X-OpenWebUI-User-Email": profileEmail,
      ...additionalHeaders,
    },
    body: JSON.stringify(body),
  });
}

function reportRequest(token: string | null, extra: Record<string, string> = {}) {
  const params = new URLSearchParams({ view: "endUserCosts", startDate, endDate, ...extra });
  return new Request("http://localhost/api/usage/analytics?" + params, {
    headers: token ? { Authorization: "Bearer " + token } : {},
  });
}

const observe = withEndUserAttribution(async (request: Request) => {
  assert.equal(request.headers.get(assertionHeader), null);
  assert.equal(request.headers.get("X-OpenWebUI-User-Email"), null);
  assert.deepEqual(await request.json(), { intact: true });
  const rejected = await enforceClientApiRouteAuth(request);
  if (rejected) return { status: rejected.status, finish: null };
  const policy = await enforceApiKeyPolicy(request, "openai/gpt-4o-mini");
  return {
    status: policy.rejection?.status ?? 200,
    finish: bindEndUserAttribution(() => getVerifiedEndUserId(policy.apiKeyInfo?.id ?? null)),
  };
});

test("only an admitted, in-scope key can carry a verified subject, and no-log opts out", async () => {
  const call = (proof: string | null, key = shared.key, headers = {}) =>
    observe(post("chat/completions", key, proof, { intact: true }, headers));
  const now = Math.floor(Date.now() / 1000);
  const good = await assertion(firstUser);
  const [first, second] = await Promise.all([call(good), call(await assertion(secondUser))]);
  assert.equal(first.status, 200);
  assert.equal(first.finish?.(), firstUser);
  assert.equal(second.finish?.(), secondUser);

  for (const proof of [
    null,
    await assertion(firstUser, { iss: "untrusted" }),
    await assertion(firstUser, { iat: now - 60, exp: now - 1 }),
    await assertion(firstUser, { iat: now, exp: now + 301 }),
    await assertion(firstUser, { iat: now + 60, exp: now + 120 }),
    await assertion(firstUser, { nbf: now + 60 }),
    await assertion("not-an-opaque-id"),
    await assertion(firstUser, {}, "wrong-synthetic-signing-key-with-enough-bytes"),
    "x".repeat(4097),
  ]) {
    const observed = await call(proof);
    assert.equal(observed.status, 200);
    assert.equal(observed.finish?.(), null);
  }
  assert.equal((await call(good, other.key)).finish?.(), null);
  assert.equal((await call(good, shared.key, { "X-OmniRoute-No-Log": "yes" })).finish?.(), null);
  await updateApiKeyPermissions(shared.id, { noLog: true });
  assert.equal((await call(good)).finish?.(), null);
  await updateApiKeyPermissions(shared.id, { noLog: false });
  assert.ok([401, 403].includes((await call(good, "invalid-inference-key")).status));

  delete process.env.OPENWEBUI_USAGE_SIGNING_SECRET;
  assert.equal((await call(good)).finish?.(), null);
  assert.equal((await report(reportRequest(reader.secret))).status, 404);
  process.env.OPENWEBUI_USAGE_SIGNING_SECRET = secret;
});

test("request logging omits identity headers while retaining quota diagnostics", async () => {
  const logger = await createRequestLogger("openai", "openai", "gpt-4o-mini", {});
  logger.logTargetRequest(
    "https://provider.example.invalid/v1",
    {
      "X-OpenWebUI-User-Jwt": "synthetic-assertion",
      "X-OpenWebUI-User-Email": profileEmail,
      "x-ratelimit-remaining-requests": "100",
    },
    {}
  );
  assert.deepEqual(logger.getPipelinePayloads()?.providerRequest?.headers, {
    "x-ratelimit-remaining-requests": "100",
  });
});

test("shared-key attribution preserves quota reservations and excludes denied requests", async () => {
  const check = withEndUserAttribution(async (request: Request) => {
    const policy = await enforceApiKeyPolicy(request, "openai/gpt-4o-mini", {
      reserveKeyQuota: true,
    });
    return { ...policy, subject: getVerifiedEndUserId(policy.apiKeyInfo?.id ?? null) };
  });
  const proof = await assertion(firstUser);
  const request = () => post("chat/completions", shared.key, proof, {});
  upsertKeyQuotaLimits(shared.id, { rpmLimit: 1 });
  try {
    const admitted = await check(request());
    try {
      assert.equal(admitted.rejection, null);
      assert.ok(admitted.keyQuotaReservation, "the admitted request holds its quota slot");
      assert.equal(admitted.subject, firstUser);
      const denied = await check(request());
      assert.equal(denied.rejection?.status, 429);
      assert.equal(denied.keyQuotaReservation, undefined);
      assert.equal(denied.subject, null);
    } finally {
      admitted.keyQuotaReservation?.release();
    }

    const afterRelease = await check(request());
    try {
      assert.equal(afterRelease.rejection, null);
      assert.ok(afterRelease.keyQuotaReservation);
      assert.equal(afterRelease.subject, firstUser);
    } finally {
      afterRelease.keyQuotaReservation?.release();
    }
  } finally {
    upsertKeyQuotaLimits(shared.id, { rpmLimit: null });
  }
});

test("existing metering deduplicates by subject and the scoped report reconciles recorded costs", async () => {
  const persist = withEndUserAttribution(async (request: Request, mode: "priced" | "unpriced") => {
    const policy = await enforceApiKeyPolicy(request, "openai/gpt-4o-mini");
    assert.equal(policy.rejection, null);
    const entry = {
      apiKeyId: policy.apiKeyInfo?.id,
      provider: "openai",
      model: mode === "priced" ? "synthetic-shared" : "synthetic-unpriced",
      timestamp: startDate,
      tokens: { input: 5, output: 4 },
      calculatedCostUsd: mode === "priced" ? 0.2 : null,
    };
    const later = bindEndUserAttribution(async () => {
      await saveRequestUsage(entry);
      await saveRequestUsage(entry);
    });
    return later;
  });
  const [a, b, missing] = await Promise.all([
    persist(post("chat/completions", shared.key, await assertion(firstUser), {}), "priced"),
    persist(post("chat/completions", shared.key, await assertion(secondUser), {}), "priced"),
    persist(post("chat/completions", shared.key, await assertion(firstUser), {}), "unpriced"),
  ]);
  await Promise.all([a(), b(), missing()]);
  getDbInstance()
    .prepare("UPDATE usage_history SET provider_cost_usd = ? WHERE model = ? AND end_user_id = ?")
    .run(0.25, "synthetic-shared", firstUser);

  const legacy = { provider: "openai", model: "synthetic-legacy", calculatedCostUsd: 0.03 };
  await saveRequestUsage({
    ...legacy,
    apiKeyId: shared.id,
    timestamp: startDate,
    endUserId: firstUser,
  });
  await saveRequestUsage({ ...legacy, apiKeyId: other.id, timestamp: startDate });
  await saveRequestUsage({ ...legacy, apiKeyId: shared.id, timestamp: endDate });
  await saveRequestUsage({
    ...legacy,
    model: "synthetic-known-zero",
    apiKeyId: shared.id,
    timestamp: startDate,
    calculatedCostUsd: 0,
  });

  assert.equal((await report(reportRequest(null))).status, 401);
  assert.equal((await report(reportRequest(otherReader.secret))).status, 403);
  assert.equal((await report(reportRequest(reader.secret, { apiKeyIds: other.id }))).status, 400);
  assert.equal((await report(reportRequest(reader.secret, { endDate: startDate }))).status, 400);
  const duplicateView = new URL(reportRequest(reader.secret).url);
  duplicateView.searchParams.append("view", "endUserCosts");
  assert.equal(
    (
      await report(
        new Request(duplicateView, {
          headers: { Authorization: "Bearer " + reader.secret },
        })
      )
    ).status,
    400
  );
  const response = await report(reportRequest(reader.secret));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "no-store");
  const aggregate = await response.json();
  assert.equal(aggregate.costBasis, "recorded");
  assert.deepEqual(aggregate.window, { startDate, endDate });
  const groups = new Map(aggregate.rows.map((row) => [row.endUserId, row]));
  assert.equal(groups.size, 3);
  assert.deepEqual(groups.get(firstUser), {
    endUserId: firstUser,
    requests: 2,
    unpricedRequests: 1,
    recordedCostUsd: 0.25,
  });
  assert.deepEqual(groups.get(secondUser), {
    endUserId: secondUser,
    requests: 1,
    unpricedRequests: 0,
    recordedCostUsd: 0.2,
  });
  assert.deepEqual(groups.get(null), {
    endUserId: null,
    requests: 2,
    unpricedRequests: 0,
    recordedCostUsd: 0.03,
  });
  assert.ok(!JSON.stringify(aggregate).includes(profileEmail));
  assert.equal((await report(reportRequest(null))).status, 401);
});

test("chat, a consumed stream and embeddings record the correct subjects without forwarding identity", () =>
  runWithDirectFetchContext(async () => {
    await createProviderConnection({
      provider: "openai",
      name: "Synthetic provider",
      authType: "apikey",
      apiKey: "synthetic-provider-key",
      isActive: true,
      testStatus: "active",
    });
    const usage = { prompt_tokens: 100, completion_tokens: 40, total_tokens: 140 };
    let streaming = false;
    outbound.set("https://api.openai.com/v1/chat/completions", () => {
      const base = { id: "synthetic-chat", model: "gpt-4o-mini" };
      if (!streaming) {
        return Response.json({
          ...base,
          choices: [
            {
              index: 0,
              message: { role: "assistant", content: "Synthetic" },
              finish_reason: "stop",
            },
          ],
          usage,
        });
      }
      const chunk = { ...base, object: "chat.completion.chunk" };
      const start = {
        ...chunk,
        choices: [{ index: 0, delta: { role: "assistant", content: "Synthetic" } }],
      };
      const end = { ...chunk, choices: [{ index: 0, delta: {}, finish_reason: "stop" }], usage };
      return new Response(
        `data: ${JSON.stringify(start)}\n\ndata: ${JSON.stringify(end)}\n\ndata: [DONE]\n\n`,
        {
          headers: { "content-type": "text/event-stream" },
        }
      );
    });
    outbound.set("https://api.openai.com/v1/embeddings", () =>
      Response.json({
        object: "list",
        model: "text-embedding-3-small",
        data: [{ object: "embedding", embedding: [0.1, 0.2], index: 0 }],
        usage: { prompt_tokens: 4, total_tokens: 4 },
      })
    );
    function chatBody(stream: boolean) {
      return {
        model: "openai/gpt-4o-mini",
        stream,
        messages: [{ role: "user", content: "Synthetic" }],
      };
    }

    const initial = await chat(
      post("chat/completions", shared.key, await assertion(firstUser), chatBody(false))
    );
    assert.equal(initial.status, 200);
    await initial.arrayBuffer();
    streaming = true;
    const stream = await chat(
      post("chat/completions", shared.key, await assertion(secondUser), chatBody(true))
    );
    assert.equal(stream.status, 200);
    await stream.arrayBuffer(); // The consumer runs outside the request's original async context.
    const embed = await embeddings(
      post("embeddings", shared.key, await assertion(firstUser), {
        model: "openai/text-embedding-3-small",
        input: ["Synthetic"],
      })
    );
    assert.equal(embed.status, 200);
    await embed.arrayBuffer();
    assert.equal(requestsMocked, 3);

    const db = getDbInstance();
    const subjects = db
      .prepare("SELECT end_user_id FROM usage_history WHERE timestamp >= ? ORDER BY id")
      .all(endDate) as Array<{ end_user_id: string | null }>;
    // The boundary row belongs to the previous test and is intentionally unattributed.
    assert.deepEqual(
      subjects.map((row) => row.end_user_id),
      [null, firstUser, secondUser, firstUser]
    );
    assert.equal(await waitForCallLogSaves(10_000), true);
    const logs = JSON.stringify(db.prepare("SELECT * FROM call_logs").all());
    assert.ok(!logs.includes(profileEmail) && !logs.toLowerCase().includes("x-openwebui-user-"));
  }));

type UsageRow = { end_user_id: string | null; success: number };

async function rowsWrittenBy(call: () => Promise<Response>, expectedStatus: number) {
  const db = getDbInstance();
  const { id } = db.prepare("SELECT COALESCE(MAX(id), 0) AS id FROM usage_history").get() as {
    id: number;
  };
  const response = await call();
  const text = await response.text();
  assert.equal(response.status, expectedStatus, text);
  const written = db.prepare("SELECT end_user_id, success FROM usage_history WHERE id > ?");
  const deadline = Date.now() + 10_000;
  while (written.all(id).length === 0 && Date.now() < deadline) {
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  return written.all(id) as UsageRow[];
}

test("a Logging switch that is off keeps every usage row without the verified subject", () =>
  runWithDirectFetchContext(async () => {
    const [connection] = await getProviderConnections({ provider: "openai" });
    const connectionId = String(connection.id);
    const usage = { prompt_tokens: 100, completion_tokens: 40, total_tokens: 140 };
    const base = { id: "synthetic-switch", model: "gpt-4o-mini" };
    const message = { role: "assistant", content: "Synthetic" };
    const replies: Record<string, () => Response> = {
      complete: () =>
        Response.json({ ...base, choices: [{ index: 0, message, finish_reason: "stop" }], usage }),
      stream: () => {
        const chunk = { ...base, object: "chat.completion.chunk" };
        const start = { ...chunk, choices: [{ index: 0, delta: message }] };
        const end = { ...chunk, choices: [{ index: 0, delta: {}, finish_reason: "stop" }], usage };
        return new Response(
          `data: ${JSON.stringify(start)}\n\ndata: ${JSON.stringify(end)}\n\ndata: [DONE]\n\n`,
          { headers: { "content-type": "text/event-stream" } }
        );
      },
      failure: () =>
        Response.json(
          { error: { message: "Synthetic rejection", type: "invalid_request_error" } },
          { status: 400 }
        ),
    };
    let reply = "complete";
    outbound.set("https://api.openai.com/v1/chat/completions", () => replies[reply]());
    for (const noLog of [false, true]) {
      await createCombo({
        name: noLog ? "synthetic-quiet" : "synthetic-open",
        models: [{ provider: "openai", model: "gpt-4o-mini" }],
        strategy: "priority",
        config: { noLog },
      });
    }

    let sequence = 0;
    async function assertSubject(name: string, model: string, subject: string | null) {
      const send = async (stream: boolean) =>
        chat(
          post("chat/completions", shared.key, await assertion(firstUser), {
            model,
            stream,
            messages: [{ role: "user", content: `Synthetic ${name} ${++sequence}` }],
          })
        );
      // "deferred" goes through the batch writer, outside the context of the request.
      for (const path of ["complete", "stream", "failure", "deferred"]) {
        reply = path === "deferred" ? "complete" : path;
        if (path === "deferred") process.env.OMNIROUTE_USAGE_BATCH_WRITE = "1";
        try {
          const rows = await rowsWrittenBy(
            () => send(path === "stream"),
            path === "failure" ? 400 : 200
          );
          assert.ok(rows.length > 0, `${name} ${path}: the usage row is kept`);
          for (const row of rows) {
            assert.equal(row.end_user_id, subject, `${name} ${path}`);
            assert.equal(row.success, path === "failure" ? 0 : 1, `${name} ${path}`);
          }
        } finally {
          delete process.env.OMNIROUTE_USAGE_BATCH_WRITE;
        }
      }
    }

    const direct = "openai/gpt-4o-mini";
    await assertSubject("every switch on", direct, firstUser);
    await assertSubject("combo switch on", "synthetic-open", firstUser);
    await assertSubject("combo switch off", "synthetic-quiet", null);
    const switches = [
      ["global switch off", (off: boolean) => updateSettings({ loggingEnabled: !off })],
      [
        "connection switch off",
        (off: boolean) =>
          updateProviderConnection(connectionId, { providerSpecificData: { noLog: off } }),
      ],
      [
        "model switch off",
        async (off: boolean) =>
          mergeModelCompatOverride("openai", "gpt-4o-mini", { noLog: off || null }),
      ],
      [
        "model switch off for this protocol",
        async (off: boolean) =>
          mergeModelCompatOverride("openai", "gpt-4o-mini", {
            compatByProtocol: { openai: { noLog: off || null } },
          }),
      ],
    ] as const;
    for (const [name, turn] of switches) {
      await turn(true);
      try {
        await assertSubject(name, direct, null);
      } finally {
        await turn(false);
      }
    }
    await assertSubject("every switch on again", direct, firstUser);
  }));

test("a target refused before dispatch follows the Logging switch of its combo", async () => {
  const reject = (comboNoLog: boolean) =>
    withEndUserAttribution(async (request: Request) => {
      const policy = await enforceApiKeyPolicy(request, "openai/gpt-4o-mini");
      assert.equal(policy.rejection, null);
      await recordGateRejection(503, "openai", "gpt-4o-mini", {
        apiKeyInfo: policy.apiKeyInfo,
        isCombo: true,
        comboName: "synthetic",
        runtimeOptions: { comboNoLog },
      });
      return new Response("refused", { status: 503 });
    })(assertedRequest);
  let assertedRequest = post("chat/completions", shared.key, await assertion(firstUser), {});
  assert.deepEqual(await rowsWrittenBy(() => reject(false), 503), [
    { end_user_id: firstUser, success: 0 },
  ]);
  assertedRequest = post("chat/completions", shared.key, await assertion(firstUser), {});
  assert.deepEqual(await rowsWrittenBy(() => reject(true), 503), [
    { end_user_id: null, success: 0 },
  ]);
});

test("signed shared-key media requests retain attribution and upstream admission", () =>
  runWithDirectFetchContext(async () => {
    const { POST: edit } = await import("@/app/api/v1/images/edits/route");
    const { POST: generate } = await import("@/app/api/v1/images/generations/route");
    const { POST: speech } = await import("@/app/api/v1/audio/speech/route");
    const { POST: transcribe } = await import("@/app/api/v1/audio/transcriptions/route");
    const { POST: rerank } = await import("@/app/api/v1/rerank/route");
    const { POST: ocr } = await import("@/app/api/v1/ocr/route");
    for (const provider of ["cohere", "mistral"]) {
      await createProviderConnection({
        provider,
        name: "Synthetic " + provider,
        authType: "apikey",
        apiKey: "synthetic-provider-key",
        isActive: true,
        testStatus: "active",
      });
    }
    const image = "data:image/png;base64,iVBORw0KGgoBAA==";
    const png =
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=";
    for (const path of ["images/edits", "images/generations"]) {
      outbound.set("https://api.openai.com/v1/" + path, () =>
        Response.json({ created: 1234, data: [{ b64_json: png }] })
      );
    }
    outbound.set(
      "https://api.openai.com/v1/audio/speech",
      () => new Response("synthetic audio", { headers: { "content-type": "audio/mpeg" } })
    );
    outbound.set("https://api.openai.com/v1/audio/transcriptions", () =>
      Response.json({ text: "Synthetic transcript", usage: { type: "duration", seconds: 1 } })
    );
    outbound.set("https://api.cohere.com/v2/rerank", () =>
      Response.json({
        results: [{ index: 0, relevance_score: 1 }],
        meta: { billed_units: { search_units: 1 } },
      })
    );
    outbound.set("https://api.mistral.ai/v1/ocr", () =>
      Response.json({
        model: "mistral-ocr-latest",
        pages: [{ index: 0, markdown: "Text" }],
        usage_info: { pages_processed: 1, doc_size_bytes: 10 },
      })
    );
    const startCalls = requestsMocked;
    const db = getDbInstance();
    const start = () =>
      db.prepare<{ id: number }>("SELECT COALESCE(MAX(id), 0) AS id FROM usage_history").get()
        ?.id ?? 0;
    async function check(
      name: string,
      handler: (request: Request) => Promise<Response>,
      makeRequest: (proof: string) => Request
    ) {
      const afterId = start();
      const result = await handler(makeRequest(await assertion(secondUser)));
      assert.equal(result.status, 200, name + ": " + (await result.clone().text()));
      await result.arrayBuffer();
      assert.deepEqual(
        db
          .prepare(
            "SELECT api_key_id, end_user_id FROM usage_history WHERE id > ? AND success = 1 ORDER BY id"
          )
          .all(afterId),
        [{ api_key_id: shared.id, end_user_id: secondUser }],
        name
      );
      const proof = await assertion(secondUser);
      await updateSettings({ loggingEnabled: false });
      try {
        const rows = await rowsWrittenBy(() => handler(makeRequest(proof)), 200);
        assert.deepEqual(rows, [{ end_user_id: null, success: 1 }], name + " with logging off");
      } finally {
        await updateSettings({ loggingEnabled: true });
      }
    }
    const editPayload = {
      model: "openai/gpt-image-2.6-flare",
      prompt: "Edit",
      images: [image],
      mask: "data:image/png;base64," + png,
    };
    const denied = await edit(
      post("images/edits", "not-an-api-key", await assertion(secondUser), editPayload)
    );
    assert.equal(denied.status, 401);
    assert.equal(requestsMocked, startCalls);
    const paths = [
      ["images/edits", edit, editPayload],
      ["images/generations", generate, { model: "openai/gpt-image-2", prompt: "Image" }],
      ["audio/speech", speech, { model: "openai/tts-1", input: "Synthetic", voice: "alloy" }],
      ["rerank", rerank, { model: "cohere/rerank-v3.5", query: "cube", documents: ["A cube"] }],
      [
        "ocr",
        ocr,
        { model: "mistral/mistral-ocr-latest", document: { type: "image_url", image_url: image } },
      ],
    ] as const;
    for (const [name, handler, body] of paths) {
      await check(name, handler, (proof) => post(name, shared.key, proof, body));
    }
    await check("audio/transcriptions", transcribe, (proof) => {
      const form = new FormData();
      form.set("model", "openai/whisper-1");
      form.set("file", new File(["synthetic audio"], "sample.wav", { type: "audio/wav" }));
      return new Request("http://localhost/api/v1/audio/transcriptions", {
        method: "POST",
        headers: { Authorization: "Bearer " + shared.key, [assertionHeader]: proof },
        body: form,
      });
    });
    assert.equal(requestsMocked - startCalls, 2 * (paths.length + 1));
  }));

test("the additive usage migration replays without changing previous keys or recorded costs", () => {
  const db = getDbInstance();
  const version = "20261202222847";
  const stored = () =>
    db
      .prepare(
        "SELECT id, api_key_id, provider_cost_usd, calculated_cost_usd FROM usage_history ORDER BY id"
      )
      .all();
  const original = stored();
  assert.ok(original.length > 0);
  db.exec("ALTER TABLE usage_history DROP COLUMN end_user_id");
  db.prepare("DELETE FROM _omniroute_migrations WHERE version = ?").run(version);
  runMigrations(db);
  runMigrations(db);
  assert.deepEqual(stored(), original);
  const count = db
    .prepare("SELECT COUNT(*) AS n FROM usage_history WHERE end_user_id IS NOT NULL")
    .get() as { n: number };
  const applied = db
    .prepare("SELECT COUNT(*) AS n FROM _omniroute_migrations WHERE version = ?")
    .get(version) as { n: number };
  assert.equal(count.n, 0);
  assert.equal(applied.n, 1);
});

test("usage column initialization restores attribution support without running migrations", () => {
  const db = getDbInstance();
  db.exec("ALTER TABLE usage_history DROP COLUMN end_user_id");
  try {
    ensureUsageHistoryColumns(db);
    ensureUsageHistoryColumns(db);
    assert.ok(
      db
        .prepare("PRAGMA table_info(usage_history)")
        .all()
        .some((column) => (column as { name?: string }).name === "end_user_id")
    );
    assert.doesNotThrow(() => db.prepare("SELECT end_user_id FROM usage_history LIMIT 1").get());
  } finally {
    if (
      !db
        .prepare("PRAGMA table_info(usage_history)")
        .all()
        .some((column) => (column as { name?: string }).name === "end_user_id")
    )
      db.exec("ALTER TABLE usage_history ADD COLUMN end_user_id TEXT");
  }
});
