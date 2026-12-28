// Tool calling for the Gemini Web executor (#7286) — Level 2 of the staged
// approach in the issue: wire the existing `webTools.ts` prompt-emulation
// shim (already proven across 11 other web-cookie executors) into
// gemini-web.ts. claude-web (Level 3) is explicitly out of scope.
//
// gemini-web buffers the *entire* Gemini response before returning (it has
// no true token-by-token streaming — see the executor's docblock), so the
// tool-call decision is made once on the full text, then replayed either as
// a buffered JSON completion or a single terminal SSE chunk.

import test from "node:test";
import assert from "node:assert/strict";
import { withGeminiMenu } from "./helpers/geminiWebMenu.ts";
import { getToolNonce } from "../../open-sse/translator/webTools.ts";

const { GeminiWebExecutor, buildGeminiToolResponse, buildGeminiToolPrompt } =
  await import("../../open-sse/executors/gemini-web.ts");

interface ToolCallLike {
  id: string;
  function: { name: string; arguments: string };
}

interface ChatCompletionLike {
  choices: Array<{
    message: { content: string | null; tool_calls?: ToolCallLike[] };
    finish_reason: string;
  }>;
}

interface StreamChunkLike {
  choices: Array<{
    delta: { role?: string; content?: string; tool_calls?: ToolCallLike[] };
    finish_reason: string | null;
  }>;
}

const GET_WEATHER_TOOL = {
  type: "function",
  function: {
    name: "get_weather",
    description: "Get the current weather for a city",
    parameters: {
      type: "object",
      properties: { city: { type: "string" } },
      required: ["city"],
    },
  },
};

function weatherToolReply(city: string, nonce: string): string {
  const body = JSON.stringify({ name: "get_weather", arguments: { city }, _nonce: nonce });
  return `<tool>${body}</tool>`;
}

function strictBinding(t: { after: (fn: () => void) => void }, on = true) {
  const previous = process.env.GEMINI_WEB_STRICT_TOOL_BINDING;
  if (on) process.env.GEMINI_WEB_STRICT_TOOL_BINDING = "true";
  else delete process.env.GEMINI_WEB_STRICT_TOOL_BINDING;
  t.after(() => {
    if (previous === undefined) delete process.env.GEMINI_WEB_STRICT_TOOL_BINDING;
    else process.env.GEMINI_WEB_STRICT_TOOL_BINDING = previous;
  });
}

// ─── Pure-function tests: buildGeminiToolResponse ───────────────────────────
// (the branching/parsing logic extracted out of the tool-mode path so it is
// directly testable without a full Playwright mock)

test("mixed assistant text and a valid tool call survive the JSON reply", async () => {
  const tools = [GET_WEATHER_TOOL];
  const response = await buildGeminiToolResponse(
    `Sure, let me check.\n${weatherToolReply("Paris", getToolNonce(tools))}`,
    tools,
    false,
    "gemini-3.1-pro",
    "chatcmpl-gwe-test",
    1700000000
  );

  assert.equal(response.status, 200);
  const json = (await response.json()) as ChatCompletionLike;
  const choice = json.choices[0];
  assert.equal(choice.message.content, "Sure, let me check.");
  assert.equal(choice.finish_reason, "tool_calls");
  assert.equal(choice.message.tool_calls.length, 1);
  assert.equal(choice.message.tool_calls[0].function.name, "get_weather");
  assert.deepEqual(JSON.parse(choice.message.tool_calls[0].function.arguments), {
    city: "Paris",
  });
});

test("#7286: malformed <tool> JSON degrades to ordinary chat content — never throws, never a 500", async () => {
  const responseText = "Here's what I found: <tool>{not valid json</tool>";

  const response = await buildGeminiToolResponse(
    responseText,
    [GET_WEATHER_TOOL],
    false,
    "gemini-3.1-pro",
    "chatcmpl-gwe-test",
    1700000000
  );

  assert.equal(response.status, 200);
  const json = (await response.json()) as ChatCompletionLike;
  const choice = json.choices[0];
  assert.equal(choice.finish_reason, "stop");
  assert.equal(choice.message.tool_calls, undefined);
  assert.ok(typeof choice.message.content === "string" && choice.message.content.length > 0);
});

