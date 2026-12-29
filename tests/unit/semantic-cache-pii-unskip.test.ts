// Masked turns may only enter the semantic cache when deterministic surrogates are active:
// a later identical request can re-mint the same token and restore it, whereas random tokens
// can never be resolved again and must stay uncached.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cache-unskip-"));

const { storeSemanticCacheResponse } = await import(
  "../../open-sse/handlers/chatCore/semanticCacheStore.ts"
);
const { storeStreamingSemanticCacheResponse } = await import(
  "../../open-sse/handlers/chatCore/streamingSemanticCacheStore.ts"
);

const SECRET = "0123456789abcdef0123456789abcdef";

function withEnv(env: Record<string, string | undefined>, fn: () => void): void {
  const saved: Record<string, string | undefined> = {};
  for (const key of Object.keys(env)) {
    saved[key] = process.env[key];
    if (env[key] === undefined) delete process.env[key];
    else process.env[key] = env[key];
  }
  try {
    fn();
  } finally {
    for (const key of Object.keys(saved)) {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key] = saved[key];
    }
  }
}

function makeDeps() {
  const written: string[] = [];
  return {
    written,
    deps: {
      isCacheableForWrite: () => true,
      isSmallEnoughForSemanticCache: () => true,
      isTruncatedCompletion: () => false,
      isRefusalOrUnavailableCompletion: () => false,
      isTruncatedStreamBody: () => false,
      generateSignature: () => "sig-1",
      setCachedResponse: (sig: string) => {
        written.push(sig);
      },
    },
  };
}

const baseArgs = {
  enabled: true,
  body: { messages: [{ role: "user", content: "hi" }], temperature: 0 },
  headers: {},
  translatedResponse: { choices: [{ message: { role: "assistant", content: "hello" } }] },
  streamResponseBody: { choices: [{ message: { role: "assistant", content: "hello" } }] },
  streamUsage: { prompt_tokens: 3, completion_tokens: 2 },
  streamStatus: 200,
  model: "gpt-6.3-astra",
  piiTokensMinted: true,
};

test("random mode keeps masked turns out of the cache", () => {
  withEnv({ PII_TOKEN_MODE: "random", PII_TOKEN_SECRET: SECRET }, () => {
    const { deps, written } = makeDeps();
    storeSemanticCacheResponse(baseArgs as never, deps as never);
    storeStreamingSemanticCacheResponse(baseArgs as never, deps as never);
    assert.equal(written.length, 0);
  });
});

test("deterministic mode allows masked turns into both cache stores", () => {
  withEnv({ PII_TOKEN_MODE: "deterministic", PII_TOKEN_SECRET: SECRET }, () => {
    const { deps, written } = makeDeps();
    storeSemanticCacheResponse(baseArgs as never, deps as never);
    storeStreamingSemanticCacheResponse(baseArgs as never, deps as never);
    assert.deepEqual(written, ["sig-1", "sig-1"]);
  });
});

test("deterministic mode without a secret still skips (no way to restore later)", () => {
  withEnv({ PII_TOKEN_MODE: "deterministic", PII_TOKEN_SECRET: undefined }, () => {
    const { deps, written } = makeDeps();
    storeSemanticCacheResponse(baseArgs as never, deps as never);
    storeStreamingSemanticCacheResponse(baseArgs as never, deps as never);
    assert.equal(written.length, 0);
  });
});
