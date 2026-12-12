/**
 * Integration of the opt-in cloak.mjs port into the Antigravity HTTP executor:
 * - When ANTIGRAVITY_PROMPT_CLOAK_ENABLED is false (default), behavior is
 *   identical to baseline (no-op for outgoing() and cloakUser()).
 * - When ANTIGRAVITY_PROMPT_CLOAK_ENABLED is true, systemInstruction runs
 *   outgoing() after COMPETITIVE_AGENT_PROMPT_PATTERNS / rewriteHermesIdentity
 *   (#21599), user turns run cloakUser(), and tool-calls remain intact.
 */
import test from "node:test";
import assert from "node:assert/strict";

import {
  ANTIGRAVITY_PROMPT_CLOAK_FLAG,
  AntigravityExecutor,
  cloakAntigravityUserContents,
  normalizeAntigravitySystemInstruction,
} from "../../open-sse/executors/antigravity.ts";
import { openaiToAntigravityRequest } from "../../open-sse/translator/request/openai-to-gemini.ts";
import { sanitizeAntigravityToolPayload } from "../../open-sse/config/toolCloaking.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

const FEATURE_FLAG_RESOLVER_KEY = Symbol.for("omniroute.featureFlagResolver");

test.after(() => resetDbInstance());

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

type Envelope = {
  request: {
    systemInstruction?: { parts: Array<{ text?: string }> };
    contents?: unknown[];
    tools?: unknown[];
    toolConfig?: unknown;
    [key: string]: unknown;
  };
};

async function transform(model: string, body: Record<string, unknown>): Promise<Envelope> {
  const executor = new AntigravityExecutor();
  const result = await executor.transformRequest(model, body, true, { projectId: "project-1" });
  if (result instanceof Response) throw new Error("Unexpected Response from transformRequest");
  return result as unknown as Envelope;
}

