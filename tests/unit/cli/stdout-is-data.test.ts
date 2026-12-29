import assert from "node:assert/strict";
import test from "node:test";

import { isStdoutData } from "../../../bin/cli/utils/stdoutIsData.mjs";

const argv = (...args: string[]) => ["node", "omniroute", ...args];

test("MCP, deploy, launch and gateway always keep stdout for data", () => {
  assert.equal(isStdoutData(argv("--mcp")), true);
  for (const command of ["deploy", "launch", "gateway"]) {
    assert.equal(isStdoutData(argv(command)), true, command);
  }
  assert.equal(isStdoutData(argv("serve")), false);
  assert.equal(isStdoutData(argv("deployment")), false);
});

test("radar star keeps stdout for data only with JSON output", () => {
  assert.equal(isStdoutData(argv("radar", "star", "--json")), true);
  assert.equal(isStdoutData(argv("radar", "star", "--status", "--output=json")), true);
  assert.equal(isStdoutData(argv("radar", "star", "--output", "json")), true);
  assert.equal(isStdoutData(argv("radar", "star")), false);
  assert.equal(isStdoutData(argv("radar", "star", "--output", "table")), false);
  assert.equal(isStdoutData(argv("radar", "--json")), false);
  assert.equal(isStdoutData(argv("star", "radar", "--json")), false);
});
