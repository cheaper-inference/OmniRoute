import assert from "node:assert/strict";
import { createHash, randomUUID } from "node:crypto";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { mp3Fixture, mp4Fixture } from "../helpers/claude-media-fixtures.ts";
import type { NativeRoute } from "../../open-sse/handlers/chatCore/nativeMedia.ts";

const dir = mkdtempSync(join(tmpdir(), "native-media-delivery-"));
process.env.DATA_DIR = dir;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { stopSemanticCachePruneJob } = await import("../../src/lib/jobs/semanticCachePruneJob.ts");
test.after(() => {
  stopSemanticCachePruneJob();
  resetDbInstance();
  rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
});
const digest = (data: Buffer) => createHash("sha256").update(data).digest("hex");
const question = "When?\nCompare.";
const model = "cx/gpt-6.2-astra";
const owner = "owner";
const target = {
  provider: "codex",
  model: "gpt-6.2-astra",
  connectionId: "account",
  workspace: "workspace",
  route: "responses",
  transport: "http",
  revision: "1",
};
const operations = {
  inlineAudio: "verified",
  audioFile: "verified",
  videoUpload: "verified",
  hostedVideo: "verified",
  mixed: "verified",
} as const;
const headers = {
  "x-claude-code-session-id": "session",
  "x-claude-code-prompt-id": "prompt",
  "x-claude-code-request-class": "main",
};

async function harness(originals: Buffer[]) {
  const { MediaGateway } = await import("../../src/lib/nativeMedia/gateway.ts");
  const { synthesizeResponsesSseFromObject } =
    await import("../../open-sse/handlers/chatCore/responsesObjectToSse.ts");
  const uploads: Buffer[] = [],
    removed: string[] = [],
    sent: string[] = [];
  const route: NativeRoute = {
    target: { ...target },
    operations: { ...operations },
    connector: {
      async upload(file, chunks) {
        const received = [];
        for await (const chunk of chunks) received.push(chunk);
        uploads.push(Buffer.concat(received));
        return { id: "upstream-" + uploads.length, connectionId: "account", mime: file.mime };
      },
      async remove(id) {
        removed.push(id);
        return "deleted";
      },
      async send(payload) {
        sent.push(payload);
        const result = {
          id: "r1",
          object: "response",
          model: target.model,
          status: "completed",
          output: [
            {
              type: "message",
              role: "assistant",
              content: [{ type: "output_text", text: "answer" }],
            },
          ],
          usage: { input_tokens: 43, output_tokens: 3, total_tokens: 46 },
        };
        return new Response(synthesizeResponsesSseFromObject(result), {
          headers: { "content-type": "text/event-stream" },
        });
      },
    },
  };
  const gateway = new MediaGateway(async () => route);
  const files = originals.map((data) => ({
    mime: data[0] === 73 ? ("audio/mpeg" as const) : ("video/mp4" as const),
    size: data.length,
    sha256: digest(data),
  }));
  const data = { model, question, files, sessionId: "session", promptId: "prompt" };
  const request = new Request("http://localhost/api/v1/messages", { headers });
  const prepare = async (input = data, req = request) => {
    const { decision } = await gateway.check(owner, req, input);
    return gateway.prepare(owner, req, { ...input, decision });
  };
  const stage = (id: string, index: number, bytes = originals[index]) =>
    gateway.stage(
      owner,
      id,
      index,
      new Request("http://localhost/api/v1/native-media", {
        method: "PUT",
        headers: { "content-type": files[index].mime },
        body: new Uint8Array(bytes),
      })
    );
  async function seal() {
    const { selectionId } = await prepare();
    for (let i = 0; i < files.length; i++) await stage(selectionId, i);
    await gateway.commit(owner, selectionId, request);
    return selectionId;
  }
  function claim(selectionId: string, req = request, key = owner) {
    return gateway.claim(key, req, model, {
      selectionId,
      question,
      count: files.length,
      index: 0,
      continuation: false,
    });
  }
  const body = {
    model,
    stream: false,
    messages: [{ role: "user", content: question }],
    tools: [
      { name: "Read", description: "Read text", input_schema: { type: "object", properties: {} } },
    ],
  };
  return {
    gateway,
    uploads,
    sent,
    removed,
    prepare,
    stage,
    seal,
    claim,
    request,
    route,
    body,
    data,
  };
}