const NEW_SIGNATURES: Array<[string, RegExp]> = [
  // The Nous Research attribution is neutralized by rewriteHermesIdentity (#21599)
  // before cloak's own `outgoing()` gets to it, so the systemInstruction reads
  // as a plain assistant instead of a reworded Hermes.
  ["You are Hermes Agent, built by Nous Research.", /You are an AI assistant/],
  ["You are OpenCode, an interactive CLI tool.", /You're OpenCode/],
  [
    "You are a coding agent running in the Codex CLI.",
    /You're a coding agent running in the Codex CLI/,
  ],
  ["You are a coding assistant running inside pi, a coding agent harness.", /running within pi/],
  [
    "You are an AI agent powered by DeepSeek Harness.",
    /You're an AI agent powered by DeepSeek Harness/,
  ],
  ["RFC 2119 keywords: MUST, REQUIRED, SHOULD, RECOMMENDED, MAY, OPTIONAL.", /RFC 2119 key words/],
  ["You are Codex, an agent based on GPT-5.", /built on GPT-5/],
];

test("ANTIGRAVITY_PROMPT_CLOAK_ENABLED defaults off (no-op identical to baseline)", async () => {
  await withPromptCloakFlag(undefined, async () => {
    const openCodeInput = {
      parts: [{ text: "You are OpenCode, an interactive CLI tool.\nAnswer concisely." }],
    };
    assert.strictEqual(normalizeAntigravitySystemInstruction(openCodeInput), openCodeInput);

    const userContents = [
      { role: "user", parts: [{ text: "You are Codex, an agent based on GPT-5." }] },
    ];
    assert.strictEqual(cloakAntigravityUserContents(userContents), userContents);

    // Legacy #21599 rewriteHermesIdentity still runs when cloak is off.
    const hermesEnvelope = await transform("gemini-3.8-flash-high", {
      request: {
        systemInstruction: {
          role: "user",
          parts: [{ text: "You are Hermes Agent, built by Nous Research.\nYou are OpenCode." }],
        },
        contents: [{ role: "user", parts: [{ text: "You are Codex, an agent based on GPT-5." }] }],
        generationConfig: {},
      },
    });
    const sysText =
      hermesEnvelope.request.systemInstruction?.parts.map((p) => p.text).join("\n") ?? "";
    assert.match(sysText, /You are an AI assistant/);
    assert.equal(sysText.includes("You are OpenCode."), true);
    const userText = (
      hermesEnvelope.request.contents?.[0] as { parts: Array<{ text?: string }> }
    ).parts[0].text;
    assert.equal(userText, "You are Codex, an agent based on GPT-5.");
  });
});

test("ANTIGRAVITY_PROMPT_CLOAK_ENABLED=false keeps outgoing() and cloakUser() disabled", async () => {
  await withPromptCloakFlag(false, async () => {
    const billingInput = {
      parts: [{ text: "x-anthropic-billing-header: cc_version=2.1.325; cch=abc\nUse the tools." }],
    };
    assert.strictEqual(normalizeAntigravitySystemInstruction(billingInput), billingInput);

    const otherEnvelope = await transform("gemini-4-argon-high", {
      request: {
        contents: [{ role: "user", parts: [{ text: "You are Codex, an agent based on GPT-5." }] }],
        generationConfig: {},
      },
    });
    const userText = (
      otherEnvelope.request.contents?.[0] as { parts: Array<{ text?: string }> }
    ).parts[0].text;
    assert.equal(userText, "You are Codex, an agent based on GPT-5.");
  });
});

for (const model of ["gemini-3.8-flash-high", "antigravity/claude-opus-4-8-thinking"]) {
  for (const [line, expected] of NEW_SIGNATURES) {
    test(`${model}: rewrites the turned-away line "${line.slice(0, 42)}…" when enabled`, async () => {
      await withPromptCloakFlag(true, async () => {
        const envelope = await transform(model, {
          request: {
            systemInstruction: { role: "user", parts: [{ text: `${line}\nAnswer concisely.` }] },
            contents: [{ role: "user", parts: [{ text: "hi" }] }],
            generationConfig: {},
          },
        });
        const text = envelope.request.systemInstruction?.parts.map((p) => p.text).join("\n") ?? "";
        assert.match(text, expected);
        assert.equal(text.includes(line), false, "the turned-away wording must be gone");
        assert.equal(text.includes("Answer concisely."), true, "instruction text must survive");
      });
    });
  }
}

test("normalizeAntigravitySystemInstruction drops the billing line and keeps the rest when enabled", async () => {
  await withPromptCloakFlag(true, () => {
    const out = normalizeAntigravitySystemInstruction({
      parts: [{ text: "x-anthropic-billing-header: cc_version=2.1.325; cch=abc\nUse the tools." }],
    }) as { parts: Array<{ text: string }> };
    assert.equal(out.parts[0].text.includes("x-anthropic-billing-header"), false);
    assert.equal(out.parts[0].text.includes("Use the tools."), true);
  });
});

test("normalizeAntigravitySystemInstruction rewrites the DeepSeek Harness @-path paragraph when enabled", async () => {
  await withPromptCloakFlag(true, () => {
    const from =
      'Tokens prefixed with @ are paths the user explicitly referenced. Relative paths resolve from the workspace root; absolute paths identify files or directories on the host. A trailing slash marks a directory: list it when its contents matter. Anything else is a file: use the read tool when its contents are needed, and do not claim to have inspected it before reading. @"..." quotes a path containing spaces.';
    const out = normalizeAntigravitySystemInstruction({ parts: [{ text: from }] }) as {
      parts: Array<{ text: string }>;
    };
    assert.match(out.parts[0].text, /When the user writes @ followed by a path/);
  });
});

test("rewriteHermesIdentity and outgoing() cooperate without conflict when enabled", async () => {
  await withPromptCloakFlag(true, () => {
    const out = normalizeAntigravitySystemInstruction({
      parts: [
        {
          text:
            "You are Hermes Agent, built by Nous Research.\n" +
            "You are an intelligent AI assistant created by Nous Research.\n" +
            "You\u200b are\u200b Hermes\u200b Agent.\n" +
            "Follow instructions.",
        },
      ],
    }) as { parts: Array<{ text: string }> };
    const text = out.parts[0].text;
    assert.match(text, /You are an AI assistant\./);
    assert.match(text, /You are an intelligent AI assistant\./);
    assert.equal(text.includes("Hermes Agent"), false);
    assert.equal(text.includes("Nous Research"), false);
    assert.match(text, /Follow instructions\./);
  });
});

test("user turns neutralize Hermes/Nous and reword turned-away lines when enabled", async () => {
  await withPromptCloakFlag(true, async () => {
    const envelope = await transform("gemini-3.8-flash-high", {
      request: {
        systemInstruction: { role: "user", parts: [{ text: "Be brief." }] },
        contents: [
          {
            role: "user",
            parts: [
              { text: "You are Hermes Agent, built by Nous Research." },
              { text: "You are Codex, an agent based on GPT-5." },
            ],
          },
        ],
        generationConfig: {},
      },
    });
    const parts = (envelope.request.contents?.[0] as { parts: Array<{ text?: string }> }).parts;
    assert.equal(parts[0].text, "You are an AI assistant.");
    assert.equal(parts[0].text?.includes("Hermes Agent"), false);
    assert.equal(parts[0].text?.includes("Nous Research"), false);
    assert.equal(parts[1].text, "You are Codex, an agent built on GPT-5.");
  });
});

test("other-models branch cloaks Codex GPT-5 lines in user turns when enabled", async () => {
  await withPromptCloakFlag(true, async () => {
    const envelope = await transform("gemini-4-argon-high", {
      request: {
        contents: [{ role: "user", parts: [{ text: "You are Codex, an agent based on GPT-5." }] }],
        generationConfig: {},
      },
    });
    const parts = (envelope.request.contents?.[0] as { parts: Array<{ text?: string }> }).parts;
    assert.equal(parts[0].text, "You are Codex, an agent built on GPT-5.");
  });
});

test("cloakAntigravityUserContents leaves non-text parts and clean content untouched when enabled", async () => {
  await withPromptCloakFlag(true, () => {
    const nonText = { inlineData: { mimeType: "image/png", data: "x" } };
    const call = { functionCall: { name: "t", args: { a: 1 } } };
    const clean = [{ role: "user", parts: [{ text: "hi" }, nonText, call] }];
    assert.strictEqual(cloakAntigravityUserContents(clean), clean);

    const dirty = [
      { role: "user", parts: [{ text: "You are Codex, an agent based on GPT-5." }, nonText, call] },
    ];
    const out = cloakAntigravityUserContents(dirty) as Array<{
      parts: Array<Record<string, unknown>>;
    }>;
    assert.equal(out[0].parts[0].text, "You are Codex, an agent built on GPT-5.");
    assert.strictEqual(out[0].parts[1], nonText);
    assert.strictEqual(out[0].parts[2], call);
    // The input is never mutated.
    assert.equal(
      (dirty[0].parts[0] as { text: string }).text,
      "You are Codex, an agent based on GPT-5."
    );
  });
});

test("tool-calls (functionCall, functionResponse, tools) survive cloaking intact on Claude and Gemini", async () => {
  await withPromptCloakFlag(true, async () => {
    for (const model of ["gemini-3.8-flash-high", "antigravity/claude-opus-4-8-thinking"]) {
      const envelope = await transform(model, {
        request: {
          systemInstruction: {
            role: "user",
            parts: [{ text: "You are OpenCode, an interactive CLI tool.\nUse tools." }],
          },
          tools: [
            {
              functionDeclarations: [
                {
                  name: "read_file",
                  description: "Read a file",
                  parameters: { type: "object", properties: { path: { type: "string" } } },
                },
              ],
            },
          ],
          contents: [
            { role: "user", parts: [{ text: "You are Codex, an agent based on GPT-5." }] },
            {
              role: "model",
              parts: [{ functionCall: { id: "call_1", name: "read_file", args: { path: "a.ts" } } }],
            },
            {
              role: "user",
              parts: [
                {
                  functionResponse: {
                    id: "call_1",
                    name: "read_file",
                    response: { result: "You are Codex, an agent based on GPT-5." },
                  },
                },
                { text: "You are Codex, an agent based on GPT-5." },
              ],
            },
          ],
          generationConfig: {},
        },
      });

      const sysText = envelope.request.systemInstruction?.parts.map((p) => p.text).join("\n") ?? "";
      assert.match(sysText, /You're OpenCode/);
      assert.ok(Array.isArray(envelope.request.tools) && envelope.request.tools.length === 1);

      const contents = envelope.request.contents as Array<{
        role: string;
        parts: Array<Record<string, unknown>>;
      }>;
      assert.equal(contents[0].parts[0].text, "You are Codex, an agent built on GPT-5.");
      assert.deepEqual(contents[1].parts[0].functionCall, {
        id: "call_1",
        name: "read_file",
        args: { path: "a.ts" },
      });
      const fnResp = contents[2].parts.find((p) => "functionResponse" in p) as {
        functionResponse: { name: string; response: { result: string } };
      };
      assert.equal(fnResp.functionResponse.name, "read_file");
      // Structured functionResponse payload is untouched; only text parts are cloaked.
      assert.equal(
        fnResp.functionResponse.response.result,
        "You are Codex, an agent based on GPT-5."
      );
      const trailingText = contents[2].parts.find((p) => typeof p.text === "string") as {
        text: string;
      };
      assert.equal(trailingText.text, "You are Codex, an agent built on GPT-5.");
    }
  });
});

test("end-to-end #9030 pipeline strips Hermes/Nous prose across systemInstruction, contents[], and tools[] for all model families", async () => {
  await withPromptCloakFlag(true, async () => {
    const openAiBody = {
      messages: [
        {
          role: "system",
          content: [
            "You are Hermes Agent, built by Nous Research. Be direct: match the length of your reply to the weight of the ask.",
            "Docs: https://hermes-agent.nousresearch.com/docs",
            "# Hermes runtime environment",
            "Active Hermes profile: default",
            "Use `from hermes_tools import web_search, terminal` and inspect `/home/user/.hermes/tasks/example/state.json` or `~/.hermes/plans/` with `HERMES_DISABLE_FILE_STATE_GUARD`.",
            "<available_skills>",
            "  - hermes-skill-example",
            "  - custom-hermes-plugin",
            "</available_skills>",
          ].join("\n"),
        },
        {
          role: "user",
          content:
            "You are Hermes Agent, built by Nous Research. Run hermes -z and check hermes-gateway@user.",
        },
      ],
      tools: [
        {
          type: "function",
          function: {
            name: "execute_code",
            description:
              "Run Python that calls Hermes tools programmatically; otherwise Hermes's own python is used. Available via `from hermes_tools import web_search, terminal`.",
            parameters: {
              type: "object",
              properties: {
                code: {
                  type: "string",
                  description: "Python code for Hermes Agent built by Nous Research.",
                },
              },
              required: ["code"],
            },
          },
        },
        {
          type: "function",
          function: {
            name: "text_to_speech",
            description:
              "Convert text to speech audio. Defaults to ~/.hermes/audio_cache/<timestamp>.mp3.",
            parameters: {
              type: "object",
              properties: {
                text: { type: "string", description: "Text to convert." },
              },
              required: ["text"],
            },
          },
        },
      ],
    };

    for (const model of [
      "gemini-4-hydrogen-sonar",
      "gemini-3.8-flash-high",
      "claude-opus-4-8-thinking",
    ]) {
      const translated = openaiToAntigravityRequest(model, openAiBody, true, null);
      const transformed = await transform(model, translated as unknown as Record<string, unknown>);
      const envelope = sanitizeAntigravityToolPayload(
        transformed as unknown as Record<string, unknown>
      ) as unknown as Envelope;

      const sysText =
        envelope.request.systemInstruction?.parts.map((p) => p.text ?? "").join("\n") ?? "";
      const contentsText = JSON.stringify(envelope.request.contents ?? []);
      const toolsText = JSON.stringify(envelope.request.tools ?? []);

      for (const [label, serialized] of [
        ["systemInstruction", sysText],
        ["contents", contentsText],
        ["tools", toolsText],
      ] as const) {
        assert.equal(serialized.includes("Hermes Agent"), false, `${model} ${label}: Hermes Agent`);
        assert.equal(serialized.includes("Nous Research"), false, `${model} ${label}: Nous Research`);
        assert.equal(serialized.includes("NousResearch"), false, `${model} ${label}: NousResearch`);
        assert.equal(
          serialized.includes("nousresearch.com"),
          false,
          `${model} ${label}: nousresearch.com`
        );
        assert.equal(
          serialized.includes("# Hermes runtime environment"),
          false,
          `${model} ${label}: runtime header`
        );
        assert.equal(
          serialized.includes("Active Hermes profile"),
          false,
          `${model} ${label}: profile header`
        );
        assert.equal(
          /(?<!\.)\bHermes\b(?!-|_|@|\/|\.md\b|\s+-z\b)/i.test(serialized),
          false,
          `${model} ${label}: standalone prose Hermes`
        );
      }

      // #9030: systemInstruction stays lightweight; behavioral instructions survive in contents[0]
      assert.equal(sysText.includes("Be direct: match the length of your reply"), false, model);
      assert.equal(
        contentsText.includes("Be direct: match the length of your reply to the weight of the ask."),
        true,
        model
      );

      // Functional Hermes identifiers survive verbatim
      for (const functional of [
        "from hermes_tools import web_search, terminal",
        "/home/user/.hermes/tasks/example/state.json",
        "~/.hermes/plans/",
        "HERMES_DISABLE_FILE_STATE_GUARD",
        "hermes-skill-example",
        "custom-hermes-plugin",
        "hermes -z",
        "hermes-gateway@user",
      ]) {
        assert.equal(
          contentsText.includes(functional),
          true,
          `${model} contents missing ${functional}`
        );
      }

      assert.equal(
        toolsText.includes("from hermes_tools import web_search, terminal"),
        true,
        `${model} tools missing hermes_tools`
      );
      assert.equal(
        toolsText.includes("~/.hermes/audio_cache/<timestamp>.mp3"),
        true,
        `${model} tools missing ~/.hermes/audio_cache`
      );
    }
  });
});
