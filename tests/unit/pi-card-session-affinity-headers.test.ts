/**
 * With SESSION_AFFINITY_EXTRA_CLIENT_HEADERS_ENABLED on, the Pi card writes the compat keys that make
 * Pi send its session id as an x-session-id header. OmniRoute reads that header as the session
 * key. With the flag off the written provider entry is exactly what it was before. A compat key
 * set by hand in models.json wins. Runs against a temp PI_CODING_AGENT_DIR.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fsp from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { pathToFileURL } from "node:url";

const FLAG = "SESSION_AFFINITY_EXTRA_CLIENT_HEADERS_ENABLED";
const routePath = path.join(process.cwd(), "src/app/api/cli-tools/pi-settings/route.ts");
const TMP_ROOT = path.join(os.tmpdir(), "omniroute-pi-card-session-affinity-test");
const originalEnv = { ...process.env };
const tempDirs = new Set<string>();

async function apply(seed?: unknown) {
  await fsp.mkdir(TMP_ROOT, { recursive: true });
  const dir = await fsp.mkdtemp(path.join(TMP_ROOT, "pi-"));
  tempDirs.add(dir);
  process.env.PI_CODING_AGENT_DIR = dir;
  if (seed) await fsp.writeFile(path.join(dir, "models.json"), JSON.stringify(seed), "utf-8");
  const { POST } = await import(`${pathToFileURL(routePath).href}?case=${Math.random()}`);
  const response = await POST(
    new Request("http://localhost:20128/api/cli-tools/pi-settings", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        baseUrl: "http://127.0.0.1:20128",
        apiKey: "sk-test",
        model: "auto/best-coding",
      }),
    })
  );
  assert.equal(response.status, 200);
  const written = JSON.parse(await fsp.readFile(path.join(dir, "models.json"), "utf-8"));
  return written.providers.omniroute as Record<string, unknown>;
}

test.beforeEach(() => {
  process.env.OMNIROUTE_CONTAINER = "0";
  delete process.env.OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE;
  delete process.env[FLAG];
});

test.afterEach(() => {
  for (const key of Object.keys(process.env)) {
    if (!(key in originalEnv)) delete process.env[key];
  }
  Object.assign(process.env, originalEnv);
});

test.after(async () => {
  try {
    const { resetDbInstance } = await import("../../src/lib/db/core.ts");
    resetDbInstance();
  } catch {
    // the DB was never opened
  }
  for (const dir of tempDirs) await fsp.rm(dir, { recursive: true, force: true });
});

test("flag off: the provider entry has no compat block", async () => {
  const provider = await apply();
  assert.equal("compat" in provider, false);
});

test("flag on: the provider entry makes Pi send x-session-id", async () => {
  process.env[FLAG] = "true";
  const provider = await apply();
  assert.deepEqual(provider.compat, {
    sendSessionAffinityHeaders: true,
    sessionAffinityFormat: "openrouter",
  });
  assert.equal(provider.omnirouteManaged, true);
});

test("flag on: a compat key set by hand wins and unrelated compat keys stay", async () => {
  process.env[FLAG] = "true";
  const provider = await apply({
    providers: {
      omniroute: {
        baseUrl: "http://127.0.0.1:20128/v1",
        api: "openai-completions",
        apiKey: "sk-old",
        omnirouteManaged: true,
        compat: { sendSessionAffinityHeaders: false, promptCacheKeyMode: "enabled" },
        models: [{ id: "auto/best-coding", name: "OmniRoute best-coding" }],
      },
    },
  });
  assert.deepEqual(provider.compat, {
    sendSessionAffinityHeaders: false,
    sessionAffinityFormat: "openrouter",
    promptCacheKeyMode: "enabled",
  });
});

test("flag off: a hand-set compat block is left exactly as it was", async () => {
  const compat = { promptCacheKeyMode: "enabled" };
  const provider = await apply({
    providers: {
      omniroute: {
        baseUrl: "http://127.0.0.1:20128/v1",
        api: "openai-completions",
        apiKey: "sk-old",
        omnirouteManaged: true,
        compat,
        models: [{ id: "auto/best-coding", name: "OmniRoute best-coding" }],
      },
    },
  });
  assert.deepEqual(provider.compat, compat);
});