test("verified upload sends original metadata and soundtracks once through Responses, in order", async () => {
  for (const inputs of [[mp3Fixture()], [mp4Fixture(0)], [mp4Fixture(2), mp3Fixture()]]) {
    const h = await harness(inputs);
    const id = await h.seal();
    const lease = await h.claim(id);
    const reply = await lease.dispatch(h.body, h.request.signal);
    assert.equal(reply.status, 200);
    const result = await reply.json();
    assert.equal(result.content[0].text, "answer");
    assert.equal(result.usage.input_tokens, 43);
    assert.deepEqual(h.uploads, inputs);
    assert.deepEqual(h.uploads.map(digest), inputs.map(digest));
    assert.equal(h.removed.length, inputs.length);
    assert.equal(h.sent.length, 1);
    assert(!h.sent[0].includes(id));
    const wire = JSON.parse(h.sent[0]);
    const parts = wire.input.find((item: { role: string }) => item.role === "user").content;
    assert.deepEqual(parts, [
      ...inputs.map((buf, i) =>
        buf[0] === 73
          ? { type: "input_audio", file_id: "upstream-" + (i + 1) }
          : { type: "input_video_reference", file_id: "upstream-" + (i + 1), execution: "server" }
      ),
      { type: "input_text", text: question },
    ]);
    assert.equal(
      wire.tools.some((tool: { name: string }) => tool.name === "Read"),
      true
    );
    const readers = wire.tools.filter((tool: { type: string }) => tool.type === "video_read");
    assert.deepEqual(
      readers,
      inputs[0][0] === 73 ? [] : [{ type: "video_read", execution: "server" }]
    );
    await assert.rejects(h.claim(id), { reason: "native_media_unavailable" });
  }
});

test("inline-only audio survives normalization and client streaming", async () => {
  const audio = mp3Fixture();
  const h = await harness([audio]);
  h.route.operations.audioFile = "unsupported";
  const lease = await h.claim(await h.seal());
  const result = await lease.dispatch({ ...h.body, stream: true }, h.request.signal);
  const sse = await result.text();
  assert.match(sse, /message_stop/);
  assert.match(sse, /answer/);
  const url = JSON.parse(h.sent[0]).input.find((item: { role: string }) => item.role === "user")
    .content[0].audio_url;
  assert.equal(url, "data:audio/mpeg;base64," + audio.toString("base64"));
  assert.deepEqual(Buffer.from(url.split(",")[1], "base64"), audio);
  assert.equal(h.uploads.length, 0);
});

test("capabilities never imply mixed support or a hosted reader", async () => {
  for (const op of ["mixed", "videoUpload", "hostedVideo"] as const) {
    const h = await harness([mp4Fixture(), mp3Fixture()]);
    h.route.operations[op] = "unverified";
    await assert.rejects(h.prepare(), { reason: "native_media_unverified" });
    h.route.operations[op] = "unsupported";
    await assert.rejects(h.prepare(), { reason: "native_media_unsupported" });
  }
});
test("atomic set, scoped admission, no early commit, replay or downgrade", async () => {
  const h = await harness([mp3Fixture(), mp4Fixture()]);
  const { selectionId: id } = await h.prepare();
  assert.equal((await h.prepare()).selectionId, id);
  await h.stage(id, 0);
  await assert.rejects(h.claim(id), { reason: "native_media_unavailable" });
  const corrupted = mp4Fixture();
  corrupted[200] ^= 1;
  await assert.rejects(h.stage(id, 1, corrupted), { reason: "native_media_integrity_failed" });
  await assert.rejects(h.gateway.commit(owner, id, h.request), {
    reason: "native_media_unavailable",
  });
  const next = await h.seal();
  await assert.rejects(h.claim(next, h.request, "other"), { reason: "native_media_unavailable" });
  for (const hdr of Object.keys(headers)) {
    await assert.rejects(
      h.claim(next, new Request(h.request, { headers: { ...headers, [hdr]: "other" } }))
    );
  }
  h.route.target.connectionId = randomUUID();
  await assert.rejects(h.claim(next), { reason: "native_media_integrity_failed" });
  assert.equal(h.sent.length, 0);
  assert.equal(h.uploads.length, 0);
});

