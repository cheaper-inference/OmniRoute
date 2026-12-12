import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { createRequire } from "node:module";
import { IntlMessageFormat } from "intl-messageformat";

import { CLI_TOOLS } from "../../src/shared/constants/cliTools.ts";
import { applyOmniRoutePiProvider } from "../../src/shared/services/piConfig.ts";

const require = createRequire(import.meta.url);
const en = require("../../src/i18n/messages/en.json");

// Pi's models.json `compat` keys that make Pi send prompt_cache_key=<session id> and an
// x-session-id header; OmniRoute reads both as the session key.
const CACHE_COMPAT = {
  promptCacheKeyMode: "enabled",
  sendSessionAffinityHeaders: true,
  sessionAffinityFormat: "openrouter",
};

const catalogSample = () => JSON.parse(CLI_TOOLS.pi.codeBlock?.code ?? "null");
const dashboardSample = () =>
  JSON.parse(new IntlMessageFormat(en.cliTools.piManualConfigSample, "en").format() as string);

test("pi card: the catalog code block sets the cache compat keys on the omniroute provider", () => {
  assert.deepEqual(catalogSample().providers.omniroute.compat, CACHE_COMPAT);
});

test("pi card: the dashboard manual-config sample sets the same compat keys", () => {
  assert.deepEqual(dashboardSample().providers.omniroute.compat, CACHE_COMPAT);
});

test("pi card: the hint names prompt_cache_key, x-session-id and the affinity TTL setting", () => {
  assert.match(en.cliTools.piManualConfigHint, /prompt_cache_key/);
  assert.match(en.cliTools.piManualConfigHint, /x-session-id/);
  // The account pin is off while the TTL is 0 (the default), so the hint must not promise it.
  assert.match(en.cliTools.piManualConfigHint, /Session affinity.*TTL is above 0/);
});

test("pi card: the provider fields the card already showed stay the same", () => {
  for (const sample of [catalogSample(), dashboardSample()]) {
    const provider = sample.providers.omniroute;
    assert.equal(provider.baseUrl, "http://127.0.0.1:20128/v1");
    assert.equal(provider.api, "openai-completions");
    assert.equal(provider.models[0].id, "auto/best-coding");
  }
});

test("pi card: Apply keeps a compat block the user added to the omniroute provider", async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "pi-cache-hints-"));
  const env = { ...process.env, PI_CODING_AGENT_DIR: dir };
  await fs.writeFile(
    path.join(dir, "models.json"),
    JSON.stringify({
      providers: {
        omniroute: {
          baseUrl: "http://127.0.0.1:20128/v1",
          api: "openai-completions",
          apiKey: "fixture-key",
          omnirouteManaged: true,
          compat: CACHE_COMPAT,
          models: [{ id: "auto/best-coding" }],
        },
      },
    })
  );
  await applyOmniRoutePiProvider(
    { baseUrl: "http://127.0.0.1:20128", apiKey: "fixture-key", model: "auto/best-coding" },
    env
  );
  const written = JSON.parse(await fs.readFile(path.join(dir, "models.json"), "utf-8"));
  assert.deepEqual(written.providers.omniroute.compat, CACHE_COMPAT);
});
