import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { load } from "js-yaml";
import { parse } from "smol-toml";
import { generateClaudeConfig } from "../../../src/lib/cli-helper/config-generator/claude.ts";
import { generateClineConfig } from "../../../src/lib/cli-helper/config-generator/cline.ts";
import { generateCodexConfig } from "../../../src/lib/cli-helper/config-generator/codex.ts";
import { generateContinueConfig } from "../../../src/lib/cli-helper/config-generator/continue.ts";
import { generateHermesConfig } from "../../../src/lib/cli-helper/config-generator/hermes.ts";
import { generateKilocodeConfig } from "../../../src/lib/cli-helper/config-generator/kilocode.ts";

for (const [suffix, expected] of [
  ["", ""],
  ["///", ""],
  ["/v1///", ""],
  ["/v1/v1/", "/v1"],
  ["/v10/", "/v10"],
]) {
  test(`config generators preserve the deployment path and strip at most one version suffix (${suffix})`, async () => {
    const root = "https://example.org/team";
    const base = root + expected;
    const options = {
      baseUrl: root + suffix,
      model: "example",
      apiKey: "test",
      configPath: join(tmpdir(), "unused-" + process.pid + ".toml"),
    };
    const endpoint = base + "/v1";
    assert.equal(JSON.parse(generateClaudeConfig(options)).env.ANTHROPIC_BASE_URL, base);
    assert.equal(JSON.parse(generateClineConfig(options)).openAiBaseUrl, endpoint);
    assert.equal(JSON.parse(generateKilocodeConfig(options)).baseUrl, endpoint);
    const codex = parse(await generateCodexConfig(options)) as unknown as {
      model_providers: { omniroute: { base_url: string } };
    };
    assert.equal(codex.model_providers.omniroute.base_url, endpoint);
    const config = load(await generateContinueConfig(options)) as { models: { apiBase: string }[] };
    assert.equal(config.models[0].apiBase, endpoint);
    const hermes = load(await generateHermesConfig(options)) as {
      model: { base_url: string };
      providers: { omniroute: { base_url: string } };
    };
    assert.equal(hermes.model.base_url, endpoint);
    assert.equal(hermes.providers.omniroute.base_url, endpoint);
  });
}
