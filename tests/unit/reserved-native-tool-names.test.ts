/**
 * Responses endpoints on xAI, OpenCode Zen/Go and OpenAI keep some function names for their own
 * native tools and answer 400 ("custom function name 'X' is reserved") or hang when a client
 * declares a function under one. The request goes out under a wire alias; the response, JSON or
 * SSE, comes back under the client's own name.
 */
import "../_setup/isolateDataDir.ts";
import assert from "node:assert/strict";
import test from "node:test";

import { finalizeTranslatedRequest } from "../../open-sse/handlers/chatCore/translatedRequestFinalize.ts";
import { translateNonStreamingClientResponse } from "../../open-sse/handlers/chatCore/nonStreamingClientTranslate.ts";
import { translateRequest } from "../../open-sse/translator/index.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { createSSEStream } from "../../open-sse/utils/stream.ts";

type JsonRecord = Record<string, unknown>;

const SCHEMA = { type: "object", properties: { q: { type: "string" } }, required: ["q"] };
const fnTool = (name: string) => ({ type: "function", name, parameters: SCHEMA });

const RESERVED: Record<string, string[]> = {
  xai: ["web_search", "tool_search"],
  "xai-oauth": ["web_search", "tool_search"],
  "opencode-zen": ["web_search", "search_files"],
  "opencode-go": ["web_search", "search_files"],
  openai: ["tool_search"],
};

function clientBody(model: string, names: string[]): JsonRecord {
  return {
    model,
    input: [
      { type: "message", role: "user", content: [{ type: "input_text", text: "find it" }] },
      {
        type: "function_call",
        id: "fc_prev",
        call_id: "call_prev",
        name: names[0],
        arguments: '{"q":"old"}',
      },
      { type: "function_call_output", call_id: "call_prev", output: "old result" },
      { type: "message", role: "user", content: [{ type: "input_text", text: "again" }] },
    ],
    tools: [...names.map(fnTool), fnTool("get_weather"), { type: "web_search" }],
    tool_choice: { type: "function", name: names[0] },
  };
}

function prepare(provider: string, client: JsonRecord, targetFormat = FORMATS.OPENAI_RESPONSES) {
  const translated = translateRequest(
    FORMATS.OPENAI_RESPONSES,
    targetFormat,
    String(client.model),
    structuredClone(client),
    false,
    {},
    provider
  ) as JsonRecord;
  return finalizeTranslatedRequest({
    translatedBody: translated,
    body: client,
    provider,
    alias: null,
    effectiveModel: `${provider}/${client.model}`,
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    targetFormat,
    isClaudePassthrough: false,
    credentials: {},
    previousResponseIdMode: "off",
  });
}

const wireFunctionNames = (body: JsonRecord) =>
  (body.tools as JsonRecord[]).filter((t) => t.type === "function").map((t) => String(t.name));

for (const [provider, names] of Object.entries(RESERVED)) {
  test(`${provider}: reserved function names go out under an alias, the ledger maps them back`, () => {
    const client = clientBody("gpt-5.6-sol", names);
    const original = structuredClone(client);
    const prepared = prepare(provider, client);
    const wire = prepared.translatedBody;
    const onWire = wireFunctionNames(wire);

    for (const name of names) assert.equal(onWire.includes(name), false, `${name} on the wire`);
    assert.ok(onWire.includes("get_weather"), "an ordinary function keeps its name");
    assert.ok(
      (wire.tools as JsonRecord[]).some((t) => t.type === "web_search"),
      "the hosted web_search tool is untouched"
    );
    assert.ok(prepared.toolNameMap instanceof Map);
    const ledger = prepared.toolNameMap as Map<string, string>;
    const first = (wire.input as JsonRecord[]).find(
      (i) => i.type === "function_call"
    ) as JsonRecord;
    assert.equal(ledger.get(String(first.name)), names[0], "history call uses the alias");
    assert.equal((wire.tool_choice as JsonRecord).name, first.name, "forced choice uses the alias");
    for (const name of names) {
      const alias = onWire.find((n) => ledger.get(n) === name);
      assert.ok(alias, `${name} has a ledger entry`);
      assert.match(alias as string, /^[A-Za-z0-9_-]{1,64}$/);
    }
    assert.deepEqual(client, original, "the client body is not edited");
    assert.equal("_toolNameMap" in wire, false, "ledger is not part of the wire body");
  });
}

test("the alias is deterministic and avoids a name the client already declared", () => {
  const a = prepare("opencode-zen", clientBody("gpt-5.6-sol", ["web_search", "search_files"]));
  const b = prepare("opencode-zen", clientBody("gpt-5.6-sol", ["web_search", "search_files"]));
  assert.deepEqual(wireFunctionNames(a.translatedBody), wireFunctionNames(b.translatedBody));

  const client = clientBody("gpt-5.6-sol", ["web_search"]);
  const alias = wireFunctionNames(a.translatedBody).find((n) => n.endsWith("web_search")) as string;
  (client.tools as JsonRecord[]).push(fnTool(alias));
  const c = prepare("opencode-zen", client);
  const names = wireFunctionNames(c.translatedBody);
  assert.equal(new Set(names).size, names.length, "no two wire tools share a name");
  assert.ok(names.includes(alias), "the client's own tool keeps its name");
  assert.equal(c.toolNameMap?.get(alias), undefined);
});

