/**
 * Native Claude OAuth tool cloak: the alias of a DECLARED tool must not depend
 * on names that appear only in the message history.
 *
 * `tools[]` is the first block Anthropic hashes for prompt caching. A history
 * tool call named with an undeclared lowercase built-in name (`bash`) used to
 * take the canonical alias `Bash` first, so the declared `terminal` was
 * renamed `Bash2` on that one request and the whole cached prefix missed. The
 * same history name also pointed the response ledger entry `Bash` at `bash`,
 * so the model's next `Bash` call reached the client as an undeclared `bash`.
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  cloakThirdPartyToolNames,
  remapToolNamesInRequest,
} from "../../open-sse/services/claudeCodeToolRemapper.ts";
import { claudeToOpenAIResponse } from "../../open-sse/translator/response/claude-to-openai.ts";

type AnyRecord = Record<string, unknown>;

function claudeBody(declared: string[], historyNames: string[]): AnyRecord {
  return {
    tools: declared.map((name) => ({ name, description: "d", input_schema: { type: "object" } })),
    messages: [
      { role: "user", content: [{ type: "text", text: "go" }] },
      ...historyNames.flatMap((name, i) => [
        { role: "assistant", content: [{ type: "tool_use", id: `t${i}`, name, input: {} }] },
        { role: "user", content: [{ type: "tool_result", tool_use_id: `t${i}`, content: "ok" }] },
      ]),
    ],
  };
}

// Same order as the native Claude OAuth path in executors/base.ts.
function wire(declared: string[], historyNames: string[]): AnyRecord {
  const body = claudeBody(declared, historyNames);
  remapToolNamesInRequest(body);
  cloakThirdPartyToolNames(body);
  return body;
}

function clientToolName(upstreamName: string, ledger: Map<string, string> | undefined): string {
  const state: AnyRecord = { toolCalls: new Map(), toolNameMap: ledger, toolCallIndex: 0 };
  claudeToOpenAIResponse({ type: "message_start", message: { id: "msg_1", model: "m" } }, state);
  const out = claudeToOpenAIResponse(
    {
      type: "content_block_start",
      index: 0,
      content_block: { type: "tool_use", id: "toolu_1", name: upstreamName, input: {} },
    },
    state
  ) as AnyRecord | AnyRecord[];
  const chunk = Array.isArray(out) ? out[0] : out;
  const delta = (chunk.choices as AnyRecord[])[0].delta as AnyRecord;
  return String(((delta.tool_calls as AnyRecord[])[0].function as AnyRecord).name);
}

describe("claude OAuth tool cloak: history-only names", () => {
  const declared = ["terminal", "read_file"];

  for (const undeclared of ["bash", "read"]) {
    it(`tools[] stay byte-identical when history calls undeclared "${undeclared}"`, () => {
      const before = JSON.stringify(wire(declared, ["terminal"]).tools);
      const after = JSON.stringify(wire(declared, ["terminal", undeclared]).tools);
      assert.equal(after, before);
    });
  }

  it("every history tool call names a tool that tools[] declares", () => {
    const body = wire(declared, ["terminal", "bash", "read"]);
    const names = new Set((body.tools as AnyRecord[]).map((t) => t.name));
    const history = (body.messages as AnyRecord[])
      .flatMap((m) => m.content as AnyRecord[])
      .filter((c) => c.type === "tool_use")
      .map((c) => c.name);
    assert.deepEqual(history, ["Bash", "Bash", "Read"]);
    for (const name of history) assert.ok(names.has(name), `${name} is not declared`);
  });

  it('tools[] stay byte-identical when tool_choice names undeclared "bash"', () => {
    const before = JSON.stringify(wire(declared, ["terminal"]).tools);
    const body = claudeBody(declared, ["terminal"]);
    body.tool_choice = { type: "tool", name: "bash" };
    remapToolNamesInRequest(body);
    cloakThirdPartyToolNames(body);
    assert.equal(JSON.stringify(body.tools), before);
  });

  it('a tool_choice for undeclared "bash" does not select the declared "terminal"', () => {
    const body = claudeBody(declared, ["terminal"]);
    body.tool_choice = { type: "tool", name: "bash" };
    remapToolNamesInRequest(body);
    cloakThirdPartyToolNames(body);
    const names = (body.tools as AnyRecord[]).map((t) => t.name);
    const choice = (body.tool_choice as AnyRecord).name;
    assert.ok(!names.includes(choice), `${choice} selects a declared tool`);
  });

  it("a tool_choice for a declared tool follows its alias", () => {
    for (const name of ["terminal", "bash"]) {
      const body = claudeBody([name, "read_file"], []);
      body.tool_choice = { type: "tool", name };
      remapToolNamesInRequest(body);
      cloakThirdPartyToolNames(body);
      assert.equal((body.tool_choice as AnyRecord).name, (body.tools as AnyRecord[])[0].name);
    }
  });

  it('a tool_choice for "bash" still selects a tool declared as "Bash"', () => {
    const body = claudeBody(["Bash", "read_file"], []);
    body.tool_choice = { type: "tool", name: "bash" };
    remapToolNamesInRequest(body);
    cloakThirdPartyToolNames(body);
    assert.equal((body.tool_choice as AnyRecord).name, "Bash");
  });

  it('upstream "Bash" comes back as the declared "terminal" when history has "bash"', () => {
    const body = wire(declared, ["terminal", "bash"]);
    assert.equal(clientToolName("Bash", body._toolNameMap as Map<string, string>), "terminal");
  });
});
