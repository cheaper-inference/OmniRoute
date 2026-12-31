// Log probabilities repeat the reply one token at a time. With response masking on, the reply
// has to reach the client once, as masked text, and the field has to come back empty.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-mask-logprobs-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_ROOT;

const core = await import("../../src/lib/db/core.ts");
const { createPiiSseTransform } = await import("../../src/lib/streamingPiiTransform.ts");
const { createCredentialSseTransform } =
  await import("../../src/lib/streamingCredentialTransform.ts");
const { createDetokenizeSseTransform } =
  await import("../../src/lib/pii/detokenizeSseTransform.ts");
const { RequestTokenVault } = await import("../../src/lib/pii/tokenVault.ts");
const { PIIMaskerGuardrail } = await import("../../src/lib/guardrails/piiMasker.ts");
const { CredentialMaskerGuardrail } = await import("../../src/lib/guardrails/credentialMasker.ts");
const { protectPayloadForLog, protectPayloadForLogAsync } =
  await import("../../src/lib/logPayloads.ts");

/** Parsed JSON that the tests read by path. */
type Json = { [key: string]: Json };

const FLAG_KEYS = [
  "PII_RESPONSE_SANITIZATION",
  "PII_RESPONSE_SANITIZATION_MODE",
  "CREDENTIAL_REDACTION_ENABLED",
];

