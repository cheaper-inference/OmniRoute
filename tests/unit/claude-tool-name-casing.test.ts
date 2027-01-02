import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  restoreClaudeToolName,
  remapToolNamesInRequest,
  remapToolNamesInResponse,
} from "../../open-sse/services/claudeCodeToolRemapper.ts";

describe("Claude tool name casing preservation (#11487)", () => {
  it("preserves native PascalCase Claude Code tool names without toolNameMap", () => {
    const tools = ["Bash", "Read", "Write", "Edit", "Grep", "Glob", "Task", "WebSearch"];
    for (const name of tools) {
      assert.equal(
        restoreClaudeToolName(name, null),
        name,
        `Expected ${name} to remain ${name} without toolNameMap`
      );
    }
  });

  it("preserves custom PascalCase / camelCase tool names without toolNameMap", () => {
    const customTools = ["MyCustomTool", "fetchDatabase", "deployToStaging"];
    for (const name of customTools) {
      assert.equal(
        restoreClaudeToolName(name, null),
        name,
        `Expected ${name} to preserve original casing`
      );
    }
  });

  it("restores mapped lowercase tools when toolNameMap was recorded from request", () => {
    const reqBody: Record<string, unknown> = {
      tools: [{ name: "bash" }, { name: "read" }],
    };
    remapToolNamesInRequest(reqBody);
    const map = reqBody._toolNameMap;
    assert.deepEqual(
      map,
      new Map([
        ["Bash", "bash"],
        ["Read", "read"],
      ])
    );

    assert.equal(restoreClaudeToolName("Bash", map), "bash");
    assert.equal(restoreClaudeToolName("Read", map), "read");
  });

  it("remaps TitleCase to lowercase in response JSON when forceLowercase is true", () => {
    const chunk = (names: string[]) => ({
      choices: [{ delta: { tool_calls: names.map((name) => ({ function: { name } })) } }],
    });
    const responseChunk = JSON.stringify(chunk(["Bash", "Write"]));
    const processed = remapToolNamesInResponse(responseChunk, true);
    const parsed: unknown = JSON.parse(processed);
    assert.deepEqual(parsed, chunk(["bash", "write"]));
  });
});
