import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import type { NativeRoute } from "../../open-sse/handlers/chatCore/nativeMediaContract.ts";

const dir = mkdtempSync(join(tmpdir(), "media-proof-"));
process.env.DATA_DIR = dir;
process.env.API_KEY_SECRET = randomUUID();
const { MediaGateway } = await import("../../src/lib/nativeMedia/gateway.ts");
const { MediaAdmission } = await import("../../src/lib/nativeMedia/admission.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { stopSemanticCachePruneJob } = await import("../../src/lib/jobs/semanticCachePruneJob.ts");
test.after(() => {
  stopSemanticCachePruneJob();
  resetDbInstance();
  rmSync(dir, { recursive: true, force: true, maxRetries: 4 });
});

function fixture() {
  const target = {
    provider: "codex",
    model: "gpt-6.2-astra",
    route: "responses",
    transport: "http",
    connectionId: "B",
    workspace: "test",
    revision: "1",
  };
  const route: NativeRoute = {
    target,
    operations: {
      inlineAudio: "verified",
      audioFile: "unverified",
      videoUpload: "unverified",
      hostedVideo: "unverified",
      mixed: "unverified",
    },
    connector: {
      upload: async () => {
        throw new Error("Unexpected upload");
      },
      send: async () => {
        throw new Error("Unexpected inference");
      },
    },
  };
  const gateway = new MediaGateway(async () => route);
  const input = {
    model: "cx/" + target.model,
    sessionId: randomUUID(),
    promptId: randomUUID(),
    question: "When?",
    files: [{ mime: "audio/mpeg" as const, size: 5, sha256: "0".repeat(64) }],
  };
  return { input, gateway, route, req: new Request("http://localhost/api/v1/native-media") };
}

test("preflight binds the authorized owner, exact model, workspace and connector revision", async () => {
  for (const change of [
    { model: "gpt-6.3-astra" },
    { connectionId: "A" },
    { workspace: "other" },
    { revision: "2" },
  ]) {
    const { gateway, req, input, route } = fixture();
    const { decision } = await gateway.check("owner", req, input);
    await assert.rejects(gateway.prepare("other", req, { ...input, decision }), {
      reason: "native_media_unverified",
    });
    Object.assign(route.target, change);
    await assert.rejects(gateway.prepare("owner", req, { ...input, decision }), {
      reason: "native_media_unverified",
    });
  }
});

test("expired preflight or a changed ordered set cannot reserve storage", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
  const { gateway, req, input } = fixture();
  const { decision } = await gateway.check("owner", req, input);
  await assert.rejects(
    gateway.prepare("owner", req, { ...input, decision, files: [...input.files, ...input.files] }),
    { reason: "native_media_unverified" }
  );
  t.mock.timers.tick(121_000);
  await assert.rejects(gateway.prepare("owner", req, { ...input, decision }), {
    reason: "native_media_unverified",
  });
});

test("admission MAC rejects tampering and a changed account before any staging operation", () => {
  const { input, req, route } = fixture();
  const admission = new MediaAdmission();
  const { decision, ...verdict } = admission.check("owner", req, input, route);
  const original = { owner: "owner", request: req, route, input, verdict };
  admission.verify(original, decision);
  for (const change of [
    { owner: "other" },
    { request: new Request(req, { headers: { "x-omniroute-connection": "A" } }) },
    { input: { ...input, model: "gpt-6.3-astra" } },
    { input: { ...input, promptId: "other" } },
    { input: { ...input, files: [...input.files, ...input.files] } },
    { route: { ...route, target: { ...route.target, revision: "new" } } },
  ]) {
    assert.throws(() => admission.verify({ ...original, ...change }, decision), {
      reason: "native_media_unverified",
    });
  }
  assert.throws(
    () => admission.verify(original, { ...decision, validUntil: decision.validUntil + 1 }),
    { reason: "native_media_unverified" }
  );
  assert.throws(() => new MediaAdmission().verify(original, decision), {
    reason: "native_media_unverified",
  });
});

test("hosted reader progress and terminal snapshots remain separate from text completion", async () => {
  const { initialOutcome, observeMediaEvent } =
    await import("../../open-sse/handlers/chatCore/nativeMediaOutcome.ts");
  const completed = { type: "response.completed", response: { status: "completed" } };
  const state = initialOutcome(true);
  observeMediaEvent(state, completed);
  assert.deepEqual(state, {
    uploaded: 0,
    request: "accepted",
    hostedRead: "unknown",
    response: "completed",
    usage: "unknown",
  });
  assert.equal(observeMediaEvent(state, { type: "response.video_read_call.completed" }), null);
  assert.equal(state.hostedRead, "completed");
  const failure = { type: "video_read_call", status: "failed", error: "private" };
  assert.equal(
    observeMediaEvent(state, { type: "response.output_item.done", item: failure }),
    null
  );
  observeMediaEvent(state, { type: "response.video_read.completed" });
  const sanitized = observeMediaEvent(state, {
    ...completed,
    response: { status: "completed", output: [failure] },
  });
  assert.equal(state.hostedRead, "failed");
  assert.equal(state.response, "completed");
  assert.doesNotMatch(JSON.stringify(sanitized), /private|video_read/);
});

