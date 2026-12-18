import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-xai-replay-"));
process.env.DATA_DIR = dataDir;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});
const { XaiExecutor } = await import("../../open-sse/executors/xai.ts");

// xAI refuses a Responses request that replays a reasoning `encrypted_content` another provider
// produced: `400 Could not decrypt the provided encrypted_content. Ensure the value is the
// unmodified encrypted_content from a previous response.` Codex CLI replays every prior reasoning
// item with `store: false`, so after a combo turn served by codex the conversation could never
// return to xAI. xAI's own reasoning ids are `rs_<uuid>`, OpenAI's are `rs_` + hex.

type JsonRecord = Record<string, unknown>;

const OPENAI_ID = "rs_0ace61e8ac94df2a016ab3bddd086487d0b29ca58423f85d49";
const XAI_ID = "rs_d50f4f10-bb85-4c1e-9a53-0e6f2d1c7b21";
const user = { role: "user", content: "hi" };

function reasoning(id: string | undefined, blob: string): JsonRecord {
  const item: JsonRecord = { type: "reasoning", summary: [], encrypted_content: blob };
  if (id !== undefined) item.id = id;
  return item;
}

function transformInput(provider: string, model: string, input: unknown[]): unknown[] {
  const out = new XaiExecutor(provider).transformRequest(
    model,
    { model, input, store: false },
    true,
    { accessToken: "test" } as never
  ) as JsonRecord;
  return out.input as unknown[];
}

for (const provider of ["xai", "xai-oauth"]) {
  test(`${provider} drops encrypted_content from reasoning another provider produced`, () => {
    const out = transformInput(provider, "grok-4.6", [
      user,
      reasoning(OPENAI_ID, "gAAAAABo-openai"),
      user,
    ]);

    assert.deepEqual(out, [user, { type: "reasoning", summary: [], id: OPENAI_ID }, user]);
  });
}

test("xai keeps its own encrypted reasoning next to a foreign item", () => {
  const own = reasoning(XAI_ID, "U16FEQIOxM-grok");
  const out = transformInput("xai", "grok-4.6", [
    user,
    own,
    reasoning(OPENAI_ID, "gAAAAABo"),
    user,
  ]);

  assert.deepEqual(out, [user, own, { type: "reasoning", summary: [], id: OPENAI_ID }, user]);
});

test("xai sends native reasoning intact and strips the foreign blob in a Responses replay", async (t) => {
  const upstream = t.mock.method(
    globalThis,
    "fetch",
    async (_url: RequestInfo | URL, _init?: RequestInit) => Response.json({ output: [] })
  );
  const model = "grok-4.6";
  const nativeBlob = "U16FEQIOxM-grok";
  const result = await new XaiExecutor().execute({
    model,
    stream: false,
    credentials: { apiKey: "test-key" },
    body: {
      model,
      store: false,
      input: [user, reasoning(XAI_ID, nativeBlob), reasoning(OPENAI_ID, "gAAAAABo-openai"), user],
    },
  });

  assert.equal(result.response.status, 200);
  assert.equal(upstream.mock.callCount(), 1);
  const [url, init] = upstream.mock.calls[0].arguments;
  assert.equal(String(url), "https://api.x.ai/v1/responses");
  const serializedBody = init?.body;
  assert.ok(typeof serializedBody === "string");
  const sent = JSON.parse(serializedBody) as { input: unknown[] };
  assert.deepEqual(sent.input, [
    user,
    reasoning(XAI_ID, nativeBlob),
    { type: "reasoning", summary: [], id: OPENAI_ID },
    user,
  ]);
});

test("xai drops a blob with no id (fails closed, like grok-cli)", () => {
  const out = transformInput("xai", "grok-4.6", [user, reasoning(undefined, "no-id-blob")]);

  assert.deepEqual(out, [user, { type: "reasoning", summary: [] }]);
});

test("xai leaves reasoning without an encrypted blob untouched", () => {
  const input = [
    user,
    { type: "reasoning", id: OPENAI_ID, summary: [{ type: "summary_text", text: "plan" }] },
  ];

  assert.deepEqual(transformInput("xai", "grok-4.6", input), input);
});

test("xai does not mutate the caller's input (combo fallback reuses it)", () => {
  const input = [user, reasoning(OPENAI_ID, "gAAAAABo-openai")];
  const snapshot = structuredClone(input);

  transformInput("xai", "grok-4.6", input);

  assert.deepEqual(input, snapshot);
});