test("#7286: streaming assembly — role chunk, then terminal chunk with delta.tool_calls, then [DONE]", async () => {
  const tools = [GET_WEATHER_TOOL];
  const response = await buildGeminiToolResponse(
    weatherToolReply("Tokyo", getToolNonce(tools)),
    tools,
    true,
    "gemini-3.1-pro",
    "chatcmpl-gwe-test",
    1700000000
  );

  assert.equal(response.status, 200);
  assert.equal(response.headers.get("Content-Type"), "text/event-stream");
  const bodyText = await response.text();
  const dataLines = bodyText
    .split("\n\n")
    .map((chunk) => chunk.trim())
    .filter((chunk) => chunk.startsWith("data: "))
    .map((chunk) => chunk.slice("data: ".length));

  assert.equal(dataLines[dataLines.length - 1], "[DONE]");
  const parsed: StreamChunkLike[] = dataLines
    .slice(0, -1)
    .map((line) => JSON.parse(line) as StreamChunkLike);
  assert.equal(parsed.length, 2, "expected a role chunk + one terminal chunk");
  assert.deepEqual(parsed[0].choices[0].delta, { role: "assistant" });
  assert.equal(parsed[0].choices[0].finish_reason, null);

  const terminal = parsed[1];
  assert.equal(terminal.choices[0].finish_reason, "tool_calls");
  assert.equal(terminal.choices[0].delta.tool_calls?.length, 1);
  assert.equal(terminal.choices[0].delta.tool_calls?.[0].function.name, "get_weather");
});

test("mixed assistant text precedes the valid call in buffered SSE", async () => {
  const tools = [GET_WEATHER_TOOL];
  const prose = "I will check the fixture.";
  const response = await buildGeminiToolResponse(
    `${prose}\n${weatherToolReply("Paris", getToolNonce(tools))}`,
    tools,
    true,
    "gemini-3.1-pro",
    "gwe-prose",
    1700000000
  );
  const chunks = (await response.text())
    .trimEnd()
    .split("\n\n")
    .map((chunk) => chunk.slice("data: ".length));
  assert.equal(chunks.length, 4);
  const [role, text, terminal, end] = chunks;
  const roleChoice = (JSON.parse(role) as StreamChunkLike).choices[0];
  const textChoice = (JSON.parse(text) as StreamChunkLike).choices[0];
  const toolChoice = (JSON.parse(terminal) as StreamChunkLike).choices[0];
  assert.deepEqual(roleChoice.delta, { role: "assistant" });
  assert.deepEqual(textChoice.delta, { content: prose });
  assert.equal(textChoice.finish_reason, null);
  assert.equal(toolChoice.finish_reason, "tool_calls");
  assert.equal(toolChoice.delta.tool_calls?.[0].function.name, "get_weather");
  assert.equal(end, "[DONE]");
});

test("same-name calls remain distinct within and across Gemini responses", async (t) => {
  t.mock.method(Date, "now", () => 1700000000000);
  const replyOptions = [GET_WEATHER_TOOL];
  const nonce = getToolNonce(replyOptions);
  const toolReply = ["Paris", "Tokyo"].map((city) => weatherToolReply(city, nonce)).join("\n");
  const [jsonResponse, streamResponse] = await Promise.all([
    buildGeminiToolResponse(toolReply, replyOptions, false, "gemini-3.1-pro", "gwe-a", 1700000000),
    buildGeminiToolResponse(toolReply, replyOptions, true, "gemini-3.1-pro", "gwe-b", 1700000000),
  ]);
  const json = (await jsonResponse.json()) as ChatCompletionLike;
  const data = (await streamResponse.text())
    .split("\n\n")
    .filter((chunk) => chunk.startsWith("data: ") && chunk !== "data: [DONE]")
    .map((chunk) => JSON.parse(chunk.slice("data: ".length)) as StreamChunkLike);
  const jsonCalls = json.choices[0].message.tool_calls;
  const streamCalls = data.at(-1)?.choices[0].delta.tool_calls;
  assert.ok(jsonCalls);
  assert.ok(streamCalls);
  assert.equal(jsonCalls.length, 2);
  assert.equal(streamCalls.length, 2);
  for (const calls of [jsonCalls, streamCalls]) {
    assert.deepEqual(
      calls.map((call) => JSON.parse(call.function.arguments)),
      [{ city: "Paris" }, { city: "Tokyo" }]
    );
  }
  assert.equal(new Set([...jsonCalls, ...streamCalls].map((call) => call.id)).size, 4);
});

