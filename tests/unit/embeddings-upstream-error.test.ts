import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-embeddings-upstream-"));
process.env.DATA_DIR = dataDir;
process.env.SQLITE_FILE = join(dataDir, "storage.sqlite");
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const { handleEmbedding } = await import("../../open-sse/handlers/embeddings.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { getCallLogs, waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");

test.after(async () => {
  await waitForCallLogSaves(5_000);
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

const openAiModel = "openai/text-embedding-3-small";
const vectors = [{ object: "embedding", embedding: [0.1, 0.2], index: 0 }];
const credentials = { apiKey: "test-key" };

const failures = [
  {
    name: "top-level error",
    model: openAiModel,
    payload: { error: { message: "upstream timeout" } },
    message: /upstream timeout/,
  },
  {
    name: "errors list accompanying vectors",
    model: openAiModel,
    payload: { data: vectors, errors: [{ detail: "embedding rejected" }] },
    message: /embedding rejected/,
  },
  {
    name: "nested response error",
    model: openAiModel,
    payload: { response: { error: "embedding unavailable" } },
    message: /embedding unavailable/,
  },
  {
    name: "error alongside a CLOVA result",
    model: "clova-studio/clova-embedding-v2",
    payload: {
      status: { code: "20000" },
      result: { embedding: [0.1, 0.2], inputTokens: 1 },
      error: { message: "CLOVA upstream error" },
    },
    message: /CLOVA upstream error/,
  },
  {
    name: "error alongside a Bedrock vector",
    model: "bedrock/amazon.titan-embed-text-v2:0",
    payload: {
      embedding: [0.1, 0.2],
      inputTextTokenCount: 1,
      error: { message: "Bedrock upstream error" },
    },
    message: /Bedrock upstream error/,
  },
];

for (const { name, model, payload, message } of failures) {
  test(`handleEmbedding rejects an HTTP 200 with ${name} before recording success`, async (t) => {
    t.mock.method(globalThis, "fetch", async () => Response.json(payload));
    const onUsage = t.mock.fn();
    const priorLogs = await getCallLogs({ model });

    const result = await handleEmbedding({
      body: { model, input: "example" },
      credentials,
      onUsage,
    });

    assert.equal(result.success, false);
    assert.equal(result.status, 502);
    assert.match(result.error, message);
    assert.equal(onUsage.mock.callCount(), 0);
    assert.equal(await waitForCallLogSaves(5_000), true);
    const priorIds = new Set(priorLogs.map(({ id }) => id));
    const newLogs = (await getCallLogs({ model })).filter(({ id }) => !priorIds.has(id));
    assert.deepEqual(
      newLogs.map(({ status }) => status),
      [502]
    );
  });
}

test("handleEmbedding records valid vectors as a success", async (t) => {
  const usage = { prompt_tokens: 1, total_tokens: 1 };
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({ data: vectors, usage, error: null })
  );
  const onUsage = t.mock.fn();
  const result = await handleEmbedding({
    body: { model: openAiModel, input: "example" },
    credentials,
    onUsage,
  });

  assert.equal(result.success, true);
  assert.deepEqual(result.data.data, vectors);
  assert.deepEqual(
    onUsage.mock.calls.map(({ arguments: args }) => args),
    [[usage]]
  );
});
