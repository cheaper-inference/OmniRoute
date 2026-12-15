import assert from "node:assert/strict";
import { createHash, randomUUID } from "node:crypto";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import type { DiagnosticApproval } from "../../src/lib/nativeMedia/evidence.ts";
import { mp3Fixture, mp4Fixture } from "../helpers/claude-media-fixtures.ts";

const dir = mkdtempSync(join(tmpdir(), "media-diagnostic-"));
process.env.DATA_DIR = dir;
process.env.API_KEY_SECRET = randomUUID();
const { MediaEvidence, diagnosticScope } = await import("../../src/lib/nativeMedia/evidence.ts");
const { checkMediaRoute } = await import("../../open-sse/handlers/chatCore/nativeMediaContract.ts");
const { codexMediaTransport, registeredFiles } =
  await import("../../open-sse/executors/codex/nativeMedia.ts");
const { synthesizeResponsesSseFromObject } =
  await import("../../open-sse/handlers/chatCore/responsesObjectToSse.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { stopSemanticCachePruneJob } = await import("../../src/lib/jobs/semanticCachePruneJob.ts");
test.after(() => {
  stopSemanticCachePruneJob();
  resetDbInstance();
  rmSync(dir, { recursive: true, force: true, maxRetries: 4 });
});

const audio = { mime: "audio/mpeg" as const, size: mp3Fixture().length };
const video = { mime: "video/mp4" as const, size: mp4Fixture().length };
const rejected = { reason: "native_media_unverified" };
const owner = "fixture-owner";
function identical(actual: Buffer, expected: Buffer) {
  const hash = (bytes: Buffer) => createHash("sha256").update(bytes).digest();
  assert.equal(actual.length, expected.length);
  assert.ok(hash(actual).equals(hash(expected)) && actual.equals(expected));
}

function fixture(model: string) {
  const target = {
    provider: "codex",
    route: "responses",
    transport: "http",
    model,
    connectionId: "selected-B",
    workspace: "scope",
    revision: "1",
  };
  const contract = registeredFiles(
    target,
    JSON.stringify({
      connectionId: target.connectionId,
      workspace: target.workspace,
      model,
      path: "/backend-api/codex/fixture/files",
      types: ["audio/mpeg", "video/mp4"],
    })
  );
  const uploads = new Map<string, Buffer>();
  const sends: string[][] = [];
  const config = { read: true, accepted: true, returnedModel: model };
  const route = codexMediaTransport(target, contract, async (kind, init) => {
    if (kind === "responses") {
      const wire = JSON.parse(String(init.body));
      assert.equal(wire.model, model);
      const user = wire.input.find((item: { role: string }) => item.role === "user");
      const types: string[] = [];
      for (const part of user.content) {
        if (part.type === "input_text") continue;
        const video = part.type === "input_video_reference";
        const bytes = part.file_id
          ? uploads.get(part.file_id)
          : Buffer.from(part.audio_url.split(",")[1], "base64");
        assert.ok(bytes);
        identical(bytes, video ? mp4Fixture() : mp3Fixture());
        types.push(video ? "video" : part.file_id ? "audioFile" : "inlineAudio");
      }
      sends.push(types);
      const signal =
        config.read && types.includes("video")
          ? 'data: {"type":"response.video_read.completed"}\n\n'
          : "";
      const completed = synthesizeResponsesSseFromObject({
        id: randomUUID(),
        object: "response",
        model: config.returnedModel,
        status: "completed",
        fixtureAccepted: config.accepted,
        output: [
          { type: "message", role: "assistant", content: [{ type: "output_text", text: "ok" }] },
        ],
        usage: { input_tokens: 2, output_tokens: 1 },
      });
      return new Response(signal + completed, { headers: { "content-type": "text/event-stream" } });
    }
    assert.equal(kind, contract?.path);
    assert.equal(init.method, "POST");
    const multipart = await new Response(init.body, { headers: init.headers }).formData();
    const original = multipart.get("file");
    assert.ok(original instanceof Blob);
    const bytes = Buffer.from(await original.arrayBuffer());
    identical(bytes, original.type === "audio/mpeg" ? mp3Fixture() : mp4Fixture());
    const id = "fixture-" + randomUUID();
    uploads.set(id, bytes);
    return Response.json({ id, bytes: bytes.length });
  });
  const evidence = new MediaEvidence();
  route.diagnostic = {
    revision: "fixture-receipt-v1",
    documented: ["audioFile", "inlineAudio", "videoUpload", "hostedVideo", "mixed"],
    confirms: (_operation, event) =>
      (event.response as { fixtureAccepted?: boolean })?.fixtureAccepted === true,
  };
  const scope = diagnosticScope(owner, route);
  const diagnose = (
    operation: DiagnosticApproval["operation"],
    fixture: DiagnosticApproval["fixture"],
    signal = new AbortController().signal
  ) => evidence.diagnose(owner, signal, { operation, fixture, scope }, async () => route);
  const check = (files = [audio] as Array<typeof audio | typeof video>) =>
    checkMediaRoute(evidence.resolve(owner, route, files), files);
  return { evidence, scope, route, config, sends, uploads, diagnose, check };
}

for (const model of ["gpt-6.2-astra", "gpt-6.3-astra"]) {
  test(
    model + " synthetic checks require explicit upload, reader and ordered mixed evidence",
    async () => {
      const f = fixture(model);
      assert.throws(() => f.check(), rejected);
      await f.diagnose("inlineAudio", "mp3-v1");
      assert.equal(f.check().operations.inlineAudio, "verified");
      assert.equal(f.check().operations.audioFile, "unverified");
      await assert.rejects(f.diagnose("hostedVideo", "mp4-v1"), rejected);
      assert.equal(f.uploads.size, 0);
      await f.diagnose("videoUpload", "mp4-v1");
      assert.throws(() => f.check([video]), rejected);
      f.config.read = false;
      await assert.rejects(f.diagnose("hostedVideo", "mp4-v1"), rejected);
      f.config.read = true;
      await f.diagnose("hostedVideo", "mp4-v1");
      assert.equal(f.check([video]).operations.hostedVideo, "verified");
      assert.throws(() => f.check([audio, video]), rejected);
      await f.diagnose("mixed", "mp3-mp4-v1");
      assert.equal(f.check([audio, video]).operations.mixed, "verified");
      assert.throws(() => f.check([video, audio]), rejected);
      await f.diagnose("audioFile", "mp3-v1");
      assert.equal(f.check().operations.audioFile, "verified");
      assert.throws(() => f.check([audio, video]), rejected);
      await f.diagnose("mixed", "mp4-mp3-v1");
      assert.equal(f.check([video, audio]).operations.mixed, "verified");
      assert.deepEqual(f.sends, [
        ["inlineAudio"],
        ["video"],
        ["video"],
        ["inlineAudio", "video"],
        ["audioFile"],
        ["video", "audioFile"],
      ]);
    }
  );
}

test("no diagnostic for unsupported documentation, arbitrary files, cancellation or a substituted model", async () => {
  const f = fixture("gpt-6.2-astra");
  const adapter = f.route.diagnostic!;
  delete f.route.diagnostic;
  await assert.rejects(f.diagnose("inlineAudio", "mp3-v1"), rejected);
  f.route.diagnostic = adapter;
  await assert.rejects(f.diagnose("inlineAudio", "mp4-v1"), rejected);
  await assert.rejects(f.diagnose("inlineAudio", "mp3-v1", AbortSignal.abort()));
  const input = {
    operation: "inlineAudio" as const,
    fixture: "mp3-v1" as const,
    scope: f.scope,
    path: "untrusted.mp3",
  };
  await assert.rejects(
    f.evidence.diagnose(owner, new AbortController().signal, input, async () => f.route),
    rejected
  );
  assert.equal(f.sends.length + f.uploads.size, 0);
  f.config.accepted = false;
  await assert.rejects(f.diagnose("inlineAudio", "mp3-v1"), rejected);
  f.config.accepted = true;
  f.config.returnedModel = "gpt-6.3-astra";
  await assert.rejects(f.diagnose("inlineAudio", "mp3-v1"), rejected);
  assert.throws(() => f.check(), rejected);
});

test("proof expires and never crosses owners, accounts, revisions, policies or transports", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
  const f = fixture("gpt-6.2-astra");
  await f.diagnose("inlineAudio", "mp3-v1");
  for (const change of [
    { model: "gpt-6.3-astra" },
    { connectionId: "A" },
    { revision: "2" },
    { workspace: "other" },
    { provider: "other" },
    { route: "other" },
    { transport: "websocket" },
  ]) {
    const changed = { ...f.route, target: { ...f.route.target, ...change } };
    assert.throws(
      () => checkMediaRoute(f.evidence.resolve(owner, changed, [audio]), [audio]),
      rejected
    );
  }
  assert.throws(
    () => checkMediaRoute(f.evidence.resolve("other", f.route, [audio]), [audio]),
    rejected
  );
  const bound = f.evidence.resolve(owner, f.route, [audio]);
  t.mock.timers.tick(30 * 60_000);
  assert.throws(() => checkMediaRoute(bound, [audio]), rejected);
  assert.throws(() => f.check(), rejected);
});