test("rejects oversized raw and combined inline bytes even with no Content-Length", async () => {
  const original = mp3Fixture();
  const h = await harness([original]);
  h.route.limits = { maxBytes: original.length };
  const { selectionId } = await h.prepare();
  const over = Buffer.concat([original, Buffer.of(1)]);
  await assert.rejects(h.stage(selectionId, 0, over), { reason: "native_media_too_large" });
  const mixed = await harness([original, original]);
  mixed.route.operations.audioFile = "unsupported";
  mixed.route.limits = {
    maxEncodedBytes: ("data:audio/mpeg;base64," + original.toString("base64")).length * 2 - 1,
  };
  await assert.rejects(mixed.prepare(), { reason: "native_media_too_large" });
});

test("broken second upload and a wrong-account reference cause no inference", async () => {
  for (const wrongAccount of [false, true]) {
    const h = await harness([mp4Fixture(), mp3Fixture()]);
    const connector = h.route.connector!;
    const upload = connector.upload;
    connector.upload = async (file, chunks, signal) => {
      if (file.mime === "video/mp4") return upload(file, chunks, signal);
      if (!wrongAccount) throw new Error("private/provider/diagnostics");
      return { ...(await upload(file, chunks, signal)), connectionId: "other" };
    };
    const lease = await h.claim(await h.seal());
    await assert.rejects(lease.dispatch(h.body, h.request.signal), {
      reason: wrongAccount ? "native_media_integrity_failed" : "native_media_upstream_rejected",
    });
    assert.deepEqual(h.removed, ["upstream-1"]);
    assert.equal(h.sent.length, 0);
  }
});

test("quota and stream errors are terminal, sanitized and release only our objects", async () => {
  for (const stream of [false, true]) {
    const h = await harness([mp4Fixture()]);
    h.route.connector!.send = async () =>
      stream
        ? new Response('data: {"type":"response.failed","error":{"message":"private data"}}\n\n', {
            headers: { "content-type": "text/event-stream" },
          })
        : new Response("private data", { status: 429 });
    const id = await h.seal();
    const lease = await h.claim(id);
    const outcome = lease.dispatch({ ...h.body, stream }, h.request.signal);
    if (stream) {
      const events = await (await outcome).text();
      assert.match(events, /event: error/);
      assert.doesNotMatch(events, /message_stop|private data/);
    } else await assert.rejects(outcome, { reason: "native_media_upstream_rejected", status: 429 });
    assert.deepEqual(h.removed, ["upstream-1"]);
    await assert.rejects(h.claim(id));
    await assert.rejects(h.prepare(), { reason: "native_media_unavailable" });
  }
});

