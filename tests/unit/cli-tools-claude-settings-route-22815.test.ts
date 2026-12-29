/**
 * #22815 — the dashboard's Claude Code card counted any `env.ANTHROPIC_BASE_URL` as OmniRoute
 * (`hasOmniRoute`), including the user's own provider URL.
 *
 * Drives the real claude-settings route against a temporary HOME and DATA_DIR:
 *   - GET reports hasOmniRoute=false for the user's own provider URL
 *   - GET reports hasOmniRoute=true for OmniRoute on loopback
 *   - POST (the card's Apply) records a remote gateway URL, and GET then counts it
 *
 * The auth guard and last-configured bookkeeping open the SQLite singleton, so
 * resetDbInstance() runs in test.after (AGENTS.md → "Database handles in tests").
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const tempDirs: string[] = [];
const tempDir = (prefix: string) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
};

const originalEnv = { ...process.env };
process.env.DATA_DIR = tempDir("omniroute-claude-route-22815-data-");
process.env.CLI_ALLOW_CONFIG_WRITES = "true";
process.env.OMNIROUTE_CONTAINER = "0";
delete process.env.CLI_CONFIG_HOME;

// GET answers "not installed" without a runnable `claude`: a stub that prints a version.
const stubDir = tempDir("omniroute-claude-stub-bin-");
process.env.CLI_CLAUDE_BIN = path.join(stubDir, "claude");
fs.writeFileSync(process.env.CLI_CLAUDE_BIN, '#!/bin/sh\necho "2.0.0 (Claude Code)"\n', {
  mode: 0o755,
});

const routePath = path.join(process.cwd(), "src/app/api/cli-tools/claude-settings/route.ts");
const { GET, POST } = await import(pathToFileURL(routePath).href);

test.after(async () => {
  try {
    const { resetDbInstance } = await import("../../src/lib/db/core.ts");
    resetDbInstance();
  } catch {
    // the DB was never opened
  }
  for (const key of Object.keys(process.env)) {
    if (!(key in originalEnv)) delete process.env[key];
  }
  Object.assign(process.env, originalEnv);
  for (const dir of tempDirs) fs.rmSync(dir, { recursive: true, force: true });
});

/** A fresh HOME holding ~/.claude/settings.json with `env`; returns the settings path. */
function homeWithSettings(env: Record<string, string>) {
  const home = tempDir("omniroute-claude-route-22815-home-");
  process.env.HOME = home;
  process.env.USERPROFILE = home;
  const settingsPath = path.join(home, ".claude", "settings.json");
  fs.mkdirSync(path.dirname(settingsPath), { recursive: true });
  fs.writeFileSync(settingsPath, JSON.stringify({ env }, null, 2));
  return settingsPath;
}

const request = (method: string, body?: unknown) =>
  new Request("http://localhost:20128/api/cli-tools/claude-settings", {
    method,
    headers: { "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

async function hasOmniRoute() {
  const response = await GET(request("GET"));
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.runnable, true, `stub claude must be runnable: ${JSON.stringify(body)}`);
  return body.hasOmniRoute;
}

test("GET: the user's own provider URL is not OmniRoute", async () => {
  homeWithSettings({
    ANTHROPIC_BASE_URL: "https://api.my-provider.example",
    ANTHROPIC_AUTH_TOKEN: "sk-my-provider",
  });
  assert.equal(await hasOmniRoute(), false);
});

test("GET: OmniRoute on loopback is OmniRoute", async () => {
  homeWithSettings({ ANTHROPIC_BASE_URL: "http://localhost:20128" });
  assert.equal(await hasOmniRoute(), true);
});

test("POST records the gateway URL it writes, so GET counts a remote gateway", async () => {
  const settingsPath = homeWithSettings({ ANTHROPIC_BASE_URL: "https://api.my-provider.example" });
  const gateway = "https://omniroute-22815.example";

  const response = await POST(request("POST", { env: { ANTHROPIC_BASE_URL: `${gateway}/` } }));

  assert.equal(response.status, 200, JSON.stringify(await response.clone().json()));
  const written = JSON.parse(fs.readFileSync(settingsPath, "utf8"));
  assert.equal(written.env.ANTHROPIC_BASE_URL, gateway);
  assert.equal(await hasOmniRoute(), true);

  // The provider URL from before Apply was never recorded: it still is not OmniRoute.
  homeWithSettings({ ANTHROPIC_BASE_URL: "https://api.my-provider.example" });
  assert.equal(await hasOmniRoute(), false);
});
