/**
 * AtomCode (atomgit-atomcode/atomcode) setup card and install detection.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { parse as parseToml } from "smol-toml";

const { CLI_TOOLS } = await import("../../../src/shared/constants/cliTools.ts");
const { CliCatalogEntrySchema } = await import("../../../src/shared/schemas/cliCatalog.ts");
const { getCliConfigHome, getCliPrimaryConfigPath, getCliToolCommandCandidates } =
  await import("../../../src/shared/services/cliRuntime.ts");
const { readAtomCodeOmniRouteBaseUrl } =
  await import("../../../src/shared/services/cliRuntimeAtomCode.ts");

const tool = CLI_TOOLS.atomcode;
const MODEL = "glm/glm-5.2";

/** The code block as the card renders it. */
const block = (tool.codeBlock?.code ?? "")
  .replaceAll("{{baseUrl}}", "http://localhost:20128/v1")
  .replaceAll("{{apiKey}}", "sk-test")
  .replaceAll("{{model}}", MODEL);

function withEnv(values: Record<string, string | undefined>, run: () => void) {
  const previous = Object.fromEntries(Object.keys(values).map((key) => [key, process.env[key]]));
  const apply = (env: Record<string, string | undefined>) => {
    for (const [key, value] of Object.entries(env)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  };
  apply(values);
  try {
    run();
  } finally {
    apply(previous);
  }
}

test("atomcode is a visible code guide card with its text in en.json", () => {
  assert.doesNotThrow(() => CliCatalogEntrySchema.parse(tool));
  assert.equal(tool.category, "code");
  assert.equal(tool.configType, "guide");
  assert.equal(tool.baseUrlSupport, "full");

  const messages = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "src/i18n/messages/en.json"), "utf8")
  );
  assert.ok(messages.cliTools.toolDescriptions.atomcode?.trim());

  // The card shows the en.json text and falls back to the catalog, so both must say the same.
  const guide = messages.cliTools.guides.atomcode;
  for (const { step, title, desc } of tool.guideSteps ?? []) {
    assert.equal(guide.steps[step].title, title);
    assert.equal(guide.steps[step].desc, desc);
  }
  assert.deepEqual(
    Object.values(guide.notes),
    tool.notes?.map((note) => note.text)
  );
});

test("atomcode block defines the account and one model that uses it", () => {
  // smol-toml returns null-prototype tables, which strict deepEqual tells apart from literals.
  assert.deepEqual(JSON.parse(JSON.stringify(parseToml(block))), {
    provider_accounts: {
      omniroute: {
        provider: "openai-compatible",
        base_url: "http://localhost:20128/v1",
        api_key: "sk-test",
      },
    },
    models: { [`omniroute/${MODEL}`]: { account: "omniroute", model: MODEL } },
  });
});

test("atomcode block can be appended to an existing config.toml", () => {
  const existing = `default_model = "work/big"

[provider_accounts.work]
provider = "openai-compatible"
base_url = "https://api.example.com/v1"

[models."work/big"]
account = "work"
model = "big"

[ui]
theme = "dark"
`;
  const before = parseToml(existing) as Record<string, Record<string, unknown>>;
  const after = parseToml(`${existing}\n${block}\n`) as Record<string, Record<string, unknown>>;

  assert.equal(after.default_model, before.default_model);
  assert.deepEqual(after.ui, before.ui);
  assert.deepEqual(after.provider_accounts.work, before.provider_accounts.work);
  assert.deepEqual(after.models["work/big"], before.models["work/big"]);
  assert.ok(after.provider_accounts.omniroute);
});

test("atomcode default-model command uses the id of the model table", () => {
  const command = tool.guideSteps?.find((step) => step.value?.startsWith("atomcode model set"));
  const id = command?.value?.replaceAll("{{model}}", MODEL).match(/"(.+)"/)?.[1];
  assert.ok(id && id in (parseToml(block).models as object), `no model table for '${id}'`);
});

test("atomcode config path follows ATOMCODE_HOME and ignores a relative value", () => {
  const fallback = path.join(getCliConfigHome(), ".atomcode", "config.toml");
  const home = path.resolve("/tmp/atomcode-home");
  withEnv({ ATOMCODE_HOME: home }, () =>
    assert.equal(getCliPrimaryConfigPath("atomcode"), path.join(home, "config.toml"))
  );
  for (const value of [undefined, "", "relative/dir"]) {
    withEnv({ ATOMCODE_HOME: value }, () =>
      assert.equal(getCliPrimaryConfigPath("atomcode"), fallback)
    );
  }
});

test("atomcode binary can be overridden with CLI_ATOMCODE_BIN", () => {
  withEnv({ CLI_ATOMCODE_BIN: undefined }, () =>
    assert.deepEqual(getCliToolCommandCandidates("atomcode"), ["atomcode"])
  );
  withEnv({ CLI_ATOMCODE_BIN: "/opt/atomcode" }, () =>
    assert.deepEqual(getCliToolCommandCandidates("atomcode"), ["/opt/atomcode"])
  );
});

test("atomcode endpoint comes from the omniroute entry, not from another account", () => {
  assert.equal(readAtomCodeOmniRouteBaseUrl(block), "http://localhost:20128/v1");
  assert.equal(
    readAtomCodeOmniRouteBaseUrl(
      `[provider_accounts.work]\nprovider = "openai-compatible"\nbase_url = "https://api.example.com/v1"\n`
    ),
    null
  );
});
