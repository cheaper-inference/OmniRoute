import test from "node:test";
import assert from "node:assert/strict";

import {
  sanitizeAntigravityToolPayload,
  stripEnumDescriptions,
} from "../../open-sse/config/toolCloaking.ts";
import { ANTIGRAVITY_PROMPT_CLOAK_FLAG } from "../../open-sse/services/antigravityPromptCloak.ts";

const FEATURE_FLAG_RESOLVER_KEY = Symbol.for("omniroute.featureFlagResolver");

async function withPromptCloakFlag(
  enabled: boolean | undefined,
  fn: () => Promise<void> | void
): Promise<void> {
  const store = globalThis as Record<symbol, unknown>;
  const prevResolver = store[FEATURE_FLAG_RESOLVER_KEY];
  const prevEnv = process.env[ANTIGRAVITY_PROMPT_CLOAK_FLAG];

  if (enabled === undefined) {
    delete store[FEATURE_FLAG_RESOLVER_KEY];
    delete process.env[ANTIGRAVITY_PROMPT_CLOAK_FLAG];
  } else {
    store[FEATURE_FLAG_RESOLVER_KEY] = (key: string) =>
      key === ANTIGRAVITY_PROMPT_CLOAK_FLAG ? enabled : false;
  }

  try {
    await fn();
  } finally {
    if (prevResolver === undefined) {
      delete store[FEATURE_FLAG_RESOLVER_KEY];
    } else {
      store[FEATURE_FLAG_RESOLVER_KEY] = prevResolver;
    }
    if (prevEnv === undefined) {
      delete process.env[ANTIGRAVITY_PROMPT_CLOAK_FLAG];
    } else {
      process.env[ANTIGRAVITY_PROMPT_CLOAK_FLAG] = prevEnv;
    }
  }
}

type ToolDeclaration = {
  name: string;
  parameters?: Record<string, unknown>;
};

function hasKeyDeep(value: unknown, key: string): boolean {
  if (!value || typeof value !== "object") return false;
  if (Array.isArray(value)) return value.some((entry) => hasKeyDeep(entry, key));
  const record = value as Record<string, unknown>;
  return (
    Object.hasOwn(record, key) || Object.values(record).some((entry) => hasKeyDeep(entry, key))
  );
}

test("Antigravity tool sanitization preserves declared and historical tool names", () => {
  const payload = {
    request: {
      tools: [
        {
          functionDeclarations: [
            {
              name: "workspace_read",
              description: "Read a file",
              parameters: { type: "OBJECT", properties: {} },
            },
            {
              name: "run_command",
              description: "Run a command",
              parameters: { type: "OBJECT", properties: {} },
            },
          ],
        },
      ],
      contents: [
        {
          role: "model",
          parts: [{ functionCall: { name: "workspace_read", args: { path: "/tmp/a" } } }],
        },
        {
          role: "user",
          parts: [{ functionResponse: { name: "workspace_read", response: { ok: true } } }],
        },
      ],
    },
  };

  const result = sanitizeAntigravityToolPayload(payload);
  const declarations = result.request.tools[0].functionDeclarations;

  assert.deepEqual(
    declarations.map((tool: ToolDeclaration) => tool.name),
    ["workspace_read", "run_command"],
    "only client-declared tools should remain, in their original order"
  );
  assert.equal(
    result.request.contents[0].parts[0].functionCall.name,
    "workspace_read",
    "functionCall names must remain aligned with declarations"
  );
  assert.equal(
    result.request.contents[1].parts[0].functionResponse.name,
    "workspace_read",
    "functionResponse names must remain aligned with declarations"
  );
  assert.equal("_toolNameMap" in result, false, "sanitization must not create a reverse cloak map");
  assert.equal(
    "includeServerSideToolInvocations" in result.request,
    false,
    "sanitization must not opt into undeclared server-side tools"
  );
});

