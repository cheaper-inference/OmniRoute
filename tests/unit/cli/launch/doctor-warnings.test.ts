import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";

import { createPlan, defineAdapter, LaunchError } from "../../../../bin/cli/launch/contract.mjs";
import { runLaunch } from "../../../../bin/cli/launch/core/pipeline.mjs";

type Check = { name: string; status: string; message: string };

async function diagnose(
  t: TestContext,
  mode: "offline" | "plan" | "version" | "catalog" | "empty"
) {
  const root = mkdtempSync(join(tmpdir(), "launch-doctor-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const adapter = defineAdapter({
    contract: { major: 1, minor: 1 },
    id: "sample",
    displayName: "Sample",
    binaries: ["sample"],
    capabilities: {
      protocol: "openai-chat",
      modelList: { strategy: "inject", view: { name: "sample", filter: {}, order: "catalog" } },
      model: "optional",
      install: { commands: { any: ["sample"] } },
      supportsProfile: false,
      platforms: ["linux", "darwin", "win32"],
      tier: "core",
      versionGate: { args: ["--version"], pattern: "(\\d+\\.\\d+\\.\\d+)", min: "1.0.0" },
    },
    plan(ctx) {
      if (mode === "plan") throw new LaunchError("ConfigConflict", "incompatible settings");
      return createPlan("sample", {
        argv: [],
        modelList: { strategy: "inject", viewHash: ctx.view.hash, injected: ctx.view.rows.length },
      });
    },
    diagnose: () => [
      { kind: "env-absent", key: "SAMPLE_OVERRIDE", why: "override", severity: "error" },
    ],
  });
  const output: string[] = [];
  const outcome = await runLaunch(
    "sample",
    { doctor: true, json: true, start: false },
    {
      registry: { get: () => adapter, list: () => [adapter], aliasesOf: () => [] },
      env: { PATH: "", HOME: root },
      dataDir: root,
      homeDir: root,
      cwd: root,
      isTTY: false,
      stdout: { write: (chunk: string) => output.push(chunk) },
      stderr: { write: () => true },
      loadPreferences: () => ({}),
      probeHealth: async () => mode === "catalog" || mode === "empty",
      fetchConnectedProviders: async () => ({ ok: true, prefixes: ["sample"] }),
      fetch: async () =>
        mode === "catalog" ? new Response(null, { status: 500 }) : Response.json({ data: [] }),
      resolveBinary: async () => ({ command: "sample", shell: false }),
      probeTool: async () => {
        if (mode === "version") throw new LaunchError("ToolVersionTooOld", "upgrade sample");
        return { version: undefined, features: {}, warnings: [] };
      },
    }
  );
  const checks: Check[] = JSON.parse(output.join("")).checks;
  return { code: outcome.exitCode, checks };
}

test("doctor warns about an offline local gateway and unknown version without failing", async (t) => {
  const { code, checks } = await diagnose(t, "offline");
  assert.deepEqual(
    checks.map(({ name, status }) => [name, status]),
    [
      ["gateway", "warn"],
      ["binary", "pass"],
      ["version", "warn"],
      ["plan", "pass"],
      ["env-absent", "pass"],
    ]
  );
  assert.equal(checks.find((c) => c.name === "version")?.message, "unknown");
  assert.equal(code, 0);
});

for (const mode of ["plan", "version"] as const) {
  test("doctor continues adapter diagnostics after a " + mode + " failure", async (t) => {
    const { code, checks } = await diagnose(t, mode);
    assert.equal(code, 69);
    assert.deepEqual(
      checks.filter((c) => c.status === "fail"),
      [
        {
          name: mode,
          status: "fail",
          message: mode === "plan" ? "incompatible settings" : "upgrade sample",
        },
      ]
    );
    assert.equal(checks.at(-1)?.name, "env-absent");
    assert.equal(checks.at(-1)?.status, "pass");
  });
}

for (const mode of ["catalog", "empty"] as const) {
  test("doctor distinguishes missing models from a failed catalog request: " + mode, async (t) => {
    const { code, checks } = await diagnose(t, mode);
    assert.equal(code, 69);
    assert.deepEqual(
      checks.filter((c) => c.status === "fail").map((c) => c.name),
      ["catalog", "view"]
    );
    const message = checks.find((c) => c.name === "catalog")?.message ?? "";
    if (mode === "empty") assert.equal(message, "0 models");
    else assert.match(message, /500/);
  });
}
