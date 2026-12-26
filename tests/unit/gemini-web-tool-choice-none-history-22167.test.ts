/**
 * #22167 - with `tool_choice: "none"` the shared web tool shim reports hasTools=false so no
 * <tool> contract is injected. gemini-web routed that case to the no-tools prompt builder,
 * which keeps only plain user/assistant text and silently dropped the tool history (the
 * assistant tool call and its `role: "tool"` result). The model then answered without the
 * data the tool already returned. These tests drive `execute()` end to end with a mocked
 * browser and pin both halves: the history is rendered, and neither the contract nor the
 * <tool> response parsing comes back.
 *
 * Run: node --import tsx/esm --test tests/unit/gemini-web-tool-choice-none-history-22167.test.ts
 */
import test from "node:test";
import assert from "node:assert/strict";
import { withGeminiMenu } from "./helpers/geminiWebMenu.ts";

const { GeminiWebExecutor } = await import("../../open-sse/executors/gemini-web.ts");

interface ChatCompletionLike {
  choices: Array<{
    message: { content: string | null; tool_calls?: unknown[] };
    finish_reason: string;
  }>;
}

const LOOKUP_TOOL = {
  type: "function",
  function: {
    name: "lookup_catalog",
    description: "List the catalog items",
    parameters: { type: "object", properties: {} },
  },
};

// A distinctive sentence of the contract serializeToolsToPrompt() emits.
const CONTRACT_MARKER = "The client application provides tools beyond your built-in ones";
const TOOL_RESULT = '["Item A","Item B"]';

const TOOL_HISTORY = [
  { role: "user", content: "What is in the catalog?" },
  {
    role: "assistant",
    content: null,
    tool_calls: [
      { id: "call_1", type: "function", function: { name: "lookup_catalog", arguments: "{}" } },
    ],
  },
  { role: "tool", tool_call_id: "call_1", content: TOOL_RESULT },
];

function makeStreamGenerateRaw(text: string): string {
  const inner = new Array(80).fill(null);
  inner[4] = [[null, [text]]];
  return `)]}'\n10\n[["wrb.fr", null, ${JSON.stringify(JSON.stringify(inner))}]]`;
}

type FakeResponseHandler = (resp: {
  url: () => string;
  text: () => Promise<string>;
}) => Promise<void>;

async function withMockedGeminiBrowser<T>(
  responseText: string,
  fn: (typedPrompt: { value: string }) => Promise<T>
): Promise<T> {
  const playwright = await import("playwright");
  const originalLaunch = playwright.chromium.launch;
  const typedPrompt = { value: "" };

  playwright.chromium.launch = (async () => ({
    newContext: async () => ({
      addCookies: async () => {},
      newPage: async () => {
        let respHandler: FakeResponseHandler | null = null;
        const page = {
          on: (event: string, cb: FakeResponseHandler) => {
            if (event === "response") respHandler = cb;
          },
          goto: async () => {},
          waitForTimeout: async () => {},
          waitForSelector: async () => ({ click: async () => {} }),
          keyboard: {
            type: async (text: string) => {
              typedPrompt.value = text;
            },
            insertText: async (text: string) => {
              typedPrompt.value = text;
            },
            press: async () => {
              if (respHandler) {
                await respHandler({
                  url: () => "https://gemini.google.com/_/BardChatUi/data/.../StreamGenerate?x",
                  text: async () => makeStreamGenerateRaw(responseText),
                });
              }
            },
          },
        };
        return withGeminiMenu(page);
      },
    }),
    close: async () => {},
  })) as unknown as typeof playwright.chromium.launch;

  try {
    return await fn(typedPrompt);
  } finally {
    playwright.chromium.launch = originalLaunch;
  }
}

async function runNoneRequest(messages: unknown[], toolChoice: unknown, responseText: string) {
  return withMockedGeminiBrowser(responseText, async (typedPrompt) => {
    const executor = new GeminiWebExecutor();
    const result = await executor.execute({
      model: "gemini-3.1-pro",
      body: { messages, stream: false, tools: [LOOKUP_TOOL], tool_choice: toolChoice },
      stream: false,
      credentials: { apiKey: "test-cookie" },
      signal: AbortSignal.timeout(10000),
      log: null,
    });
    assert.equal(result.response.status, 200);
    const json = (await result.response.json()) as ChatCompletionLike;
    return { prompt: typedPrompt.value, choice: json.choices[0] };
  });
}

for (const toolChoice of ["none", { type: "none" }] as const) {
  const label = JSON.stringify(toolChoice);

  test(`#22167: tool_choice ${label} keeps the tool history in the prompt, without the contract`, async () => {
    const { prompt, choice } = await runNoneRequest(
      [...TOOL_HISTORY, { role: "user", content: "And the cheapest one?" }],
      toolChoice,
      "Item A is the cheapest."
    );

    assert.ok(prompt.includes(TOOL_RESULT), "the tool result must reach Gemini: " + prompt);
    assert.ok(prompt.includes("lookup_catalog({})"), "the assistant tool call must be rendered");
    assert.ok(prompt.indexOf("lookup_catalog({})") < prompt.indexOf(TOOL_RESULT));
    assert.ok(prompt.includes("What is in the catalog?"), "the earlier ask must stay");
    assert.ok(prompt.endsWith("Current user message:\nAnd the cheapest one?"), prompt);
    assert.ok(!prompt.includes(CONTRACT_MARKER), "no <tool> contract for tool_choice none");
    assert.ok(!prompt.includes("<tool>"), "no <tool> protocol text for tool_choice none");
    assert.equal(choice.message.content, "Item A is the cheapest.");
    assert.equal(choice.finish_reason, "stop");
  });

  test(`#22167: tool_choice ${label} renders a tool continuation with no trailing user turn`, async () => {
    const { prompt } = await runNoneRequest(TOOL_HISTORY, toolChoice, "Two items.");

    assert.ok(prompt.includes(`Tool result [call_1]: ${TOOL_RESULT}`), prompt);
    assert.ok(prompt.includes("lookup_catalog({})"), prompt);
    assert.ok(!prompt.includes(CONTRACT_MARKER), "no <tool> contract for tool_choice none");
  });
}

test("#22167: tool_choice none does not parse <tool> blocks out of the reply", async () => {
  const reply = '<tool>{"name":"lookup_catalog","arguments":{}}</tool>';
  const { choice } = await runNoneRequest(TOOL_HISTORY, "none", reply);

  assert.equal(choice.finish_reason, "stop");
  assert.equal(choice.message.tool_calls, undefined);
  assert.equal(choice.message.content, reply);
});

test("#22167: tool_choice none without tool history keeps the plain no-tools prompt", async () => {
  const { prompt } = await runNoneRequest([{ role: "user", content: "hello there" }], "none", "hi");
  assert.equal(prompt, "hello there");
});