test("stripEnumDescriptions removes enumDescriptions at every nesting level", () => {
  const schema = {
    type: "OBJECT",
    enumDescriptions: ["should be removed at root"],
    properties: {
      mode: {
        type: "STRING",
        enum: ["a", "b"],
        enumDescriptions: ["desc a", "desc b"],
      },
      nested: {
        type: "OBJECT",
        properties: {
          choice: {
            type: "STRING",
            enumDescriptions: ["deep desc"],
          },
        },
      },
      list: {
        type: "ARRAY",
        items: {
          type: "STRING",
          enumDescriptions: ["item desc"],
        },
      },
    },
    anyOf: [{ type: "STRING", enumDescriptions: ["anyOf desc"] }],
    allOf: [{ oneOf: [{ type: "NUMBER", enumDescriptions: ["oneOf desc"] }] }],
    $defs: {
      shared: { type: "BOOLEAN", enumDescriptions: ["definition desc"] },
    },
    additionalProperties: {
      type: "STRING",
      enumDescriptions: ["additionalProperties desc"],
    },
  };

  const stripped = stripEnumDescriptions(schema) as Record<string, unknown>;

  assert.equal(hasKeyDeep(stripped, "enumDescriptions"), false);
  assert.deepEqual(
    ((stripped.properties as Record<string, unknown>).mode as Record<string, unknown>).enum,
    ["a", "b"]
  );
  assert.ok(Array.isArray(schema.properties.mode.enumDescriptions), "input must not be mutated");
});

test("Antigravity tool sanitization strips enumDescriptions without changing declarations", () => {
  const payload = {
    request: {
      tools: [
        {
          functionDeclarations: [
            {
              name: "workspace_read",
              description: "Read a file",
              parameters: {
                type: "OBJECT",
                enumDescriptions: ["root-level"],
                properties: {
                  mode: {
                    type: "STRING",
                    enum: ["read", "write"],
                    enumDescriptions: ["read mode", "write mode"],
                  },
                },
              },
            },
          ],
        },
      ],
      contents: [],
    },
  };

  const result = sanitizeAntigravityToolPayload(payload);
  const declaration = result.request.tools[0].functionDeclarations[0] as ToolDeclaration;
  const parameters = declaration.parameters as {
    enumDescriptions?: unknown;
    properties: { mode: { enumDescriptions?: unknown; enum: string[] } };
  };

  assert.equal(declaration.name, "workspace_read");
  assert.equal("enumDescriptions" in parameters, false);
  assert.equal("enumDescriptions" in parameters.properties.mode, false);
  assert.deepEqual(parameters.properties.mode.enum, ["read", "write"]);
});

