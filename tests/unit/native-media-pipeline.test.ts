import { randomUUID, createHash } from "node:crypto";
import { mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import assert from "node:assert/strict";
import test from "node:test";
import { mp3Fixture, mp4Fixture } from "../helpers/claude-media-fixtures.ts";

const dir = mkdtempSync(join(tmpdir(), "omni-route-synthetic-"));
process.env.DATA_DIR = dir;
process.env.API_KEY_SECRET = randomUUID();
process.env.STORAGE_ENCRYPTION_KEY = randomUUID();
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { stopSemanticCachePruneJob } = await import("../../src/lib/jobs/semanticCachePruneJob.ts");
test.after(() => {
  stopSemanticCachePruneJob();
  resetDbInstance();
  rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
});
const model = "cx/gpt-6.2-astra";
const sha = (bytes: Buffer) => createHash("sha256").update(bytes).digest("hex");
const question = "Which sound?\nWhen?";
function example(files: Buffer[]) {
  const args =
    files.map((b, i) => (b[0] === 73 ? '"音 源.mp3"' : "movie" + i + ".mp4")).join(" ") +
    " -- " +
    question;
  const selectionId = randomUUID(),
    promptId = randomUUID(),
    sessionId = randomUUID();
  const prepare = {
    model,
    action: "prepare",
    promptId,
    sessionId,
    question,
    files: files.map((b) => ({
      mime: b[0] === 73 ? "audio/mpeg" : "video/mp4",
      size: b.length,
      sha256: sha(b),
    })),
  };
  const content = (text: string) => ({ type: "text", text });
  const body = {
    model,
    stream: true,
    max_tokens: 128,
    messages: [
      {
        role: "user",
        content: [
          content(
            "<command-message>omni-media</command-message>\n<command-name>/omni-media</command-name>\n<command-args>" +
              args +
              "</command-args>\n"
          ),
          content("Base directory for this skill: /demo\n\n[[omni-media:v1]]\n" + args + "\n"),
        ],
      },
      {
        role: "system",
        content: [
          content(
            "UserPromptExpansion hook additional context: [[omni-media:v1 count=" +
              files.length +
              " selection=" +
              selectionId +
              "]]"
          ),
        ],
      },
    ],
  };
  return {
    selectionId,
    prepare,
    body,
    headers: {
      "x-claude-code-session-id": sessionId,
      "x-claude-code-prompt-id": promptId,
      "x-claude-code-request-class": "main",
    },
  };
}

test("typed Claude messages cross the policy, storage, OAuth selector and final Codex HTTP boundary with the original bytes", async (t) => {
  const { mediaGateway, resolveNativeRoute } = await import("../../src/lib/nativeMedia/codex.ts");
  const { diagnosticScope } = await import("../../src/lib/nativeMedia/evidence.ts");
  const { POST: messages } = await import("../../src/app/api/v1/messages/route.ts");
  const { POST, PUT } = await import("../../src/app/api/v1/native-media/route.ts");
  const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
  const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
  const { synthesizeResponsesSseFromObject } =
    await import("../../open-sse/handlers/chatCore/responsesObjectToSse.ts");
  const { key, id: keyId } = await createApiKey("fixture", "test");
  const account = await createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "fixture",
    providerSpecificData: { workspaceId: "fixture-workspace" },
    accessToken: randomUUID(),
    isActive: true,
    testStatus: "active",
    expiresAt: "2050-01-01T00:00:00Z",
  });
  const filesPath = "/backend-api/codex/fixture/files";
  const pin = { "x-omniroute-connection": String(account.id) };
  process.env.OMNIROUTE_CODEX_MEDIA_FILES = JSON.stringify({
    connectionId: account.id,
    workspace: "fixture-workspace",
    model: "gpt-6.2-astra",
    path: filesPath,
    deletePath: filesPath + "/{id}",
    types: ["video/mp4"],
  });
  const originals = new Map<string, Buffer>(),
    calls: string[] = [],
    removed: string[] = [];
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    const target = new URL(url);
    if (target.origin !== "https://chatgpt.com") throw new Error("Unexpected provider");
    if (target.pathname === filesPath && init.method === "POST") {
      const form = await new Response(init.body, { headers: init.headers }).formData();
      const file = form.get("file");
      assert.ok(file instanceof Blob);
      const id = "file-" + randomUUID();
      originals.set(id, Buffer.from(await file.arrayBuffer()));
      return Response.json({ id, bytes: file.size });
    }
    if (target.pathname.startsWith(filesPath + "/") && init.method === "DELETE") {
      removed.push(target.pathname.slice(filesPath.length + 1));
      return new Response(null, { status: 204 });
    }
    if (target.pathname !== "/backend-api/codex/responses")
      return new Response(null, { status: 503 });
    assert.equal(new Headers(init.headers).get("chatgpt-account-id"), "fixture-workspace");
    assert.equal(Reflect.get(init, Symbol.for("omniroute.proxyFetch.noReplay")), true);
    calls.push(String(init.body));
    return new Response(
      'data: {"type":"response.video_read.completed"}\n\n' +
        synthesizeResponsesSseFromObject({
          fixtureAccepted: true,
          id: "test",
          object: "response",
          status: "completed",
          model: "gpt-6.2-astra",
          output: [
            {
              type: "message",
              role: "assistant",
              content: [{ type: "output_text", text: "heard" }],
            },
          ],
          usage: { input_tokens: 12, output_tokens: 3 },
        }),
      { headers: { "content-type": "text/event-stream" } }
    );
  });
  // Only this synthetic provider declares a receipt contract. Run the real
  // selector and HTTP transformation and keep the normal resolver fail closed.
  t.mock.method(
    mediaGateway,
    "resolve",
    async (request: Request, name: string, pinned?: string) => {
      const route = await resolveNativeRoute(request, name, pinned);
      route.diagnostic = {
        revision: "loopback-fixture-v1",
        documented: ["inlineAudio", "videoUpload", "hostedVideo", "mixed"],
        confirms: (_op, event) =>
          (event.response as { fixtureAccepted?: boolean })?.fixtureAccepted === true,
      };
      route.connector!.authorize = async (owner, signal) => {
        await route.connector!.transform!({ model: route.target.model, input: [] }, owner, signal);
      };
      return route;
    }
  );
  const request = new Request("http://localhost/api/v1/native-media", {
    headers: { authorization: "Bearer " + key, ...pin },
  });
  const scope = diagnosticScope(keyId, await mediaGateway.resolve(request, model));
  for (const [operation, fixture] of [
    ["inlineAudio", "mp3-v1"],
    ["videoUpload", "mp4-v1"],
    ["hostedVideo", "mp4-v1"],
    ["mixed", "mp4-mp3-v1"],
  ] as const) {
    await mediaGateway.diagnose(keyId, request, model, { scope, operation, fixture });
  }
  assert.equal(calls.length, 3);
  assert.equal(removed.length, 3);
  calls.length = 0;
  removed.length = 0;
  originals.clear();

  const run = async (shape: ReturnType<typeof example>, bytes: Buffer[]) => {
    const post = (endpoint: string, data: object, headers: Record<string, string> = {}) =>
      new Request("http://localhost/api/v1/" + endpoint, {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "content-type": "application/json",
          authorization: "Bearer " + key,
          ...pin,
          ...headers,
        },
      });
    const tooLarge = await POST(
      post("native-media", {
        ...shape.prepare,
        action: "check",
        files: [{ mime: "video/mp4", size: 12 * 1024 * 1024 }],
      })
    );
    assert.equal(tooLarge.status, 413);
    const check = await POST(
      post("native-media", {
        ...shape.prepare,
        action: "check",
        files: shape.prepare.files.map(({ size, mime }) => ({ size, mime })),
      })
    );
    assert.equal(check.status, 200);
    const { decision } = await check.json();
    const start = await POST(post("native-media", { ...shape.prepare, decision }));
    const { selectionId } = await start.json();
    assert.equal(start.status, 200);
    for (const [i, b] of bytes.entries()) {
      const put = await PUT(
        new Request("http://localhost/api/v1/native-media", {
          method: "PUT",
          headers: {
            authorization: "Bearer " + key,
            ...pin,
            "content-type": shape.prepare.files[i].mime,
            "x-omni-selection-id": selectionId,
            "x-omni-file-index": String(i),
          },
          body: new Uint8Array(b),
        })
      );
      assert.equal(put.status, 200);
    }
    assert.equal((await POST(post("native-media", { action: "commit", selectionId }))).status, 200);
    const body = JSON.parse(JSON.stringify(shape.body).replaceAll(shape.selectionId, selectionId));
    const response = await messages(post("messages", body, shape.headers));
    const text = await response.text();
    assert.equal(
      response.status,
      200,
      "dispatch " + response.status + " " + (text.match(/native_media_\w+/)?.[0] ?? "")
    );
    assert.match(text, /heard/);
    const payload = calls.at(-1)!;
    assert.doesNotMatch(payload, /omni-media|\.mp[34]|selection=|command-args/i);
    const wire = JSON.parse(payload);
    const parts = wire.input.find((item: { role: string }) => item.role === "user").content;
    assert.equal(parts.length, bytes.length + 1);
    assert.equal(parts.at(-1).text, shape.prepare.question);
    for (const [i, expected] of bytes.entries()) {
      const part = parts[i];
      const observed = part.file_id
        ? originals.get(part.file_id)
        : Buffer.from(part.audio_url.split(",")[1], "base64");
      assert.ok(observed);
      assert.equal(observed.length, expected.length);
      assert.ok(observed.equals(expected) && sha(observed) === shape.prepare.files[i].sha256);
      if (part.file_id) assert.ok(removed.includes(part.file_id));
    }
  };
  for (const files of [[mp3Fixture()], [mp4Fixture(1)], [mp4Fixture(2), mp3Fixture()]])
    await run(example(files), files);
  assert.equal(calls.length, 3);
  assert.equal(removed.length, 2);
  // A key fenced to this exact account must still take the managed lease path.
  const { updateApiKeyPermissions } = await import("../../src/lib/db/apiKeys.ts");
  await updateApiKeyPermissions(keyId, {
    allowedEndpoints: ["files", "chat"],
    scopes: ["lease:exclusive"],
    allowedConnections: [String(account.id)],
  });
  const shape = example([mp3Fixture()]);
  const req = new Request("http://localhost/api/v1/native-media", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: "Bearer " + key },
    body: JSON.stringify({
      ...shape.prepare,
      decision: { version: 1, validUntil: Date.now() + 30000, token: "x".repeat(43) },
    }),
  });
  assert.equal((await POST(req)).status, 403);
  const denied = await messages(
    new Request("http://localhost/api/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: "Bearer " + key,
        ...shape.headers,
      },
      body: JSON.stringify({ ...shape.body, stream: false }),
    })
  );
  await denied.text();
  assert.ok(denied.status >= 400);
  assert.equal(calls.length, 3);
});
