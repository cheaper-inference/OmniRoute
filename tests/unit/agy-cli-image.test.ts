import test from "node:test";
import assert from "node:assert/strict";

import {
  buildAgyImagePrompt,
  handleAgyCliImageGeneration,
  isAgyRasterImageBuffer,
} from "../../open-sse/handlers/imageGeneration/providers/agyCliImage.ts";

test("the prompt names the exact output path and carries the size hint", () => {
  const prompt = buildAgyImagePrompt("a red square", "C:\\tmp\\out.png", "512x512");
  assert.match(prompt, /C:\\tmp\\out\.png/);
  assert.match(prompt, /512x512/);
  assert.match(prompt, /ONE image/);
});

test("only PNG/JPEG magic counts as a raster", () => {
  assert.equal(
    isAgyRasterImageBuffer(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
    true
  );
  assert.equal(isAgyRasterImageBuffer(Buffer.from([0xff, 0xd8, 0xff, 0xe0])), true);
  assert.equal(isAgyRasterImageBuffer(Buffer.from("<svg>")), false);
});

test("a remote caller is refused before any spawn", async () => {
  const result = await handleAgyCliImageGeneration({
    model: "gemini-3.1-flash-image",
    provider: "agy-acp",
    body: { prompt: "a red square" },
    credentials: null,
    peerLocality: "remote",
  });
  assert.equal(result.success, false);
  assert.ok("status" in result);
  assert.equal(result.status, 403);
});

test("a missing prompt is refused", async () => {
  const result = await handleAgyCliImageGeneration({
    model: "gemini-3.1-flash-image",
    provider: "agy-acp",
    body: {},
    credentials: null,
    peerLocality: "loopback",
  });
  assert.equal(result.success, false);
  assert.ok("status" in result);
  assert.equal(result.status, 400);
});

test("the local action refuses a LAN request and a missing locality", async () => {
  for (const peerLocality of ["lan", null, undefined]) {
    const result = await handleAgyCliImageGeneration({
      model: "gemini-3.1-flash-image",
      provider: "agy-acp",
      body: { prompt: "a red square" },
      credentials: null,
      peerLocality,
    });
    assert.equal(result.success, false);
    assert.ok("status" in result);
    assert.equal(result.status, 403);
  }
});

test(
  "local CLI returns only raster data and cleans up after success and failure",
  {
    skip: process.platform === "win32" && "The fixture uses a POSIX executable",
  },
  async (t) => {
    const { chmod, mkdtemp, readFile, readdir, rm, writeFile } = await import("node:fs/promises");
    const { tmpdir } = await import("node:os");
    const { join } = await import("node:path");
    const fixture = await mkdtemp(join(tmpdir(), "omniroute-agy-fixture-"));
    const originalPath = process.env.PATH;
    const originalTmp = process.env.TMPDIR;
    t.after(async () => {
      if (originalPath === undefined) delete process.env.PATH;
      else process.env.PATH = originalPath;
      if (originalTmp === undefined) delete process.env.TMPDIR;
      else process.env.TMPDIR = originalTmp;
      await rm(fixture, { recursive: true, force: true });
    });
    const binary = join(fixture, "agy");
    const marker = join(fixture, "calls");
    await writeFile(
      binary,
      `#!${process.execPath}
const fs = require("node:fs");
const args = process.argv.slice(2);
if (args[0] !== "-p" || args.length !== 6 || !args[1].includes(process.cwd())) process.exit(2);
fs.appendFileSync(${JSON.stringify(marker)}, "1");
if (args[1].includes("invalid raster")) fs.writeFileSync("out.png","not an image");
else if (args[1].includes("wait here")) setTimeout(() => {}, 2000);
else fs.writeFileSync("out.png", Buffer.from([137,80,78,71,13,10,26,10]));
`
    );
    await chmod(binary, 0o700);
    process.env.PATH = fixture;
    process.env.TMPDIR = fixture;
    const run = (prompt: string, n = 1, timeout_ms = 5000) =>
      handleAgyCliImageGeneration({
        provider: "agy-acp",
        model: "gemini-3.1-flash-image",
        peerLocality: "loopback",
        body: { prompt, n, timeout_ms },
      });
    const images = await run("a bird", 2);
    assert.ok("data" in images);
    assert.deepEqual(
      images.data.data,
      Array.from({ length: 2 }, () => ({ b64_json: "iVBORw0KGgo=", revised_prompt: "a bird" }))
    );
    assert.equal(await readFile(marker, "utf8"), "11");
    const failed = await run("invalid raster");
    assert.ok("status" in failed);
    assert.equal(failed.status, 502);
    const timeout = await run("wait here", 1, 50);
    assert.ok("status" in timeout);
    assert.equal(timeout.status, 504);
    await rm(binary);
    const missing = await run("no program");
    assert.ok("status" in missing);
    assert.equal(missing.status, 501);
    assert.deepEqual(await readdir(fixture), ["calls"]);
  }
);
