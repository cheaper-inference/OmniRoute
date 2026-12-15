import assert from "node:assert/strict";
import { createHash, randomUUID } from "node:crypto";
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import type { NativeRoute } from "../../open-sse/handlers/chatCore/nativeMediaContract.ts";
import { mp4Fixture } from "../helpers/claude-media-fixtures.ts";
import {
  codexMediaTransport,
  registeredFiles,
} from "../../open-sse/executors/codex/nativeMedia.ts";

const dir = mkdtempSync(join(tmpdir(), "media-cleanup-"));
process.env.DATA_DIR = dir;
process.env.STORAGE_ENCRYPTION_KEY = randomUUID();
process.env.API_KEY_SECRET = randomUUID();
const logDir = join(dir, "native-media-cleanup");
const pending = () => readdirSync(logDir).length;
test.afterEach(() => rmSync(logDir, { recursive: true, force: true }));
test.after(() => rmSync(dir, { recursive: true, force: true, maxRetries: 4 }));

const target = {
  provider: "codex",
  route: "responses",
  transport: "http",
  model: "gpt-6.2-astra",
  connectionId: "B",
  workspace: "demo",
  revision: "owner-v1",
};
const upload = "/backend-api/codex/fixture/files";
const deletion = "/backend-api/codex/fixture/temporary/files/{id}";
const files = registeredFiles(
  target,
  JSON.stringify({
    path: upload,
    deletePath: deletion,
    types: ["video/mp4"],
    model: target.model,
    workspace: target.workspace,
    connectionId: target.connectionId,
  })
);
const video = mp4Fixture();
const original = { mime: "video/mp4" as const, size: video.length };
async function* chunks() {
  yield video;
}

test("only an explicit DELETE template can release an owned ID and duplicate calls coalesce", async () => {
  let deletes = 0;
  const id = "synthetic-" + randomUUID();
  const route = codexMediaTransport(target, files, async (path, init) => {
    if (init.method === "POST") {
      await new Response(init.body).arrayBuffer();
      return Response.json({ id, bytes: video.length });
    }
    assert.equal(path, deletion.replace("{id}", id));
    deletes++;
    await Promise.resolve();
    return new Response(null, { status: 204 });
  });
  const signal = AbortSignal.timeout(5_000);
  await route.connector!.upload(original, chunks(), signal);
  await Promise.all(["other", id, id].map((value) => route.connector!.remove!(value, signal)));
  assert.equal(deletes, 1);
});

test("encrypted cleanup survives an upload crash and skips live or different owners", async (t) => {
  const { PendingMediaCleanup } = await import("../../src/lib/nativeMedia/cleanup.ts");
  const pk = "synthetic-" + randomUUID();
  const scope = new PendingMediaCleanup(target);
  const route = codexMediaTransport(
    target,
    files,
    async (_path, init) => {
      assert.equal(init.method, "POST");
      await new Response(init.body).arrayBuffer();
      return Response.json({ id: pk, bytes: video.length });
    },
    scope
  );
  await route.connector!.upload(original, chunks(), AbortSignal.timeout(5_000));
  const records = readdirSync(logDir);
  assert.equal(records.length, 1);
  const raw = readFileSync(join(logDir, records[0]), "utf8");
  assert.ok(!raw.includes(pk) && !raw.includes("owner-v1"));
  let deleted = 0;
  const remove = async (id: string) => {
    assert.ok(id === pk);
    deleted++;
    return "deleted" as const;
  };
  const fresh = new PendingMediaCleanup(target);
  await fresh.recover(remove);
  assert.equal(deleted, 0);
  const probe = t.mock.method(process, "kill", () => {
    throw Object.assign(new Error("gone"), { code: "ESRCH" });
  });
  for (const field of [
    "connectionId",
    "workspace",
    "provider",
    "route",
    "transport",
    "model",
    "revision",
  ]) {
    await new PendingMediaCleanup({ ...target, [field]: "different" }).recover(remove);
    assert.equal(deleted, 0);
    assert.equal(pending(), 1);
  }
  await fresh.recover(remove);
  probe.mock.restore();
  await fresh.recover(remove);
  assert.equal(deleted, 1);
  assert.equal(readdirSync(logDir).length, 0);
});