test("delivery rechecks authorization before each provider operation and records separate outcomes", async () => {
  const { checkedTransport } =
    await import("../../open-sse/handlers/chatCore/nativeMediaTransport.ts");
  const { route } = fixture();
  let checks = 0;
  const calls: string[] = [];
  route.operations.videoUpload = route.operations.hostedVideo = "verified";
  route.connector!.upload = async (file) => {
    calls.push("upload");
    return { id: "created", connectionId: route.target.connectionId, mime: file.mime };
  };
  route.connector!.send = async () => {
    calls.push("send");
    return new Response(null, { status: 429 });
  };
  const file = { mime: "video/mp4" as const, size: 5 };
  const controller = new AbortController();
  const current = checkedTransport(route, [file], async () => {
    checks++;
    if (checks === 2) throw new Error("revoked");
  });
  const bytes = async function* () {
    yield Buffer.alloc(5);
  };
  await current.connector!.upload(file, bytes(), controller.signal);
  assert.equal(current.delivery!.outcome.uploaded, 1);
  await assert.rejects(current.connector!.send("{}", controller.signal), /revoked/);
  assert.deepEqual(calls, ["upload"]);
  await current.connector!.send("{}", controller.signal);
  assert.equal(current.delivery!.outcome.request, "rejected");
  assert.equal(current.delivery!.outcome.hostedRead, "unknown");
  assert.equal(current.delivery!.outcome.response, "unknown");
  controller.abort();
  await assert.rejects(current.connector!.send("{}", controller.signal));
  assert.deepEqual(calls, ["upload", "send"]);
});

test("only an approved diagnostic receives the provider's positive terminal receipt", async () => {
  const { checkedTransport } =
    await import("../../open-sse/handlers/chatCore/nativeMediaTransport.ts");
  const { observeDiagnosticReceipt } =
    await import("../../open-sse/handlers/chatCore/nativeMediaOutcome.ts");
  const { route, input } = fixture();
  let observed = 0;
  route.diagnostic = {
    revision: "mock-v1",
    documented: ["inlineAudio"],
    confirms: (_, event) => {
      observed++;
      return event.accepted === true;
    },
  };
  const plain = checkedTransport(route, input.files, async () => {});
  const approved = checkedTransport(route, input.files, async () => {}, "inlineAudio");
  const event = {
    type: "response.completed",
    response: { status: "completed", model: route.target.model },
    accepted: true,
  };
  observeDiagnosticReceipt(plain, event);
  observeDiagnosticReceipt(approved, {
    ...event,
    response: { status: "completed", model: "other" },
  });
  assert.equal(observed, 0);
  assert.equal(approved.delivery?.confirmed, false);
  observeDiagnosticReceipt(approved, { ...event, accepted: false });
  assert.equal(approved.delivery?.confirmed, false);
  observeDiagnosticReceipt(approved, event);
  assert.equal(approved.delivery?.confirmed, true);
  assert.equal(observed, 2);
});

test("desktop sees staging, a slow active stream and tool approval until one final release", async (t) => {
  const { MediaLifetime } = await import("../../src/lib/nativeMedia/lifetime.ts");
  const { readdirSync, mkdirSync, writeFileSync, unlinkSync } = await import("node:fs");
  t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: Date.now() });
  const activity = join(dir, "desktop-activity");
  const holds = () => readdirSync(activity).filter((f) => f.startsWith("media-"));
  let expiries = 0;
  const life = new MediaLifetime(() => {
    expiries++;
    life.close();
  });
  assert.equal(holds().length, 1);
  t.mock.timers.tick(290_000);
  life.enter("active");
  t.mock.timers.tick(350_000);
  assert.equal(expiries, 0);
  life.enter("continuation");
  t.mock.timers.tick(1_500_000);
  assert.equal(expiries, 0);
  assert.equal(holds().length, 1);
  t.mock.timers.tick(300_000);
  assert.equal(expiries, 1);
  life.close();
  life.enter("active");
  assert.equal(holds().length, 0);
  const abandoned = new MediaLifetime(() => {
    expiries++;
    abandoned.close();
  });
  t.mock.timers.tick(300_000);
  assert.equal(expiries, 2);
  assert.equal(holds().length, 0);
  const restart = join(dir, "desktop-restart");
  mkdirSync(restart, { recursive: true });
  const marker = join(restart, process.pid + "-" + randomUUID());
  writeFileSync(marker, "", { flag: "wx" });
  assert.throws(() => new MediaLifetime(() => {}), { status: 503 });
  assert.equal(holds().length, 0);
  unlinkSync(marker);
});
