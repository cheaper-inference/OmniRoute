import assert from "node:assert/strict";
import test from "node:test";
import { randomUUID } from "node:crypto";
import { mp3Fixture, mp4Fixture } from "../helpers/claude-media-fixtures.ts";
import { checkMediaRoute } from "../../open-sse/handlers/chatCore/nativeMediaContract.ts";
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
  assert.equal(bind({ deletePath: "https://invalid.example/files/{id}" }), null);
  assert.equal(bind({ deletePath: registration.path }), null);
  assert.equal(bind({ absentStatus: 404 }), null);
  assert.equal(bind({ deletePath: registration.path + "/{id}", absentStatus: 403 }), null);
  assert.equal(registeredFiles(target, "malformed"), null);
  assert.equal(registeredFiles(target, ""), null);
});

for (const model of ["gpt-6.2-astra", "gpt-6.3-astra"]) {
  for (const mixed of [false, true]) {
    test(
      model +
        (mixed
          ? " upload registration cannot prove mixed input"
          : " requires proof before sending MP3"),
      () => {
        const scope = { ...target, model };
        let calls = 0;
        const route = codexMediaTransport(
          scope,
          mixed ? registeredFiles(scope, JSON.stringify({ ...registration, model })) : null,
          async () => {
            calls++;
            throw new Error("No request expected");
          }
        );
        const audio = { mime: "audio/mpeg", size: mp3Fixture().length } as const;
        assert.throws(() => checkMediaRoute(route, mixed ? [audio, file] : [audio]), {
          reason: "native_media_unverified",
        });
        assert.equal(calls, 0);
      }
    );
  }
}

test("a multipart upload preserves the entire MP4 and never implies permission to DELETE", async () => {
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
  const signal = AbortSignal.timeout(5000);
  const chunks = async function* () {
    yield bytes.subarray(0, 32);
    yield bytes.subarray(32);
  };
  const result = await route.connector!.upload({ ...file, size: bytes.length }, chunks(), signal);
  assert.equal(result.id, id);
  await route.connector!.remove?.("unrelated", signal);
  await route.connector!.remove?.(id, signal);
  assert.deepEqual(paths, [registration.path]);
});

test("an owned file survives malformed metadata long enough to retry a transient deletion", async () => {
  const bytes = mp4Fixture(1);
  const deletes: string[] = [];
  const deletePath = registration.path + "/{id}";
  const route = codexMediaTransport(
    target,
    registeredFiles(target, JSON.stringify({ ...registration, deletePath })),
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

test("only a confirmed deletion or documented absence proves removal", async () => {
  const bytes = mp4Fixture();
  const signal = AbortSignal.timeout(5000);
  const deletePath = registration.path + "/{id}";
  const id = "synthetic-" + randomUUID();
  const chunks = async function* () {
    yield bytes;
  };
  for (const [status, payload, contract, expected] of [
    [204, null, {}, "deleted"],
    [200, { id, deleted: true }, {}, "deleted"],
    [200, { id, deleted: false }, {}, "uncertain"],
    [200, { id: "other", deleted: true }, {}, "uncertain"],
    [202, null, {}, "uncertain"],
    [403, null, {}, "uncertain"],
    [404, null, {}, "uncertain"],
    [404, null, { absentStatus: 404 }, "already-absent"],
    [503, null, {}, "retryable"],
  ] as const) {
    const files = registeredFiles(
      target,
      JSON.stringify({ ...registration, deletePath, ...contract })
    );
    assert.ok(files);
    let calls = 0;
    const route = codexMediaTransport(target, files, async (path, init) => {
      if (init.method === "POST") {
        await new Response(init.body).arrayBuffer();
        return Response.json({ id, bytes: bytes.length });
      }
      calls++;
      assert.equal(path, registration.path + "/" + id);
      return payload ? Response.json(payload, { status }) : new Response(null, { status });
    });
    await route.connector!.upload({ ...file, size: bytes.length }, chunks(), signal);
    assert.equal(await route.connector!.remove!("unrelated", signal), "skipped");
    assert.equal(await route.connector!.remove!(id, signal), expected);
    assert.equal(await route.connector!.remove!(id, signal), "skipped");
    assert.equal(calls, status === 503 ? 3 : 1);
  }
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
