import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { adaptBodyForCompression } from "../../../open-sse/services/compression/bodyAdapter.ts";

describe("Responses compaction restore preserves surviving tool calls", () => {
  it("keeps surviving local_shell_call and apply_patch_call alongside function_call and custom_tool_call", () => {
    const body = {
      input: [
        { type: "local_shell_call", call_id: "shell_1", action: { command: ["ls"] } },
        { type: "local_shell_call_output", call_id: "shell_1", output: "README.md" },
        { type: "apply_patch_call", call_id: "patch_1", operation: { type: "update_file" } },
        { type: "apply_patch_call_output", call_id: "patch_1", output: "Updated" },
        { type: "function_call", call_id: "fn_1", name: "read_file", arguments: "{}" },
        { type: "function_call_output", call_id: "fn_1", output: "contents" },
        { type: "custom_tool_call", call_id: "custom_1", name: "apply_patch", input: "***" },
        { type: "custom_tool_call_output", call_id: "custom_1", output: "Done" },
        { type: "message", role: "user", content: [{ type: "input_text", text: "Next step" }] },
      ],
    };

    const adapter = adaptBodyForCompression(body);
    assert.equal(adapter.adapted, true);

    const restored = adapter.restore(adapter.body, { dropMissingMappedItems: true });
    const input = restored.input as Array<Record<string, unknown>>;

    assert.deepEqual(
      input.map((item) => `${item.type}:${item.call_id ?? item.role}`),
      [
        "local_shell_call:shell_1",
        "local_shell_call_output:shell_1",
        "apply_patch_call:patch_1",
        "apply_patch_call_output:patch_1",
        "function_call:fn_1",
        "function_call_output:fn_1",
        "custom_tool_call:custom_1",
        "custom_tool_call_output:custom_1",
        "message:user",
      ]
    );
  });

  it("co-drops only the call items whose outputs were dropped while keeping surviving pairs", () => {
    const body = {
      input: [
        { type: "local_shell_call", call_id: "shell_drop", action: { command: ["pwd"] } },
        { type: "local_shell_call_output", call_id: "shell_drop", output: "drop-me" },
        { type: "apply_patch_call", call_id: "patch_drop", operation: { type: "create_file" } },
        { type: "apply_patch_call_output", call_id: "patch_drop", output: "drop-me" },
        { type: "local_shell_call", call_id: "shell_keep", action: { command: ["ls"] } },
        { type: "local_shell_call_output", call_id: "shell_keep", output: "keep-me" },
        { type: "apply_patch_call", call_id: "patch_keep", operation: { type: "update_file" } },
        { type: "apply_patch_call_output", call_id: "patch_keep", output: "keep-me" },
        { type: "message", role: "user", content: [{ type: "input_text", text: "Continue" }] },
      ],
    };

    const adapter = adaptBodyForCompression(body);
    const keptMessages = (adapter.body.messages as Array<Record<string, unknown>>).filter(
      (message) => message.content !== "drop-me"
    );
    const restored = adapter.restore(
      { ...adapter.body, messages: keptMessages },
      { dropMissingMappedItems: true }
    );
    const input = restored.input as Array<Record<string, unknown>>;

    assert.deepEqual(
      input.map((item) => `${item.type}:${item.call_id ?? item.role}`),
      [
        "local_shell_call:shell_keep",
        "local_shell_call_output:shell_keep",
        "apply_patch_call:patch_keep",
        "apply_patch_call_output:patch_keep",
        "message:user",
      ]
    );
  });

  it("tracks local_shell_call paired with function_call_output (keep when surviving, drop when removed)", () => {
    const body = {
      input: [
        { type: "local_shell_call", call_id: "shell_fn_keep", action: { command: ["ls"] } },
        { type: "function_call_output", call_id: "shell_fn_keep", output: "keep-me" },
        { type: "local_shell_call", call_id: "shell_fn_drop", action: { command: ["pwd"] } },
        { type: "function_call_output", call_id: "shell_fn_drop", output: "drop-me" },
        { type: "message", role: "user", content: [{ type: "input_text", text: "Continue" }] },
      ],
    };

    const adapter = adaptBodyForCompression(body);
    const keptMessages = (adapter.body.messages as Array<Record<string, unknown>>).filter(
      (message) => message.content !== "drop-me"
    );
    const restored = adapter.restore(
      { ...adapter.body, messages: keptMessages },
      { dropMissingMappedItems: true }
    );
    const input = restored.input as Array<Record<string, unknown>>;

    assert.deepEqual(
      input.map((item) => `${item.type}:${item.call_id ?? item.role}`),
      ["local_shell_call:shell_fn_keep", "function_call_output:shell_fn_keep", "message:user"]
    );
  });

  it("matches output type to call type when checking whether an output was mapped", () => {
    const body = {
      input: [
        { type: "custom_tool_call", call_id: "shared_id", name: "apply_patch", input: "***" },
        { type: "function_call_output", call_id: "shared_id", output: "drop-me" },
        { type: "message", role: "user", content: [{ type: "input_text", text: "Continue" }] },
      ],
    };

    const adapter = adaptBodyForCompression(body);
    const keptMessages = (adapter.body.messages as Array<Record<string, unknown>>).filter(
      (message) => message.content !== "drop-me"
    );
    const restored = adapter.restore(
      { ...adapter.body, messages: keptMessages },
      { dropMissingMappedItems: true }
    );
    const input = restored.input as Array<Record<string, unknown>>;

    assert.equal(
      input.some((item) => item.type === "custom_tool_call" && item.call_id === "shared_id"),
      true
    );
  });
});
