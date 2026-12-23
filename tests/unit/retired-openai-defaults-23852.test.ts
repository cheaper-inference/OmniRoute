import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

/**
 * #23852: a default or an example must not hand out a model OpenAI is about to shut down
 * (https://developers.openai.com/api/docs/deprecations). A saved choice and the provider catalogs
 * are out of scope: these are only the ids the dashboard and the docs suggest on their own.
 */
const DASHBOARD = "src/app/(dashboard)/dashboard";

function read(file: string): string {
  return fs.readFileSync(path.join(process.cwd(), file), "utf8");
}

// tts-1, tts-1-hd and gpt-4o-mini-tts: 2027-01-06. No OpenAI replacement serves /v1/audio/speech.
const RETIRED_VOICE = /["'`/](?:tts-1(?:-hd)?|gpt-4o-mini-tts)["'`]/;

for (const file of [
  `${DASHBOARD}/conductor/FaroChat.tsx`,
  `${DASHBOARD}/media-providers/components/TtsExampleCard.tsx`,
  `${DASHBOARD}/playground/components/tabs/ApiTab.tsx`,
  "src/app/docs/components/ApiExplorerClient.tsx",
  "src/lib/playground/codeExport.ts",
]) {
  test(`${file} suggests no retired OpenAI voice model`, () => {
    assert.doesNotMatch(read(file), RETIRED_VOICE);
  });
}
