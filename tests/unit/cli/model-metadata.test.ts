import assert from "node:assert/strict";
import test from "node:test";

import {
  loadModelCatalog,
  ModelCommandError,
  publicModel,
} from "../../../bin/cli/commands/model-api.mjs";

const options = { baseUrl: "https://catalog.invalid" };

test("model context uses the first non-null limit in priority order", () => {
  const limits = {
    contextWindowOverride: 100,
    context_length: 200,
    max_input_tokens: 300,
    inputTokenLimit: 400,
    contextWindow: 500,
  };
  const row: Record<string, number | null> = { ...limits };
  for (const [field, expected] of Object.entries(limits)) {
    assert.partialDeepStrictEqual(publicModel(row), { contextWindow: expected }, field);
    row[field] = null;
  }
  assert.partialDeepStrictEqual(publicModel(row), { contextWindow: "-" });
});

test("model catalog skips non-records and retains only supported boolean capabilities", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      models: [
        null,
        3,
        {
          name: "sample",
          capabilities: { vision: false, audio: true, streaming: "yes", extra: true },
        },
      ],
    })
  );
  assert.deepEqual(await loadModelCatalog(options), [
    {
      id: "sample",
      name: "sample",
      provider: "unknown",
      contextWindow: "-",
      capabilities: { vision: false, audio: true },
    },
  ]);
});

test("invalid JSON and an invalid catalog shape produce distinct command errors without fallback", async (t) => {
  const responses = [new Response("{"), Response.json({ models: {} })];
  const request = t.mock.method(globalThis, "fetch", async () => responses.shift());
  for (const message of [
    "The server returned an invalid model response.",
    "Invalid model catalog.",
  ]) {
    await assert.rejects(
      loadModelCatalog(options),
      (error: unknown) =>
        error instanceof ModelCommandError && error.exitCode === 1 && error.message === message
    );
  }
  assert.equal(request.mock.callCount(), 2);
});

test("catalog transport failures preserve the timeout exit code without retrying", async (t) => {
  for (const [code, exitCode] of [
    ["ETIMEDOUT", 124],
    ["ECONNREFUSED", 1],
  ] as const) {
    const request = t.mock.method(globalThis, "fetch", async () => {
      throw Object.assign(new Error("transport detail"), { code });
    });
    await assert.rejects(loadModelCatalog(options), {
      exitCode,
      message: "Unable to reach the selected OmniRoute server.",
    });
    assert.equal(request.mock.callCount(), 1);
    request.mock.restore();
  }
});

test("a bare catalog array preserves row order and falls back to the owner for the provider", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json([
      { id: "z", owned_by: "local" },
      { id: "a", provider: "explicit", owned_by: "other" },
    ])
  );
  const rows = await loadModelCatalog(options);
  assert.deepEqual(
    rows.map(({ id, provider }: { id: string; provider: string }) => [id, provider]),
    [
      ["z", "local"],
      ["a", "explicit"],
    ]
  );
});
