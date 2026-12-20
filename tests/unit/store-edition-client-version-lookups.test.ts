import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test, { type TestContext } from "node:test";
import { setImmediate } from "node:timers/promises";
import { fileURLToPath } from "node:url";

import {
  DEFAULT_CODEX_CLIENT_VERSION,
  clearCodexClientVersionCache,
  getCodexClientVersion,
  resetCodexClientVersionCacheForTests,
} from "../../open-sse/config/codexClient.ts";
import {
  GITHUB_COPILOT_CLI_VERSION,
  getGitHubCopilotCliVersion,
  resetGitHubCopilotCliVersionCache,
} from "../../open-sse/config/providerHeaderProfiles.ts";
import {
  CLAUDE_CODE_CLIENT_VERSION,
  getClaudeCodeClientVersion,
  resetClaudeCodeClientVersionCache,
} from "../../src/shared/constants/claudeCodeClient.ts";
import * as backgroundRefresh from "../../src/shared/utils/backgroundRefresh.ts";

const gateSymbol = Symbol.for("omniroute.storeEdition.clientVersionLookupGate");

function setEnv(name: string, value: string | undefined): () => void {
  const original = process.env[name];
  if (value === undefined) delete process.env[name];
  else process.env[name] = value;
  return () => {
    if (original === undefined) delete process.env[name];
    else process.env[name] = original;
  };
}

function restoreGateAfter(t: TestContext): void {
  const original = Object.getOwnPropertyDescriptor(globalThis, gateSymbol);
  t.after(() => {
    if (original) Object.defineProperty(globalThis, gateSymbol, original);
    else Reflect.deleteProperty(globalThis, gateSymbol);
  });
}

test("client version lookup gate defaults to open outside the Store and fails closed in the Store", (t) => {
  t.after(setEnv("OMNIROUTE_STORE_EDITION", undefined));
  restoreGateAfter(t);
  const { canStartClientVersionLookup, setClientVersionLookupGate } = backgroundRefresh;
  setClientVersionLookupGate(null);
  assert.equal(canStartClientVersionLookup("claude-code"), true);
  const brokenGate = t.mock.fn(() => {
    throw new Error("gate unavailable");
  });
  setClientVersionLookupGate(brokenGate);
  assert.equal(canStartClientVersionLookup("claude-code"), true);
  assert.equal(brokenGate.mock.callCount(), 0);

  process.env.OMNIROUTE_STORE_EDITION = "1";
  assert.equal(canStartClientVersionLookup("claude-code"), false);
  assert.equal(brokenGate.mock.callCount(), 1);
  setClientVersionLookupGate(null);
  assert.equal(canStartClientVersionLookup("claude-code"), false);
  setClientVersionLookupGate(() => false);
  assert.equal(canStartClientVersionLookup("claude-code"), false);
  setClientVersionLookupGate((lookup) => lookup === "claude-code");
  assert.equal(canStartClientVersionLookup("claude-code"), true);
});

test("Store gate registration maps each client lookup and requires a positive active connection count", async (t) => {
  t.after(setEnv("OMNIROUTE_STORE_EDITION", "true"));
  restoreGateAfter(t);
  const { registerStoreEditionClientVersionLookupGate } =
    await import("../../src/lib/storeEdition/clientVersionLookupGate.ts");
  const count = t.mock.fn((provider: string) => {
    if (provider === "codex") throw new Error("database unavailable");
    return provider === "github" ? 1 : 0;
  });
  registerStoreEditionClientVersionLookupGate(count);

  // Read the process-wide gate as a separately bundled consumer would.
  const gate = Reflect.get(globalThis, gateSymbol);
  assert.equal(typeof gate, "function");
  assert.equal(backgroundRefresh.canStartClientVersionLookup("claude-code"), false);
  assert.equal(backgroundRefresh.canStartClientVersionLookup("copilot-cli"), true);
  assert.equal(backgroundRefresh.canStartClientVersionLookup("codex-cli"), false);
  assert.deepEqual(
    count.mock.calls.map(({ arguments: args }) => args),
    [["claude"], ["github"], ["codex"]]
  );
});

const clients = [
  {
    lookup: "claude-code",
    env: "CLAUDE_CODE_CLIENT_VERSION",
    getVersion: getClaudeCodeClientVersion,
    pinned: CLAUDE_CODE_CLIENT_VERSION,
    reset: resetClaudeCodeClientVersionCache,
    url: "https://registry.npmjs.org/@anthropic-ai/claude-code/latest",
  },
  {
    lookup: "copilot-cli",
    env: "GITHUB_COPILOT_CLI_VERSION",
    getVersion: getGitHubCopilotCliVersion,
    pinned: GITHUB_COPILOT_CLI_VERSION,
    reset: resetGitHubCopilotCliVersionCache,
    url: "https://registry.npmjs.org/@github/copilot/latest",
  },
  {
    lookup: "codex-cli",
    env: "CODEX_CLIENT_VERSION",
    getVersion: getCodexClientVersion,
    pinned: DEFAULT_CODEX_CLIENT_VERSION,
    reset: () => {
      clearCodexClientVersionCache();
      resetCodexClientVersionCacheForTests();
    },
    url: "https://api.github.com/repos/openai/codex/releases/latest",
  },
];

function callGetterOutsideTestMode(getVersion: () => string): string {
  const restore = ["NODE_TEST_CONTEXT", "VITEST", "NODE_ENV"].map((name) =>
    setEnv(name, undefined)
  );
  try {
    return getVersion();
  } finally {
    for (const restoreEnv of restore) restoreEnv();
  }
}

for (const client of clients) {
  for (const [edition, store, gate, shouldFetch] of [
    ["Store without a gate", "1", null, false],
    ["Store with a denying gate", "1", () => false, false],
    ["Store with an allowing gate", "1", (lookup: string) => lookup === client.lookup, true],
    ["outside the Store", undefined, () => false, true],
  ] as const) {
    test(`${client.lookup} automatic lookup ${edition}`, async (t) => {
      t.after(setEnv("OMNIROUTE_STORE_EDITION", store));
      t.after(setEnv(client.env, undefined));
      restoreGateAfter(t);
      Reflect.set(globalThis, gateSymbol, gate);
      client.reset();
      t.after(client.reset);
      const fetch = t.mock.method(
        globalThis,
        "fetch",
        async () => new Response(null, { status: 503 })
      );

      const version = callGetterOutsideTestMode(client.getVersion);
      await setImmediate();

      assert.equal(version, client.pinned);
      assert.deepEqual(
        fetch.mock.calls.map(({ arguments: [url] }) => url),
        shouldFetch ? [client.url] : []
      );
    });
  }
}

test("the real startup registers the Store gate after the database is ready", () => {
  const instrumentation = readFileSync(
    fileURLToPath(new URL("../../src/instrumentation-node.ts", import.meta.url)),
    "utf8"
  );
  const dbReady = instrumentation.indexOf("await ensureDbReadyForBoot();");
  assert.ok(dbReady >= 0, "startup must open the database before counting connections");
  const storeBranch = instrumentation.indexOf("if (isStoreEdition()) {", dbReady);
  assert.ok(storeBranch > dbReady, "the Store-only branch must come after the database is ready");
  const branch = instrumentation.slice(storeBranch, storeBranch + 400);
  assert.match(branch, /import\(["']@\/lib\/storeEdition\/clientVersionLookupGate["']\)/);
  assert.match(branch, /registerStoreEditionClientVersionLookupGate\(\)/);
});
