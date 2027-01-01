import assert from "node:assert/strict";
import test from "node:test";
import { sandboxRunner, type SandboxResult } from "../../src/lib/skills/sandbox.ts";

const oldLimit = process.env.SKILLS_MAX_SANDBOX_OUTPUT_CHARS;
process.env.SKILLS_MAX_SANDBOX_OUTPUT_CHARS = "4";
const { builtinSkills } = await import("../../src/lib/skills/builtins.ts");
if (oldLimit === undefined) delete process.env.SKILLS_MAX_SANDBOX_OUTPUT_CHARS;
else process.env.SKILLS_MAX_SANDBOX_OUTPUT_CHARS = oldLimit;

const context = { apiKeyId: "fixture", sessionId: "session" };
const result: SandboxResult = {
  id: "test",
  runtime: "docker",
  exitCode: 0,
  stdout: "abcd",
  stderr: "",
  duration: 17,
  killed: false,
  truncated: false,
};

test("code results cap stdout and retain the normalized language and output alias", async (t) => {
  t.mock.method(sandboxRunner, "run", async () => ({ ...result, stdout: "abcdef" }));
  const value = await builtinSkills.eval_code({ language: "JS", code: "0" }, context);
  assert.deepEqual(value, {
    success: true,
    language: "js",
    image: "node:22-alpine",
    exitCode: 0,
    stdout: "abcd",
    stderr: "",
    output: "abcd",
    truncated: true,
    durationMs: 17,
    killed: false,
    context: "fixture",
  });
});

test("command results cap stderr independently and retain normalized arguments on failure", async (t) => {
  t.mock.method(sandboxRunner, "run", async () => ({
    ...result,
    stderr: "abcdef",
    exitCode: null,
    killed: true,
  }));
  const value = await builtinSkills.execute_command({ command: "echo", args: [1, false] }, context);
  assert.deepEqual(value, {
    success: false,
    command: "echo",
    args: ["1", "false"],
    image: "alpine:3.20",
    exitCode: null,
    stdout: "abcd",
    stderr: "abcd",
    output: "abcd",
    truncated: true,
    durationMs: 17,
    killed: true,
    context: "fixture",
  });
});
