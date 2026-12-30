import assert from "node:assert/strict";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";
import { Command } from "commander";

for (const available of [true, false]) {
  test(`tray quit gives stop guidance with PID module available=${available}`, async (t) => {
    const dir = mkdtempSync(join(tmpdir(), "tray-quit-"));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    mkdirSync(join(dir, "commands"));
    mkdirSync(join(dir, "utils"));
    const script = join(dir, "commands/tray.mjs");
    copyFileSync(join(import.meta.dirname, "../../bin/cli/commands/tray.mjs"), script);
    writeFileSync(join(dir, "i18n.mjs"), "export const t = key => key;");
    if (available) writeFileSync(join(dir, "utils/pid.mjs"), 'process.stderr.write("loaded\\n");');
    const { registerTray } = await import(pathToFileURL(script).href);
    const program = new Command();
    registerTray(program);
    const stderr = t.mock.method(process.stderr, "write", () => true);
    const exit = t.mock.method(process, "exit", () => {});
    await program.parseAsync(["tray", "quit"], { from: "user" });
    const messages = stderr.mock.calls.map((call) => call.arguments[0]);
    assert.deepEqual(messages, [
      ...(available ? ["loaded\n"] : []),
      "Use `omniroute stop` to stop the server.\n",
    ]);
    assert.deepEqual(
      exit.mock.calls.map((call) => call.arguments),
      [[0]]
    );
  });
}
