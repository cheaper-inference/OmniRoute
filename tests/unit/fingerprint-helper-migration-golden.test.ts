/**
 * The Rosebud caller scope, binding file names and job ids and the sticky session id moved
 * from inline createHash("sha256") calls to opaqueTokenFingerprint(). The values below were
 * computed with the inline code before the move: they are persisted (file names, job ids) or
 * shared across restarts (session ids), so the helper must reproduce them exactly.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  rosebudImageBinding,
  scopedRosebudKey,
} from "../../open-sse/services/rosebud/imageBinding.ts";
import { RosebudRuntime } from "../../open-sse/services/rosebud/runtime.ts";
import type { RosebudRunner } from "../../open-sse/services/rosebud/cli.ts";
import { rosebudModel } from "../../open-sse/services/rosebud/catalog.ts";
import { generateSessionId } from "../../open-sse/services/sessionManager.ts";

const model = rosebudModel.parse({
  id: "test-image",
  name: "Test",
  category: "image",
  inputs: [{ name: "prompt", type: "string", required: true, max_length: 50 }],
  output_formats: ["png"],
  price: { credits: 250 },
});

const runner: RosebudRunner = async (_profile, args) => {
  if (args[1] === "models") return { models: [model] };
  if (args[1] === "quote") return { credits: 250 };
  if (args[1] === "create")
    return { id: "remote-job", status: "running", credits: 250, charged_credits: 250 };
  if (args[1] === "status")
    return {
      id: "remote-job",
      status: "succeeded",
      asset: { id: "asset" },
      credits: 250,
      charged_credits: 250,
    };
  return {};
};

async function withRosebudDir(run: (dir: string) => Promise<void>) {
  const dir = await mkdtemp(join(tmpdir(), "rosebud-golden-"));
  const previous = process.env.ROSEBUD_DATA_DIR;
  process.env.ROSEBUD_DATA_DIR = dir;
  try {
    await run(dir);
  } finally {
    if (previous === undefined) delete process.env.ROSEBUD_DATA_DIR;
    else process.env.ROSEBUD_DATA_DIR = previous;
    await rm(dir, { recursive: true, force: true });
  }
}

test("scopedRosebudKey keeps the historical caller-<sha256> value", () => {
  assert.equal(
    scopedRosebudKey("key-a", "idem-1"),
    "caller-e53f3a67df3d1150e101031117f8c289a9dde33208cbcea0f4da04f52787fd4a"
  );
});

test("image bindings keep their historical file name and body fingerprint", async () => {
  await withRosebudDir(async (dir) => {
    const bound = await rosebudImageBinding(
      "key-a",
      "idem-1",
      { prompt: "x", n: 1 },
      null,
      "conn-1"
    );
    assert.equal(bound, "conn-1");
    const files = await readdir(join(dir, "image-bindings"));
    assert.deepEqual(files, [
      "e53f3a67df3d1150e101031117f8c289a9dde33208cbcea0f4da04f52787fd4a.json",
    ]);
    const saved = JSON.parse(await readFile(join(dir, "image-bindings", files[0]), "utf8"));
    assert.equal(
      saved.fingerprint,
      "e62ac8c21435660091ff98dc3d000c62dd4494dbb4d7663ebc833409ebc87d5c"
    );
  });
});

test("Rosebud job ids keep their historical value for the same profile and key", async () => {
  await withRosebudDir(async () => {
    const job = await new RosebudRuntime(runner).generate("account-a", {
      model: "test-image",
      input: { prompt: "sprite" },
      idempotencyKey: "one",
    });
    assert.equal(job.id, "863fd0e71412810608e0ae07c8412a6ad09d83f093abdab55803a4233b873f48");
  });
});

test("sticky session ids keep their historical value", () => {
  const body = {
    model: "gpt-4",
    messages: [
      { role: "system", content: "You are terse." },
      { role: "user", content: "hi there" },
    ],
    tools: [{ type: "function", function: { name: "b_tool" } }, { name: "a_tool" }],
  };
  assert.equal(
    generateSessionId(body, { provider: "openai", connectionId: "conn-1" }),
    "d88426d96f354f53"
  );
  assert.equal(
    generateSessionId({ model: "gpt-4", messages: [{ role: "user", content: "hi" }] }),
    "fb27f602512a5267"
  );
});
