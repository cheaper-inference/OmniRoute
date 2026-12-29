import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { GuardrailContext } from "../../src/lib/guardrails/base.ts";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-pii-request-fields-"));
const originalDataDir = process.env.DATA_DIR;
process.env.DATA_DIR = dataDir;

const { PIIMaskerGuardrail } = await import("../../src/lib/guardrails/piiMasker.ts");
const { GuardrailRegistry } = await import("../../src/lib/guardrails/registry.ts");
const { clearAllFeatureFlagOverrides } = await import("../../src/lib/db/featureFlags.ts");
const { setPiiSettings } = await import("../../src/lib/db/piiSettings.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { runWithRequestTokenVault } = await import("../../src/lib/pii/requestTokenVaultScope.ts");
const { getActiveRequestTokenVault, getLiveTokenVaultCount, RequestTokenVault } =
  await import("../../src/lib/pii/tokenVault.ts");
const { validateResponsesToolHistory } =
  await import("../../open-sse/translator/helpers/responsesToolHistory.ts");
const { openaiResponsesToOpenAIRequest } =
  await import("../../open-sse/translator/request/openai-responses.ts");
const { maskToolArguments, maskToolValue } =
  await import("../../src/lib/guardrails/piiRequestValues.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");

const EMAIL = ["privacy.person", "example.invalid"].join("@");
const PATCH = `*** Begin Patch\n*** Update File: /fixture/${EMAIL}/app.ts\n@@\n-old\n+new\n*** End Patch`;
const masker = new PIIMaskerGuardrail();
const log = { debug() {}, warn() {} };
const originalFlags = {
  PII_REDACTION_ENABLED: process.env.PII_REDACTION_ENABLED,
  PII_REVERSIBLE_VAULT_ENABLED: process.env.PII_REVERSIBLE_VAULT_ENABLED,
};

function at(value: unknown, keys: Array<string | number>): unknown {
  return keys.reduce<unknown>((entry, key) => {
    if (!entry || typeof entry !== "object") return undefined;
    return Reflect.get(entry, key);
  }, value);
}

async function mask(payload: unknown, context: GuardrailContext = {}) {
  const result = await masker.preCall(payload, context);
  assert.equal(result.block, false);
  return { result, payload: result.modifiedPayload ?? payload };
}

function freeze(value: unknown): void {
  if (!value || typeof value !== "object") return;
  for (const child of Object.values(value)) freeze(child);
  Object.freeze(value);
}

test.beforeEach(() => {
  clearAllFeatureFlagOverrides();
  process.env.PII_REDACTION_ENABLED = "true";
  process.env.PII_REVERSIBLE_VAULT_ENABLED = "false";
  setPiiSettings({ enabledTypes: ["email"], customPatterns: [] });
});

test.afterEach(() => {
  for (const [key, value] of Object.entries(originalFlags)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

test.after(() => {
  clearAllFeatureFlagOverrides();
  resetDbInstance();
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
  fs.rmSync(dataDir, { recursive: true, force: true });
});

const fields = [
  {
    name: "instructions",
    payload: { instructions: `contact ${EMAIL}` },
    path: ["instructions"],
    expected: "contact [EMAIL_REDACTED]",
  },
  {
    name: "Responses function arguments",
    payload: {
      input: [
        { type: "function_call", call_id: "fc_one", name: "send", arguments: `{"to":"${EMAIL}"}` },
      ],
    },
    path: ["input", 0, "arguments"],
    expected: '{"to":"[EMAIL_REDACTED]"}',
  },
  {
    name: "Responses custom tool input",
    payload: {
      input: [{ type: "custom_tool_call", call_id: "fc_one", name: "apply_patch", input: PATCH }],
    },
    path: ["input", 0, "input"],
    expected: `*** Begin Patch\n*** Update File: /fixture/[EMAIL_REDACTED]/app.ts\n@@\n-old\n+new\n*** End Patch`,
  },
  {
    name: "Responses function output text",
    payload: {
      input: [{ type: "function_call_output", call_id: "fc_one", output: `sent ${EMAIL}` }],
    },
    path: ["input", 0, "output"],
    expected: "sent [EMAIL_REDACTED]",
  },
  {
    name: "Responses custom output text",
    payload: {
      input: [{ type: "custom_tool_call_output", call_id: "fc_one", output: `patched ${EMAIL}` }],
    },
    path: ["input", 0, "output"],
    expected: "patched [EMAIL_REDACTED]",
  },
  {
    name: "Responses function output parts",
    payload: {
      input: [
        {
          type: "function_call_output",
          call_id: "fc_one",
          output: [{ type: "input_text", text: EMAIL }],
        },
      ],
    },
    path: ["input", 0, "output", 0, "text"],
    expected: "[EMAIL_REDACTED]",
  },
  {
    name: "Responses custom output parts",
    payload: {
      input: [
        {
          type: "custom_tool_call_output",
          call_id: "fc_one",
          output: [{ type: "text", text: EMAIL }],
        },
      ],
    },
    path: ["input", 0, "output", 0, "text"],
    expected: "[EMAIL_REDACTED]",
  },
  {
    name: "Chat tool arguments",
    payload: {
      messages: [
        {
          role: "assistant",
          tool_calls: [
            {
              id: "fc_one",
              type: "function",
              function: { name: "send", arguments: `{"to":"${EMAIL}"}` },
            },
          ],
        },
      ],
    },
    path: ["messages", 0, "tool_calls", 0, "function", "arguments"],
    expected: '{"to":"[EMAIL_REDACTED]"}',
  },
  {
    name: "legacy Chat function arguments",
    payload: {
      messages: [
        { role: "assistant", function_call: { name: "send", arguments: `{"to":"${EMAIL}"}` } },
      ],
    },
    path: ["messages", 0, "function_call", "arguments"],
    expected: '{"to":"[EMAIL_REDACTED]"}',
  },
  {
    name: "Claude tool input values",
    payload: {
      messages: [
        {
          role: "assistant",
          content: [
            { type: "tool_use", id: "fc_one", name: "send", input: { nested: [{ to: EMAIL }] } },
          ],
        },
      ],
    },
    path: ["messages", 0, "content", 0, "input", "nested", 0, "to"],
    expected: "[EMAIL_REDACTED]",
  },
] satisfies Array<{
  name: string;
  payload: Record<string, unknown>;
  path: Array<string | number>;
  expected: string;
}>;

for (const row of fields) {
  test(`masks ${row.name} without mutating the caller`, async () => {
    const before = JSON.stringify(row.payload);
    freeze(row.payload);
    const { result, payload } = await mask(row.payload);
    const text = at(payload, row.path);
    assert.equal(text, row.expected);
    assert.equal(JSON.stringify(row.payload), before);
    assert.equal(result.meta?.detections, 1);
  });
}

for (const row of [
  {
    name: "Responses calls",
    payload: { input: [{ type: "function_call", arguments: { nested: [EMAIL, 2, false, null] } }] },
  },
  {
    name: "Chat tool calls",
    payload: {
      messages: [
        { tool_calls: [{ function: { arguments: { nested: [EMAIL, 2, false, null] } } }] },
      ],
    },
  },
  {
    name: "legacy Chat calls",
    payload: { messages: [{ function_call: { arguments: { nested: [EMAIL, 2, false, null] } } }] },
  },
]) {
  test(`structured arguments stay masked in ${row.name}`, async () => {
    const before = JSON.stringify(row.payload);
    freeze(row.payload);
    const { payload: masked } = await mask(row.payload);
    const expected = JSON.parse(before.replaceAll(EMAIL, "[EMAIL_REDACTED]"));
    assert.deepEqual(masked, expected);
    assert.equal(JSON.stringify(row.payload), before);
  });
}

test("malformed Chat tool entries stay intact beside valid masked arguments", async () => {
  const entries = [null, 4, "text", [EMAIL], {}, { function: null }, { function: EMAIL }];
  const body = {
    messages: [
      {
        role: "assistant",
        tool_calls: [
          ...entries,
          { function: { name: "send", arguments: JSON.stringify({ to: EMAIL }) } },
        ],
        function_call: null,
      },
    ],
  };
  freeze(body);
  const { payload } = await mask(body);
  assert.deepEqual(at(payload, ["messages", 0, "tool_calls"]), [
    ...entries,
    { function: { name: "send", arguments: '{"to":"[EMAIL_REDACTED]"}' } },
  ]);
  assert.equal(at(payload, ["messages", 0, "function_call"]), null);
});

test("non-JSON tool values remain opaque while ordinary string values are masked", () => {
  class OpaqueValue {
    value = EMAIL;
  }
  const values = [new OpaqueValue(), new Map([["to", EMAIL]]), new Date(0)];
  const input = { opaque: values, to: EMAIL };
  const output = maskToolValue(input, (value) => value.replaceAll(EMAIL, "[EMAIL_REDACTED]"));
  for (const [index, value] of values.entries()) {
    assert.equal(at(output, ["opaque", index]), value);
  }
  assert.equal(at(output, ["to"]), "[EMAIL_REDACTED]");
  assert.equal(input.to, EMAIL);
});

test("custom object input stays masked through the Responses-to-Chat translator", async () => {
  const body = {
    input: [
      { type: "custom_tool_call", call_id: "fc_one", name: "send", input: { to: EMAIL } },
      { type: "custom_tool_call_output", call_id: "fc_one", output: "ok" },
    ],
  };
  freeze(body);
  const { payload } = await mask(body);
  const translated = openaiResponsesToOpenAIRequest("gpt-4", payload, false, {});
  const args = at(translated, ["messages", 0, "tool_calls", 0, "function", "arguments"]);
  assert.deepEqual(JSON.parse(String(args)), { input: { to: "[EMAIL_REDACTED]" } });
  assert.equal(at(body, ["input", 0, "input", "to"]), EMAIL);
});

for (const outputType of ["function_call_output", "custom_tool_call_output"]) {
  for (const output of [{ text: EMAIL }, [{ type: "refusal", refusal: EMAIL }]]) {
    test(`masks ${outputType} ${Array.isArray(output) ? "refusal" : "object"} on translation`, async () => {
      const body = {
        input: [
          {
            type: outputType === "function_call_output" ? "function_call" : "custom_tool_call",
            call_id: "fc_one",
            name: "send",
            arguments: "{}",
            input: "request",
          },
          { type: outputType, call_id: "fc_one", output },
        ],
      };
      const before = JSON.stringify(body);
      freeze(body);
      const { payload } = await mask(body);
      const translated = openaiResponsesToOpenAIRequest("gpt-4", payload, false, {});
      const content = at(translated, ["messages", 1, "content"]);
      assert.equal(typeof content, "string");
      assert.ok(typeof content === "string" && content.includes("[EMAIL_REDACTED]"));
      assert.ok(typeof content === "string" && !content.includes(EMAIL));
      assert.equal(JSON.stringify(body), before);
    });
  }
}

test("deep JSON tool outputs are masked instead of failing open in the registry", async () => {
  const depth = 6000;
  const body: Record<string, unknown> = JSON.parse(
    '{"input":[{"type":"function_call_output","call_id":"fc_one","output":' +
      '[{"type":"function_call_output","output":'.repeat(depth) +
      JSON.stringify(EMAIL) +
      "}]".repeat(depth) +
      "}]}"
  );
  const registry = new GuardrailRegistry();
  registry.register(masker);
  const result = await registry.runPreCallHooks(body, { log });
  assert.deepEqual(result.results.map((entry) => entry.error).filter(Boolean), []);
  let leaf = at(result.payload, ["input", 0, "output"]);
  for (let index = 0; index < depth; index++) leaf = at(leaf, [0, "output"]);
  assert.equal(leaf, "[EMAIL_REDACTED]");
  let original = at(body, ["input", 0, "output"]);
  for (let index = 0; index < depth; index++) original = at(original, [0, "output"]);
  assert.equal(original, EMAIL);
});

test("deep JSON tool inputs are masked without stack overflow or caller mutation", async () => {
  const depth = 6000;
  const nested: unknown = JSON.parse(
    '{"nested":'.repeat(depth) + JSON.stringify(EMAIL) + "}".repeat(depth)
  );
  const body = {
    messages: [{ role: "assistant", content: [{ type: "tool_use", input: nested }] }],
  };
  const { payload } = await mask(body);
  let leaf = at(payload, ["messages", 0, "content", 0, "input"]);
  let original = nested;
  for (let index = 0; index < depth; index++) {
    leaf = at(leaf, ["nested"]);
    original = at(original, ["nested"]);
  }
  assert.equal(leaf, "[EMAIL_REDACTED]");
  assert.equal(original, EMAIL);
});

test("JSON argument replacements cannot inject quote or control syntax", () => {
  const replacements = ['"', "\\", "\n", "\u0000", '\"}:[]\\', "\\u0022", "\ud83d\ude00"];
  for (const replacement of replacements) {
    const output = maskToolArguments(
      '{"key":["old",{"nested":"old"}],"n":1e400}',
      () => replacement
    );
    const parsed: unknown = JSON.parse(String(output));
    assert.equal(at(parsed, ["key", 0]), replacement);
    assert.equal(at(parsed, ["key", 1, "nested"]), replacement);
    assert.ok(String(output).includes('"n":1e400'));
  }
});

test("JSON arguments mask decoded values but preserve keys, number bytes and formatting", async () => {
  const escapedEmail = EMAIL.replace("@", "\\u0040");
  const args = ` { "${EMAIL}" : [ "${escapedEmail}", 1e400, true, null ], "empty": "" } `;
  const { payload } = await mask({ input: [{ type: "function_call", arguments: args }] });
  const output = at(payload, ["input", 0, "arguments"]);
  assert.equal(output, ` { "${EMAIL}" : [ "[EMAIL_REDACTED]", 1e400, true, null ], "empty": "" } `);
  assert.equal(typeof output, "string");
  assert.doesNotThrow(() => JSON.parse(String(output)));
});

test("quoted custom matches in JSON arguments are escaped and restored as values", async () => {
  const secret = 'PRIVATE_"Q"\\folder';
  setPiiSettings({
    enabledTypes: [],
    customPatterns: [
      {
        id: "private",
        name: "Private marker",
        type: "regex",
        pattern: "PRIVATE_.{1,48}",
        enabled: true,
      },
    ],
  });
  const vault = new RequestTokenVault();
  try {
    const { payload } = await mask(
      { input: [{ type: "function_call", arguments: JSON.stringify({ nested: [secret] }) }] },
      { tokenVault: vault }
    );
    const output = at(payload, ["input", 0, "arguments"]);
    assert.equal(typeof output, "string");
    const parsed: unknown = JSON.parse(String(output));
    const token = at(parsed, ["nested", 0]);
    assert.equal(typeof token, "string");
    assert.ok(typeof token === "string" && token !== secret);
    assert.equal(vault.resolve(String(token)), secret);
    assert.deepEqual(JSON.parse(vault.replaceTokens(String(output), "json")), { nested: [secret] });
  } finally {
    vault.dispose();
  }
});

test("malformed argument text is masked without repairing it into an empty call", async () => {
  const args = `{"to":"${EMAIL}"`;
  const { payload } = await mask({ input: [{ type: "function_call", arguments: args }] });
  const output = at(payload, ["input", 0, "arguments"]);
  assert.equal(output, '{"to":"[EMAIL_REDACTED]"');
  assert.throws(() => JSON.parse(String(output)));
});

test("protocol IDs, names, opaque content and media survive beside masked tool outputs", async () => {
  const opaque = {
    type: "input_image",
    image_url: `data:image/png;base64,${EMAIL}`,
    file_id: EMAIL,
  };
  const encrypted = { type: "encrypted_content", encrypted_content: EMAIL };
  const body = {
    model: EMAIL,
    previous_response_id: EMAIL,
    metadata: { user_id: EMAIL },
    instructions: EMAIL,
    input: [
      {
        type: "custom_tool_call",
        id: EMAIL,
        call_id: EMAIL,
        name: EMAIL,
        input: PATCH,
        phase: EMAIL,
        approval_request_id: EMAIL,
      },
      {
        type: "custom_tool_call_output",
        call_id: EMAIL,
        output: [{ type: "input_text", text: EMAIL }, opaque, encrypted],
      },
    ],
  };
  const { payload } = await mask(body);
  assert.equal(at(payload, ["instructions"]), "[EMAIL_REDACTED]");
  for (const key of ["model", "previous_response_id"]) assert.equal(at(payload, [key]), EMAIL);
  assert.equal(at(payload, ["metadata"]), body.metadata);
  for (const key of ["id", "call_id", "name", "phase", "approval_request_id"]) {
    assert.equal(at(payload, ["input", 0, key]), EMAIL);
  }
  assert.deepEqual(at(payload, ["input", 1, "output", 1]), opaque);
  assert.deepEqual(at(payload, ["input", 1, "output", 2]), encrypted);
  assert.equal(at(payload, ["input", 1, "output", 0, "text"]), "[EMAIL_REDACTED]");
});

test("existing system, prompt and nested content carriers remain covered", async () => {
  const body = {
    system: [{ type: "text", text: EMAIL }],
    prompt: EMAIL,
    input: [EMAIL, { role: "user", content: [{ type: "text", text: EMAIL }] }],
    messages: [
      {
        role: "user",
        content: [{ type: "tool_result", content: [{ type: "text", text: EMAIL }] }],
      },
    ],
  };
  const { payload } = await mask(body);
  assert.ok(!JSON.stringify(payload).includes(EMAIL));
});

test("shared top-level text carriers keep their string and array forms", async () => {
  for (const arrayForm of [false, true]) {
    const value = arrayForm ? [{ type: "text", text: EMAIL }] : EMAIL;
    const body = { system: value, input: value, prompt: value };
    freeze(body);
    const { result, payload } = await mask(body);
    const expected = arrayForm ? [{ type: "text", text: "[EMAIL_REDACTED]" }] : "[EMAIL_REDACTED]";
    assert.deepEqual(payload, { system: expected, input: expected, prompt: expected });
    assert.equal(result.meta?.detections, 3);
    assert.deepEqual(body, { system: value, input: value, prompt: value });
  }
});

test("top-level carrier dispatch preserves unsupported shapes and empty values", async () => {
  for (const value of [null, 0, false, {}, "", []]) {
    const body = {
      system: value,
      instructions: value,
      messages: value,
      input: value,
      prompt: value,
    };
    const { result, payload } = await mask(body);
    assert.equal(result.modifiedPayload, undefined);
    assert.equal(payload, body);
  }
  const body = {
    instructions: [{ text: EMAIL }],
    messages: EMAIL,
    prompt: { text: EMAIL },
    system: { text: EMAIL },
  };
  freeze(body);
  const { result, payload } = await mask(body);
  assert.equal(result.modifiedPayload, undefined);
  assert.equal(payload, body);
});

for (const reversible of [false, true]) {
  for (const input of [
    { text: EMAIL },
    { role: "user", content: [{ type: "input_text", text: EMAIL }] },
  ]) {
    test(`singleton Responses ${"text" in input ? "text" : "message"} stays masked through translation, reversible=${reversible}`, async () => {
      const body = { input, metadata: { owner: EMAIL } };
      const before = JSON.stringify(body);
      freeze(body);
      const vault = reversible ? new RequestTokenVault() : undefined;
      try {
        const registry = new GuardrailRegistry();
        registry.register(masker);
        const result = await registry.runPreCallHooks(body, { tokenVault: vault, log });
        assert.equal(result.blocked, false);
        assert.deepEqual(result.results.map((entry) => entry.error).filter(Boolean), []);
        const token = vault?.tokenize("email", EMAIL) ?? "[EMAIL_REDACTED]";
        const translated = openaiResponsesToOpenAIRequest("gpt-4", result.payload, false, {});
        assert.deepEqual(at(translated, ["messages", 0, "content"]), [
          { type: "text", text: token },
        ]);
        assert.equal(at(result.payload, ["metadata"]), body.metadata);
        assert.equal(JSON.stringify(body), before);
        if (vault) assert.equal(vault.resolve(token), EMAIL);
      } finally {
        vault?.dispose();
      }
    });
  }

  test(`custom tool output wrapper stays masked through translation, reversible=${reversible}`, async () => {
    const metadata = { owner: EMAIL };
    const body = {
      input: [
        { type: "custom_tool_call", call_id: "fc_one", name: "send", input: "request" },
        { type: "custom_tool_call_output", call_id: "fc_one", output: { output: EMAIL, metadata } },
      ],
    };
    const before = JSON.stringify(body);
    freeze(body);
    const vault = reversible ? new RequestTokenVault() : undefined;
    try {
      const registry = new GuardrailRegistry();
      registry.register(masker);
      const result = await registry.runPreCallHooks(body, { tokenVault: vault, log });
      assert.equal(result.blocked, false);
      assert.deepEqual(result.results.map((entry) => entry.error).filter(Boolean), []);
      validateResponsesToolHistory(result.payload);
      const token = vault?.tokenize("email", EMAIL) ?? "[EMAIL_REDACTED]";
      const translated = openaiResponsesToOpenAIRequest("gpt-4", result.payload, false, {});
      assert.deepEqual(at(translated, ["messages", 1]), {
        role: "tool",
        tool_call_id: "fc_one",
        content: token,
      });
      assert.equal(at(result.payload, ["input", 1, "output", "output"]), token);
      assert.equal(at(result.payload, ["input", 1, "output", "metadata"]), metadata);
      assert.equal(JSON.stringify(body), before);
      if (vault) assert.equal(vault.resolve(token), EMAIL);
    } finally {
      vault?.dispose();
    }
  });
}

test("no detections leave the payload and untouched metadata by identity", async () => {
  const body = {
    instructions: "read the file",
    input: [{ type: "function_call", arguments: ' { "n": 2 } ' }],
    _toolNameMap: new Map([["alias", "tool"]]),
  };
  const { result, payload } = await mask(body);
  assert.equal(result.modifiedPayload, undefined);
  assert.equal(payload, body);
  assert.equal(at(payload, ["_toolNameMap"]), body._toolNameMap);
});

for (const redaction of [false, true]) {
  for (const reversible of [false, true]) {
    test(`registry and response exit preserve gates: redaction=${redaction}, reversible=${reversible}`, async () => {
      process.env.PII_REDACTION_ENABLED = String(redaction);
      process.env.PII_REVERSIBLE_VAULT_ENABLED = String(reversible);
      const live = getLiveTokenVaultCount();
      const body = {
        instructions: EMAIL,
        input: [
          {
            type: "function_call",
            call_id: "fc_one",
            name: "send",
            arguments: JSON.stringify({ to: EMAIL }),
          },
          { type: "function_call_output", call_id: "fc_one", output: EMAIL },
        ],
      };
      const registry = new GuardrailRegistry();
      registry.register(masker);
      const response = await runWithRequestTokenVault(
        async () => {
          const vault = getActiveRequestTokenVault();
          assert.equal(!!vault, redaction && reversible);
          const result = await registry.runPreCallHooks(body, { tokenVault: vault, log });
          assert.equal(result.blocked, false);
          validateResponsesToolHistory(result.payload);
          const expected = redaction
            ? reversible
              ? vault?.tokenize("email", EMAIL)
              : "[EMAIL_REDACTED]"
            : EMAIL;
          assert.equal(result.payload.instructions, expected);
          assert.equal(JSON.parse(result.payload.input[0].arguments).to, expected);
          assert.equal(result.payload.input[1].output, expected);
          if (!redaction) assert.equal(result.payload, body);
          return Response.json({ output_text: result.payload.instructions });
        },
        { log }
      );
      assert.equal(
        (await response.json()).output_text,
        redaction && !reversible ? "[EMAIL_REDACTED]" : EMAIL
      );
      assert.equal(getLiveTokenVaultCount(), live);
    });
  }
}

for (const [field, forwardedField] of [
  ["refusal", "refusal"],
  ["reasoning_content", "reasoning_content"],
  ["reasoning", "reasoning_content"],
  ["reasoning_text", "reasoning_text"],
  ["thinking", "thinking"],
  ["thought", "thought"],
]) {
  test(`masks assistant ${field} before reasoning replay`, async () => {
    const body = {
      reasoning_effort: "high",
      messages: [
        { role: "user", content: "hello" },
        { role: "assistant", content: "answer", [field]: EMAIL },
        { role: "user", content: "continue" },
      ],
    };
    freeze(body);
    const { result, payload } = await mask(body);
    assert.equal(at(payload, ["messages", 1, field]), "[EMAIL_REDACTED]");
    assert.equal(result.meta?.detections, 1);
    const forwarded = translateRequest(
      "openai",
      "openai",
      "deepseek-v4-flash",
      payload,
      false,
      null,
      "deepseek"
    );
    assert.equal(at(forwarded, ["messages", 1, forwardedField]), "[EMAIL_REDACTED]");
    assert.equal(at(body, ["messages", 1, field]), EMAIL);
  });
}

test("masks reasoning detail text and content without rewriting opaque companions", async () => {
  const details = [
    { type: "reasoning.text", text: EMAIL, id: EMAIL },
    { type: "reasoning.text", content: EMAIL },
    { type: "reasoning.encrypted", data: EMAIL, format: "opaque" },
    { type: "reasoning.text", text: EMAIL, signature: "signed-fixture" },
  ];
  const body = {
    reasoning_effort: "high",
    messages: [
      { role: "user", content: "hello" },
      { role: "assistant", content: "answer", reasoning_details: details },
      { role: "user", content: "continue" },
    ],
  };
  freeze(body);
  const { payload } = await mask(body);
  const forwarded = translateRequest(
    "openai",
    "openai",
    "deepseek-v4-flash",
    payload,
    false,
    null,
    "deepseek"
  );
  assert.deepEqual(at(forwarded, ["messages", 1, "reasoning_details"]), [
    { ...details[0], text: "[EMAIL_REDACTED]" },
    { ...details[1], content: "[EMAIL_REDACTED]" },
    details[2],
    details[3],
  ]);
  assert.equal(details[0].text, EMAIL);
  assert.equal(details[1].content, EMAIL);
});

test("masks Responses reasoning summaries without changing encrypted replay state", async () => {
  const item = {
    type: "reasoning",
    id: "rs_synthetic",
    summary: [{ type: "summary_text", text: EMAIL }],
    encrypted_content: EMAIL,
  };
  const body = { input: [item] };
  freeze(body);
  const { result, payload } = await mask(body);
  assert.equal(at(payload, ["input", 0, "summary", 0, "text"]), "[EMAIL_REDACTED]");
  assert.equal(result.meta?.detections, 1);
  const forwarded = translateRequest(
    "openai-responses",
    "openai-responses",
    "gpt-5",
    payload,
    false,
    null,
    "codex"
  );
  assert.deepEqual(at(forwarded, ["input", 0]), {
    ...item,
    summary: [{ type: "summary_text", text: "[EMAIL_REDACTED]" }],
  });
  assert.equal(item.summary[0].text, EMAIL);
});

test("masks unsigned thinking but preserves signed and redacted thinking blocks", async () => {
  const signed = { type: "thinking", thinking: EMAIL, signature: "signed-fixture" };
  const redacted = { type: "redacted_thinking", data: EMAIL };
  const body = {
    messages: [
      {
        role: "assistant",
        content: [signed, redacted, { type: "thinking", thinking: EMAIL, signature: "" }],
      },
    ],
  };
  freeze(body);
  const { result, payload } = await mask(body);
  assert.deepEqual(at(payload, ["messages", 0, "content", 0]), signed);
  assert.deepEqual(at(payload, ["messages", 0, "content", 1]), redacted);
  assert.equal(at(payload, ["messages", 0, "content", 2, "thinking"]), "[EMAIL_REDACTED]");
  assert.equal(result.meta?.detections, 1);
});

test("opaque content values retain identity beside a changed semantic sibling", async () => {
  class OpaqueValue {
    value = EMAIL;
  }
  const values = [new OpaqueValue(), new Map([["to", EMAIL]]), new Date(0)];
  const body = { input: [{ type: "function_call_output", output: [...values, { text: EMAIL }] }] };
  freeze(body);
  const { payload } = await mask(body);
  for (const [index, value] of values.entries()) {
    assert.equal(at(payload, ["input", 0, "output", index]), value);
  }
  assert.equal(at(payload, ["input", 0, "output", 3, "text"]), "[EMAIL_REDACTED]");
});

test("a refusing vault falls back to irreversible masking for the new fields", async () => {
  const { payload } = await mask(
    {
      instructions: EMAIL,
      input: [{ type: "function_call", arguments: JSON.stringify({ to: EMAIL }) }],
    },
    { tokenVault: { tokenize: () => null } }
  );
  assert.equal(at(payload, ["instructions"]), "[EMAIL_REDACTED]");
  assert.deepEqual(JSON.parse(String(at(payload, ["input", 0, "arguments"]))), {
    to: "[EMAIL_REDACTED]",
  });
});
