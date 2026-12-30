import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "codex-stream-owner-"));
process.env.DATA_DIR = dataDir;
const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const { resolveResilienceSettings } = await import("../../src/lib/resilience/settings.ts");
const { executeProviderRequest } =
  await import("../../open-sse/handlers/chatCore/executeProviderRequest.ts");
type Deps =
  import("../../open-sse/handlers/chatCore/executeProviderRequest.ts").ExecuteProviderRequestDeps;
const encoder = new TextEncoder();

async function seed() {
  return providers.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    isActive: true,
    testStatus: "active",
    accessToken: "synthetic-old",
    email: "a@example.invalid",
    providerSpecificData: { workspaceId: "a", autoFetchModels: false },
  });
}

function dependencies(
  connection: Awaited<ReturnType<typeof seed>>,
  execute: Deps["executor"]["execute"],
  continuation = false
): Deps {
  const controller = new AbortController();
  const credentials = { ...connection, connectionId: connection.id };
  const body = { model: "gpt-5.5", messages: [{ role: "user", content: "offline test" }] };
  const settings = {
    resilienceSettings: {
      streamRecovery: {
        enabled: true,
        continueMidStream: continuation,
      },
    },
  };
  return {
    isOpenAIResponsesStoreEnabled: () => false,
    agentGoalPolicy: {
      detected: false,
      readinessMaxTimeoutMs: 600_000,
      streamRecoveryEnabled: false,
    },
    assertManagedLeaseFence: () => {},
    buildUpstreamHeadersForExecute: () => ({}),
    clientRawRequest: { headers: new Headers(), signal: controller.signal },
    clientResponseFormat: "chat.completions",
    connectionId: connection.id,
    correlationId: null,
    credentials,
    dedupEnabled: false,
    dedupHash: null,
    effectiveModel: body.model,
    executor: { execute },
    extendedContext: false,
    getExecutionCredentials: () => credentials,
    getExecutorClientHeaders: () => ({}),
    isModelScope: () => false,
    isOpencodeClient: false,
    log: null,
    model: body.model,
    onCredentialsRefreshed: async (next) => {
      await providers.updateProviderConnection(connection.id, next);
    },
    pendingScope: { id: null, model: body.model, provider: "codex", connectionId: connection.id },
    provider: "codex",
    providerRequestCapture: { capture: () => {}, body: (fallback: unknown) => fallback },
    rawBody: body,
    recordKeyHealthStatus: () => {},
    requestedModel: body.model,
    resilienceSettings: resolveResilienceSettings(settings),
    settings,
    skipUpstreamRetry: false,
    stream: true,
    streamController: { signal: controller.signal },
    targetFormat: "openai",
    trace: () => {},
    traceId: "codex-stream-owner",
    translatedBody: body,
    trustedEffortContext: {},
    upstreamStream: true,
    userAgent: "offline-owner-fence-test",
  };
}

function completed() {
  return new Response("data: [DONE]\n\n", { headers: { "content-type": "text/event-stream" } });
}

async function replace(id: string) {
  await providers.updateProviderConnection(id, {
    accessToken: "synthetic-new",
    email: "b@example.invalid",
    providerSpecificData: { workspaceId: "b", autoFetchModels: false },
  });
}

test.afterEach(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
  fs.mkdirSync(dataDir, { recursive: true });
});
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
});

