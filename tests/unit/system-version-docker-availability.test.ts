import assert from "node:assert/strict";
import fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import os from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";
import { NextRequest } from "next/server";

Object.assign(process.env, { NODE_ENV: "test" });
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-docker-availability-"));
process.env.DATA_DIR = dataDir;

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { PROJECT_ROOT } = await import("../../src/lib/system/autoUpdate.ts");
const { clearLatestVersionCache, resolveDistTagsCached, resolveLatestVersionCached } =
  await import("../../src/lib/system/versionCheck.ts");
const { APP_CONFIG } = await import("../../src/shared/constants/appConfig.ts");

const newerVersion = `${Number(APP_CONFIG.version.split(".")[0]) + 1}.0.0`;
const existsSync = fs.existsSync;
const hubManifest = `https://registry-1.docker.io/v2/cheaperinference/omniroute/manifests/${newerVersion}`;
const ghcrManifest = `https://ghcr.io/v2/cheaper-inference/omniroute/manifests/${newerVersion}`;
const tokenEndpoints = new Map([
  [
    "https://auth.docker.io/token?service=registry.docker.io&scope=repository%3Acheaperinference%2Fomniroute%3Apull",
    "hub-token",
  ],
  [
    "https://ghcr.io/token?service=ghcr.io&scope=repository%3Acheaper-inference%2Fomniroute%3Apull",
    "ghcr-token",
  ],
]);

test.before(async () => {
  await updateSettings({ requireLogin: false });
});

test.after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

test.beforeEach(() => clearLatestVersionCache());

async function getVersionBody() {
  const { GET } = await import("../../src/app/api/system/version/route.ts");
  const response = await GET(new NextRequest("http://localhost:20128/api/system/version"));
  assert.equal(response.status, 200);
  return (await response.json()) as Record<string, unknown>;
}

function setInstallMode(t: TestContext, mode: "docker-image" | "docker-trigger" | "npm") {
  process.env.AUTO_UPDATE_MODE = "npm";
  process.env.OMNIROUTE_CONTAINER = mode === "npm" ? "0" : "1";
  process.env.OMNIROUTE_NO_UPDATE_NOTIFIER = "";
  process.env.DOCKER_UPDATE_TRIGGER_FILE = mode === "docker-trigger" ? "update.request" : "";
  process.env.pm_exec_path =
    mode === "npm" ? path.join(PROJECT_ROOT, "node_modules/omniroute/bin/omniroute.mjs") : "";
  const gitDir = path.join(PROJECT_ROOT, ".git");
  const gitHead = path.join(gitDir, "HEAD");
  const moduleDir = path.join(PROJECT_ROOT, "src/lib/system");
  t.mock.method(fs, "existsSync", (candidate: fs.PathLike) => {
    if (
      candidate === gitDir ||
      candidate === gitHead ||
      (mode === "npm" && candidate === moduleDir)
    ) {
      return false;
    }
    return existsSync(candidate);
  });
  syncBuiltinESMExports();
  t.after(() => {
    t.mock.restoreAll();
    syncBuiltinESMExports();
  });
}

async function seedLatest(latest = newerVersion) {
  await resolveLatestVersionCached({ lookup: async () => latest });
  await resolveDistTagsCached({ lookup: async () => ({ latest }) });
}

function stubRegistries(t: TestContext, manifestStatus: (url: string) => number) {
  const registryRequests: string[] = [];
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = new URL(input instanceof Request ? input.url : input);
    const address = url.toString();
    if (["auth.docker.io", "registry-1.docker.io", "ghcr.io"].includes(url.hostname)) {
      registryRequests.push(address);
    }
    const token = tokenEndpoints.get(address);
    if (token) return Response.json({ token });
    const expectedToken = address === hubManifest ? "hub-token" : "ghcr-token";
    if (address === hubManifest || address === ghcrManifest) {
      const authorization = new Headers(init?.headers).get("authorization");
      if (init?.method !== "HEAD" || authorization !== `Bearer ${expectedToken}`) {
        return new Response(null, { status: 401 });
      }
      return new Response(null, { status: manifestStatus(address) });
    }
    return new Response(null, { status: 404 });
  });
  return registryRequests;
}

test("Docker update notice waits when npm is ahead of the image registries", async (t) => {
  setInstallMode(t, "docker-image");
  await seedLatest();
  stubRegistries(t, (url) => (url === ghcrManifest ? 404 : 200));

  const body = await getVersionBody();

  assert.equal(body.channel, "docker-image");
  assert.equal(body.updateAvailable, false, "an npm release alone cannot update a container");
});

test("Docker shows the update once the exact version is published on both registries", async (t) => {
  setInstallMode(t, "docker-image");
  await seedLatest(`v${newerVersion}`);
  const requests = stubRegistries(t, () => 200);

  const responses = await Promise.all([getVersionBody(), getVersionBody()]);

  for (const body of responses) {
    assert.equal(body.updateAvailable, true);
    assert.equal(body.autoUpdateSupported, false);
    assert.match(String(body.manualUpdateCommand), /docker compose pull omniroute/);
  }
  assert.deepEqual(requests.sort(), [...tokenEndpoints.keys(), hubManifest, ghcrManifest].sort());
});

test("Docker suppresses the notice on a transient registry failure and checks again after the TTL", async (t) => {
  setInstallMode(t, "docker-image");
  let now = Date.now();
  t.mock.method(Date, "now", () => now);
  await seedLatest();
  let registryOffline = true;
  stubRegistries(t, (url) => {
    if (registryOffline && url === hubManifest) throw new Error("registry temporarily offline");
    return 200;
  });

  assert.equal((await getVersionBody()).updateAvailable, false);
  registryOffline = false;
  assert.equal((await getVersionBody()).updateAvailable, false);
  now += 5 * 60_000;
  assert.equal((await getVersionBody()).updateAvailable, true);
});

test("Docker trigger notices also wait for the published image", async (t) => {
  setInstallMode(t, "docker-trigger");
  await seedLatest();
  stubRegistries(t, () => 404);

  const body = await getVersionBody();
  assert.equal(body.channel, "docker-trigger");
  assert.equal(body.updateAvailable, false);
});

test("Docker skips registry queries when the npm version is a prerelease", async (t) => {
  setInstallMode(t, "docker-image");
  await seedLatest(`${newerVersion}-rc.1`);
  const requests = stubRegistries(t, () => 200);

  assert.equal((await getVersionBody()).updateAvailable, false);
  assert.deepEqual(requests, []);
});

test("Docker skips registry queries when the operator opts out", async (t) => {
  setInstallMode(t, "docker-image");
  await seedLatest();
  process.env.OMNIROUTE_NO_UPDATE_NOTIFIER = "1";
  const requests = stubRegistries(t, () => 200);

  const body = await getVersionBody();
  assert.equal(body.updateAvailable, false);
  assert.equal(body.updateCheckDisabled, true);
  assert.deepEqual(requests, []);
});

test("npm still reports the update without contacting Docker registries", async (t) => {
  setInstallMode(t, "npm");
  await seedLatest();
  const requests = stubRegistries(t, () => 200);

  const body = await getVersionBody();
  assert.equal(body.channel, "npm");
  assert.equal(body.latest, newerVersion);
  assert.equal(body.updateAvailable, true);
  assert.deepEqual(requests, []);
});