test("replay on a tool continuation uses the same provider object and original user message", async () => {
  const h = await harness([mp4Fixture()]);
  const { synthesizeResponsesSseFromObject } =
    await import("../../open-sse/handlers/chatCore/responsesObjectToSse.ts");
  const send = h.route.connector!.send;
  h.route.connector!.send = async (payload, signal) => {
    if (h.sent.length) return send(payload, signal);
    h.sent.push(payload);
    return new Response(
      synthesizeResponsesSseFromObject({
        id: "r3",
        object: "response",
        model: target.model,
        status: "completed",
        output: [{ type: "function_call", name: "Read", call_id: "call_1", arguments: "{}" }],
        usage: { input_tokens: 3, output_tokens: 5 },
      }),
      { headers: { "content-type": "text/event-stream" } }
    );
  };
  const id = await h.seal();
  const first = await h.claim(id);
  const result = await (await first.dispatch(h.body, h.request.signal)).json();
  assert.equal(result.content[0].type, "tool_use");
  assert.equal(h.removed.length, 0);
  const resume = {
    selectionId: id,
    index: 0,
    question,
    count: 1,
    continuation: true,
    toolIds: [result.content[0].id],
  };
  await assert.rejects(h.gateway.claim("other", h.request, model, resume));
  await assert.rejects(h.gateway.claim(owner, h.request, model, { ...resume, toolIds: ["other"] }));
  assert.equal(h.uploads.length, 1);
  assert.equal(h.sent.length, 1);
  const continuation = await h.gateway.claim(owner, h.request, model, resume);
  const response = await continuation.dispatch(
    {
      ...h.body,
      messages: [
        ...h.body.messages,
        { role: "assistant", content: result.content },
        {
          role: "user",
          content: [
            { type: "tool_result", tool_use_id: result.content[0].id, content: "tool result" },
          ],
        },
      ],
    },
    h.request.signal
  );
  assert.equal(response.status, 200);
  assert.equal(h.uploads.length, 1);
  assert.equal(h.sent.length, 2);
  const items = JSON.parse(h.sent[1]).input;
  const original = items.find((i: { role: string }) => i.role === "user");
  assert.equal(original.content[0].file_id, "upstream-1");
  assert.equal(items.at(-1).type, "function_call_output");
  assert.deepEqual(h.removed, ["upstream-1"]);
});

test("tampered serialized media, reader execution or order is rejected", async () => {
  const { validateMediaPayload } = await import("../../open-sse/handlers/chatCore/nativeMedia.ts");
  const parts = [
    { type: "input_audio", file_id: "a" },
    { type: "input_video_reference", file_id: "v", execution: "server" },
  ] as const;
  const reader = { type: "video_read", execution: "server" };
  const payload = (media: unknown[], tools: unknown[]) =>
    JSON.stringify({
      model: target.model,
      stream: true,
      store: false,
      tools,
      input: [{ role: "user", content: [...media, { type: "input_text", text: question }] }],
    });
  for (const malformed of [
    payload([...parts], []),
    payload([...parts], [reader, reader]),
    payload([...parts], [{ ...reader, execution: "client" }]),
    payload([parts[1], parts[0]], [reader]),
    payload([parts[1]], [reader]),
    payload([{ ...parts[0], file_id: "local" }, parts[1]], [reader]),
  ])
    assert.throws(() => validateMediaPayload(malformed, target.model, 0, [...parts], question), {
      reason: "native_media_integrity_failed",
    });
});

test("expiry, aborted staging and restart leave no usable selection", async (t) => {
  const h = await harness([mp3Fixture()]);
  const { MediaGateway } = await import("../../src/lib/nativeMedia/gateway.ts");
  const id = await h.seal();
  const fresh = new MediaGateway(async () => h.route);
  await assert.rejects(
    fresh.claim(owner, h.request, model, {
      selectionId: id,
      index: 0,
      question,
      count: 1,
      continuation: false,
    })
  );
  const now = Date.now();
  const date = t.mock.method(Date, "now", () => now + 301_000);
  await assert.rejects(h.claim(id), { reason: "native_media_unavailable" });
  date.mock.restore();
  await h.gateway.release(owner, id);
  const { selectionId } = await h.prepare();
  const request = new Request("http://localhost/api/v1/native-media", {
    method: "PUT",
    headers: { "content-type": "audio/mpeg" },
    body: new Uint8Array(mp3Fixture()),
    signal: AbortSignal.abort(),
  });
  await assert.rejects(h.gateway.stage(owner, selectionId, 0, request));
  await assert.rejects(h.gateway.commit(owner, selectionId, h.request));
  assert.equal(h.sent.length, 0);
});

