import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";

import { runSetupCommand } from "../../bin/cli/commands/setup.mjs";
import { resetForTests, setLocale } from "../../bin/cli/i18n.mjs";

const require = createRequire(import.meta.url);
const es = require("../../bin/cli/locales/es.json");

/** Runs `omniroute setup` in `locale`; `answers` are typed one by one at the prompts. */
async function runSetup(locale: string, opts: Record<string, unknown>, answers: string[] = []) {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-setup-lang-"));
  const { DATA_DIR, STORAGE_ENCRYPTION_KEY, INITIAL_PASSWORD } = process.env;
  const { fetch } = globalThis;
  const { log } = console;
  const { createInterface } = readline;
  const lines: string[] = [];
  const questions: string[] = [];
  try {
    process.env.DATA_DIR = dataDir;
    delete process.env.STORAGE_ENCRYPTION_KEY;
    delete process.env.INITIAL_PASSWORD;
    globalThis.fetch = (async () => Response.json({ data: [] })) as typeof fetch;
    console.log = (...args: unknown[]) => {
      lines.push(args.map(String).join(" "));
    };
    readline.createInterface = (() => ({
      once: () => {},
      off: () => {},
      close: () => {},
      output: { write: () => true },
      _writeToOutput: () => {},
      question: (text: string, done: (answer: string) => void) => {
        questions.push(text);
        done(answers.shift() ?? "");
      },
    })) as unknown as typeof createInterface;
    setLocale(locale);
    assert.equal(await runSetupCommand(opts), 0);
    return { output: lines.join("\n"), questions };
  } finally {
    readline.createInterface = createInterface;
    console.log = log;
    globalThis.fetch = fetch;
    for (const [key, value] of Object.entries({
      DATA_DIR,
      STORAGE_ENCRYPTION_KEY,
      INITIAL_PASSWORD,
    })) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
    resetForTests();
    fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
}

const WITH_PROVIDER = {
  nonInteractive: true,
  password: "super-secret",
  addProvider: true,
  provider: "openai",
  providerName: "Main",
  apiKey: "sk-test",
  testProvider: true,
};

const fill = (text: string, vars: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (_match, name: string) => vars[name]);

const expectedLines = (setup: Record<string, string>) => [
  setup.title,
  setup.passwordSet,
  fill(setup.providerSet, { name: "Main" }),
  fill(setup.testingProvider, { name: "openai" }),
  setup.testPassed,
  setup.done,
  setup.loginEnabled,
  fill(setup.providerInfo, { info: "openai (Main)" }),
];

test("setup prints its results in the active language", async () => {
  const { output } = await runSetup("es", WITH_PROVIDER);
  assert.deepEqual(
    expectedLines(es.setup).filter((line) => !output.includes(line)),
    [],
    `missing from the Spanish output:\n${output}`
  );
});

test("setup keeps its English results", async () => {
  const { output } = await runSetup("en", WITH_PROVIDER);
  for (const line of [
    "OmniRoute Setup",
    "Admin password configured",
    "Provider configured: Main",
    "Testing provider connection: openai",
    "Provider test passed",
    "Setup complete",
    "Login: enabled (password updated)",
    "Provider: openai (Main)",
  ]) {
    assert.ok(output.includes(line), `missing "${line}" in:\n${output}`);
  }
});

test("setup asks for the admin password in the active language", async () => {
  const answers = ["y", "super-secret", "super-secret", "n"];
  const { output, questions } = await runSetup("es", {}, answers);
  assert.equal(questions[1], `${es.setup.passwordPrompt}: `);
  assert.match(questions[0], /\[y\/N\]/, "the prompt shows the letter the command accepts");
  assert.ok(output.includes(es.setup.passwordSet), output);
});

test("setup says in the active language that login stays disabled", async () => {
  const { output } = await runSetup("es", {}, ["n", "n"]);
  assert.ok(output.includes(es.setup.loginDisabled), output);
});

test("setup says how to supply a missing provider key in words that translate safely", async () => {
  // Machine translation read "Pass --api-key" as "skip" or "exit" in several languages.
  await assert.rejects(
    runSetup("en", { nonInteractive: true, addProvider: true, provider: "openai" }),
    { message: "Provider API key is required. Use --api-key or set OMNIROUTE_API_KEY." }
  );
});

test("setup names the API key before the provider when it asks for one", async () => {
  // With "{name} API key", machine translation dropped the word "key" in several languages.
  const { questions } = await runSetup("en", { addProvider: true, provider: "openai" }, [
    "n",
    "sk-test",
  ]);
  assert.equal(questions[1], "API access key for OpenAI: ");
});
