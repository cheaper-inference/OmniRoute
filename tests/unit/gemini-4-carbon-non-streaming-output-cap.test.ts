import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// Google returns at most 32,768 output tokens from one non-streaming REST call to Gemini 4
// Carbon, and documents a 400 when the Gemini API is asked for more. Streaming calls, and the
// other Gemini 4 models, keep 65,536.
// https://ai.google.dev/gemini-api/docs/long-decode?generate-content=true#default-output-limits
// https://docs.cloud.google.com/gemini/platform/models/guides/gemini-4-carbon

const previousDataDir = process.env.DATA_DIR;
const testDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-carbon-output-"));
process.env.DATA_DIR = testDataDir;

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

test.after(() => {
  resetDbInstance();
  fs.rmSync(testDataDir, { recursive: true, force: true });
  if (previousDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previousDataDir;
});

const CARBON = "gemini-4-carbon";
const messages = [{ role: "user", content: "hi" }];

const CLIENTS = [
  {
    name: "Chat",
    format: FORMATS.OPENAI,
    body: (limit?: number) => ({ messages, ...(limit ? { max_tokens: limit } : {}) }),
  },
  {
    name: "Claude",
    format: FORMATS.CLAUDE,
    body: (limit?: number) => ({ messages, ...(limit ? { max_tokens: limit } : {}) }),
  },
  {
    name: "Responses",
    format: FORMATS.OPENAI_RESPONSES,
    body: (limit?: number) => ({ input: "hi", ...(limit ? { max_output_tokens: limit } : {}) }),
  },
];

type Sent = {
  generationConfig?: { maxOutputTokens?: number };
  request?: { generationConfig?: { maxOutputTokens?: number } };
};

function sentLimit(
  client: (typeof CLIENTS)[number],
  options: { limit?: number; stream: boolean; model?: string; provider?: string }
): number | undefined {
  const model = options.model ?? CARBON;
  const provider = options.provider ?? "gemini";
  const antigravity = provider === "antigravity";
  const sent = translateRequest(
    client.format,
    antigravity ? FORMATS.ANTIGRAVITY : FORMATS.GEMINI,
    model,
    { model, stream: options.stream, ...client.body(options.limit) },
    options.stream,
    { _provider: provider, projectId: "project-1" },
    provider
  ) as Sent;
  return (sent.request ?? sent).generationConfig?.maxOutputTokens;
}

for (const provider of ["gemini", "vertex"]) {
  test(`${provider}: a non-streaming Carbon request without a limit asks for 32,768`, () => {
    for (const client of CLIENTS.filter(({ name }) => name !== "Claude")) {
      assert.equal(sentLimit(client, { stream: false, provider }), 32768, client.name);
    }
  });

  test(`${provider}: a non-streaming Carbon request above 32,768 is lowered to it`, () => {
    for (const client of CLIENTS) {
      for (const limit of [32769, 65536, 200000]) {
        const sent = sentLimit(client, { limit, stream: false, provider });
        assert.equal(sent, 32768, `${client.name} ${limit}`);
      }
    }
  });
}

test("a non-streaming Carbon request within 32,768 keeps the client's limit", () => {
  for (const client of CLIENTS) {
    for (const limit of [1, 4000, 32768]) {
      assert.equal(sentLimit(client, { limit, stream: false }), limit, `${client.name} ${limit}`);
    }
  }
});

test("a streaming Carbon request keeps the 65,536 limit", () => {
  for (const client of CLIENTS) {
    assert.equal(sentLimit(client, { limit: 40000, stream: true }), 40000, client.name);
    assert.equal(sentLimit(client, { limit: 200000, stream: true }), 65536, client.name);
  }
  assert.equal(sentLimit(CLIENTS[0], { stream: true }), 65536);
});

test("the other Gemini 4 models keep 65,536 without streaming", () => {
  for (const model of ["gemini-4-argon", "gemini-4-neon", "gemini-4-hydrogen", "gemini-helium"]) {
    for (const client of CLIENTS) {
      const sent = sentLimit(client, { limit: 200000, stream: false, model });
      assert.equal(sent, 65536, `${client.name} ${model}`);
    }
  }
});

test("Antigravity keeps its own Carbon limit without streaming", () => {
  for (const model of [CARBON, "gemini-4-carbon-high"]) {
    const sent = sentLimit(CLIENTS[0], {
      limit: 100000,
      stream: false,
      model,
      provider: "antigravity",
    });
    assert.equal(sent, 100000, model);
  }
});

test("lowering a limit the client sent is logged, the default is not", (t) => {
  const info = t.mock.method(console, "log", () => {});
  const lines = () =>
    info.mock.calls.map((call) => call.arguments.join(" ")).filter((line) => /32768/.test(line));

  sentLimit(CLIENTS[0], { stream: false });
  sentLimit(CLIENTS[0], { limit: 4000, stream: false });
  assert.deepEqual(lines(), []);

  sentLimit(CLIENTS[0], { limit: 64000, stream: false });
  sentLimit(CLIENTS[1], { limit: 64000, stream: false });
  assert.equal(lines().length, 2);
  assert.match(lines()[0], /64000/);
});