test("48 MiB MP4 streams with bounded reads, exact digest and no full-size copies", async (t) => {
  const base = mp4Fixture();
  const h = await harness([base]);
  const block = Buffer.alloc(64 * 1024, 7);
  const repeat = 768;
  const free = Buffer.alloc(8);
  free.writeUInt32BE(block.length * repeat + 8);
  free.write("free", 4);
  const length = base.length + free.length + block.length * repeat;
  const hash = createHash("sha256").update(base).update(free);
  for (let i = 0; i < repeat; i++) hash.update(block);
  h.data.files[0].sha256 = hash.digest("hex");
  h.data.files[0].size = length;
  let count = 0,
    bytes = 0,
    largest = 0;
  const initial = process.memoryUsage().rss;
  let peak = initial;
  const measure = () => {
    peak = Math.max(peak, process.memoryUsage().rss);
  };
  const stream = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (count >= repeat + 2) {
        controller.close();
        return;
      }
      controller.enqueue(count === 0 ? base : count === 1 ? free : block);
      if (++count % 32 === 0) measure();
    },
  });
  const received = createHash("sha256");
  h.route.connector!.upload = async (file, chunks) => {
    for await (const chunk of chunks) {
      received.update(chunk);
      bytes += chunk.length;
      largest = Math.max(largest, chunk.length);
      if (bytes % (1024 * 1024) < 65536) measure();
    }
    return { mime: file.mime, id: "synthetic-large", connectionId: target.connectionId };
  };
  const { selectionId } = await h.prepare();
  const init: RequestInit & { duplex: "half" } = {
    method: "PUT",
    headers: { "content-type": "video/mp4" },
    body: stream,
    duplex: "half",
  };
  await h.gateway.stage(
    owner,
    selectionId,
    0,
    new Request("http://localhost/api/v1/native-media", init)
  );
  await h.gateway.commit(owner, selectionId, h.request);
  const lease = await h.claim(selectionId);
  await lease.dispatch(h.body, h.request.signal);
  t.diagnostic(
    "bytes=" + bytes + " largest chunk=" + largest + " peak RSS growth=" + (peak - initial)
  );
  assert.equal(bytes, length);
  assert.equal(received.digest("hex"), h.data.files[0].sha256);
  assert.ok(largest <= 65536);
  assert.ok(peak - initial < length * 2);
});

test("concurrent sessions and prompts with an identical question never exchange originals", async () => {
  const h = await harness([mp3Fixture()]);
  const identities = [
    ["session", "prompt"],
    ["session-b", "prompt"],
    ["session", "other"],
  ];
  const turns = await Promise.all(
    identities.map(async ([sessionId, promptId], i) => {
      const bytes = mp3Fixture();
      bytes[24] = 65 + i;
      const request = new Request(h.request, {
        headers: {
          ...headers,
          "x-claude-code-session-id": sessionId,
          "x-claude-code-prompt-id": promptId,
        },
      });
      const files = [{ ...h.data.files[0], sha256: digest(bytes) }];
      const { selectionId: id } = await h.prepare(
        {
          ...h.data,
          sessionId,
          promptId,
          files,
        },
        request
      );
      await h.stage(id, 0, bytes);
      await h.gateway.commit(owner, id, h.request);
      return { bytes, request, id };
    })
  );
  assert.equal(new Set(turns.map((t) => t.id)).size, 3);
  for (const turn of turns.reverse()) {
    const other = turns.find((t) => t.id !== turn.id)!;
    await assert.rejects(h.claim(turn.id, other.request));
    const lease = await h.claim(turn.id, turn.request);
    await assert.rejects(h.claim(turn.id, turn.request));
    await lease.dispatch(h.body, turn.request.signal);
    assert.deepEqual(h.uploads.at(-1), turn.bytes);
  }
  assert.equal(h.sent.length, 3);
});

