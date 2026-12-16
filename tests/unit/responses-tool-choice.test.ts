import assert from "node:assert/strict";
import { test } from "node:test";

import {
  OpencodeExecutor,
  resolveOpencodeTargetFormat,
} from "../../open-sse/executors/opencode.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { translateRequest } from "../../open-sse/translator/index.ts";
import { openaiToOpenAIResponsesRequest } from "../../open-sse/translator/request/openai-responses/toResponses.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(() => resetDbInstance());

const provider = "opencode-go";
const model = "gpt-6-luna";

function translateChat(body: Record<string, unknown>) {
  return openaiToOpenAIResponsesRequest(
    model,
    { messages: [{ role: "user", content: "Use the requested tool" }], ...body },
    true,
    {}
  ) as Record<string, unknown>;
}

function transformNativeResponses(body: Record<string, unknown>) {
  const request = translateRequest(
    FORMATS.OPENAI_RESPONSES,
    FORMATS.OPENAI_RESPONSES,
    model,
    { input: "Use the requested tool", ...body },
    true,
    null,
    provider
  );
  const executor = new OpencodeExecutor(provider);
  executor._requestFormat = resolveOpencodeTargetFormat(provider, model);
  return executor.transformRequest(model, request, true, {
    apiKey: "test",
  }) as Record<string, unknown>;
}

const namespace = {
  type: "namespace",
  name: "workspace",
  tools: [{ type: "function", name: "read_file", parameters: { type: "object", properties: {} } }],
};
const allowedTools = {
  type: "allowed_tools",
  mode: "required",
  tools: [{ type: "function", namespace: "workspace", name: "read_file" }],
};

for (const mode of ["auto", "required", "none"]) {
  test(`Chat to Responses preserves ${mode} as a string`, () => {
    assert.equal(translateChat({ tool_choice: mode }).tool_choice, mode);
    assert.equal(translateChat({ tool_choice: { type: mode } }).tool_choice, mode);
  });

  test(`OpenCode Responses preserves an explicit ${mode} choice`, () => {
    assert.equal(transformNativeResponses({ tool_choice: mode }).tool_choice, mode);
    assert.equal(transformNativeResponses({ tool_choice: { type: mode } }).tool_choice, mode);
  });
}

test("Chat to Responses flattens a named choice and keeps it aligned with its declaration", () => {
  const result = translateChat({
    tools: [{ type: "function", function: { name: " read_file " } }],
    tool_choice: { type: "function", function: { name: " read_file " } },
  });
  assert.deepEqual(result.tool_choice, { type: "function", name: "read_file" });
  assert.deepEqual(result.tools, [
    {
      type: "function",
      name: "read_file",
      description: "",
      parameters: { type: "object", properties: {} },
      strict: false,
    },
  ]);
});

test("Chat to Responses preserves flat choices, allowed_tools, and unknown choice shapes", () => {
  const flatChoice = { type: "function", namespace: "workspace", name: "read_file" };
  const unknownChoice = { type: "provider_choice", function: { name: "read_file" } };
  for (const choice of [flatChoice, allowedTools, unknownChoice]) {
    assert.deepEqual(translateChat({ tool_choice: choice }).tool_choice, choice);
  }
  assert.equal(Object.hasOwn(translateChat({}), "tool_choice"), false);
});

test("OpenCode Responses normalizes nested and flat choices to the declaration's wire name", () => {
  const name = `read_file_${"x".repeat(128)}`;
  const wireName = name.slice(0, 128);
  for (const choice of [
    { type: "function", function: { name: ` ${name} ` } },
    { type: "function", name: ` ${name} ` },
  ]) {
    const result = transformNativeResponses({
      tools: [{ type: "function", function: { name: ` ${name} ` } }],
      tool_choice: choice,
    });
    assert.deepEqual(result.tools, [
      { type: "function", name: wireName, parameters: { type: "object", properties: {} } },
    ]);
    assert.deepEqual(result.tool_choice, { type: "function", name: wireName });
  }
});

test("OpenCode Responses drops a named choice whose declaration did not survive normalization", () => {
  const result = transformNativeResponses({
    tools: [
      { type: "function", name: "  " },
      { type: "function", name: "read_file" },
    ],
    tool_choice: { type: "function", function: { name: "ghost" } },
  });
  assert.deepEqual(result.tools, [
    { type: "function", name: "read_file", parameters: { type: "object", properties: {} } },
  ]);
  assert.equal(Object.hasOwn(result, "tool_choice"), false);

  const prefix = "x".repeat(128);
  const similarName = transformNativeResponses({
    tools: [{ type: "function", name: `${prefix}_declared` }],
    tool_choice: { type: "function", name: `${prefix}_undeclared` },
  });
  assert.equal(Object.hasOwn(similarName, "tool_choice"), false);
});

test("OpenCode Responses matches a named choice in its namespace and preserves allowed_tools", () => {
  const choice = { type: "function", name: "read_file", namespace: "workspace" };
  const result = transformNativeResponses({
    tools: [structuredClone(namespace)],
    tool_choice: choice,
  });
  assert.deepEqual(result.tools, [namespace]);
  assert.deepEqual(result.tool_choice, choice);

  const dangling = transformNativeResponses({
    tools: [namespace],
    tool_choice: { ...choice, namespace: "other_workspace" },
  });
  assert.equal(Object.hasOwn(dangling, "tool_choice"), false);

  const restricted = transformNativeResponses({
    tools: [namespace, { type: "function", name: "list_files" }],
    tool_choice: allowedTools,
  });
  assert.deepEqual(restricted.tool_choice, allowedTools);
  assert.equal((restricted.tools as unknown[]).length, 2);
  assert.equal(Object.hasOwn(transformNativeResponses({}), "tool_choice"), false);
});