test("a failed deletion stays pending until the same owner can clean it once", async () => {
  const { PendingMediaCleanup } = await import("../../src/lib/nativeMedia/cleanup.ts");
  const pk = "synthetic-" + randomUUID();
  const store = new PendingMediaCleanup(target);
  let attempts = 0;
  const route = codexMediaTransport(
    target,
    files,
    async (_path, init) => {
      if (init.method === "POST") {
        await new Response(init.body).arrayBuffer();
        return Response.json({ id: pk, bytes: video.length });
      }
      attempts++;
      return new Response(null, { status: 503 });
    },
    store
  );
  const signal = AbortSignal.timeout(5000);
  await route.connector!.upload(original, chunks(), signal);
  assert.equal(await route.connector!.remove!(pk, signal), "retryable");
  assert.equal(attempts, 3);
  assert.equal(pending(), 1);
  const fresh = new PendingMediaCleanup(target);
  let removals = 0;
  await fresh.recover(async () => {
    throw new Error("unavailable");
  });
  await fresh.recover(async () => undefined);
  assert.equal(pending(), 1);
  await fresh.recover(async (id) => {
    assert.ok(id === pk);
    removals++;
    return "deleted";
  });
  await fresh.recover(async () => {
    removals++;
  });
  assert.equal(removals, 1);
  assert.equal(pending(), 0);
});

test("a no-op remover cannot acknowledge a pending encrypted receipt", async (t) => {
  const { PendingMediaCleanup } = await import("../../src/lib/nativeMedia/cleanup.ts");
  const id = "file-" + randomUUID();
  const store = new PendingMediaCleanup(target);
  store.remember(id);
  t.mock.method(process, "kill", () => {
    throw Object.assign(new Error("gone"), { code: "ESRCH" });
  });
  const fresh = new PendingMediaCleanup(target);
  let calls = 0;
  await fresh.recover(async () => {
    calls++;
  });
  assert.equal(calls, 1);
  assert.equal(pending(), 1);
  await fresh.recover(async () => "deleted");
  assert.equal(pending(), 0);
});

test("shutdown, cancellation and the recovery limit leave outstanding claims resumable", async (t) => {
  const { PendingMediaCleanup } = await import("../../src/lib/nativeMedia/cleanup.ts");
  const store = new PendingMediaCleanup(target);
  const previous = globalThis.__omnirouteShutdown;
  t.after(() => {
    globalThis.__omnirouteShutdown = previous;
  });
  const state = { init: false, shuttingDown: false, activeRequests: 0 };
  globalThis.__omnirouteShutdown = state;
  for (let i = 0; i < 9; i++) {
    const id = "file-" + randomUUID();
    store.remember(id);
    store.settle(id, "retryable");
  }
  const fresh = new PendingMediaCleanup(target);
  let calls = 0;
  const remove = async () => {
    calls++;
    return "already-absent" as const;
  };
  await fresh.recover(remove, AbortSignal.abort());
  await fresh.recover(async () => {
    state.shuttingDown = true;
    return "uncertain";
  });
  await fresh.recover(remove);
  assert.equal(calls, 0);
  assert.equal(pending(), 9);
  state.shuttingDown = false;
  await fresh.recover(remove);
  assert.equal(calls, 8);
  assert.equal(pending(), 1);
  await fresh.recover(remove);
  assert.equal(calls, 9);
  assert.equal(pending(), 0);
});