test(
  "stream cancellation interrupts a pending read and releases the provider object",
  { timeout: 3000 },
  async (t) => {
    const { getKeyQuotaCounters } = await import("../../src/lib/db/keyQuota.ts");
    t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
    const before = getKeyQuotaCounters(owner).rpmUsed;
    const h = await harness([mp4Fixture()]);
    let cancelled = false;
    h.route.connector!.send = async () =>
      new Response(
        new ReadableStream<Uint8Array>({
          cancel() {
            cancelled = true;
          },
        }),
        { headers: { "content-type": "text/event-stream" } }
      );
    const id = await h.seal();
    const lease = await h.claim(id);
    const reply = await lease.dispatch({ ...h.body, stream: true }, h.request.signal);
    await reply.body!.cancel();
    assert.ok(cancelled);
    assert.equal(getKeyQuotaCounters(owner).rpmUsed - before, 1);
    assert.deepEqual(h.removed, ["upstream-1"]);
    await assert.rejects(h.claim(id));
  }
);

test("reservations cap storage, duration, and transports before inference", async () => {
  const h = await harness([mp4Fixture()]);
  h.route.target.transport = "ws";
  await assert.rejects(h.prepare());
  h.route.target.transport = "http";
  h.route.limits = { maxDurationSeconds: 0.5 };
  const { selectionId } = await h.prepare();
  await assert.rejects(h.stage(selectionId, 0), { reason: "native_media_too_large" });
  await assert.rejects(h.gateway.commit(owner, selectionId, h.request));
  const size = 128 * 1024 * 1024;
  const data = { ...h.data, files: [{ ...h.data.files[0], size }] };
  const ids = await Promise.all(
    [0, 1, 2, 3].map((i) => h.prepare({ ...data, promptId: String(i) }))
  );
  await assert.rejects(h.prepare(data), { status: 507 });
  await Promise.all(ids.map((entry) => h.gateway.release(owner, entry.selectionId)));
  await h.gateway.release(owner, (await h.prepare()).selectionId);
  assert.equal(h.uploads.length, 0);
  assert.equal(h.sent.length, 0);
});

test("revoking a prepared operation stops staging before the first body read", async () => {
  const audio = mp3Fixture();
  const h = await harness([audio]);
  const { selectionId } = await h.prepare();
  h.route.operations.audioFile = "unsupported";
  h.route.operations.inlineAudio = "unsupported";
  const request = new Request("http://localhost/api/v1/native-media", {
    method: "PUT",
    body: new Uint8Array(audio),
    headers: { "content-type": "audio/mpeg" },
  });
  await assert.rejects(h.gateway.stage(owner, selectionId, 0, request), {
    reason: "native_media_unsupported",
  });
  assert.equal(request.bodyUsed, false);
  await assert.rejects(h.gateway.commit(owner, selectionId, h.request));
  assert.equal(h.sent.length, 0);
});

test("a failed duplicate upload cannot replace or drop a verified original", async () => {
  const bytes = mp3Fixture();
  const h = await harness([bytes]);
  const id = await h.seal();
  const altered = Buffer.from(bytes);
  altered[30] ^= 1;
  await assert.rejects(h.stage(id, 0, altered), { reason: "native_media_integrity_failed" });
  await h.stage(id, 0);
  const lease = await h.claim(id);
  await lease.dispatch(h.body, h.request.signal);
  assert.deepEqual(h.uploads, [bytes]);
});
test("only a started inference burns a prompt, including uncertain transport failures", async () => {
  const h = await harness([mp3Fixture()]);
  const before = await h.claim(await h.seal());
  await assert.rejects(before.dispatch({ ...h.body, messages: [] }, h.request.signal));
  assert.equal(h.sent.length, 0);
  const retry = await h.claim(await h.seal());
  h.route.connector!.send = async () => {
    throw new Error("network failure");
  };
  await assert.rejects(retry.dispatch(h.body, h.request.signal));
  await assert.rejects(h.prepare(), { reason: "native_media_unavailable" });
});