test("targets and names the rule does not cover are left alone", () => {
  const cases: Array<[string, string[]]> = [
    ["opencode-zen", ["tool_search"]],
    ["xai", ["search_files"]],
    ["openai", ["web_search", "search_files"]],
    ["anthropic", ["web_search", "tool_search"]],
    ["muse-code-other", ["web_search"]],
  ];
  for (const [provider, names] of cases) {
    const prepared = prepare(provider, clientBody("gpt-5.6-sol", names));
    assert.deepEqual(wireFunctionNames(prepared.translatedBody).slice(0, names.length), names);
    assert.equal(prepared.toolNameMap, null, `${provider} ${names}`);
  }
});

test("a non-Responses target format is not rewritten", () => {
  const prepared = prepare("xai", clientBody("grok-4.3", ["web_search"]), FORMATS.OPENAI);
  const tools = prepared.translatedBody.tools as Array<{ function?: { name?: string } }>;
  assert.equal(tools[0].function?.name, "web_search");
  assert.equal(prepared.toolNameMap, null);
});

test("a chat-format client reaches the Responses wire under the alias too", () => {
  const client: JsonRecord = {
    model: "gpt-5.6-sol",
    messages: [
      { role: "user", content: "find it" },
      {
        role: "assistant",
        content: null,
        tool_calls: [
          {
            id: "call_prev",
            type: "function",
            function: { name: "web_search", arguments: '{"q":"old"}' },
          },
        ],
      },
      { role: "tool", tool_call_id: "call_prev", content: "old result" },
      { role: "user", content: "again" },
    ],
    tools: [{ type: "function", function: { name: "web_search", parameters: SCHEMA } }],
  };
  const translated = translateRequest(
    FORMATS.OPENAI,
    FORMATS.OPENAI_RESPONSES,
    "gpt-5.6-sol",
    structuredClone(client),
    false,
    {},
    "opencode-go"
  ) as JsonRecord;
  const prepared = finalizeTranslatedRequest({
    translatedBody: translated,
    body: client,
    provider: "opencode-go",
    alias: null,
    effectiveModel: "opencode-go/gpt-5.6-sol",
    sourceFormat: FORMATS.OPENAI,
    targetFormat: FORMATS.OPENAI_RESPONSES,
    isClaudePassthrough: false,
    credentials: {},
    previousResponseIdMode: "off",
  });
  const onWire = wireFunctionNames(prepared.translatedBody);
  assert.equal(onWire.includes("web_search"), false);
  const ledger = prepared.toolNameMap as Map<string, string>;
  assert.equal(ledger.get(onWire[0]), "web_search");
  const calls = (prepared.translatedBody.input as JsonRecord[]).filter(
    (i) => i.type === "function_call"
  );
  assert.equal(calls.length, 1);
  assert.equal(calls[0].name, onWire[0], "history call agrees with the declaration");
});

const callItem = (name: string): JsonRecord => ({
  type: "function_call",
  id: "fc_1",
  call_id: "call_1",
  name,
  arguments: '{"q":"x"}',
  status: "completed",
});

test("a JSON response restores the client name", () => {
  const client = clientBody("gpt-5.6-sol", ["web_search"]);
  const prepared = prepare("xai", client);
  const alias = wireFunctionNames(prepared.translatedBody).find((n) => n.endsWith("web_search"));
  const result = translateNonStreamingClientResponse({
    responseBody: {
      id: "resp_1",
      object: "response",
      status: "completed",
      output: [callItem(alias as string)],
    },
    responsePayloadFormat: FORMATS.OPENAI_RESPONSES,
    clientResponseFormat: FORMATS.OPENAI_RESPONSES,
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    provider: "xai",
    model: "gpt-5.6-sol",
    requestBody: prepared.translatedBody,
    clientRequestBody: client,
    responseToolNameMap: prepared.toolNameMap,
    requestToolIdentityMap: prepared.requestToolIdentityMap,
    reasoningCacheScope: null,
    clientHeaders: null,
    isClaudeCodeCompatible: false,
    phase: "final",
  });
  const output = (result.response as JsonRecord).output as JsonRecord[];
  assert.equal(output[0].name, "web_search");
  assert.equal(JSON.stringify(result.response).includes(alias as string), false);
});