test("every recovery attempt needs the same journal, owner and documented contract", async () => {
  const { PendingMediaCleanup } = await import("../../src/lib/nativeMedia/cleanup.ts");
  const signal = AbortSignal.timeout(5000);
  const id = "file-" + randomUUID();
  const store = new PendingMediaCleanup(target);
  store.remember(id);
  store.settle(id, "retryable");
  const fresh = new PendingMediaCleanup(target);
  const contract = registeredFiles(target, JSON.stringify({ ...files, absentStatus: 404 }));
  const requests: string[] = [];
  const send = async (path: string, init: RequestInit) => {
    requests.push(init.method + " " + path);
    return new Response(null, { status: requests.length === 1 ? 503 : 404 });
  };
  const current = async () => ({ target, files: contract });
  await codexMediaTransport(target, contract, send, fresh).recover(signal);
  const other = { ...target, revision: "replaced" };
  await codexMediaTransport(other, contract, send, fresh, current).recover(signal);
  await codexMediaTransport(target, contract, send, fresh, async () => ({ target, files })).recover(
    signal
  );
  assert.equal(requests.length, 0);
  assert.equal(pending(), 1);

  const changed = codexMediaTransport(target, contract, send, fresh, async () => ({
    target: requests.length ? other : target,
    files: contract,
  }));
  await changed.recover(signal);
  assert.equal(requests.length, 1);
  assert.equal(pending(), 1);
  const authorized = codexMediaTransport(target, contract, send, fresh, current);
  await authorized.recover(signal);
  assert.deepEqual(requests, Array(2).fill("DELETE " + deletion.replace("{id}", id)));
  assert.equal(pending(), 0);
  assert.equal(await authorized.connector!.remove!(id, signal), "skipped");
});

test("only an authorized turn can retry deletion through a restarted Codex connector", async (t) => {
  const { resetDbInstance } = await import("../../src/lib/db/core.ts");
  const { stopSemanticCachePruneJob } = await import("../../src/lib/jobs/semanticCachePruneJob.ts");
  const previous = process.env.OMNIROUTE_CODEX_MEDIA_FILES;
  t.after(() => {
    stopSemanticCachePruneJob();
    resetDbInstance();
    if (previous === undefined) delete process.env.OMNIROUTE_CODEX_MEDIA_FILES;
    else process.env.OMNIROUTE_CODEX_MEDIA_FILES = previous;
  });
  const { resolveNativeRoute } = await import("../../src/lib/nativeMedia/codex.ts");
  const { synthesizeResponsesSseFromObject } =
    await import("../../open-sse/handlers/chatCore/responsesObjectToSse.ts");
  const { PendingMediaCleanup } = await import("../../src/lib/nativeMedia/cleanup.ts");
  const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
  const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
  const { key, id: owner } = await createApiKey("fixture", "test");
  const account = await createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "fixture",
    providerSpecificData: { workspaceId: target.workspace },
    accessToken: randomUUID(),
    isActive: true,
    testStatus: "active",
    expiresAt: "2050-01-01T00:00:00Z",
  });
  const registration = { ...files, connectionId: account.id };
  process.env.OMNIROUTE_CODEX_MEDIA_FILES = JSON.stringify(registration);
  const request = new Request("http://localhost/api/v1/native-media", {
    headers: { authorization: "Bearer " + key, "x-omniroute-connection": String(account.id) },
  });
  const signal = AbortSignal.timeout(20_000);
  const id = "synthetic-" + randomUUID();
  const requests: string[] = [];
  const path = deletion.replace("{id}", id);
  let status = 503;
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    const endpoint = new URL(url);
    requests.push(init.method + " " + endpoint.pathname);
    assert.equal(endpoint.origin, "https://chatgpt.com");
    assert.equal(new Headers(init.headers).get("chatgpt-account-id"), target.workspace);
    if (init.method === "POST" && endpoint.pathname === upload) {
      await new Response(init.body).arrayBuffer();
      return Response.json({ id, bytes: video.length });
    }
    if (endpoint.pathname === "/backend-api/codex/responses") {
      return new Response(
        synthesizeResponsesSseFromObject({
          id: "tool-response",
          object: "response",
          model: target.model,
          status: "completed",
          output: [{ type: "function_call", name: "Read", call_id: "call_1", arguments: "{}" }],
          usage: { input_tokens: 3, output_tokens: 5 },
        }),
        { headers: { "content-type": "text/event-stream" } }
      );
    }
    assert.equal(init.method, "DELETE");
    assert.equal(endpoint.pathname, path);
    return new Response(null, { status });
  });
  const resolve = () => resolveNativeRoute(request, "cx/" + target.model, String(account.id));
  const authorize = (route: Awaited<ReturnType<typeof resolve>>, caller = owner) =>
    route.connector!.transform!({ model: target.model, input: [] }, caller, signal);
  const initial = await resolve();
  assert.equal(initial.operations.videoUpload, "unverified");
  const release = await startToolContinuation(owner, request, resolve);
  const delivery = ["POST " + upload, "POST /backend-api/codex/responses"];
  assert.deepEqual(requests, delivery);
  assert.equal(pending(), 1);

  await authorize(await resolve());
  assert.deepEqual(requests, delivery);
  assert.equal(pending(), 1);
  await Promise.all([release(), release()]);
  assert.deepEqual(requests, [...delivery, ...Array(3).fill("DELETE " + path)]);
  assert.equal(pending(), 1);
  requests.length = 0;

  const fresh = await resolve();
  assert.deepEqual(requests, []);
  await assert.rejects(authorize(fresh, "another-owner"));
  assert.deepEqual(requests, []);
  assert.equal(pending(), 1);

  const receipt = new PendingMediaCleanup(fresh.target);
  await receipt.recover((claimed) => fresh.connector!.remove!(claimed, signal));
  assert.deepEqual(requests, []);
  assert.equal(pending(), 1);

  process.env.OMNIROUTE_CODEX_MEDIA_FILES = JSON.stringify({
    ...registration,
    deletePath: upload + "/{id}",
  });
  await authorize(await resolve());
  await authorize(fresh);
  assert.deepEqual(requests, []);
  assert.equal(pending(), 1);
  process.env.OMNIROUTE_CODEX_MEDIA_FILES = JSON.stringify(registration);
  status = 404;
  await authorize(fresh);
  assert.deepEqual(requests, ["DELETE " + path]);
  assert.equal(pending(), 1);

  status = 204;
  const other = await resolve();
  await Promise.all([authorize(fresh), authorize(other)]);
  assert.deepEqual(requests, ["DELETE " + path, "DELETE " + path]);
  assert.equal(pending(), 0);
  await authorize(await resolve());
  assert.equal(requests.length, 2);
});