test("#7286: no <tool> block and no requested tools → toolCalls untouched (plain content passthrough)", async () => {
  const response = await buildGeminiToolResponse(
    "Just a normal answer, nothing to call.",
    [GET_WEATHER_TOOL],
    false,
    "gemini-3.1-pro",
    "chatcmpl-gwe-test",
    1700000000
  );

  const json = (await response.json()) as ChatCompletionLike;
  const choice = json.choices[0];
  assert.equal(choice.finish_reason, "stop");
  assert.equal(choice.message.tool_calls, undefined);
  assert.equal(choice.message.content, "Just a normal answer, nothing to call.");
});

test("only complete results matching an active declared tool and its argument schema become calls", async (t) => {
  strictBinding(t);
  const tools = [GET_WEATHER_TOOL];
  const nonce = getToolNonce(tools);
  const rejected = [
    `<tool>${JSON.stringify({ name: "get_weather_summary", arguments: { city: "Paris" }, _nonce: nonce })}</tool>`,
    `<tool>${JSON.stringify({ name: "get_weather", arguments: { city: 3 }, _nonce: nonce })}</tool>`,
    `<tool>${JSON.stringify({ name: "get_weather", arguments: {}, _nonce: nonce })}</tool>`,
    '<tool>{name:"get_weather",arguments:{city:"Paris"},_nonce:"' + nonce + '"}</tool>',
    weatherToolReply("Paris", "different-request"),
    '<tool>{"name":"get_weather","arguments":{"city":"Paris"}}</tool>',
  ];
  for (const text of rejected) {
    const response = await buildGeminiToolResponse(
      text,
      tools,
      false,
      "gemini-3.1-pro",
      "gwe-test",
      1700000000
    );
    const { choices } = (await response.json()) as ChatCompletionLike;
    assert.equal(choices[0].finish_reason, "stop");
    assert.equal(choices[0].message.tool_calls, undefined);
    assert.equal(choices[0].message.content, text);
  }
});

test("quoted and fenced examples remain ordinary text even when showing a valid tool envelope", async (t) => {
  strictBinding(t);
  const tools = [GET_WEATHER_TOOL];
  const example = weatherToolReply("Paris", getToolNonce(tools));
  const text =
    `An example is ${example} in the documentation.\n\n` + ["```text", example, "```"].join("\n");
  const response = await buildGeminiToolResponse(
    text,
    tools,
    false,
    "gemini-3.1-pro",
    "gwe-test",
    1700000000
  );
  const { choices } = (await response.json()) as ChatCompletionLike;
  assert.equal(choices[0].finish_reason, "stop");
  assert.equal(choices[0].message.tool_calls, undefined);
  assert.equal(choices[0].message.content, text);
});

test("the strict binding is opt-in: without the flag the shared parser reads the call", async (t) => {
  const tools = [GET_WEATHER_TOOL];
  const nonce = getToolNonce(tools);
  // Arguments outside the declared schema: only the strict parser refuses them.
  const text = `<tool>${JSON.stringify({ name: "get_weather", arguments: { city: 3 }, _nonce: nonce })}</tool>`;
  const respond = async () =>
    (
      (await (
        await buildGeminiToolResponse(text, tools, false, "gemini-3.1-pro", "gwe-optin", 1700000000)
      ).json()) as ChatCompletionLike
    ).choices[0];

  strictBinding(t, false);
  const shared = await respond();
  assert.equal(shared.finish_reason, "tool_calls");
  const [call] = shared.message.tool_calls ?? [];
  // The call id stays derived from the response id either way.
  assert.match(call?.id ?? "", /^gwe-optin/);
  assert.deepEqual(
    [call?.function.name, JSON.parse(call?.function.arguments ?? "null")],
    ["get_weather", { city: 3 }]
  );

  strictBinding(t);
  const strict = await respond();
  assert.equal(strict.finish_reason, "stop");
  assert.equal(strict.message.tool_calls, undefined);
  assert.equal(strict.message.content, text);
});

