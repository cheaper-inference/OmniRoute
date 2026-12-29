// The TUI Combos tab counted a `targets` list that /api/combos does not send: a combo keeps its
// targets in `models`, so every combo showed 0 targets.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { PassThrough } from "node:stream";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-tui-combo-targets-"));
process.env.DATA_DIR = dataDir;
const combosRoute = await import("../../src/app/api/combos/route.ts");
const { createCombo } = await import("../../src/lib/db/combos.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("the TUI Combos tab counts the targets of each combo", async (t) => {
  const mini = { providerId: "openai", model: "openai/gpt-4o-mini" };
  const sonnet = { providerId: "anthropic", model: "anthropic/claude-sonnet-4-6" };
  await createCombo({ name: "one-model", strategy: "priority", models: [mini] });
  await createCombo({
    name: "models-and-combo",
    strategy: "priority",
    models: [mini, sonnet, { kind: "combo-ref", comboName: "one-model" }],
  });

  const { createElement } = await import("react");
  const { render } = await import("ink");
  const { default: Combos } = await import("../../bin/cli/tui/tabs/Combos.jsx");
  // Mocked after the imports: ink loads its layout engine through fetch.
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) =>
    combosRoute.GET(new Request(String(input)))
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
  const app = render(createElement(Combos, { baseUrl: "http://localhost", apiKey: "" }), {
    stdout: stdout as never,
    stdin: stdin as never,
    debug: true,
    patchConsole: false,
  });
  try {
    for (let i = 0; i < 100 && !frames.includes("models-and-combo"); i++) {
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
  } finally {
    app.unmount();
  }
  assert.match(frames, /one-model +priority +1 /);
  assert.match(frames, /models-and-combo +priority +3 /);
});
