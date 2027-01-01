import test from "node:test";
import assert from "node:assert/strict";
import { z } from "zod";

const ORIGINAL_FETCH = globalThis.fetch;

const modelList = z.array(z.object({ id: z.string(), provider: z.string() }));

async function withModelsFetch(mockFetch: typeof fetch, fn: () => Promise<void>) {
  globalThis.fetch = mockFetch;
  try {
    await fn();
  } finally {
    globalThis.fetch = ORIGINAL_FETCH;
  }
}

async function captureStdout(fn: () => Promise<number>) {
  let output = "";
  const originalWrite = process.stdout.write;
  process.stdout.write = (chunk: unknown, encoding?: unknown, callback?: unknown) => {
    output += String(chunk);
    const cb = typeof encoding === "function" ? encoding : callback;
    if (typeof cb === "function") cb();
    return true;
  };

  try {
    const result = await fn();
    return { output, result };
  } finally {
    process.stdout.write = originalWrite;
  }
}

test("models returns 1 when server is offline", async () => {
  await withModelsFetch(
    async () => {
      throw new Error("connection refused");
    },
    async () => {
      const { runModelsCommand } = await import("../../bin/cli/commands/models.mjs");
      const originalError = console.error;
      console.error = () => {};
      try {
        const result: unknown = await runModelsCommand(undefined, {});
        assert.equal(result, 1);
      } finally {
        console.error = originalError;
      }
    }
  );
});

test("models --json returns 0 and prints JSON when server responds", async () => {
  const mockModels = [
    { id: "gpt-4o", provider: "openai", name: "GPT-4o" },
    { id: "claude-3-5-sonnet", provider: "anthropic", name: "Claude 3.5 Sonnet" },
  ];

  const mockFetch: typeof fetch = async (input: RequestInfo | URL) => {
    const url = input instanceof Request ? input.url : String(input);
    if (url.includes("/api/health")) {
      return Response.json({ status: "ok" });
    }
    if (url.includes("/api/v1/models")) {
      return Response.json(mockModels);
    }
    throw new Error("unexpected URL: " + url);
  };

  await withModelsFetch(mockFetch, async () => {
    const { runModelsCommand } = await import("../../bin/cli/commands/models.mjs");

    const { output, result } = await captureStdout(() =>
      runModelsCommand(undefined, { json: true })
    );

    assert.equal(result, 0);
    const parsed = modelList.parse(JSON.parse(output));
    assert.equal(parsed.length, 2);
    assert.deepEqual(
      parsed,
      mockModels.map(({ id, provider }) => ({ id, provider }))
    );
  });
});

test("models filters by provider argument", async () => {
  const mockModels = [
    { id: "gpt-4o", provider: "openai" },
    { id: "claude-3-5-sonnet", provider: "anthropic" },
  ];

  const mockFetch: typeof fetch = async (input: RequestInfo | URL) => {
    const url = input instanceof Request ? input.url : String(input);
    if (url.includes("/api/health")) {
      return Response.json({ status: "ok" });
    }
    return Response.json(mockModels);
  };

  await withModelsFetch(mockFetch, async () => {
    const { runModelsCommand } = await import("../../bin/cli/commands/models.mjs");

    const { output, result } = await captureStdout(() =>
      runModelsCommand("openai", { json: true })
    );

    assert.equal(result, 0);
    const parsed = modelList.parse(JSON.parse(output));
    assert.equal(parsed.length, 1);
    assert.equal(parsed[0].provider, "openai");
  });
});