for (const continuation of [false, true]) {
  test(`a replaced owner prevents ${continuation ? "mid-stream continuation" : "early stream recovery"} dispatch`, async () => {
    const connection = await seed();
    let upstream!: ReadableStreamDefaultController<Uint8Array>;
    const original = new ReadableStream<Uint8Array>({
      start(controller) {
        upstream = controller;
      },
    });
    let calls = 0;
    const deps = dependencies(
      connection,
      async () => {
        calls++;
        return calls === 1
          ? new Response(original, { headers: { "content-type": "text/event-stream" } })
          : completed();
      },
      continuation
    );
    const result = await executeProviderRequest(deps, "gpt-5.5");
    const reader = result.response.body!.getReader();
    if (continuation) {
      // Exceed the holdback cap deterministically; no timers or live network.
      const text = "x".repeat(70_000);
      upstream.enqueue(
        encoder.encode(`data: ${JSON.stringify({ choices: [{ delta: { content: text } }] })}\n\n`)
      );
      assert.equal((await reader.read()).done, false);
    }
    await replace(connection.id);
    upstream.error(new Error("terminated"));
    try {
      while (!(await reader.read()).done) {
        /* drain to exercise recovery */
      }
    } catch {
      /* the original stream failure must remain visible */
    }
    assert.equal(calls, 1, "stale credentials must not be sent on a recovery attempt");
  });
}

test("a delayed recovery refresh cannot overwrite a replacement owner", async () => {
  const connection = await seed();
  let calls = 0;
  const deps = dependencies(connection, async (input) => {
    calls++;
    if (calls === 1) {
      return new Response(
        new ReadableStream<Uint8Array>({
          start(controller) {
            controller.error(new Error("terminated"));
          },
        }),
        { headers: { "content-type": "text/event-stream" } }
      );
    }
    await replace(connection.id);
    await input.onCredentialsRefreshed?.({ accessToken: "synthetic-old-rotated" });
    return completed();
  });
  const result = await executeProviderRequest(deps, "gpt-5.5");
  await result.response.text().catch(() => "");
  assert.equal(calls, 2, "a current owner may enter one recovery attempt");
  assert.equal(
    (await providers.getProviderConnectionById(connection.id))?.accessToken,
    "synthetic-new"
  );
});

