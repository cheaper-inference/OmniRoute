import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { load as yamlLoad } from "js-yaml";
import {
  rewriteModelRolesBlock,
  writeFileAtomic,
} from "../../../src/lib/cli-helper/ompConfigText.ts";

type Doc = {
  modelRoles?: Record<string, string>;
  modelRoleStorage?: string;
  theme?: { dark?: string };
};

// Shaped like a real omp ~/.omp/agent/config.yml: comments, nested maps,
// 4-space block lists, flow maps and keys after the modelRoles block.
const CONFIG = `symbolPreset: nerd
theme:
  dark: red-line
setupVersion: 2
modelRoles:
  slow: omniroute/cc/claude-opus-5-5
  task: omniroute/cf/@cf/deepseek-ai/deepseek-r1-distill-qwen-32b:off
  plan: omniroute/cc/claude-sonnet-5
  default: omniroute/cc/claude-opus-5-5
# keep this comment
disabledExtensions:
    - remote
    - handoff
retry:
  fallbackChains:
    {}
modelRoleStorage: project
bash:
  allowCompoundCommands: true`;

const rolesOf = (text: string) => (yamlLoad(text) as Doc).modelRoles ?? {};

test("rewriteModelRolesBlock changes only the modelRoles block, byte-for-byte elsewhere", () => {
  const out = rewriteModelRolesBlock(CONFIG, {
    ...rolesOf(CONFIG),
    task: "omniroute/cc/claude-sonnet-5-5",
  });
  const before = CONFIG.split("\n");
  const after = out.split("\n");
  assert.equal(after.length, before.length);
  assert.deepEqual(
    before.filter((l, i) => l !== after[i]),
    ["  task: omniroute/cf/@cf/deepseek-ai/deepseek-r1-distill-qwen-32b:off"]
  );
  assert.ok(out.includes("# keep this comment\n"));
  assert.ok(out.includes("    - remote\n"));
});

test("rewriteModelRolesBlock removes a role and can drop the whole block", () => {
  const roles = rolesOf(CONFIG);
  delete roles.plan;
  assert.ok(!rewriteModelRolesBlock(CONFIG, roles).includes("  plan:"));
  const empty = rewriteModelRolesBlock(CONFIG, {});
  assert.equal((yamlLoad(empty) as Doc).modelRoles, undefined);
  assert.equal((yamlLoad(empty) as Doc).modelRoleStorage, "project");
});

test("rewriteModelRolesBlock appends a block when none exists", () => {
  const out = rewriteModelRolesBlock("theme:\n  dark: x", { default: "omniroute/a/b" });
  assert.deepEqual(rolesOf(out), { default: "omniroute/a/b" });
  assert.equal((yamlLoad(out) as Doc).theme.dark, "x");
});

test("rewriteModelRolesBlock keeps the blank line that follows the block", () => {
  const out = rewriteModelRolesBlock("modelRoles:\n  plan: omniroute/a\n\ntheme: dark\n", {
    plan: "omniroute/b",
  });
  assert.equal(out, "modelRoles:\n  plan: omniroute/b\n\ntheme: dark\n");
});

test("rewriteModelRolesBlock quotes values that are not plain YAML scalars", () => {
  const out = rewriteModelRolesBlock("a: 1\n", { default: "@fast", plan: "omniroute/x: y" });
  assert.deepEqual(rolesOf(out), { default: "@fast", plan: "omniroute/x: y" });
});

test("rewriteModelRolesBlock replaces an inline flow-style modelRoles", () => {
  const out = rewriteModelRolesBlock("modelRoles: { plan: omniroute/a }\ntheme: dark\n", {
    plan: "omniroute/b",
  });
  assert.deepEqual(rolesOf(out), { plan: "omniroute/b" });
  assert.equal((yamlLoad(out) as { theme: string }).theme, "dark");
});

test("rewriteModelRolesBlock refuses to write what it cannot prove round-trips", () => {
  assert.throws(
    () => rewriteModelRolesBlock("modelRoles:\n  plan: x\nmodelRoles:\n  a: b\n", { plan: "y" }),
    Error
  );
});

test("writeFileAtomic round-trips on a real file and preserves 0600", async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "omp-config-text-"));
  try {
    const file = path.join(dir, "config.yml");
    await fs.writeFile(file, CONFIG, { mode: 0o600 });
    const next = rewriteModelRolesBlock(CONFIG, { default: "omniroute/cc/claude-opus-5-5" });
    await writeFileAtomic(file, next);
    assert.equal(await fs.readFile(file, "utf8"), next);
    assert.equal((await fs.stat(file)).mode & 0o777, 0o600);
    assert.deepEqual(
      (await fs.readdir(dir)).filter((f) => f.endsWith(".tmp")),
      []
    );
  } finally {
    await fs.rm(dir, { recursive: true, force: true });
  }
});
