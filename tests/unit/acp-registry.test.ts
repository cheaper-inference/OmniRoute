import test from "node:test";
import assert from "node:assert/strict";

const { resolveVersionProbe, shouldUseShellForVersionProbe, isShellSafeCommand } =
  await import("../../src/lib/acp/registry.ts");
const { getAgentById } = await import("../../src/lib/acp/registry.ts");

test("resolveVersionProbe parses quoted binary paths only for built-in (trusted) probes", () => {
  const probe = resolveVersionProbe(
    "/tmp/My Custom Agent",
    '"/tmp/My Custom Agent" --version',
    false
  );

  assert.deepEqual(probe, {
    command: "/tmp/My Custom Agent",
    args: ["--version"],
  });

  // Untrusted custom probes must reject path separators and non-allowlisted binaries (#21010).
  assert.equal(
    resolveVersionProbe("/tmp/My Custom Agent", '"/tmp/My Custom Agent" --version', true),
    null
  );
});

test("resolveVersionProbe rejects custom version commands that switch binaries", () => {
  const probe = resolveVersionProbe("/tmp/custom-agent", 'bash -lc "id"', true);
  assert.equal(probe, null);
});

test("resolveVersionProbe rejects shell metacharacters in version commands", () => {
  const probe = resolveVersionProbe(
    "/tmp/custom-agent",
    "/tmp/custom-agent --version; touch /tmp/pwned",
    true
  );
  assert.equal(probe, null);
});

// Regression guard — GHSA-jphr-2gw7-xrwp / GHSA-hf57-cqmx-p4gr (ACP custom-agent
// RCE). A client-registered custom agent controls both `binary` and
// `versionCommand`; the binary-match check alone still admits an eval-style
// argument on a matching interpreter, which reaches execFileSync as arbitrary
// code execution (no shell metacharacter required). A version *probe* only ever
// needs a version flag, so untrusted probes must reject non-version arguments.
test("resolveVersionProbe rejects interpreter eval arguments on a matching binary", () => {
  assert.equal(resolveVersionProbe("node", 'node -e "process.exit(1)"', true), null);
  assert.equal(resolveVersionProbe("node", "node --eval 1", true), null);
  assert.equal(resolveVersionProbe("python3", 'python3 -c "import os"', true), null);
  assert.equal(resolveVersionProbe("ruby", 'ruby -e "puts 1"', true), null);
  // Any extra argument beyond a single version flag is refused for a probe.
  assert.equal(resolveVersionProbe("node", "node --version --eval 1", true), null);
});

test("resolveVersionProbe still accepts legitimate version flags for allowlisted custom agents", () => {
  assert.deepEqual(resolveVersionProbe("codex", "codex --version", true), {
    command: "codex",
    args: ["--version"],
  });
  assert.deepEqual(resolveVersionProbe("claude", "claude -v", true), {
    command: "claude",
    args: ["-v"],
  });
  assert.deepEqual(resolveVersionProbe("aider", "aider version", true), {
    command: "aider",
    args: ["version"],
  });
  // Unlisted binaries, interpreters, and bare 0-arg probes are refused (#21010).
  assert.equal(resolveVersionProbe("node", "node --version", true), null);
  assert.equal(resolveVersionProbe("my-agent", "my-agent -v", true), null);
  assert.equal(resolveVersionProbe("codex", "codex", true), null);
});

test("shouldUseShellForVersionProbe preserves Windows npm wrapper detection", () => {
  assert.equal(shouldUseShellForVersionProbe("codex", "win32"), true);
  assert.equal(
    shouldUseShellForVersionProbe("C:\\Users\\dev\\AppData\\Roaming\\npm\\codex.cmd", "win32"),
    true
  );
  assert.equal(shouldUseShellForVersionProbe("C:\\Tools\\claude.exe", "win32"), false);
  assert.equal(shouldUseShellForVersionProbe("codex", "linux"), false);
});

test("Qwen Code is registered with its upstream ACP mode", () => {
  const qwen = getAgentById("qwen");
  assert.ok(qwen);
  assert.deepEqual(qwen.spawnArgs, ["--acp"]);
  assert.equal(qwen.providerAlias, "qwen-code");
  assert.equal(qwen.protocol, "stdio");
});

test("resolveVersionProbe rejects backslash-escaped whitespace that folds a payload into one token (GHSA-jw7m)", () => {
  const folded = "node\\ -e\\ process.exit(1)";
  assert.equal(resolveVersionProbe(folded, folded, true), null);
  assert.equal(resolveVersionProbe("node", "node\\ --eval\\ 1", true), null);
  assert.equal(resolveVersionProbe("node", 'node\\"x', true), null);
});

test("isShellSafeCommand only admits plain binary names and paths", () => {
  assert.equal(isShellSafeCommand("node"), true);
  assert.equal(isShellSafeCommand("C:\\Tools\\agent.cmd"), true);
  assert.equal(isShellSafeCommand("/usr/local/bin/agent-2"), true);
  assert.equal(isShellSafeCommand("node -e 1"), false);
  assert.equal(isShellSafeCommand("node&calc"), false);
  assert.equal(isShellSafeCommand("a|b"), false);
  assert.equal(isShellSafeCommand("%COMSPEC%"), false);
  assert.equal(isShellSafeCommand("a;b"), false);
  assert.equal(isShellSafeCommand(""), false);
});

test("ACP inventory lists the official Antigravity CLI separately from the IDE and Gemini CLI", () => {
  const agy = getAgentById("agy");
  assert.ok(agy);
  assert.equal(agy.name, "Antigravity CLI");
  assert.equal(agy.binary, "agy");
  assert.deepEqual(resolveVersionProbe(agy.binary, agy.versionCommand), {
    command: "agy",
    args: ["--version"],
  });
  assert.deepEqual(agy.spawnArgs, ["acp"]);
  assert.equal(agy.backendMode, "acp");
  assert.equal(getAgentById("antigravity"), undefined);
  assert.deepEqual(getAgentById("gemini")?.spawnArgs, ["--acp"]);
});