async function startToolContinuation(
  owner: string,
  request: Request,
  resolve: () => Promise<NativeRoute>
) {
  const { MediaGateway } = await import("../../src/lib/nativeMedia/gateway.ts");
  const gateway = new MediaGateway(async () => {
    const route = await resolve();
    // Only the synthetic endpoint in this test accepts a video.
    route.operations.videoUpload = route.operations.hostedVideo = "verified";
    return route;
  });
  const input = {
    question: "Which sound?",
    model: "cx/" + target.model,
    promptId: randomUUID(),
    sessionId: randomUUID(),
    files: [{ ...original, sha256: createHash("sha256").update(video).digest("hex") }],
  };
  request.headers.set("x-claude-code-session-id", input.sessionId);
  request.headers.set("x-claude-code-prompt-id", input.promptId);
  request.headers.set("x-claude-code-request-class", "main");
  const { decision } = await gateway.check(owner, request, input);
  const { selectionId } = await gateway.prepare(owner, request, { ...input, decision });
  const headers = new Headers(request.headers);
  headers.set("content-type", original.mime);
  await gateway.stage(
    owner,
    selectionId,
    0,
    new Request(request.url, {
      method: "PUT",
      headers,
      body: new Uint8Array(video),
    })
  );
  await gateway.commit(owner, selectionId, request);
  const turn = await gateway.claim(owner, request, input.model, {
    selectionId,
    question: input.question,
    count: 1,
    index: 0,
    continuation: false,
  });
  const response = await turn.dispatch(
    {
      model: input.model,
      stream: false,
      messages: [{ role: "user", content: input.question }],
      tools: [
        {
          name: "Read",
          description: "Read text",
          input_schema: { type: "object", properties: {} },
        },
      ],
    },
    request.signal
  );
  assert.equal((await response.json()).content[0].type, "tool_use");
  return () => gateway.release(owner, selectionId);
}
