import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const dockerfile = fs.readFileSync(path.join(process.cwd(), "Dockerfile"), "utf8");

function stage(name: string, nextStage?: string): string {
  const marker = new RegExp(`^FROM .+ AS ${name}$`, "m").exec(dockerfile);
  if (!marker) assert.fail(`Dockerfile must declare ${name}`);
  const start = marker.index;
  const nextMarker = nextStage
    ? new RegExp(`^FROM .+ AS ${nextStage}$`, "m").exec(dockerfile.slice(start + 1))
    : null;
  const end = nextMarker?.index !== undefined ? start + 1 + nextMarker.index : dockerfile.length;
  assert.ok(end > start, `Dockerfile must declare ${nextStage} after ${name}`);
  return dockerfile.slice(start, end);
}

test("Docker-client-free CLI target retains every supported AI CLI", () => {
  const core = stage("runner-cli-core", "runner-cli-no-docker");
  const clientless = stage("runner-cli-no-docker", "runner-cli");

  assert.match(clientless, /FROM runner-cli-core AS runner-cli-no-docker/);
  assert.doesNotMatch(core, /docker-cli|docker-compose|docker\.io/);
  assert.doesNotMatch(clientless, /docker-cli|docker-compose|docker\.io/);
  for (const cli of ["@openai/codex@", "@anthropic-ai/claude-code@", "droid@", "openclaw@"]) {
    assert.match(core, new RegExp(cli.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
  assert.match(
    core.replace(/[ \t]*\\\r?\n[ \t]*/g, " "),
    /^RUN --network=none codex --version && claude --version && droid --version && openclaw --version && qodercli --version$/m,
    "the common CLI layer must execute every installed launcher offline"
  );
});

test("generic runner-cli remains backward compatible with Docker and Compose clients", () => {
  const generic = stage("runner-cli");

  assert.match(generic, /FROM runner-cli-core AS runner-cli/);
  // Join continuations so the assertion inspects the logical RUN instruction. Only the guarded
  // proxy export (the APK_PROXY build-arg, unset by default) may come before `apk add`; both
  // packages must stay in that single RUN either way.
  const joined = generic.replace(/[ \t]*\\\r?\n[ \t]*/g, " ");
  assert.match(
    joined,
    /^RUN (if \[ -n "\$\{APK_PROXY:-\}" \]; then export http_proxy="\$APK_PROXY" https_proxy="\$APK_PROXY"; fi && )?apk add --no-cache docker-cli docker-compose$/m
  );
  assert.match(generic, /USER node/);
});
