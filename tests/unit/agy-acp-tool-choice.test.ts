import assert from "node:assert/strict";
import fs from "node:fs";
import type { Socket } from "node:net";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { BridgeToolCatalog } from "../../open-sse/services/agyMcpBridge.ts";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-tool-choice-db-"));
const previousDataDir = process.env.DATA_DIR;
process.env.DATA_DIR = dataDir;
const executor = await import("../../open-sse/executors/agyCliExecutor.ts");
const { AgyTurnError } = await import("../../open-sse/services/agyCliAcp.ts");
const dbCore = await import("../../src/lib/db/core.ts");

test.after(() => {
  dbCore.closeDbInstance();
  if (previousDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previousDataDir;
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5 });
});

const tools = [{ name: "read" }, { name: "write" }];

for (const mode of [undefined, "AUTO", "VALIDATED", "NONE", "ANY"]) {
  test(`ACP tool choice ${mode ?? "absent"}`, () => {
    const inner = mode ? { toolConfig: { functionCallingConfig: { mode } } } : {};
    assert.deepEqual(executor.agyToolChoice(inner, tools), {
      tools: mode === "NONE" ? [] : tools,
      directive: mode === "ANY" ? "You must call exactly one of the declared tools now." : "",
    });
  });
}

function forcedTool(...names: string[]) {
  return { toolConfig: { functionCallingConfig: { mode: "ANY", allowedFunctionNames: names } } };
}

test("ACP advertises every permitted tool without advertising other declarations", () => {
  const third = { name: "search" };
  const choice = executor.agyToolChoice(forcedTool("read", "search"), [...tools, third]);
  assert.deepEqual(choice.tools, [tools[0], third]);
  assert.match(choice.directive, /read.*search/);
});

test("ACP advertises only the named tool for a forced choice", () => {
  assert.deepEqual(executor.agyToolChoice(forcedTool("write"), tools), {
    tools: [tools[1]],
    directive: "You must call the `write` tool now.",
  });
});

test("ACP rejects an undeclared forced tool without retrying", () => {
  assert.throws(
    () => executor.agyToolChoice(forcedTool("missing"), tools),
    (error) => error instanceof AgyTurnError && error.status === 400 && error.noRetry
  );
});

test("ACP re-lists added, removed, changed and cleared tools, but not identical definitions", async () => {
  const read = { name: "read", inputSchema: { type: "object" } };
  const edited = { name: "read", inputSchema: { type: "object", required: ["path"] } };
  const write = { name: "write" };
  const catalog = new BridgeToolCatalog([read], (list) => list);
  const lines: string[] = [];
  catalog.addWatcher({
    once: () => {},
    write: (line: string) => {
      lines.push(line);
      catalog.markListed();
    },
  } as unknown as Socket);
  catalog.listTools();
  for (const [index, next] of [[read, write], [read], [edited], []].entries()) {
    await catalog.syncTools(next);
    assert.equal(lines.length, index + 1);
    assert.deepEqual(JSON.parse(lines[index]), { event: "tools_changed" });
    assert.deepEqual(
      catalog.listTools().map(({ _meta, ...tool }) => tool),
      next
    );
    await catalog.syncTools(structuredClone(next));
    assert.equal(lines.length, index + 1);
  }
});
