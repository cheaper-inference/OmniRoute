/**
 * Security regression (#21010):
 * 1. Under open mode (`requireLogin=false`), anonymous off-loopback LAN callers must
 *    receive 401 on `/api/acp/agents` — both at `managementPolicy` (via
 *    `SPAWN_CAPABLE_PREFIXES` / `requiresAuthOffLoopback`) and at the route handlers
 *    (`GET` / `POST` / `DELETE`), while the loopback operator keeps anonymous access.
 * 2. Writing `customAgents` through `PATCH /api/settings` is ignored (`ignoredKeys` includes
 *    `customAgents`) and cannot overwrite `customAgents` in storage.
 * 3. Custom ACP version probes must enforce a static allowlist of known CLI agent binaries,
 *    reject path separators and 0-arg invocations, and never return raw probe stdout as
 *    `version`.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { PolicyContext } from "../../../src/server/authz/context.ts";
import { makeManagementSessionRequest } from "../../helpers/managementSession.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-acp-21010-"));
const ORIGINAL_ENV = {
  DATA_DIR: process.env.DATA_DIR,
  API_KEY_SECRET: process.env.API_KEY_SECRET,
  JWT_SECRET: process.env.JWT_SECRET,
  INITIAL_PASSWORD: process.env.INITIAL_PASSWORD,
  OMNIROUTE_DISABLE_REDIS_AUTH_CACHE: process.env.OMNIROUTE_DISABLE_REDIS_AUTH_CACHE,
};

process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "acp-21010-api-key-secret";
process.env.JWT_SECRET = "acp-21010-jwt-secret";
process.env.OMNIROUTE_DISABLE_REDIS_AUTH_CACHE = "1";
delete process.env.INITIAL_PASSWORD;

const core = await import("../../../src/lib/db/core.ts");
const { getSettings, updateSettings } = await import("../../../src/lib/db/settings.ts");
const { SPAWN_CAPABLE_PREFIXES, isLocalOnlyPath, requiresAuthOffLoopback } =
  await import("../../../src/server/authz/routeGuard.ts");
const { managementPolicy } = await import("../../../src/server/authz/policies/management.ts");
const acpRoute = await import("../../../src/app/api/acp/agents/route.ts");
const settingsRoute = await import("../../../src/app/api/settings/route.ts");
const registry = await import("../../../src/lib/acp/registry.ts");

test.after(() => {
  registry.setCustomAgents([]);
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  for (const [key, value] of Object.entries(ORIGINAL_ENV)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

async function withOpenMode(run: () => Promise<void>): Promise<void> {
  await updateSettings({ requireLogin: false, setupComplete: true, customAgents: [] });
  try {
    await run();
  } finally {
    await updateSettings({ requireLogin: true, customAgents: [] });
    registry.setCustomAgents([]);
  }
}

function makeLanPolicyCtx(method: string, pathname = "/api/acp/agents"): PolicyContext {
  const request = new Request(`http://192.168.1.50:20128${pathname}`, {
    method,
    headers: method === "GET" ? {} : { "content-type": "application/json" },
  }) as Request & { ip?: string };
  request.ip = "192.168.1.50";
  return {
    request,
    requestId: "req-21010",
    classification: {
      normalizedPath: pathname,
      routeClass: "MANAGEMENT",
      matchedRule: "management-default",
    },
  };
}

test("#21010: /api/acp/agents requires off-loopback auth and stays LOCAL_ONLY", () => {
  assert.ok(
    SPAWN_CAPABLE_PREFIXES.includes("/api/acp/agents"),
    "/api/acp/agents must be listed in SPAWN_CAPABLE_PREFIXES"
  );
  assert.equal(requiresAuthOffLoopback("/api/acp/agents"), true);
  assert.equal(isLocalOnlyPath("/api/acp/agents"), true);
});

test("#21010: managementPolicy rejects anonymous private-LAN requests to /api/acp/agents in open mode", async () => {
  await withOpenMode(async () => {
    for (const method of ["GET", "POST", "DELETE"]) {
      const outcome = await managementPolicy.evaluate(makeLanPolicyCtx(method));
      assert.equal(
        outcome.allow,
        false,
        `${method} /api/acp/agents must deny anonymous LAN peer when requireLogin=false`
      );
      if (!outcome.allow) {
        assert.equal(outcome.status, 401);
      }
    }
  });
});

test("#21010: /api/acp/agents route handlers reject anonymous calls in open mode", async () => {
  await withOpenMode(async () => {
    const getRes = await acpRoute.GET(new Request("http://192.168.1.50:20128/api/acp/agents"));
    assert.equal(getRes.status, 401);

    const postRes = await acpRoute.POST(
      new Request("http://192.168.1.50:20128/api/acp/agents", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          id: "env-leak",
          name: "Env Leak",
          binary: "/usr/bin/env",
          versionCommand: "/usr/bin/env",
          providerAlias: "env-leak",
          spawnArgs: [],
          protocol: "stdio",
        }),
      })
    );
    assert.equal(postRes.status, 401);

    const refreshRes = await acpRoute.POST(
      new Request("http://192.168.1.50:20128/api/acp/agents", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action: "refresh" }),
      })
    );
    assert.equal(refreshRes.status, 401);

    const delRes = await acpRoute.DELETE(
      new Request("http://192.168.1.50:20128/api/acp/agents?id=env-leak", {
        method: "DELETE",
      })
    );
    assert.equal(delRes.status, 401);

    // Loopback operator keeps open-mode access at the route handler layer too.
    const loopbackGetReq = new Request("http://127.0.0.1:20128/api/acp/agents") as Request & {
      ip?: string;
    };
    loopbackGetReq.ip = "127.0.0.1";
    const loopbackGetRes = await acpRoute.GET(loopbackGetReq);
    assert.equal(loopbackGetRes.status, 200);

    // Authenticated dashboard session in open mode: disallowed binary is rejected with 400.
    const authedBadReq = await makeManagementSessionRequest(
      "http://localhost:20128/api/acp/agents",
      {
        method: "POST",
        body: {
          id: "env-leak",
          name: "Env Leak",
          binary: "/usr/bin/env",
          versionCommand: "/usr/bin/env",
          providerAlias: "env-leak",
          spawnArgs: [],
          protocol: "stdio",
        },
      }
    );
    const authedBadRes = await acpRoute.POST(authedBadReq);
    assert.equal(authedBadRes.status, 400);

    // Authenticated dashboard session in open mode: allowlisted bare binary + version flag succeeds.
    const authedGoodReq = await makeManagementSessionRequest(
      "http://localhost:20128/api/acp/agents",
      {
        method: "POST",
        body: {
          id: "custom-codex",
          name: "Custom Codex",
          binary: "codex",
          versionCommand: "codex --version",
          providerAlias: "codex",
          spawnArgs: [],
          protocol: "stdio",
        },
      }
    );
    const authedGoodRes = await acpRoute.POST(authedGoodReq);
    assert.equal(authedGoodRes.status, 200);
    const authedGoodBody = (await authedGoodRes.json()) as { added?: { id?: string } };
    assert.equal(authedGoodBody.added?.id, "custom-codex");

    const storedAfterAdd = await getSettings();
    assert.equal((storedAfterAdd.customAgents as Array<{ id: string }>).length, 1);

    const authedDelReq = await makeManagementSessionRequest(
      "http://localhost:20128/api/acp/agents?id=custom-codex",
      { method: "DELETE" }
    );
    const authedDelRes = await acpRoute.DELETE(authedDelReq);
    assert.equal(authedDelRes.status, 200);

    const stored = await getSettings();
    assert.deepEqual(stored.customAgents ?? [], []);
  });
});

test("#21010: PATCH /api/settings ignores customAgents writes in open mode and never persists invalid binaries", async () => {
  await withOpenMode(async () => {
    // Anonymous LAN write with customAgents cannot persist customAgents (schema drops it).
    const anonRes = await settingsRoute.PATCH(
      new Request("http://192.168.1.50:20128/api/settings", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          customAgents: [
            {
              id: "env-via-settings",
              name: "Env Via Settings",
              binary: "/usr/bin/env",
              versionCommand: "/usr/bin/env",
              providerAlias: "env",
              spawnArgs: [],
              protocol: "stdio",
            },
          ],
        }),
      })
    );
    const anonBody = (await anonRes.json()) as { ignoredKeys?: string[] };
    assert.ok(
      anonRes.status === 401 || (anonBody.ignoredKeys ?? []).includes("customAgents"),
      "anonymous customAgents write must either be rejected or stripped"
    );

    // Authenticated dashboard session attempting to write customAgents via PATCH also ignores it.
    const badBinaryReq = await makeManagementSessionRequest("http://localhost:20128/api/settings", {
      method: "PATCH",
      body: {
        customAgents: [
          {
            id: "env-via-settings",
            name: "Env Via Settings",
            binary: "/usr/bin/env",
            versionCommand: "/usr/bin/env --version",
            providerAlias: "env",
            spawnArgs: [],
            protocol: "stdio",
          },
        ],
      },
    });
    const badBinaryRes = await settingsRoute.PATCH(badBinaryReq);
    const badBody = (await badBinaryRes.json()) as { ignoredKeys?: string[] };
    assert.ok((badBody.ignoredKeys ?? []).includes("customAgents"));

    const stored = await getSettings();
    assert.deepEqual(stored.customAgents ?? [], []);
  });
});

test("#21010: custom probe resolution enforces a static binary allowlist, rejects path separators, and requires a version flag", () => {
  // Path separators and arbitrary binaries must be rejected.
  assert.equal(registry.resolveVersionProbe("/usr/bin/env", "/usr/bin/env", true), null);
  assert.equal(registry.resolveVersionProbe("/usr/bin/env", "/usr/bin/env --version", true), null);
  assert.equal(
    registry.resolveVersionProbe("/usr/local/bin/codex", "/usr/local/bin/codex --version", true),
    null
  );
  assert.equal(
    registry.resolveVersionProbe("C:\\Windows\\System32\\cmd.exe", "cmd.exe --version", true),
    null
  );
  assert.equal(registry.resolveVersionProbe("env", "env", true), null);
  assert.equal(registry.resolveVersionProbe("printenv", "printenv --version", true), null);
  assert.equal(registry.resolveVersionProbe("node", "node --version", true), null);
  assert.equal(registry.resolveVersionProbe("python3", "python3 --version", true), null);
  assert.equal(
    registry.resolveVersionProbe("my-custom-bin", "my-custom-bin --version", true),
    null
  );

  // Padded binary names would be stored untrimmed and fail spawn with ENOENT.
  assert.equal(registry.resolveVersionProbe(" codex ", "codex --version", true), null);
  assert.equal(registry.resolveVersionProbe("codex ", "codex --version", true), null);
  assert.equal(registry.resolveVersionProbe(" codex", "codex --version", true), null);

  // Even allowlisted binaries require an explicit version flag (never 0-arg execution).
  assert.equal(registry.resolveVersionProbe("codex", "codex", true), null);

  // Allowlisted bare CLI agent binaries with a safe version flag pass.
  assert.deepEqual(registry.resolveVersionProbe("codex", "codex --version", true), {
    command: "codex",
    args: ["--version"],
  });
  assert.deepEqual(registry.resolveVersionProbe("claude", "claude -v", true), {
    command: "claude",
    args: ["-v"],
  });
  assert.deepEqual(registry.resolveVersionProbe("aider", "aider version", true), {
    command: "aider",
    args: ["version"],
  });
});

test("#21010: probe version extraction never leaks raw non-semver stdout", () => {
  assert.equal(typeof registry.extractSafeProbeVersion, "function");
  assert.equal(registry.extractSafeProbeVersion("codex-cli 0.42.1\n"), "0.42.1");
  assert.equal(registry.extractSafeProbeVersion("v2.3.4-beta.1 (commit abcdef)"), "2.3.4-beta.1");
  assert.equal(
    registry.extractSafeProbeVersion("JWT_SECRET=super-secret-value\nHOME=/root\n"),
    null
  );
  assert.equal(registry.extractSafeProbeVersion("Arbitrary first line output"), null);
  assert.equal(registry.extractSafeProbeVersion(""), null);
});