async function readBufferedReply(response: Response, stream: boolean) {
  assert.equal(response.status, 200);
  if (!stream) {
    const { choices } = (await response.json()) as ChatCompletionLike;
    const choice = choices[0];
    return {
      text: choice.message.content,
      calls: choice.message.tool_calls ?? [],
      finishReason: choice.finish_reason,
    };
  }

  const frames = (await response.text()).trimEnd().split("\n\n");
  assert.equal(frames.pop(), "data: [DONE]");
  const choices = frames.map((frame) => (JSON.parse(frame.slice(6)) as StreamChunkLike).choices[0]);
  return {
    text: choices.map(({ delta }) => delta.content ?? "").join(""),
    calls: choices.flatMap(({ delta }) => delta.tool_calls ?? []),
    finishReason: choices.at(-1)?.finish_reason,
  };
}

for (const [fenceLabel, marker] of [
  ["backtick", "```"],
  ["tilde", "~~~"],
]) {
  for (const tag of ["tool", "tool_call"]) {
    for (const stream of [false, true]) {
      const format = stream ? "SSE" : "JSON";
      test(`a ${fenceLabel} example preserves a later <${tag}> call in ${format}`, async (t) => {
        strictBinding(t);
        const tools = [GET_WEATHER_TOOL];
        const example = ["An XML example.", `${marker}xml`, `<${tag}>`, marker].join("\n");
        const envelope = JSON.stringify({
          name: "get_weather",
          arguments: { city: "Paris" },
          _nonce: getToolNonce(tools),
        });
        const rawReply = `${example}\n<${tag}>${envelope}</${tag}>`;
        const respond = (reply: string) =>
          buildGeminiToolResponse(reply, tools, stream, "gemini-3.1-pro", "gwe-fence", 1700000000);

        const prose = await readBufferedReply(await respond(example), stream);
        assert.equal(prose.finishReason, "stop");
        assert.equal(prose.text, example);
        assert.deepEqual(prose.calls, []);

        const result = await readBufferedReply(await respond(rawReply), stream);
        assert.equal(result.finishReason, "tool_calls");
        assert.equal(result.text, example);
        assert.deepEqual(
          result.calls.map(({ function: call }) => [call.name, JSON.parse(call.arguments)]),
          [["get_weather", { city: "Paris" }]]
        );
      });
    }
  }
}

// ─── buildGeminiToolPrompt ───────────────────────────────────────────────────

test("#7286: buildGeminiToolPrompt concatenates the synthetic tool system prompt + last user message", () => {
  const effectiveMessages = [
    { role: "system", content: "TOOL CONTRACT HERE" },
    { role: "user", content: "what's the weather in Paris?" },
  ];
  const prompt = buildGeminiToolPrompt(effectiveMessages);
  assert.equal(prompt, "TOOL CONTRACT HERE\n\nwhat's the weather in Paris?");
});

test("#7286: buildGeminiToolPrompt falls back to the user text alone when there is no system message", () => {
  const effectiveMessages = [{ role: "user", content: "hello" }];
  assert.equal(buildGeminiToolPrompt(effectiveMessages), "hello");
});

// ─── Full executor integration (Playwright mocked) ──────────────────────────
//
// Mirrors the mocking pattern already used in tests/unit/gemini-web.test.ts
// ("Normalizes a bare __Secure-1PSID value..."): fake out `chromium.launch`
// so `execute()` runs the real request/response wiring — including
// `prepareToolMessages` → prompt construction → `parseStreamResponse` →
// `buildGeminiToolResponse` — end to end, proving the tool-mode wiring
// actually reaches the Playwright-driven code path (not just the extracted
// pure function).

function makeStreamGenerateChunk(text: string): string {
  const inner = new Array(80).fill(null);
  inner[4] = [[null, [text]]];
  return `[["wrb.fr", null, ${JSON.stringify(JSON.stringify(inner))}]]`;
}

function makeStreamGenerateRaw(text: string): string {
  return `)]}'\n10\n${makeStreamGenerateChunk(text)}`;
}

interface FakePlaywrightResponse {
  url: () => string;
  text: () => Promise<string>;
}

type FakeResponseHandler = (resp: FakePlaywrightResponse) => Promise<void>;

