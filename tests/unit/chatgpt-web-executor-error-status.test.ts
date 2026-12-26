// ChatGptWebExecutor maps a thrown local error to an HTTP status. Only the adapter's own request
// validation is a client error (400); a local browser or bridge failure is a 502 whatever words
// its message holds, so combo and client logic can fail over instead of blaming the caller.
import assert from "node:assert/strict";
import test from "node:test";

import { ChatGptWebExecutor } from "../../open-sse/executors/chatgpt-web.ts";
import { shouldTripProviderBreakerForResult } from "../../src/sse/handlers/chatPredicates.ts";

const storageState = JSON.stringify({
  cookies: [
    {
      name: "session",
      value: "unused",
      domain: ".chatgpt.com",
      path: "/",
      expires: -1,
      httpOnly: true,
      secure: true,
      sameSite: "Lax",
    },
  ],
  origins: [],
});

async function statusFor(options: {
  model?: string;
  body?: Record<string, unknown>;
  runTurnError?: string;
  connectionId?: string;
}) {
  const executor = new ChatGptWebExecutor({
    createSession: async () => ({ url: () => "https://chatgpt.com/?temporary-chat=true" }) as never,
    runTurn: async () => {
      throw new Error(options.runTurnError ?? "runTurn must not run");
    },
  });
  const { response } = await executor.execute({
    model: options.model ?? "gpt-5.6-luna-free",
    body: options.body ?? { messages: [{ role: "user", content: "hi" }] },
    stream: false,
    credentials: { connectionId: options.connectionId ?? "c1", apiKey: storageState },
    signal: null,
  } as never);
  return { status: response.status, text: await response.text() };
}

for (const message of [
  "ChatGPT Web composer did not accept the prompt",
  "ChatGPT Web conversation request scope is unavailable",
  "ChatGPT Web first-party request module was not loaded",
  "ChatGPT Web direct request requires a model selection",
  "ChatGPT Web browser turn requires a non-empty prompt",
  "ChatGPT Web prompt submission failed",
  "browserPool: OMNIROUTE_BROWSER_POOL=off — context requested but pool is disabled",
  "ChatGPT Web first-party request client is unavailable",
  "ChatGPT Web request cancellation scope is unavailable",
  "ChatGPT Web request scope is unavailable",
  "ChatGPT Web first-party bridge module failed to load " +
    "(no CSP violation, failed request or page error was captured)",
]) {
  test(`a local bridge failure is a 502, not a client 400: ${message}`, async () => {
    const result = await statusFor({ runTurnError: message });
    assert.equal(result.status, 502, `${message} -> ${result.status} ${result.text}`);
  });

  test(`a local 502 does not trip the ChatGPT Web provider breaker: ${message}`, () => {
    assert.equal(
      shouldTripProviderBreakerForResult(
        { status: 502, error: message },
        false,
        false,
        "chatgpt-web"
      ),
      false
    );
  });
}

test("a generic 502 trips the ChatGPT Web provider breaker", () => {
  assert.equal(
    shouldTripProviderBreakerForResult(
      { status: 502, error: "Bad Gateway" },
      false,
      false,
      "chatgpt-web"
    ),
    true
  );
});

test("the adapter's own request validation stays a 400", async () => {
  const cases: Array<[string, Parameters<typeof statusFor>[0]]> = [
    ["empty messages", { body: { messages: [] } }],
    ["unsupported model", { model: "no-such-model" }],
    [
      "unsupported reasoning effort",
      {
        model: "gpt-5-6-thinking",
        body: { messages: [{ role: "user", content: "hi" }], reasoning_effort: "bogus" },
      },
    ],
    ["non-text content", { body: { messages: [{ role: "user", content: { not: "text" } }] } }],
    [
      "too many attachments",
      {
        body: {
          messages: [
            {
              role: "user",
              content: [
                { type: "text", text: "describe these" },
                ...Array.from({ length: 11 }, () => ({
                  type: "image_url",
                  image_url: { url: "data:image/png;base64,AAAA" },
                })),
              ],
            },
          ],
        },
      },
    ],
  ];
  for (const [label, options] of cases) {
    const result = await statusFor(options);
    assert.equal(result.status, 400, `${label} -> ${result.status} ${result.text}`);
  }
});

test("a missing connection id stays a 401 and an exhausted quota stays a 429", async () => {
  const noConnection = await statusFor({ connectionId: "" });
  assert.equal(noConnection.status, 401, noConnection.text);
  const quota = await statusFor({ runTurnError: "You've reached your image upload limit" });
  assert.equal(quota.status, 429, quota.text);
});
