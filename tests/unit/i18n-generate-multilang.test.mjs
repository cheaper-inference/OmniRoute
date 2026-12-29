import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

test("message generation recovers from malformed locale JSON and rejected batches", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "multilang-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const messages = join(cwd, "src/i18n/messages");
  mkdirSync(messages, { recursive: true });
  writeFileSync(join(messages, "en.json"), JSON.stringify({ first: "Hello", second: "Goodbye" }));
  writeFileSync(join(messages, "ar.json"), "{");
  writeFileSync(join(messages, "de.json"), JSON.stringify({ first: "Hallo" }));
  writeFileSync(
    join(cwd, "mock.mjs"),
    `
    globalThis.fetch = async (url) => {
      const q = new URL(url).searchParams.get("q");
      if (q.includes("__OMNIROUTE_I18N_SEPARATOR__")) {
        console.log("batch rejected");
        return new Response("invalid batch", { status: 400 });
      }
      return Response.json([[["translated " + q]]]);
    };
  `
  );
  const generator = join(import.meta.dirname, "../../scripts/i18n/generate-multilang.mjs");
  const result = spawnSync(process.execPath, ["--import", "./mock.mjs", generator, "messages"], {
    cwd,
    encoding: "utf8",
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stderr, /Failed to parse ar\.json/);
  assert.match(result.stdout, /batch rejected/);
  const read = (code) => JSON.parse(readFileSync(join(messages, code + ".json"), "utf8"));
  assert.deepEqual(read("ar"), { first: "translated Hello", second: "translated Goodbye" });
  assert.deepEqual(read("de"), { first: "Hallo", second: "translated Goodbye" });
});
