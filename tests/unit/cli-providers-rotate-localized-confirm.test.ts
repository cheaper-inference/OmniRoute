import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";
import Database from "better-sqlite3";

import { runProvidersRotateCommand } from "../../bin/cli/commands/providers.mjs";
import { resetForTests, setLocale } from "../../bin/cli/i18n.mjs";
import {
  ensureProviderSchema,
  findProviderConnection,
  getProviderApiKey,
  upsertApiKeyProviderConnection,
} from "../../bin/cli/provider-store.mjs";
import { connectionRefused } from "./_helpers/connectionRefused.ts";

// The confirmation of `providers rotate` comes from the catalog, and a translation may print its
// own yes letter: `[s/N]` in Brazilian Portuguese, `[o/N]` in French.

/** Rotates a key in `locale`, answers the prompt, and returns the prompt and the stored key. */
async function rotateAndAnswer(
  locale: string,
  reply: (prompt: string) => string,
  name = "OpenAI Test"
) {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-rotate-confirm-"));
  const { DATA_DIR, STORAGE_ENCRYPTION_KEY } = process.env;
  const { fetch } = globalThis;
  const { log } = console;
  const { createInterface } = readline;
  const dbPath = path.join(dataDir, "storage.sqlite");
  let prompt = "";
  try {
    process.env.DATA_DIR = dataDir;
    delete process.env.STORAGE_ENCRYPTION_KEY;
    process.env.TEST_CONFIRM_KEY = "sk-new-key";
    // The server is offline: rotate writes the database directly.
    globalThis.fetch = (async () => {
      throw connectionRefused();
    }) as typeof fetch;
    console.log = () => {};
    readline.createInterface = (() => ({
      question: (text: string, done: (answer: string) => void) => {
        prompt = text;
        done(reply(text));
      },
      close: () => {},
    })) as unknown as typeof createInterface;
    syncBuiltinESMExports();
    setLocale(locale);

    const db = new Database(dbPath);
    ensureProviderSchema(db);
    const { id } = upsertApiKeyProviderConnection(db, {
      provider: "openai",
      name,
      apiKey: "sk-old-key",
    });
    db.close();

    const exitCode = await runProvidersRotateCommand(id, {
      fromEnv: "TEST_CONFIRM_KEY",
      skipTest: true,
    });
    assert.equal(exitCode, 0);

    const after = new Database(dbPath);
    const key = getProviderApiKey(findProviderConnection(after, id));
    after.close();
    return { prompt, key };
  } finally {
    readline.createInterface = createInterface;
    syncBuiltinESMExports();
    console.log = log;
    globalThis.fetch = fetch;
    delete process.env.TEST_CONFIRM_KEY;
    if (DATA_DIR === undefined) delete process.env.DATA_DIR;
    else process.env.DATA_DIR = DATA_DIR;
    if (STORAGE_ENCRYPTION_KEY !== undefined) {
      process.env.STORAGE_ENCRYPTION_KEY = STORAGE_ENCRYPTION_KEY;
    }
    resetForTests();
    fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
}

const shownYes = (prompt: string) => /\[([^\]/]+)\/[^\]/]+\]\s*$/.exec(prompt)?.[1] ?? "";

for (const locale of ["pt-BR", "fr", "de", "en"]) {
  test(`providers rotate accepts the yes letter its ${locale} prompt shows`, async () => {
    const { prompt, key } = await rotateAndAnswer(locale, shownYes);
    assert.equal(key, "sk-new-key", `answered "${shownYes(prompt)}" to: ${prompt}`);
  });
}

test("providers rotate accepts the word for yes of the active language", async () => {
  assert.equal((await rotateAndAnswer("pt-BR", () => "sim")).key, "sk-new-key");
  assert.equal((await rotateAndAnswer("fr", () => "Oui")).key, "sk-new-key");
});

test("providers rotate still accepts y in a translated prompt", async () => {
  assert.equal((await rotateAndAnswer("pt-BR", () => "y")).key, "sk-new-key");
});

test("providers rotate still cancels on n, on Enter and on any other answer", async () => {
  for (const answer of ["n", "N", "", "x"]) {
    assert.equal((await rotateAndAnswer("pt-BR", () => answer)).key, "sk-old-key", `"${answer}"`);
  }
});

test("a connection name with brackets does not add an accepted answer", async () => {
  const { key } = await rotateAndAnswer("en", () => "a", "Backup [a/b]");
  assert.equal(key, "sk-old-key");
});

test("an unclosed bracket in a connection name does not hide the shown yes letter", async () => {
  for (const [locale, letter] of [
    ["pt-BR", "s"],
    ["fr", "o"],
  ]) {
    const { prompt, key } = await rotateAndAnswer(locale, () => letter, "OpenAI [staging");
    assert.equal(key, "sk-new-key", `answered "${letter}" to: ${prompt}`);
  }
});
