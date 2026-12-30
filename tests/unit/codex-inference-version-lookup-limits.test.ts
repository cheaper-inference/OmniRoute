/**
 * Inference waits for the Codex version lookup only where an automatic lookup is allowed, and only
 * while the registry is not known to be failing.
 */
import assert from "node:assert/strict";
import dns from "node:dns";
import test, { mock } from "node:test";
import {
  DEFAULT_CODEX_CLIENT_VERSION,
  clearCodexClientVersionCache,
  peekCodexClientVersion,
  prepareCodexInferenceVersion,
  resetCodexClientVersionCacheForTests,
  seedCodexClientVersionCache,
} from "../../open-sse/config/codexClient.ts";
import {
  safeOutboundFetch,
  setSafeOutboundPinnedFetchTestOverride,
} from "../../src/shared/network/safeOutboundFetch.ts";
import { setClientVersionLookupGate } from "../../src/shared/utils/backgroundRefresh.ts";

const NEWER = `${Number(DEFAULT_CODEX_CLIENT_VERSION.split(".")[0]) + 1}.0.0`;
const ENV_KEYS = [
  "NODE_TEST_CONTEXT",
  "VITEST",
  "OMNIROUTE_STORE_EDITION",
  "CODEX_CLIENT_VERSION",
] as const;
const originalEnv = ENV_KEYS.map((key) => [key, process.env[key]] as const);
const realNow = Date.now;

let lookups = 0;
let answer: () => Promise<Response>;

test.beforeEach(() => {
  for (const key of ENV_KEYS) delete process.env[key];
  clearCodexClientVersionCache();
  resetCodexClientVersionCacheForTests();
  seedCodexClientVersionCache(DEFAULT_CODEX_CLIENT_VERSION);
  lookups = 0;
  answer = async () => Response.json({ name: "@openai/codex", version: NEWER });
  mock.method(dns.promises, "lookup", async () => [{ address: "8.8.8.8", family: 4 }] as never);
  mock.method(console, "warn", () => {});
  setSafeOutboundPinnedFetchTestOverride(
    () =>
      (async () => {
        lookups++;
        return answer();
      }) as typeof fetch
  );
});

test.afterEach(() => {
  Date.now = realNow;
  mock.restoreAll();
  setSafeOutboundPinnedFetchTestOverride(undefined);
  setClientVersionLookupGate(null);
  clearCodexClientVersionCache();
  resetCodexClientVersionCacheForTests();
  for (const [key, value] of originalEnv) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

for (const [name, gate, expected] of [
  ["without its gate", null, 0],
  ["when no Codex connection is active", () => false, 0],
  ["when a Codex connection is active", (lookup: string) => lookup === "codex-cli", 1],
] as const) {
  test(`the Store edition ${name} starts ${expected} lookups`, async () => {
    process.env.OMNIROUTE_STORE_EDITION = "1";
    setClientVersionLookupGate(gate);
    await prepareCodexInferenceVersion(safeOutboundFetch);
    assert.equal(lookups, expected);
    assert.equal(peekCodexClientVersion(), expected ? NEWER : DEFAULT_CODEX_CLIENT_VERSION);
  });
}

for (const marker of ["NODE_TEST_CONTEXT", "VITEST"] as const) {
  test(`no lookup starts under a test runner (${marker})`, async () => {
    process.env[marker] = "true";
    await prepareCodexInferenceVersion(safeOutboundFetch);
    assert.equal(lookups, 0);
  });
}

test("after a failed lookup the next one runs without holding the request", async () => {
  let now = realNow();
  Date.now = () => now;
  answer = async () => new Response(null, { status: 503 });
  await prepareCodexInferenceVersion(safeOutboundFetch);
  assert.equal(lookups, 1);

  now += 10 * 60 * 1000;
  let release!: (value: Response) => void;
  answer = () => new Promise<Response>((resolve) => (release = resolve));
  let timer: ReturnType<typeof setTimeout> | undefined;
  const outcome = await Promise.race([
    prepareCodexInferenceVersion(safeOutboundFetch).then(() => "dispatched"),
    new Promise<string>((resolve) => {
      timer = setTimeout(() => resolve("held"), 1_000);
    }),
  ]);
  clearTimeout(timer);
  while (lookups < 2) await new Promise((resolve) => setImmediate(resolve));
  release(Response.json({ name: "@openai/codex", version: NEWER }));
  assert.equal(outcome, "dispatched");

  while (peekCodexClientVersion() !== NEWER) await new Promise((resolve) => setImmediate(resolve));
});
