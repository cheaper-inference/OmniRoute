// The TUI Providers tab read a `providers` list that /api/providers does not send: the route
// answers one entry per account in `connections`, so the tab always said "No data.".
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { PassThrough } from "node:stream";
import test from "node:test";
import { settleConnectionFollowUpsAfterEachTest } from "../helpers/connectionFollowUps.ts";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-tui-providers-"));
process.env.DATA_DIR = dataDir;
const providersRoute = await import("../../src/app/api/providers/route.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

settleConnectionFollowUpsAfterEachTest();

test.after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("the TUI Providers tab lists each configured provider once", async (t) => {
  const accounts = [
    { provider: "openai", name: "first", testStatus: "expired" },
    { provider: "openai", name: "second", testStatus: "active" },
    { provider: "anthropic", name: "only", testStatus: "expired" },
    { provider: "gemini", name: "switched-off", testStatus: "active", isActive: false },
  ];
  for (const account of accounts) {
    const apiKey = `test-key-${account.name}`;
    await createProviderConnection({ ...account, authType: "apikey", apiKey });
  }

  const { createElement } = await import("react");
  const { render } = await import("ink");
  const { default: Providers } = await import("../../bin/cli/tui/tabs/Providers.jsx");
  // Mocked after the imports: ink loads its layout engine through fetch.
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) =>
    providersRoute.GET(new Request(String(input)))
  );
  let frames = "";
  const stdout = Object.assign(new PassThrough(), { columns: 100, rows: 30 });
  stdout.on("data", (chunk) => (frames += String(chunk)));
  const noop = () => {};
  const stdin = Object.assign(new PassThrough(), {
    isTTY: true,
    setRawMode: noop,
    ref: noop,
    unref: noop,
  });
  const app = render(createElement(Providers, { baseUrl: "http://localhost", apiKey: "" }), {
    stdout: stdout as never,
    stdin: stdin as never,
    debug: true,
    patchConsole: false,
  });
  try {
    for (let i = 0; i < 100 && !/gemini|No data/.test(frames); i++) {
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
  } finally {
    app.unmount();
  }
  assert.match(frames, /openai +active +2\b/);
  assert.match(frames, /anthropic +error +1\b/);
  assert.match(frames, /gemini +idle +1\b/);
});
