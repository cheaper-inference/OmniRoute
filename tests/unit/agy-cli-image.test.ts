import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { CALL_LOG_SETTLE_TIMEOUT_MS } from "../helpers/callLogSettle.ts";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-agy-image-test-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.OMNIROUTE_AGY_AUTOINSTALL = "0";
const { buildAgyImagePrompt, handleAgyCliImageGeneration, isAgyRasterImageBuffer } =
  await import("../../open-sse/handlers/imageGeneration/providers/agyCliImage.ts");

const localRequest = {
  provider: "agy-acp",
  model: "gemini-3.1-flash-image",
  peerLocality: "loopback",
  body: { prompt: "a red square" },
};
const noLookup = {
  ensureAgyBinary: async () => assert.fail("Request should stop before CLI discovery"),
};

test.after(async () => {
  const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
  const { resetDbInstance } = await import("../../src/lib/db/core.ts");
  try {
    assert.equal(await waitForCallLogSaves(CALL_LOG_SETTLE_TIMEOUT_MS), true);
  } finally {
    resetDbInstance();
    rmSync(dataDir, { recursive: true, force: true, maxRetries: 5 });
  }
});

test("the prompt names the exact output path and carries the size hint", () => {
  const prompt = buildAgyImagePrompt("a red square", "C:\\tmp\\out.png", "512x512");
  assert.match(prompt, /C:\\tmp\\out\.png/);
  assert.match(prompt, /512x512/);
  assert.match(prompt, /ONE image/);
});

async function raster(format: "png" | "jpeg"): Promise<Buffer> {
  const { default: sharp } = await import("sharp");
  return sharp({ create: { width: 2, height: 2, channels: 3, background: "#dd3311" } })
    .toFormat(format)
    .toBuffer();
}

test("only complete PNG and JPEG images count as rasters", async () => {
  for (const format of ["png", "jpeg"] as const) {
    const bytes = await raster(format);
    assert.equal(await isAgyRasterImageBuffer(bytes), true, format);
    assert.equal(await isAgyRasterImageBuffer(bytes.subarray(0, format === "png" ? 8 : 4)), false);
    assert.equal(
      await isAgyRasterImageBuffer(bytes.subarray(0, Math.floor(bytes.length / 2))),
      false
    );
  }
  assert.equal(await isAgyRasterImageBuffer(Buffer.from("<svg>")), false);
});

test("only loopback requests reach CLI discovery", async () => {
  for (const peerLocality of ["remote", "lan", null, undefined]) {
    const result = await handleAgyCliImageGeneration({ ...localRequest, peerLocality }, noLookup);
    assert.ok("status" in result);
    assert.equal(result.status, 403);
  }
});

test("an old Windows ACP home must be reconnected before image generation", async (t) => {
  if (process.platform !== "win32") return t.skip("Windows migration");
  const credentials = { providerSpecificData: { agyHome: "01230123" } };
  const result = await handleAgyCliImageGeneration({ ...localRequest, credentials }, noLookup);
  assert.ok("status" in result);
  assert.equal(result.status, 409);
});

test("cancelled requests and missing prompts stop before installation", async () => {
  const cancelled = await handleAgyCliImageGeneration(
    { ...localRequest, signal: AbortSignal.abort() },
    noLookup
  );
  assert.ok("status" in cancelled);
  assert.equal(cancelled.status, 499);
  const invalid = await handleAgyCliImageGeneration({ ...localRequest, body: {} }, noLookup);
  assert.ok("status" in invalid);
  assert.equal(invalid.status, 400);
});

test("host lookup honors opt-out and sanitizes install failures", async () => {
  let calls = 0;
  const missing = await handleAgyCliImageGeneration(localRequest, {
    ensureAgyBinary: async () => {
      calls++;
      return null;
    },
  });
  assert.equal(calls, 1);
  assert.ok("status" in missing);
  assert.equal(missing.status, 501);
  const failed = await handleAgyCliImageGeneration(localRequest, {
    ensureAgyBinary: async () => {
      throw new Error("agy installation failed: disk full access_token=fixture-sensitive-value");
    },
  });
  assert.ok("status" in failed);
  assert.equal(failed.status, 502);
  assert.match(String(failed.error), /disk full/);
  assert.doesNotMatch(String(failed.error), /fixture-sensitive-value/);
});

test("cancellation stops waiting for a shared installation", { timeout: 5000 }, async () => {
  const controller = new AbortController();
  const pending = Promise.withResolvers<string | null>();
  try {
    const result = await handleAgyCliImageGeneration(
      { ...localRequest, signal: controller.signal },
      {
        ensureAgyBinary: () => {
          queueMicrotask(() => controller.abort());
          return pending.promise;
        },
      }
    );
    assert.ok("status" in result);
    assert.equal(result.status, 499);
  } finally {
    pending.resolve(null);
  }
});

test(
  "local CLI returns only raster data and cleans up after success and failure",
  {
    skip: process.platform === "win32" && "The fixture uses a POSIX executable",
  },
  async (t) => {
    const { chmod, mkdtemp, readFile, readdir, rm, writeFile } = await import("node:fs/promises");
    const fixture = await mkdtemp(join(tmpdir(), "omniroute-agy-fixture-"));
    const png = (await raster("png")).toString("base64");
    const originalTimeout = process.env.AGY_IMG_TIMEOUT_MS;
    const originalPath = process.env.PATH;
    const originalTmp = process.env.TMPDIR;
    t.after(async () => {
      if (originalTimeout === undefined) delete process.env.AGY_IMG_TIMEOUT_MS;
      else process.env.AGY_IMG_TIMEOUT_MS = originalTimeout;
      if (originalPath === undefined) delete process.env.PATH;
      else process.env.PATH = originalPath;
      if (originalTmp === undefined) delete process.env.TMPDIR;
      else process.env.TMPDIR = originalTmp;
      await rm(fixture, { recursive: true, force: true });
    });
    const binary = join(fixture, "mock-agy");
    const marker = join(fixture, "calls");
    await writeFile(
      binary,
      `#!${process.execPath}
const fs = require("node:fs");
const args = process.argv.slice(2);
if (args[0] !== "-p" || args.length !== 6 || !args[1].includes(process.cwd())) process.exit(2);
fs.appendFileSync(${JSON.stringify(marker)}, args.at(-1)+" ");
if (args[1].includes("invalid raster")) fs.writeFileSync("out.png","not an image");
else if (args[1].includes("wait here")) setTimeout(() => {}, 2000);
else fs.writeFileSync("out.png", Buffer.from(${JSON.stringify(png)}, "base64"));
`
    );
    await chmod(binary, 0o700);
    process.env.AGY_IMG_TIMEOUT_MS = "900000";
    process.env.PATH = fixture;
    process.env.TMPDIR = fixture;
    const run = (prompt: string, n = 1, timeout_ms?: number) =>
      handleAgyCliImageGeneration(
        { ...localRequest, body: { prompt, n, timeout_ms } },
        { ensureAgyBinary: async () => binary }
      );
    const images = await run("a bird", 2);
    assert.ok("data" in images);
    assert.deepEqual(
      images.data.data,
      Array.from({ length: 2 }, () => ({ b64_json: png, revised_prompt: "a bird" }))
    );
    const smaller = await run("a shorter timeout", 1, 5000);
    assert.ok("data" in smaller);
    assert.equal(await readFile(marker, "utf8"), "300s 300s 5s ");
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