test("an SSE response restores the client name on every event", async () => {
  const client = clientBody("gpt-5.6-sol", ["search_files"]);
  const prepared = prepare("opencode-go", client);
  const alias = wireFunctionNames(prepared.translatedBody).find((n) => n.endsWith("search_files"));
  const events = [
    {
      type: "response.output_item.added",
      output_index: 0,
      item: { ...callItem(alias as string), arguments: "" },
    },
    {
      type: "response.function_call_arguments.done",
      output_index: 0,
      item_id: "fc_1",
      name: alias,
      arguments: '{"q":"x"}',
    },
    { type: "response.output_item.done", output_index: 0, item: callItem(alias as string) },
    { type: "response.completed", response: { id: "resp_1", output: [callItem(alias as string)] } },
  ];
  const text = events.map((e) => `data: ${JSON.stringify(e)}\n\n`).join("");
  const upstream = new Response(text).body as ReadableStream<Uint8Array>;
  const transform = createSSEStream({
    mode: "passthrough",
    targetFormat: FORMATS.OPENAI_RESPONSES,
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    clientResponseFormat: FORMATS.OPENAI_RESPONSES,
    provider: "opencode-go",
    model: "gpt-5.6-sol",
    body: prepared.translatedBody,
    toolNameMap: prepared.toolNameMap,
    requestToolIdentityMap: prepared.requestToolIdentityMap,
  });
  const out = await new Response(upstream.pipeThrough(transform)).text();
  assert.equal(out.includes(alias as string), false, "alias leaked to the client");
  assert.ok(out.includes('"name":"search_files"'));
});

test("an SSE response to a chat-format client restores the client name", async () => {
  const client: JsonRecord = {
    model: "gpt-5.6-sol",
    stream: true,
    messages: [{ role: "user", content: "find it" }],
    tools: [{ type: "function", function: { name: "web_search", parameters: SCHEMA } }],
  };
  const translated = translateRequest(
    FORMATS.OPENAI,
    FORMATS.OPENAI_RESPONSES,
    "gpt-5.6-sol",
    structuredClone(client),
    true,
    {},
    "xai"
  ) as JsonRecord;
  const prepared = finalizeTranslatedRequest({
    translatedBody: translated,
    body: client,
    provider: "xai",
    alias: null,
    effectiveModel: "xai/gpt-5.6-sol",
    sourceFormat: FORMATS.OPENAI,
    targetFormat: FORMATS.OPENAI_RESPONSES,
    isClaudePassthrough: false,
    credentials: {},
    previousResponseIdMode: "off",
  });
  const alias = wireFunctionNames(prepared.translatedBody)[0];
  assert.notEqual(alias, "web_search");
  const events = [
    { type: "response.created", response: { id: "resp_1", model: "gpt-5.6-sol", output: [] } },
    {
      type: "response.output_item.added",
      output_index: 0,
      item: { ...callItem(alias), arguments: "" },
    },
    {
      type: "response.function_call_arguments.delta",
      output_index: 0,
      item_id: "fc_1",
      delta: '{"q":"x"}',
    },
    {
      type: "response.function_call_arguments.done",
      output_index: 0,
      item_id: "fc_1",
      arguments: '{"q":"x"}',
    },
    { type: "response.output_item.done", output_index: 0, item: callItem(alias) },
    { type: "response.completed", response: { id: "resp_1", output: [callItem(alias)] } },
  ];
  const upstream = new Response(events.map((e) => `data: ${JSON.stringify(e)}\n\n`).join(""))
    .body as ReadableStream<Uint8Array>;
  const transform = createSSEStream({
    mode: "translate",
    targetFormat: FORMATS.OPENAI_RESPONSES,
    sourceFormat: FORMATS.OPENAI,
    clientResponseFormat: FORMATS.OPENAI,
    provider: "xai",
    model: "gpt-5.6-sol",
    body: { ...prepared.translatedBody, tools: client.tools },
    clientTools: client.tools as unknown[],
    toolNameMap: prepared.toolNameMap,
    requestToolIdentityMap: prepared.requestToolIdentityMap,
  });
  const out = await new Response(upstream.pipeThrough(transform)).text();
  assert.equal(out.includes(alias), false, "alias leaked to the client");
  assert.ok(out.includes('"name":"web_search"'), out.slice(0, 600));
});

test("a namespaced tool with a reserved leaf name keeps its identity", () => {
  const client: JsonRecord = {
    model: "gpt-5.6-sol",
    input: [
      { type: "message", role: "user", content: [{ type: "input_text", text: "go" }] },
      {
        type: "function_call",
        call_id: "c1",
        name: "web_search",
        namespace: "docs",
        arguments: "{}",
      },
      { type: "function_call", call_id: "c2", name: "web_search", arguments: "{}" },
    ],
    tools: [
      fnTool("web_search"),
      { type: "namespace", name: "docs", tools: [fnTool("web_search")] },
    ],
  };
  const wire = prepare("xai", client).translatedBody;
  const tools = wire.tools as JsonRecord[];
  assert.notEqual(tools[0].name, "web_search", "the flat function is aliased");
  assert.equal((tools[1].tools as JsonRecord[])[0].name, "web_search", "the namespace leaf is not");
  const calls = (wire.input as JsonRecord[]).filter((i) => i.type === "function_call");
  assert.equal(calls[0].name, "web_search", "the namespaced history call is not");
  assert.equal(calls[1].name, tools[0].name, "the flat history call follows the alias");
});