test.after(() => {
  core.resetDbInstance();
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  fs.rmSync(TEST_ROOT, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function withFlags(flags: Record<string, string>, fn: () => Promise<void>) {
  const saved = FLAG_KEYS.map((key) => [key, process.env[key]] as const);
  for (const key of FLAG_KEYS) delete process.env[key];
  Object.assign(process.env, flags);
  try {
    await fn();
  } finally {
    for (const [key, value] of saved) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
}

const MASKS = [
  {
    name: "personal data",
    flags: { PII_RESPONSE_SANITIZATION: "true", PII_RESPONSE_SANITIZATION_MODE: "redact" },
    tokens: ["Write to ", "maria", ".silva", "@exam", "ple.com", " today"],
    masked: "Write to [EMAIL_REDACTED] today",
    stream: () => createPiiSseTransform(),
    guardrail: () => new PIIMaskerGuardrail(),
  },
  {
    name: "credentials",
    flags: { CREDENTIAL_REDACTION_ENABLED: "true" },
    tokens: ["The key is ", "sk-", ...Array.from({ length: 12 }, () => "a1B2"), " today"],
    masked: "The key is [REDACTED:openai] today",
    stream: () => createCredentialSseTransform(),
    guardrail: () => new CredentialMaskerGuardrail(),
  },
];

const tokenEntry = (token: string) => ({
  token,
  logprob: -0.1,
  bytes: [...new TextEncoder().encode(token)],
  top_logprobs: [{ token, logprob: -0.1, bytes: [...new TextEncoder().encode(token)] }],
});

const line = (json: object) => "data: " + JSON.stringify(json) + "\n\n";

function chatStream(tokens: string[]): string[] {
  const chunk = (choice: object) =>
    line({
      id: "chatcmpl-1",
      object: "chat.completion.chunk",
      created: 1,
      model: "m",
      choices: [{ index: 0, ...choice }],
    });
  return [
    ...tokens.map((token) =>
      chunk({
        delta: { content: token },
        logprobs: { content: [tokenEntry(token)], refusal: null },
        finish_reason: null,
      })
    ),
    chunk({ delta: {}, logprobs: null, finish_reason: "stop" }),
    "data: [DONE]\n\n",
  ];
}

const textPart = (tokens: string[]) => ({
  type: "output_text",
  text: tokens.join(""),
  annotations: [],
  logprobs: tokens.map(tokenEntry),
});

const messageItem = (tokens: string[]) => ({
  id: "msg_1",
  type: "message",
  role: "assistant",
  status: "completed",
  content: [textPart(tokens)],
});

function responsesStream(tokens: string[]): string[] {
  const at = { item_id: "msg_1", output_index: 0, content_index: 0 };
  const event = (type: string, fields: object) =>
    "event: " + type + "\n" + line({ type, ...fields });
  return [
    ...tokens.map((token) =>
      event("response.output_text.delta", { ...at, delta: token, logprobs: [tokenEntry(token)] })
    ),
    event("response.output_text.done", {
      ...at,
      text: tokens.join(""),
      logprobs: tokens.map(tokenEntry),
    }),
    event("response.content_part.done", { ...at, part: textPart(tokens) }),
    event("response.output_item.done", { output_index: 0, item: messageItem(tokens) }),
    event("response.completed", {
      response: { id: "resp_1", status: "completed", output: [messageItem(tokens)] },
    }),
  ];
}

async function pipe(frames: string[], transform: TransformStream): Promise<string> {
  const source = new ReadableStream({
    start(controller) {
      for (const frame of frames) controller.enqueue(new TextEncoder().encode(frame));
      controller.close();
    },
  });
  return new Response(source.pipeThrough(transform)).text();
}

const eventsOf = (body: string): Json[] =>
  body
    .split("\n")
    .filter((entry) => entry.startsWith("data: {"))
    .map((entry) => JSON.parse(entry.slice(6)));

const chatText = (events: Json[]) =>
  events.map((event) => event.choices?.[0]?.delta?.content ?? "").join("");

/** Every logprobs value of a body, whatever the shape around it. */
function logprobsOf(value: unknown): unknown[] {
  if (!value || typeof value !== "object") return [];
  return Object.entries(value).flatMap(([key, child]) =>
    key === "logprobs" ? [child] : logprobsOf(child)
  );
}

for (const mask of MASKS) {
  test(mask.name + ": a chat stream carries the masked reply once and no logprobs", async () => {
    await withFlags(mask.flags, async () => {
      const events = eventsOf(await pipe(chatStream(mask.tokens), mask.stream()));
      assert.equal(chatText(events), mask.masked);
      const values = logprobsOf(events);
      assert.ok(values.length > 0, "the field stays in the frame");
      assert.ok(values.every((value) => value === null));
    });
  });

  test(mask.name + ": Responses events carry the masked reply and empty logprobs", async () => {
    await withFlags(mask.flags, async () => {
      const events = eventsOf(await pipe(responsesStream(mask.tokens), mask.stream()));
      const of = (type: string) => events.filter((event) => event.type === type);
      const deltas = of("response.output_text.delta");
      assert.equal(deltas.map((event) => event.delta).join(""), mask.masked);
      assert.equal(of("response.output_text.done")[0].text, mask.masked);
      assert.equal(of("response.content_part.done")[0].part.text, mask.masked);
      assert.equal(of("response.output_item.done")[0].item.content[0].text, mask.masked);
      assert.equal(of("response.completed")[0].response.output[0].content[0].text, mask.masked);
      const values = logprobsOf(events);
      assert.ok(values.length >= mask.tokens.length + 4);
      for (const value of values) assert.deepEqual(value, []);
    });
  });

  test(mask.name + ": a chat reply without streaming has no logprobs", async () => {
    await withFlags(mask.flags, async () => {
      const reply = {
        id: "chatcmpl-1",
        object: "chat.completion",
        choices: [
          {
            index: 0,
            message: { role: "assistant", content: mask.tokens.join("") },
            logprobs: { content: mask.tokens.map(tokenEntry), refusal: null },
            finish_reason: "stop",
          },
        ],
      };
      const before = structuredClone(reply);
      const result = await mask.guardrail().postCall(reply, {});
      const masked = result?.modifiedResponse as Json;
      assert.equal(masked.choices[0].message.content, mask.masked);
      assert.equal(masked.choices[0].logprobs, null);
      assert.deepEqual(reply, before, "the provider's own reply is not touched");
    });
  });

  test(mask.name + ": a Responses reply without streaming has empty logprobs", async () => {
    await withFlags(mask.flags, async () => {
      const reply = { id: "resp_1", object: "response", output: [messageItem(mask.tokens)] };
      const result = await mask.guardrail().postCall(reply, {});
      const part = (result?.modifiedResponse as Json).output[0].content[0];
      assert.equal(part.text, mask.masked);
      assert.deepEqual(part.logprobs, []);
    });
  });

  test(mask.name + ": a reply with nothing to mask still has no logprobs", async () => {
    await withFlags(mask.flags, async () => {
      const tokens = ["All ", "good"];
      const events = eventsOf(await pipe(chatStream(tokens), mask.stream()));
      assert.equal(chatText(events), "All good");
      assert.ok(logprobsOf(events).every((value) => value === null));
      const reply = { object: "response", output: [messageItem(tokens)] };
      const result = await mask.guardrail().postCall(reply, {});
      assert.deepEqual(logprobsOf(result?.modifiedResponse), [[]]);
    });
  });

  test(mask.name + ": a reply without logprobs is not rewritten for them", async () => {
    await withFlags(mask.flags, async () => {
      const reply = {
        choices: [{ index: 0, message: { role: "assistant", content: "ok" }, logprobs: null }],
      };
      const result = await mask.guardrail().postCall(reply, {});
      assert.equal(result?.modifiedResponse, undefined);
    });
  });
}

test("a tool input that has a field with this name keeps it", async () => {
  await withFlags(MASKS[1].flags, async () => {
    const reply = {
      type: "message",
      content: [{ type: "tool_use", id: "t1", name: "run", input: { logprobs: [1, 2] } }],
    };
    const result = await new CredentialMaskerGuardrail().postCall(reply, {});
    assert.equal(result?.modifiedResponse, undefined);
  });
});

test("masking off: the non-streaming reply is left as it came, logprobs included", async () => {
  await withFlags({}, async () => {
    const reply = { object: "response", output: [messageItem(["a", "b"])] };
    for (const { guardrail } of MASKS) {
      const result = await guardrail().postCall(reply, {});
      assert.equal(result?.modifiedResponse, undefined);
    }
  });
});

test("block mode: a reply with nothing to refuse still has no logprobs", async () => {
  await withFlags(
    { PII_RESPONSE_SANITIZATION: "true", PII_RESPONSE_SANITIZATION_MODE: "block" },
    async () => {
      const tokens = ["All ", "good"];
      const events = eventsOf(await pipe(chatStream(tokens), createPiiSseTransform()));
      assert.equal(chatText(events), "All good");
      assert.ok(logprobsOf(events).every((value) => value === null));
      const reply = { object: "response", output: [messageItem(tokens)] };
      const result = await new PIIMaskerGuardrail().postCall(reply, {});
      assert.deepEqual(logprobsOf(result?.modifiedResponse), [[]]);
    }
  );
});

test("the copy kept in the log has no logprobs while the reply is masked", async () => {
  const { flags, tokens, masked } = MASKS[0];
  const reply = { status: 200, body: { object: "response", output: [messageItem(tokens)] } };
  const request = { model: "m", logprobs: true, top_logprobs: 2 };
  await withFlags(flags, async () => {
    for (const protect of [protectPayloadForLog, protectPayloadForLogAsync]) {
      const kept = (await protect(reply)) as Json;
      assert.equal(kept.body.output[0].content[0].text, masked);
      assert.deepEqual(logprobsOf(kept), [[]]);
      assert.deepEqual(await protect(request), request, "what the client asked for stays");
    }
  });
  await withFlags({ ...flags, PII_RESPONSE_SANITIZATION_MODE: "warn" }, async () => {
    for (const protect of [protectPayloadForLog, protectPayloadForLogAsync]) {
      const [kept] = logprobsOf(await protect(reply)) as unknown[][];
      assert.equal(kept.length, tokens.length);
    }
  });
});

test("a log keeps a tool field named logprobs, whatever the format of the call", async () => {
  const data = { logprobs: [1, 2], choices: [{ logprobs: [3] }], output: [{ content: [4] }] };
  const payload = {
    tools: [{ name: "plot", input_schema: { properties: { logprobs: { type: "array" } } } }],
    messages: [{ role: "assistant", content: [{ type: "tool_use", name: "plot", input: data }] }],
    contents: [{ role: "model", parts: [{ functionCall: { name: "plot", args: data } }] }],
    message: { tool_calls: [{ function: { name: "plot", arguments: data } }] },
  };
  await withFlags({ PII_RESPONSE_SANITIZATION: "true" }, async () => {
    for (const protect of [protectPayloadForLog, protectPayloadForLogAsync]) {
      assert.deepEqual(await protect(payload), payload);
    }
  });
});

test("warn mode only reports: the stream keeps its bytes, logprobs included", async () => {
  await withFlags(
    { PII_RESPONSE_SANITIZATION: "true", PII_RESPONSE_SANITIZATION_MODE: "warn" },
    async () => {
      const frames = chatStream(MASKS[0].tokens);
      assert.equal(await pipe(frames, createPiiSseTransform()), frames.join(""));
      const reply = { object: "response", output: [messageItem(MASKS[0].tokens)] };
      const result = await new PIIMaskerGuardrail().postCall(reply, {});
      assert.equal(result?.modifiedResponse, undefined);
    }
  );
});

test("reversible masking: the restored stream has the reply once, logprobs as they came", async () => {
  const vault = new RequestTokenVault();
  const surrogate = vault.tokenize("email", "maria.silva@example.com");
  const tokens = ["Write to ", surrogate.slice(0, 4), surrogate.slice(4), " today"];
  const events = eventsOf(await pipe(chatStream(tokens), createDetokenizeSseTransform(vault)));
  assert.equal(chatText(events), "Write to maria.silva@example.com today");
  const sent = eventsOf(chatStream(tokens).join(""));
  assert.deepEqual(
    logprobsOf(events).filter((value) => value !== null),
    logprobsOf(sent).filter((value) => value !== null)
  );
});
