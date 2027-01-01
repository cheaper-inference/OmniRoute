// The same request through the real routes: with response masking on, the client reads the masked
// reply once and gets no logprobs; with masking off, it gets the provider's logprobs as they came.
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

const FLAG_KEYS = [
  "PII_RESPONSE_SANITIZATION",
  "PII_RESPONSE_SANITIZATION_MODE",
  "CREDENTIAL_REDACTION_ENABLED",
];
const savedFlags = FLAG_KEYS.map((key) => [key, process.env[key]] as const);
for (const key of FLAG_KEYS) delete process.env[key];

const harness = await createChatPipelineHarness("mask-logprobs");
const chatRoute = await import("../../src/app/api/v1/chat/completions/route.ts");
const completionsRoute = await import("../../src/app/api/v1/completions/route.ts");

const TOKENS = ["Write to ", "maria", ".silva", "@exam", "ple.com", " today"];
const REPLY = TOKENS.join("");
const MASKED = "Write to [EMAIL_REDACTED] today";
const entry = (token: string) => ({
  token,
  logprob: -0.1,
  bytes: [...new TextEncoder().encode(token)],
  top_logprobs: [{ token, logprob: -0.1, bytes: null }],
});

type Choice = {
  text?: string;
  delta?: { content?: string };
  message?: { content?: string };
  logprobs?: object | null;
};

function upstream(stream: boolean): Response {
  const base = { id: "chatcmpl-1", created: 1, model: "gpt-4o-mini" };
  if (!stream) {
    return Response.json({
      ...base,
      object: "chat.completion",
      choices: [
        {
          index: 0,
          message: { role: "assistant", content: REPLY },
          logprobs: { content: TOKENS.map(entry), refusal: null },
          finish_reason: "stop",
        },
      ],
      usage: { prompt_tokens: 4, completion_tokens: 6, total_tokens: 10 },
    });
  }
  const chunk = (choice: object) =>
    "data: " +
    JSON.stringify({
      ...base,
      object: "chat.completion.chunk",
      choices: [{ index: 0, ...choice }],
    }) +
    "\n\n";
  const frames = TOKENS.map((token) =>
    chunk({
      delta: { content: token },
      logprobs: { content: [entry(token)], refusal: null },
      finish_reason: null,
    })
  );
  return new Response(
    [...frames, chunk({ delta: {}, finish_reason: "stop" }), "data: [DONE]\n\n"].join(""),
    { headers: { "Content-Type": "text/event-stream" } }
  );
}

async function ask(path: "chat/completions" | "completions", stream: boolean) {
  globalThis.fetch = (async () => upstream(stream)) as typeof fetch;
  const body = {
    model: "openai/gpt-4o-mini",
    stream,
    logprobs: true,
    messages: [{ role: "user", content: "Who do I write to?" }],
  };
  const route = path === "completions" ? completionsRoute : chatRoute;
  const response = await route.POST(
    harness.buildRequest({ url: "http://localhost/v1/" + path, body })
  );
  assert.equal(response.status, 200);
  const text = await response.text();
  const payloads: Array<{ choices?: Choice[] }> = stream
    ? text
        .split("\n")
        .filter((row) => row.startsWith("data: {"))
        .map((row) => JSON.parse(row.slice(6)))
    : [JSON.parse(text)];
  const choices = payloads.flatMap((payload) => payload.choices ?? []);
  return {
    reply: choices
      .map((choice) => choice.text ?? choice.delta?.content ?? choice.message?.content ?? "")
      .join(""),
    // Only whether the field came: its shape differs between the two routes.
    logprobs: choices.map(({ logprobs }) => logprobs).filter((value) => value !== undefined),
  };
}

test.beforeEach(async () => {
  await harness.resetStorage();
  await harness.seedConnection("openai", { apiKey: "test-openai-key" });
});

test.afterEach(() => {
  for (const key of FLAG_KEYS) delete process.env[key];
});

test.after(async () => {
  for (const [key, value] of savedFlags) if (value !== undefined) process.env[key] = value;
  await harness.cleanup();
});

test("masking on: the call log keeps the masked reply, with no logprobs", async () => {
  process.env.PII_RESPONSE_SANITIZATION = "true";
  await ask("chat/completions", false);
  // The row can be there before the file that holds the bodies.
  const kept = await harness.waitFor(
    async () => (await harness.getLatestCallLog())?.responseBody,
    15_000
  );
  const [choice] = (kept as { choices: Choice[] }).choices;
  assert.equal(choice.message?.content, MASKED);
  assert.equal(choice.logprobs, null);
});

for (const path of ["chat/completions", "completions"] as const) {
  for (const stream of [true, false]) {
    const name = "/v1/" + path + (stream ? ", streaming" : ", no streaming");
    test(name + ": masking on sends the masked reply once and no logprobs", async () => {
      process.env.PII_RESPONSE_SANITIZATION = "true";
      const { reply, logprobs } = await ask(path, stream);
      assert.equal(reply, MASKED);
      assert.ok(logprobs.length > 0);
      assert.ok(logprobs.every((value) => value === null));
    });

    test(name + ": masking off sends the provider's reply and logprobs", async () => {
      const { reply, logprobs } = await ask(path, stream);
      assert.equal(reply, REPLY);
      assert.ok(logprobs.some((value) => value !== null));
    });
  }
}
