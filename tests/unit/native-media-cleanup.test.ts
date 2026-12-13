import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { mp4Fixture } from "../helpers/claude-media-fixtures.ts";
import {
  codexMediaTransport,
  registeredFiles,
} from "../../open-sse/executors/codex/nativeMedia.ts";

const dir = mkdtempSync(join(tmpdir(), "media-cleanup-"));
process.env.DATA_DIR = dir;
process.env.STORAGE_ENCRYPTION_KEY = randomUUID();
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
  const logDir = join(dir, "native-media-cleanup");
  const records = readdirSync(logDir);
  assert.equal(records.length, 1);
  const raw = readFileSync(join(logDir, records[0]), "utf8");
  assert.ok(!raw.includes(pk) && !raw.includes("owner-v1"));
  let deleted = 0;
  const remove = async (id: string) => {
    assert.ok(id === pk);
    deleted++;
  };
  const fresh = new PendingMediaCleanup(target);
  await fresh.recover(remove);
  assert.equal(deleted, 0);
  const probe = t.mock.method(process, "kill", () => {
    throw Object.assign(new Error("gone"), { code: "ESRCH" });
  });
  await new PendingMediaCleanup({ ...target, revision: "other-owner" }).recover(remove);
  assert.equal(deleted, 0);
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
  await assert.rejects(route.connector!.remove!(pk, signal));
  assert.equal(attempts, 3);
  const fresh = new PendingMediaCleanup(target);
  let removals = 0;
  await fresh.recover(async () => {
    throw new Error("unavailable");
  });
  await fresh.recover(async (id) => {
    assert.ok(id === pk);
    removals++;
  });
  await fresh.recover(async () => {
    removals++;
  });
  assert.equal(removals, 1);
});
