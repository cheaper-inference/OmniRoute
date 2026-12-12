import assert from "node:assert/strict";
import test from "node:test";
import { randomUUID } from "node:crypto";
import { mp3Fixture, mp4Fixture } from "../helpers/claude-media-fixtures.ts";
import {
  checkMediaRoute,
  MediaError,
} from "../../open-sse/handlers/chatCore/nativeMediaContract.ts";
import {
  codexMediaTransport,
  registeredFiles,
} from "../../open-sse/executors/codex/nativeMedia.ts";

const target = {
  connectionId: "one",
  workspace: "demo",
  provider: "codex",
  model: "gpt-6.2-astra",
  route: "responses",
  transport: "http",
  revision: "1",
};
const registration = {
  connectionId: "one",
  workspace: "demo",
  model: target.model,
  path: "/backend-api/codex/fixture/files",
  types: ["video/mp4"],
};
const file = { mime: "video/mp4", size: 1234 } as const;
test("a file operation belongs to an exact connection, workspace and model on the same Codex service", () => {
  const bind = (fields: object) =>
    registeredFiles(target, JSON.stringify({ ...registration, ...fields }));
  assert.deepEqual(bind({}), registration);
  for (const path of [
    "https://invalid.example/files",
    "//invalid.example/files",
    "/v1/files",
    "/backend-api/codex/../files",
    "/backend-api/codex/files?q=x",
    "/backend-api/codex/files#x",
  ])
    assert.equal(bind({ path }), null);
  for (const key of ["model", "workspace", "connectionId"])
    assert.equal(bind({ [key]: "different" }), null);
  assert.equal(registeredFiles(target, "malformed"), null);
  assert.equal(registeredFiles(target, ""), null);
});

test("explicit audio can reach the existing Responses route before provider proof, with no text retry", async () => {
  let calls = 0;
  const body = JSON.stringify({
    model: target.model,
    stream: true,
    store: false,
    input: [
      {
        role: "user",
        content: [
          {
            type: "input_audio",
            audio_url: "data:audio/mpeg;base64," + mp3Fixture().toString("base64"),
          },
        ],
      },
    ],
  });
  const route = codexMediaTransport(target, null, async (kind, init) => {
    assert.equal(kind, "responses");
    assert.equal(init.body, body);
    assert.equal(init.redirect, "error");
    calls++;
    return new Response(null, { status: 422 });
  });
  assert.equal(
    checkMediaRoute(route, [{ mime: "audio/mpeg", size: 100 }]).operations.inlineAudio,
    "available"
  );
  assert.throws(() => checkMediaRoute(route, [file]), MediaError);
  assert.equal((await route.connector!.send(body, AbortSignal.timeout(5000))).status, 422);
  assert.equal(calls, 1);
});

test("registered streaming upload preserves the entire MP4. The connector cleans up only its own IDs", async () => {
  const bytes = mp4Fixture(2);
  const id = "file-" + randomUUID();
  const paths: string[] = [];
  const route = codexMediaTransport(
    target,
    registeredFiles(target, JSON.stringify(registration)),
    async (kind, init) => {
      paths.push(kind);
      assert.equal(init.redirect, "error");
      if (init.method === "DELETE") return new Response(null, { status: 204 });
      const wire = new Response(init.body, { headers: init.headers });
      const data = await wire.formData();
      assert.equal(data.get("purpose"), "user_data");
      const content = data.get("file");
      assert.ok(content instanceof Blob);
      assert.equal(content.type, "video/mp4");
      assert.deepEqual(Buffer.from(await content.arrayBuffer()), bytes);
      return Response.json({ id, bytes: bytes.length });
    }
  );
  const verdict = checkMediaRoute(route, [file, { mime: "audio/mpeg", size: 128 }]);
  assert.equal(verdict.operations.videoUpload, "available");
  const signal = AbortSignal.timeout(5000);
  const chunks = async function* () {
    yield bytes.subarray(0, 32);
    yield bytes.subarray(32);
  };
  const result = await route.connector!.upload({ ...file, size: bytes.length }, chunks(), signal);
  assert.equal(result.id, id);
  await route.connector!.remove!("unrelated", signal);
  await route.connector!.remove!(id, signal);
  assert.deepEqual(paths, [registration.path, registration.path + "/" + id]);
});

test("an owned file survives malformed metadata long enough to retry a transient deletion", async () => {
  const bytes = mp4Fixture(1);
  const deletes: string[] = [];
  const route = codexMediaTransport(
    target,
    registeredFiles(target, JSON.stringify(registration)),
    async (path, init) => {
      if (init.method === "DELETE") {
        deletes.push(path);
        return new Response(null, { status: deletes.length === 1 ? 500 : 404 });
      }
      await new Response(init.body).arrayBuffer();
      return Response.json({ id: "fixture", bytes: String(bytes.length) });
    }
  );
  const chunks = async function* () {
    yield bytes;
  };
  const signal = AbortSignal.timeout(5000);
  await assert.rejects(route.connector!.upload({ ...file, size: bytes.length }, chunks(), signal));
  await route.connector!.remove!("fixture", signal);
  assert.deepEqual(deletes, Array(2).fill(registration.path + "/fixture"));
});

test("bodyless response codes cannot escape the media error handler", async () => {
  const { upstreamFailure } =
    await import("../../open-sse/handlers/chatCore/nativeMediaContract.ts");
  assert.equal(upstreamFailure(304).status, 502);
  assert.equal(upstreamFailure(429).status, 429);
});

test("an Astra reference entry does not establish a live account offer for original media", async () => {
  const { allowsMediaModel } = await import("../../src/lib/nativeMedia/catalog.ts");
  const id = "gpt-6.3-astra";
  const selected = {
    syncedModelsAt: new Date().toISOString(),
    providerSpecificData: { planType: "plus" },
  };
  const row = {
    id,
    discoverySource: "live",
    minimalClientVersion: "0.177.0",
    availableInPlans: ["plus"],
  };
  const offered = (model: typeof row | undefined, version = "0.177.0") =>
    allowsMediaModel(id, model ? [model] : [], selected, version);
  assert.equal(offered(row), true);
  assert.equal(offered(undefined), false);
  assert.equal(offered({ ...row, discoverySource: "github" }), false);
  assert.equal(offered({ ...row, availableInPlans: ["pro"] }), false);
  assert.equal(offered({ ...row, id: "gpt-6.2-astra" }), false);
  assert.equal(offered(row, "0.176.9"), false);
  assert.equal(offered(row, "invalid"), false);
  assert.equal(
    allowsMediaModel(id, [{ ...row, supportedInApi: false }], selected, "0.177.3"),
    false
  );
  assert.equal(
    allowsMediaModel(id, [{ ...row, catalogOrigin: "registry" }], selected, "0.177.3"),
    false
  );
  assert.equal(
    allowsMediaModel(id, [row], { ...selected, syncedModelsAt: "2020-01-01" }, "0.177.3"),
    false
  );
  assert.equal(allowsMediaModel("gpt-6.2-astra", undefined, selected), true);
});