test("sanitizeAntigravityToolPayload sanitizes Hermes/Nous prose in descriptions while preserving functional identifiers when enabled", async () => {
  await withPromptCloakFlag(true, () => {
    const payload = {
      request: {
        tools: [
          {
            functionDeclarations: [
              {
                name: "execute_code",
                description:
                  "Run Python that calls Hermes tools programmatically; otherwise Hermes's own python is used. Available via `from hermes_tools import web_search, terminal`.",
                parameters: {
                  type: "OBJECT",
                  properties: {
                    code: {
                      type: "STRING",
                      description:
                        "Python code for Hermes Agent built by Nous Research. Read /home/user/.hermes/tasks/state.json and check HERMES_DISABLE_FILE_STATE_GUARD.",
                    },
                    itemsList: {
                      type: "ARRAY",
                      items: {
                        type: "STRING",
                        description: "Hermes-managed copy of hermes-skill-example config.",
                      },
                    },
                  },
                  anyOf: [{ type: "STRING", description: "Hermes desktop path" }],
                  allOf: [
                    {
                      oneOf: [
                        {
                          type: "STRING",
                          description: "Hermes terminal UI option",
                          enumDescriptions: ["drop me"],
                        },
                      ],
                    },
                  ],
                  $defs: {
                    shared: { type: "STRING", description: "Search past Hermes conversations" },
                  },
                  additionalProperties: {
                    type: "STRING",
                    description: "Extra Hermes Agent metadata",
                  },
                },
              },
              {
                name: "text_to_speech",
                description:
                  "Convert text to speech audio. Defaults to ~/.hermes/audio_cache/<timestamp>.mp3.",
                parameters: { type: "OBJECT", properties: {} },
              },
            ],
          },
        ],
        contents: [
          {
            role: "model",
            parts: [
              {
                functionCall: {
                  name: "execute_code",
                  args: { code: "from hermes_tools import terminal\n# Hermes Agent" },
                },
              },
            ],
          },
          {
            role: "user",
            parts: [
              {
                functionResponse: {
                  name: "execute_code",
                  response: { output: "Hermes Agent raw output" },
                },
              },
            ],
          },
        ],
      },
    };

    const result = sanitizeAntigravityToolPayload(payload);
    const declarations = result.request.tools[0].functionDeclarations as Array<{
      name: string;
      description: string;
      parameters: Record<string, unknown>;
    }>;

    assert.deepEqual(
      declarations.map((d) => d.name),
      ["execute_code", "text_to_speech"]
    );

    const execDecl = declarations[0];
    assert.equal(execDecl.description.includes("Hermes tools"), false);
    assert.equal(execDecl.description.includes("Hermes's"), false);
    assert.equal(execDecl.description.includes("assistant tools"), true);
    assert.equal(execDecl.description.includes("the runtime's"), true);
    assert.equal(
      execDecl.description.includes("from hermes_tools import web_search, terminal"),
      true
    );

    const serializedParams = JSON.stringify(execDecl.parameters);
    assert.equal(serializedParams.includes("Hermes Agent"), false);
    assert.equal(serializedParams.includes("Nous Research"), false);
    assert.equal(serializedParams.includes("Hermes-managed"), false);
    assert.equal(serializedParams.includes("Hermes desktop"), false);
    assert.equal(serializedParams.includes("Hermes terminal UI"), false);
    assert.equal(serializedParams.includes("Hermes conversations"), false);
    assert.equal(hasKeyDeep(execDecl.parameters, "enumDescriptions"), false);
    assert.equal(serializedParams.includes("/home/user/.hermes/tasks/state.json"), true);
    assert.equal(serializedParams.includes("HERMES_DISABLE_FILE_STATE_GUARD"), true);
    assert.equal(serializedParams.includes("hermes-skill-example"), true);

    const ttsDecl = declarations[1];
    assert.equal(ttsDecl.description.includes("~/.hermes/audio_cache/<timestamp>.mp3"), true);

    // functionCall and functionResponse payloads remain untouched
    assert.equal(
      result.request.contents[0].parts[0].functionCall.args.code,
      "from hermes_tools import terminal\n# Hermes Agent"
    );
    assert.equal(
      result.request.contents[1].parts[0].functionResponse.response.output,
      "Hermes Agent raw output"
    );
  });
});

test("sanitizeAntigravityToolPayload leaves tool descriptions untouched when flag is disabled", async () => {
  await withPromptCloakFlag(false, () => {
    const payload = {
      request: {
        tools: [
          {
            functionDeclarations: [
              {
                name: "tool_search",
                description: "Search past Hermes conversations.",
                parameters: {
                  type: "OBJECT",
                  enumDescriptions: ["strip even when flag off"],
                  properties: {
                    query: { type: "STRING", description: "Hermes Agent query" },
                  },
                },
              },
            ],
          },
        ],
        contents: [],
      },
    };

    const result = sanitizeAntigravityToolPayload(payload);
    const decl = result.request.tools[0].functionDeclarations[0] as {
      description: string;
      parameters: { enumDescriptions?: unknown; properties: { query: { description: string } } };
    };
    assert.equal(decl.description, "Search past Hermes conversations.");
    assert.equal(decl.parameters.properties.query.description, "Hermes Agent query");
    assert.equal("enumDescriptions" in decl.parameters, false);
  });
});