test("an approved synthetic diagnosis binds server admission and a revoked revision prevents upload", async () => {
  const { MediaGateway } = await import("../../src/lib/nativeMedia/gateway.ts");
  const f = fixture("gpt-6.2-astra");
  const gateway = new MediaGateway(async () => f.route);
  const headers = {
    "x-claude-code-request-class": "main",
    "x-claude-code-session-id": randomUUID(),
    "x-claude-code-prompt-id": randomUUID(),
    "x-omniroute-connection": "selected-B",
  };
  const req = new Request("http://localhost/api/v1/native-media", { headers });
  const input = {
    model: "cx/gpt-6.2-astra",
    sessionId: headers["x-claude-code-session-id"],
    promptId: headers["x-claude-code-prompt-id"],
    question: "Which sound?",
    files: [{ ...audio, sha256: createHash("sha256").update(mp3Fixture()).digest("hex") }],
  };
  await assert.rejects(gateway.check(owner, req, input), rejected);
  await gateway.diagnose(owner, req, input.model, {
    scope: f.scope,
    operation: "inlineAudio",
    fixture: "mp3-v1",
  });
  const { decision } = await gateway.check(owner, req, input);
  const { selectionId } = await gateway.prepare(owner, req, { ...input, decision });
  f.route.target.revision = "2";
  const upload = new Request(req.url, {
    method: "PUT",
    headers: { ...headers, "content-type": "audio/mpeg" },
    body: new Uint8Array(mp3Fixture()),
  });
  await assert.rejects(gateway.stage(owner, selectionId, 0, upload), rejected);
  assert.equal(upload.bodyUsed, false);
  assert.equal(f.uploads.size, 0);
  assert.equal(f.sends.length, 1);
});
