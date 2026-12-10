import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const installer = fileURLToPath(new URL("../setup/configure-native.ts", import.meta.url));
const roles = ["planner", "executor", "reviewer"];

function fixture(t) {
  const project = mkdtempSync(join(tmpdir(), "omniroute native setup "));
  t.after(() => rmSync(project, { recursive: true, force: true }));
  const config = join(project, "isolated-config");
  mkdirSync(config);
  mkdirSync(join(project, ".claude"));
  const managed = join(project, "policy.json");
  writeFileSync(managed, "{}");
  const profile = join(project, "capabilities.json");
  writeFileSync(
    profile,
    JSON.stringify({
      profile: {
        profileId: "fixture-native",
        ownerMode: "native",
        revision: 2,
        roles: Object.fromEntries(
          roles.map((role) => [role, { primaryStepId: `step-${role}`, fallbackStepIds: [] }])
        ),
        nativeRoleAliases: Object.fromEntries(roles.map((role) => [role, `combo/cc-${role}`])),
      },
      capabilities: {
        roles: Object.fromEntries(
          roles.map((role) => [
            role,
            {
              targets: [
                {
                  stepId: `step-${role}`,
                  route: `combo/cc-${role}`,
                  resolvedModelId: "claude-opus-4-6",
                  connectionIds: [`account-${role}`],
                  efforts: ["medium", "high"],
                },
              ],
            },
          ])
        ),
      },
      nativeSetup: Object.fromEntries(
        roles.map((role) => [
          role,
          {
            effort: role === "executor" ? "medium" : "high",
            behavesAs: "claude-opus-4-6",
          },
        ])
      ),
    })
  );
  const args = [
    "--project",
    project,
    "--managed",
    managed,
    "--profile",
    profile,
    "--gateway",
    "https://gateway.example.com:20128",
  ];
  const run = (action, extra = [], overrides = {}) =>
    spawnSync(process.execPath, [installer, action, ...args, ...extra], {
      encoding: "utf8",
      env: { PATH: process.env.PATH, CLAUDE_CONFIG_DIR: config, ...overrides },
      timeout: 10_000,
    });
  return { project, managed, profile, run };
}

test("writes three separately routed role definitions and owns only the overlay and agent files", (t) => {
  const { project, run } = fixture(t);
  const flags = ["--verified-alias-capabilities"];
  const path = join(project, ".claude");
  const setting = join(path, "settings.json");
  writeFileSync(setting, '{"model":"another-project-route"}\n');
  assert.equal(run("check", flags).status, 0);
  assert(!existsSync(join(path, "agents")));
  const installed = run("install", flags);
  assert.equal(installed.status, 0, installed.stderr);
  assert.equal(readFileSync(setting, "utf8"), '{"model":"another-project-route"}\n');
  const overlay = JSON.parse(readFileSync(join(path, "omniroute-native", "settings.json"), "utf8"));
  assert.equal(overlay.worktree.baseRef, "head");
  assert.deepEqual(
    overlay.modelPicker.options.map(({ model, behavesAs }) => [model, behavesAs]),
    roles.map((role) => [`combo/cc-${role}`, "claude-opus-4-6"])
  );
  for (const role of roles) {
    const source = readFileSync(join(path, "agents", `omni-${role}.md`), "utf8");
    assert(source.includes(`model: combo/cc-${role}`));
    assert(source.includes(role === "executor" ? "effort: medium" : "effort: high"));
    if (role === "reviewer") assert.match(source, /^tools: Read, Grep, Glob$/m);
  }
  assert.equal(run("install", flags).status, 0);
  assert.equal(run("remove").status, 0);
  assert(!existsSync(join(path, "omniroute-native", "settings.json")));
  assert(!existsSync(join(path, "agents", "omni-reviewer.md")));
  assert.equal(readFileSync(setting, "utf8"), '{"model":"another-project-route"}\n');
});

test("reports unsafe mappings and existing policy without writing configuration", (t) => {
  const { project, managed, run } = fixture(t);
  assert.match(run("install").stderr, /verified compatibility check/);
  const flags = ["--verified-alias-capabilities"];
  const conflict = run("install", flags, {
    CLAUDE_CODE_EFFORT_LEVEL: "medium",
    CLAUDE_CODE_SUBAGENT_MODEL_FORCE: "1",
  });
  assert.equal(conflict.status, 1);
  assert.match(conflict.stderr, /CLAUDE_CODE_EFFORT_LEVEL/);
  assert.match(conflict.stderr, /forces one subagent model/);
  writeFileSync(managed, '{"availableModels":["claude-opus-4-6"]}');
  const denied = run("install", flags);
  assert.equal(denied.status, 1);
  assert.match(denied.stderr, /allowlist or denial/);
  assert.equal(readFileSync(managed, "utf8"), '{"availableModels":["claude-opus-4-6"]}');
  assert(!existsSync(join(project, ".claude", "agents")));
});

test("refuses to overwrite an existing agent definition", (t) => {
  const { project, run } = fixture(t);
  const folder = join(project, ".claude", "agents");
  mkdirSync(folder);
  const path = join(folder, "omni-executor.md");
  writeFileSync(path, "user definition\n");
  const result = run("install", ["--verified-alias-capabilities"]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /existing or edited/);
  assert.equal(readFileSync(path, "utf8"), "user definition\n");
});

test("requires a trusted resolved model for an exact native alias capability mapping", (t) => {
  const { project, profile, run } = fixture(t);
  const report = JSON.parse(readFileSync(profile, "utf8"));
  const planner = report.capabilities.roles.planner.targets[0];
  const options = ["--verified-alias-capabilities"];
  planner.resolvedModelId = "claude-sonnet-4-6";
  writeFileSync(profile, JSON.stringify(report));
  const mismatch = run("install", options);
  assert.equal(mismatch.status, 1);
  assert.match(mismatch.stderr, /exact Claude model ID/);
  planner.resolvedModelId = null;
  writeFileSync(profile, JSON.stringify(report));
  const unresolved = run("install", options);
  assert.equal(unresolved.status, 1);
  assert.match(unresolved.stderr, /exact Claude model ID/);
  planner.resolvedModelId = "claude-opus-4-6";
  planner.route = "combo/unrelated";
  writeFileSync(profile, JSON.stringify(report));
  const wrongRoute = run("install", options);
  assert.equal(wrongRoute.status, 1);
  assert.match(wrongRoute.stderr, /authorized pinned target/);
  assert(!existsSync(join(project, ".claude", "agents")));
});
