import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { parse } from "smol-toml";

const endpoint = "http://localhost/api/cli-tools/jcode-settings";

test("jcode settings expose every selected model and preserve user profiles", async (t) => {
  const home = await fs.mkdtemp(path.join(os.tmpdir(), "jcode-models-"));
  const previousEnv = { ...process.env };
  const testEnv = {
    HOME: home,
    USERPROFILE: home,
    DATA_DIR: path.join(home, "data"),
    CLI_CONFIG_HOME: "",
    CLI_ALLOW_CONFIG_WRITES: "true",
    INITIAL_PASSWORD: "",
  };
  Object.assign(process.env, testEnv);
  const { resetDbInstance } = await import("@/lib/db/core");
  t.after(async () => {
    resetDbInstance();
    for (const key of Object.keys(testEnv)) {
      if (previousEnv[key] === undefined) delete process.env[key];
      else process.env[key] = previousEnv[key];
    }
    await fs.rm(home, { recursive: true, force: true });
  });

  const { POST, DELETE } = await import("../../src/app/api/cli-tools/jcode-settings/route");
  const configPath = path.join(home, ".jcode", "config.toml");
  const { getCliPrimaryConfigPath } = await import("@/shared/services/cliRuntime");
  assert.equal(getCliPrimaryConfigPath("jcode"), configPath);
  const userConfig = `# My provider
[providers.personal]
type = "openai-compatible"
base_url = "http://localhost:8080/v1"
default_model = "personal-model"
`;
  const previousBlock = `# >>> managed by OmniRoute (jcode provider profile) >>>
[providers.omniroute]
type = "openai-compatible"
base_url = "http://localhost:20128/v1"
default_model = "old-model"
# <<< managed by OmniRoute <<<
`;
  await fs.mkdir(path.dirname(configPath), { recursive: true });
  await fs.writeFile(configPath, `${userConfig}\n${previousBlock}`);

  const res = await POST(
    new Request(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        baseUrl: "http://localhost:20128",
        model: "oa/gpt-5",
        models: ["oa/gpt-5", "cc/claude-sonnet-4", "oa/gpt-5"],
      }),
    })
  );
  assert.equal(res.status, 200, await res.text());
  const written = await fs.readFile(configPath, "utf8");
  assert.ok(written.startsWith(userConfig));
  assert.deepEqual(JSON.parse(JSON.stringify(parse(written).providers)), {
    personal: {
      type: "openai-compatible",
      base_url: "http://localhost:8080/v1",
      default_model: "personal-model",
    },
    omniroute: {
      type: "openai-compatible",
      base_url: "http://localhost:20128/v1",
      api_key: "sk_omniroute",
      default_model: "oa/gpt-5",
      requires_api_key: false,
      models: [{ id: "oa/gpt-5" }, { id: "cc/claude-sonnet-4" }],
    },
  });

  const reset = await DELETE(new Request(endpoint, { method: "DELETE" }));
  assert.equal(reset.status, 200, await reset.text());
  assert.equal((await fs.readFile(configPath, "utf8")).trimEnd(), userConfig.trimEnd());
});