test("a failed stream records the reported partial usage and charges the key once", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
  const { getKeyQuotaCounters } = await import("../../src/lib/db/keyQuota.ts");
  const before = getKeyQuotaCounters(owner);
  const h = await harness([mp3Fixture()]);
  const lease = await h.claim(await h.seal());
  const event = {
    type: "response.failed",
    response: {
      status: "failed",
      service_tier: "flex",
      usage: { input_tokens: 8, output_tokens: 2 },
    },
  };
  h.route.connector!.send = async () =>
    new Response("data: " + JSON.stringify(event) + "\n\n", {
      headers: { "content-type": "text/event-stream" },
    });
  const response = await lease.dispatch({ ...h.body, stream: true }, h.request.signal);
  assert.match(await response.text(), /event: error/);
  const after = getKeyQuotaCounters(owner);
  assert.equal(after.rpmUsed - before.rpmUsed, 1);
  assert.equal(after.tpmUsed - before.tpmUsed, 10);
});

test("commit rechecks positive proof before sealing the originals", async () => {
  const h = await harness([mp3Fixture()]);
  const { selectionId } = await h.prepare();
  await h.stage(selectionId, 0);
  h.route.operations.inlineAudio = "unverified";
  h.route.operations.audioFile = "unverified";
  await assert.rejects(h.gateway.commit(owner, selectionId, h.request), {
    reason: "native_media_unverified",
  });
  assert.deepEqual([h.uploads.length, h.sent.length], [0, 0]);
});

test("an unverified file mode never displaces verified inline audio", async () => {
  const bytes = mp3Fixture();
  const h = await harness([bytes]);
  h.route.operations.audioFile = "available";
  const lease = await h.claim(await h.seal());
  await lease.dispatch(h.body, h.request.signal);
  assert.equal(h.uploads.length, 0);
  const part = JSON.parse(h.sent[0]).input.find((item: { role: string }) => item.role === "user")
    .content[0];
  const received = Buffer.from(part.audio_url.split(",")[1], "base64");
  assert.equal(received.length, bytes.length);
  assert.ok(received.equals(bytes) && digest(received) === digest(bytes));
});

test("a hosted read failure survives ordinary response completion and preserves reported usage", async (t) => {
  const { getKeyQuotaCounters } = await import("../../src/lib/db/keyQuota.ts");
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
  const before = getKeyQuotaCounters(owner);
  const h = await harness([mp4Fixture()]);
  const lease = await h.claim(await h.seal());
  const send = h.route.connector!.send;
  h.route.connector!.send = async (payload, signal) => {
    const normal = await send(payload, signal);
    return new Response(
      'data: {"type":"response.video_read.failed","error":"private"}\n\n' + (await normal.text()),
      { headers: normal.headers }
    );
  };
  const result = await lease.dispatch({ ...h.body, stream: true }, h.request.signal);
  const text = await result.text();
  assert.match(text, /event: error/);
  assert.doesNotMatch(text, /message_stop|tool_use|private/);
  const after = getKeyQuotaCounters(owner);
  assert.equal(after.rpmUsed - before.rpmUsed, 1);
  assert.equal(after.tpmUsed - before.tpmUsed, 46);
  assert.equal(h.removed.length, 1);
});

test("an active response across minute five retains its owned object", async (t) => {
  const h = await harness([mp4Fixture()]);
  t.mock.timers.enable({ apis: ["Date", "setTimeout"], now: Date.now() });
  const lease = await h.claim(await h.seal());
  const send = h.route.connector!.send;
  h.route.connector!.send = async (payload, signal) => {
    t.mock.timers.tick(301000);
    assert.equal(signal.aborted, false);
    assert.deepEqual(h.removed, []);
    return send(payload, signal);
  };
  const result = await lease.dispatch(h.body, h.request.signal);
  assert.equal(result.status, 200);
  assert.deepEqual(h.removed, ["upstream-1"]);
});