for (const verdict of [
  { status: 401, detail: "Invalid token", recordsFailure: true },
  { status: 403, detail: "Invalid API key", recordsFailure: true },
  { status: 403, detail: "Unsupported model", recordsFailure: false },
  { status: 403, detail: "Invalid API key", recordsFailure: false, replaceOwner: true },
  {
    status: 403,
    detail: "Endpoint not enabled",
    hint: "Invalid API key",
    code: "invalid_api_key",
    recordsFailure: false,
  },
  { status: 403, detail: "Invalid API key", recordsFailure: false, isolatedProbe: true },
  { status: 403, detail: "Invalid API key", recordsFailure: false, replaceDuringRead: true },
  { status: 401, detail: "Invalid token", recordsFailure: false, loseLeaseAfterRead: true },
  { status: 403, detail: "Invalid API key", recordsFailure: false, oversizedBody: true },
  { status: 429, detail: "", recordsFailure: false, modelRateLimit: true },
]) {
  test(`Codex stream retry attributes ${verdict.status} ${verdict.detail || "with Retry-After"}${verdict.loseLeaseAfterRead ? " only with a current post-read lease" : verdict.replaceOwner ? " only to its original owner" : verdict.replaceDuringRead ? " after checking the owner again" : verdict.isolatedProbe ? " without updating a probe" : verdict.oversizedBody ? " without trusting an oversized error body" : ""}`, async () => {
    const connection = await seed();
    const { getAllKeyHealth, removeConnectionHealth } =
      await import("../../open-sse/services/apiKeyRotator.ts");
    const { recordKeyHealthStatus } = await import("../../open-sse/handlers/chatCore/keyHealth.ts");
    let sends = 0;
    let cancelled = 0;
    let retryBodyRead = false;
    let rejectedLeases = 0;
    let retryCleanupCalls = 0;
    const deps = dependencies(connection, async () => {
      if (++sends === 1) {
        return new Response(
          new ReadableStream({
            start(controller) {
              controller.error(new Error("terminated"));
            },
          }),
          { headers: { "content-type": "text/event-stream" } }
        );
      }
      if (verdict.replaceOwner) await replace(connection.id);
      const error = JSON.stringify({
        error: { message: verdict.detail, code: verdict.code },
        hint: verdict.hint,
      });
      if (verdict.loseLeaseAfterRead) {
        const retryBody = new ReadableStream<Uint8Array>(
          {
            pull(controller) {
              controller.enqueue(encoder.encode(error));
              controller.close();
              retryBodyRead = true;
            },
          },
          { highWaterMark: 0 }
        );
        const cancel = retryBody.cancel.bind(retryBody);
        retryBody.cancel = (reason?: unknown) => {
          retryCleanupCalls++;
          return cancel(reason);
        };
        return new Response(retryBody, { status: verdict.status });
      }
      const body = verdict.modelRateLimit
        ? new ReadableStream({ cancel: () => void cancelled++ })
        : verdict.replaceDuringRead
          ? new ReadableStream(
              {
                async pull(controller) {
                  await replace(connection.id);
                  controller.enqueue(encoder.encode(error));
                  controller.close();
                },
              },
              { highWaterMark: 0 }
            )
          : verdict.oversizedBody
            ? error + " ".repeat(64 * 1024)
            : error;
      return new Response(body, {
        status: verdict.status,
        headers: { "retry-after": "600" },
      });
    });
    if (verdict.loseLeaseAfterRead) {
      deps.assertManagedLeaseFence = () => {
        if (!retryBodyRead) return;
        rejectedLeases++;
        throw new Error("lease lost after retry body read");
      };
    }
    deps.recordKeyHealthStatus = (status, creds, transport, detail, retryAfterMs) =>
      recordKeyHealthStatus(status, creds, null, transport, detail, retryAfterMs);
    try {
      const request = async () => (await executeProviderRequest(deps, "gpt-5.5")).response.text();
      const { runAsProbe } = await import("../../src/shared/utils/probeOrigin.ts");
      const output = verdict.isolatedProbe
        ? await runAsProbe(request, { isolateFailures: true })
        : await request();
      assert.equal(output, "", "preserves the existing unrecovered stream");
      assert.equal(sends, 2, "the existing recovery path still sends exactly one retry");
      const health = getAllKeyHealth()[`${connection.id}:primary`];
      assert.equal(health?.failures ?? 0, Number(verdict.recordsFailure));
      const stored = await providers.getProviderConnectionById(connection.id);
      const keyHealth = (
        stored?.providerSpecificData as
          | {
              apiKeyHealth?: { primary?: { failures?: number } };
            }
          | undefined
      )?.apiKeyHealth;
      assert.equal(keyHealth?.primary?.failures ?? 0, Number(verdict.recordsFailure));
      if (verdict.loseLeaseAfterRead) {
        assert.equal(rejectedLeases, 1, "the post-read lease assertion rejected the verdict");
        // A drained stream does not invoke its underlying source's cancel hook.
        assert.equal(retryCleanupCalls, 1, "the error path still calls body.cancel once");
      }
      if (verdict.modelRateLimit) {
        assert.equal(cancelled, 1, "the retry error body is discarded without waiting for bytes");
        assert.equal(health?.cooldownUntil ?? null, null, "a model-scoped 429 cannot cool a key");
      }
    } finally {
      removeConnectionHealth(connection.id);
    }
  });
}