async function withMockedGeminiBrowser<T>(
  responseText: string | ((prompt: string) => string),
  fn: (typedPrompt: { value: string }, calls: string[]) => Promise<T>
): Promise<T> {
  const playwright = await import("playwright");
  const originalLaunch = playwright.chromium.launch;
  const typedPrompt = { value: "" };
  const calls: string[] = [];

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
              calls.push("type");
              typedPrompt.value = text;
            },
            insertText: async (text: string) => {
              calls.push("insertText");
              typedPrompt.value = text;
            },
            press: async () => {
              calls.push("press");
              if (respHandler) {
                await respHandler({
                  url: () => "https://gemini.google.com/_/BardChatUi/data/.../StreamGenerate?x",
                  text: async () =>
                    makeStreamGenerateRaw(
                      typeof responseText === "function"
                        ? responseText(typedPrompt.value)
                        : responseText
                    ),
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
    return await fn(typedPrompt, calls);
  } finally {
    playwright.chromium.launch = originalLaunch;
  }
}

test("#7286: executor integration — tools[] present reaches tool_calls end to end", async () => {
  const responseText = (prompt: string) => {
    const nonce = prompt.match(
      /with JSON that includes the secret binding "_nonce": "([^"]+)"/
    )?.[1];
    assert.ok(nonce);
    return weatherToolReply("Berlin", nonce);
  };

  await withMockedGeminiBrowser(responseText, async () => {
    const executor = new GeminiWebExecutor();
    const result = await executor.execute({
      model: "gemini-3.1-pro",
      body: {
        messages: [{ role: "user", content: "what's the weather in Berlin?" }],
        stream: false,
        tools: [GET_WEATHER_TOOL],
      },
      stream: false,
      credentials: { apiKey: "test-cookie" },
      signal: AbortSignal.timeout(10000),
      log: null,
    });

    assert.equal(result.response.status, 200);
    const json = (await result.response.json()) as ChatCompletionLike;
    const choice = json.choices[0];
    assert.equal(choice.finish_reason, "tool_calls");
    assert.equal(choice.message.tool_calls?.[0].function.name, "get_weather");
  });
});

test("#7286: no-tool passthrough regression — unchanged prompt derivation + response shape when tools absent", async () => {
  await withMockedGeminiBrowser("Just chatting, no tools here.", async (typedPrompt) => {
    const executor = new GeminiWebExecutor();
    const result = await executor.execute({
      model: "gemini-3.1-pro",
      body: {
        messages: [{ role: "user", content: "hello there" }],
        stream: false,
      },
      stream: false,
      credentials: { apiKey: "test-cookie" },
      signal: AbortSignal.timeout(10000),
      log: null,
    });

    // Old behavior: the prompt typed into the UI is exactly the last user
    // message — no tool contract prepended.
    assert.equal(typedPrompt.value, "hello there");

    assert.equal(result.response.status, 200);
    const json = (await result.response.json()) as ChatCompletionLike;
    const choice = json.choices[0];
    assert.equal(choice.message.content, "Just chatting, no tools here.");
    assert.equal(choice.message.tool_calls, undefined);
    assert.equal(choice.finish_reason, "stop");
  });
});

test("#13380: the Playwright input uses an atomic insertText, not the per-keystroke type()", async () => {
  await withMockedGeminiBrowser("ok", async (typedPrompt, calls) => {
    const executor = new GeminiWebExecutor();
    const result = await executor.execute({
      model: "gemini-3.1-pro",
      body: {
        messages: [{ role: "user", content: "multi\nline\nprompt" }],
        stream: false,
      },
      stream: false,
      credentials: { apiKey: "test-cookie" },
      signal: AbortSignal.timeout(10000),
      log: null,
    });

    assert.equal(result.response.status, 200);
    assert.equal(typedPrompt.value, "multi\nline\nprompt");
    // insertText dispatches one atomic `input` event instead of per-character
    // keydown/keypress/keyup, so an embedded "\n" cannot fire the composer's
    // Enter-submits handler ahead of the executor's own explicit Enter below.
    assert.ok(!calls.includes("type"), "must not use the per-keystroke type() input path");
    assert.deepEqual(calls, ["insertText", "press"], "insertText once, then Enter exactly once");
  });
});
