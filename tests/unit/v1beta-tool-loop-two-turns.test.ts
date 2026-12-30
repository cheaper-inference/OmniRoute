/**
 * A Gemini-format client runs a tool loop through /v1beta. In turn 2 the Gemini upstream must get
 * the function call, its thought signature and the tool result as structured parts.
 * The two client forms come from a real CLI. With an API key it sends the call id back. In gateway
 * mode it drops the id and returns only the part's thoughtSignature.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-v1beta-tool-loop-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.REQUIRE_API_KEY = "false";
process.env.API_KEY_SECRET = "v1beta-tool-loop-secret-000000000000";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const route = await import("../../src/app/api/v1beta/models/[...path]/route.ts");
const { convertGeminiToInternal } =
  await import("../../src/app/api/v1beta/models/[...path]/convertGeminiToInternal.ts");

type Part = {
  text?: string;
  thoughtSignature?: string;
  functionCall?: { name: string; args: unknown; id?: string };
  functionResponse?: { name: string; response: unknown; id?: string };
};
type Content = { role: string; parts: Part[] };

const MODEL = "gemini-4-neon";
const SIGNATURE = Buffer.from("upstream-signature").toString("base64");
const ask: Content = { role: "user", parts: [{ text: "Run echo box" }] };
const sent: Array<{ contents: Content[] }> = [];
let reply: Part[] = [];

const originalFetch = globalThis.fetch;
globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
  const url = String(input instanceof Request ? input.url : input);
  sent.push(JSON.parse(await new Response(init?.body).text()));
  const body = {
    candidates: [{ content: { role: "model", parts: reply }, finishReason: "STOP", index: 0 }],
    usageMetadata: { promptTokenCount: 3, candidatesTokenCount: 1, totalTokenCount: 4 },
  };
  return url.includes("streamGenerateContent")
    ? new Response(`data: ${JSON.stringify(body)}\n\n`, {
        headers: { "content-type": "text/event-stream" },
      })
    : Response.json(body);
}) as typeof fetch;

/** One request through the route. Returns the parts that the client gets. */
async function post(contents: Content[], stream: boolean): Promise<Part[]> {
  const action = stream ? "streamGenerateContent" : "generateContent";
  const declaration = {
    name: "run_command",
    parameters: { type: "OBJECT", properties: { CommandLine: { type: "STRING" } } },
  };
  const response = await route.POST(
    new Request(`http://127.0.0.1/v1beta/models/gemini/${MODEL}:${action}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ contents, tools: [{ functionDeclarations: [declaration] }] }),
    }),
    { params: Promise.resolve({ path: ["gemini", `${MODEL}:${action}`] }) }
  );
  const text = await response.text();
  assert.equal(response.status, 200, text);
  const chunks = stream
    ? text
        .split(/\r?\n/)
        .filter((line) => line.startsWith("data: "))
        .map((line) => JSON.parse(line.slice(6)))
    : [JSON.parse(text)];
  return chunks.flatMap((chunk) => chunk.candidates?.[0]?.content?.parts ?? []);
}

/** The history a client sends in turn 2, built from the call parts it got in turn 1. */
function turnTwo(calls: Part[], mode: "gateway" | "api-key"): Content[] {
  const echoed = calls.map(({ functionCall, thoughtSignature }, index) => {
    const { name, args, id = `client-uuid-${index}` } = functionCall!;
    return {
      functionCall: mode === "gateway" ? { name, args } : { name, args, id },
      ...(thoughtSignature ? { thoughtSignature } : {}),
    };
  });
  const results = echoed.map(({ functionCall }, index) => ({
    functionResponse: { ...functionCall, args: undefined, response: { output: `box-${index}` } },
  }));
  return [
    ask,
    { role: "model", parts: echoed },
    // The API-key client files its tool results under the model role.
    { role: mode === "gateway" ? "user" : "model", parts: results },
  ];
}

function assertStructuredHistory(count: number) {
  const contents = sent.at(-1)!.contents;
  const parts = contents.flatMap((content) => content.parts);
  const calls = parts.filter((part) => part.functionCall);
  const results = parts.filter((part) => part.functionResponse);
  assert.equal(calls.length, count, JSON.stringify(contents));
  assert.equal(results.length, count, JSON.stringify(contents));
  assert.equal(calls[0].thoughtSignature, SIGNATURE);
  // The upstream gets its own call ids back.
  assert.deepEqual(
    calls.map((part) => part.functionCall!.id),
    Array.from({ length: count }, (_, i) => `fc_up_${upstreamCallNumber - count + 1 + i}`)
  );
  assert.deepEqual(
    results.map((part) => part.functionResponse!.id),
    calls.map((part) => part.functionCall!.id)
  );
  assert.ok(!JSON.stringify(contents).includes("previous_tool_result_context"));
}

let upstreamCallNumber = 0;
const upstreamCall = (): Part => ({
  functionCall: {
    name: "run_command",
    args: { CommandLine: "echo box" },
    id: `fc_up_${++upstreamCallNumber}`,
  },
});

await createProviderConnection({
  provider: "gemini",
  authType: "apikey",
  name: "tool-loop",
  apiKey: ["sk", "test", "0000"].join("-"),
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

for (const stream of [true, false]) {
  for (const mode of ["gateway", "api-key"] as const) {
    test(`turn 2 keeps call, signature and result: ${mode} client, stream=${stream}`, async () => {
      reply = [{ ...upstreamCall(), thoughtSignature: SIGNATURE }];
      const got = (await post([ask], stream)).filter((part) => part.functionCall);
      assert.equal(got.length, 1);

      reply = [{ text: "done" }];
      await post(turnTwo(got, mode), stream);

      assertStructuredHistory(1);
    });
  }
}

test("parallel calls of one tool keep their order without ids from the client", async () => {
  // Gemini signs the first call of a parallel turn only.
  reply = [{ ...upstreamCall(), thoughtSignature: SIGNATURE }, upstreamCall()];
  const got = (await post([ask], true)).filter((part) => part.functionCall);
  assert.equal(got.length, 2);

  reply = [{ text: "done" }];
  await post(turnTwo(got, "gateway"), true);

  assertStructuredHistory(2);
});

const internalRequest = (thoughtSignature: string) =>
  convertGeminiToInternal(
    {
      contents: [
        ask,
        {
          role: "model",
          parts: [{ functionCall: { name: "run_command", args: {} }, thoughtSignature }],
        },
      ],
    },
    "openai/other-model",
    false
  );

test("no part signature enters the internal request, which may go to any provider", async () => {
  reply = [{ ...upstreamCall(), thoughtSignature: SIGNATURE }];
  const [call] = (await post([ask], true)).filter((part) => part.functionCall);
  const foreign = Buffer.from("signature-from-another-server").toString("base64");

  for (const [signature, id] of [
    [call.thoughtSignature!, call.functionCall!.id!],
    [foreign, "call_gemini_0"],
  ]) {
    const internal = internalRequest(signature);

    assert.ok(!JSON.stringify(internal).includes(signature));
    assert.equal(internal.messages[1].tool_calls![0].id, id);
  }
});
