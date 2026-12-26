// The combo on/off switch is stored as `isActive`; a combo saved without it is active.
// `omniroute combo list`, `omniroute simulate` and the TUI Combos tab read a top-level `enabled`
// that no combo update writes, so a combo that was switched off showed as enabled.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { PassThrough } from "node:stream";
import test, { type TestContext } from "node:test";
import { connectionRefused } from "./_helpers/connectionRefused.ts";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-combo-active-"));
process.env.DATA_DIR = dataDir;
const { createCombo, getCombos, updateCombo } = await import("../../src/lib/db/combos.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const off = await createCombo({
  name: "switched-off",
  models: [{ providerId: "openai", model: "openai/gpt-4o-mini" }],
});
await updateCombo(String(off.id), { isActive: false });
await createCombo({
  name: "never-switched",
  models: [{ providerId: "anthropic", model: "anthropic/claude-sonnet-4-6" }],
});

function serveCombos(t: TestContext) {
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) =>
    new URL(String(input)).pathname === "/api/combos"
      ? Response.json({ combos: await getCombos() })
      : Response.json({})
  );
}

test("combo list shows a combo that is switched off as disabled", async (t) => {
  // Server offline: the command reads the same records from the local database.
  t.mock.method(globalThis, "fetch", async () => {
    throw connectionRefused();
  });
  const lines: string[] = [];
  t.mock.method(console, "log", (line: unknown) => lines.push(String(line)));
  const { runComboListCommand } = await import("../../bin/cli/commands/combo.mjs");
  assert.equal(await runComboListCommand({}), 0);
  const output = lines.join("\n");
  assert.match(output, /switched-off .*disabled/);
  assert.match(output, /never-switched .*enabled/);
});

test("simulate does not default to a combo that is switched off", async (t) => {
  serveCombos(t);
  let stdout = "";
  const { runSimulateCommand } = await import("../../bin/cli/commands/simulate.mjs");
  const write = t.mock.method(process.stdout, "write", (chunk: unknown) => {
    stdout += String(chunk);
    return true;
  });
  await runSimulateCommand("hello", { model: "auto" }, {
    optsWithGlobals: () => ({ output: "json", quiet: true }),
  } as never);
  write.mock.restore();
  assert.match(stdout, /anthropic/);
  assert.doesNotMatch(stdout, /openai/);
});

test("the TUI Combos tab marks a combo that is switched off", async (t) => {
  const { createElement } = await import("react");
  const { render } = await import("ink");
  const { default: Combos } = await import("../../bin/cli/tui/tabs/Combos.jsx");
  serveCombos(t); // after the imports: ink loads its layout engine through fetch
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
    for (let i = 0; i < 100 && !frames.includes("never-switched"); i++) {
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
  } finally {
    app.unmount();
  }
  assert.match(frames, /switched-off .*✗/);
  assert.match(frames, /never-switched .*✓/);
});
