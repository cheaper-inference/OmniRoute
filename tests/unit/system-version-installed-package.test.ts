import assert from "node:assert/strict";
import { mkdir, mkdtemp, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { NextRequest } from "next/server";
import { APP_CONFIG } from "@/shared/constants/appConfig";

test("version check reads a replaced npm package while the previous build is still running", async (t) => {
  const fixture = await mkdtemp(path.join(process.env.DATA_DIR!, "installed-version-"));
  const originalDir = process.cwd();
  const packageDir = path.join(fixture, "node_modules", "omniroute");
  const runtimeDir = path.join(packageDir, "dist");
  const originalEntry = process.argv[1];

  const writePackage = async (version: string) => {
    await mkdir(runtimeDir, { recursive: true });
    const manifest = JSON.stringify({ name: "omniroute", version });
    await writeFile(path.join(packageDir, "package.json"), manifest);
    await writeFile(path.join(runtimeDir, "package.json"), manifest);
  };

  t.after(async () => {
    process.chdir(originalDir);
    process.argv[1] = originalEntry;
    await rm(fixture, { recursive: true, force: true });
  });
  t.mock.method(globalThis, "fetch", async () => new Response(null, { status: 404 }));

  const current = APP_CONFIG.version;
  const latest = `${Number(current.split(".")[0]) + 1}.0.0`;
  await writePackage(current);
  process.chdir(runtimeDir);
  process.argv[1] = path.join(runtimeDir, "server-ws.mjs");

  const { resetDbInstance } = await import("@/lib/db/core");
  const { updateSettings } = await import("@/lib/db/settings");
  const { clearLatestVersionCache, resolveDistTagsCached, resolveLatestVersionCached } =
    await import("@/lib/system/versionCheck");
  t.after(() => {
    resetDbInstance();
    clearLatestVersionCache();
  });
  await updateSettings({ requireLogin: false, setupComplete: true });
  await resolveLatestVersionCached({ lookup: async () => latest });
  await resolveDistTagsCached({ lookup: async () => ({ latest }) });

  const { GET } = await import("@/app/api/system/version/route");
  const url = "http://localhost:20128/api/system/version";
  const before = await GET(new NextRequest(url));
  assert.equal(before.status, 200);
  const beforeBody = await before.json();
  assert.equal(beforeBody.channel, "npm");
  assert.equal(beforeBody.updateAvailable, true);
  assert.equal(beforeBody.installedVersion, current);
  assert.equal(beforeBody.restartRequired, false);

  // npm can replace the whole directory while the process still has the old cwd open.
  await rename(packageDir, path.join(fixture, "retired-package"));
  await writePackage(latest);

  const after = await GET(new NextRequest(url));
  assert.equal(after.status, 200);
  const body = await after.json();
  assert.equal(body.current, current);
  assert.equal(body.latest, latest);
  assert.equal(body.updateAvailable, false);
  assert.equal(body.installedVersion, latest);
  assert.equal(body.restartRequired, true);
  assert.notEqual(after.headers.get("etag"), before.headers.get("etag"));

  await writeFile(path.join(packageDir, "package.json"), "{invalid");
  const fallback = await GET(new NextRequest(url));
  assert.equal(fallback.status, 200);
  const fallbackBody = await fallback.json();
  assert.equal(fallbackBody.current, current);
  assert.equal(fallbackBody.installedVersion, null);
  assert.equal(fallbackBody.restartRequired, false);
  assert.equal(fallbackBody.updateAvailable, true);
});