for (const status of [401, 403]) {
  test(
    `a stalled Codex retry ${status} body times out without writing a credential verdict`,
    {
      // Hang guard only: it also covers creating the database. The body cap is asserted below.
      timeout: 30_000,
    },
    async () => {
      const connection = await seed();
      const { getAllKeyHealth, removeConnectionHealth } =
        await import("../../open-sse/services/apiKeyRotator.ts");
      const { recordKeyHealthStatus } =
        await import("../../open-sse/handlers/chatCore/keyHealth.ts");
      let sends = 0;
      let readStartedAt: number | undefined;
      const cancellations: unknown[] = [];
      const recordedStatuses: number[] = [];
      const deps = dependencies(connection, async () => {
        if (++sends === 1) {
          return new Response(
            new ReadableStream({
              start(controller) {
                controller.error(new Error("terminated"));
              },
            }),
            { headers: { "content-type": "text/event-stream" } }
          );
        }
        const stalled = new ReadableStream(
          {
            pull() {
              readStartedAt ??= performance.now();
            },
            cancel(reason) {
              cancellations.push(reason);
            },
          },
          { highWaterMark: 0 }
        );
        return new Response(stalled, { status });
      });
      deps.recordKeyHealthStatus = (code, creds, transport, detail, retryAfterMs) => {
        recordedStatuses.push(code);
        recordKeyHealthStatus(code, creds, null, transport, detail, retryAfterMs);
      };

      try {
        const result = await executeProviderRequest(deps, "gpt-5.5");
        assert.equal(await result.response.text(), "", "keeps the existing unrecovered stream");
        assert.equal(sends, 2, "the stalled body does not cause a third send");
        assert.notEqual(
          readStartedAt,
          undefined,
          "classification attempted to read the stalled body"
        );
        assert.ok(
          performance.now() - readStartedAt! < 3_000,
          "the one-second body cap bounds completion"
        );
        assert.equal(cancellations.length, 1);
        assert.ok(cancellations[0] instanceof DOMException);
        assert.equal(
          cancellations[0].name,
          "TimeoutError",
          "the classifier timeout cancelled the body"
        );
        assert.deepEqual(recordedStatuses, [200], "only the original response reached key health");
        assert.equal(getAllKeyHealth()[`${connection.id}:primary`]?.failures ?? 0, 0);
        const stored = await providers.getProviderConnectionById(connection.id);
        assert.ok(stored);
        assert.equal(stored.providerSpecificData?.apiKeyHealth, undefined, "no persisted verdict");
      } finally {
        removeConnectionHealth(connection.id);
      }
    }
  );
}

test("a Codex stream retry attributes an error body like the first attempt does", async () => {
  const connection = await seed();
  const { getAllKeyHealth, removeConnectionHealth } =
    await import("../../open-sse/services/apiKeyRotator.ts");
  const { recordKeyHealthStatus } = await import("../../open-sse/handlers/chatCore/keyHealth.ts");
  const recordedFailures = async (status: number, body: string, onRetry: boolean) => {
    let sends = 0;
    const deps = dependencies(connection, async () => {
      if (++sends > 1 || !onRetry) return new Response(body, { status });
      const cut = new ReadableStream({
        start(controller) {
          controller.error(new Error("terminated"));
        },
      });
      return new Response(cut, { headers: { "content-type": "text/event-stream" } });
    });
    deps.recordKeyHealthStatus = (code, creds, transport, detail, retryAfterMs) =>
      recordKeyHealthStatus(code, creds, null, transport, detail, retryAfterMs);
    try {
      await (await executeProviderRequest(deps, "gpt-5.5")).response.text();
      assert.equal(sends, onRetry ? 2 : 1);
      return getAllKeyHealth()[`${connection.id}:primary`]?.failures ?? 0;
    } finally {
      removeConnectionHealth(connection.id);
    }
  };

  const cases = [
    // The model refusal sits outside the message, so the whole body has to decide it.
    { status: 403, error: { message: "Access denied", code: "model_not_supported" }, failures: 0 },
    { status: 401, error: { message: "No access", code: "model_not_found" }, failures: 0 },
    { status: 403, error: { message: "Forbidden", type: "unsupported_model" }, failures: 0 },
    { status: 401, error: { message: "Invalid token", code: "invalid_token" }, failures: 1 },
    { status: 403, error: { message: "Access denied", code: "access_denied" }, failures: 1 },
  ];
  const attributed = [];
  for (const { status, error } of cases) {
    const body = JSON.stringify({ error });
    const firstAttempt = await recordedFailures(status, body, false);
    const retry = await recordedFailures(status, body, true);
    attributed.push({ status, error, firstAttempt, retry });
  }
  assert.deepEqual(
    attributed,
    cases.map(({ failures, ...sent }) => ({ ...sent, firstAttempt: failures, retry: failures }))
  );
});
