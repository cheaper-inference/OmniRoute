import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Command } from "commander";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");
const GENERATOR = join(ROOT, "scripts/cli/generate-api-commands.mjs");

const SPEC = {
  openapi: "3.0.3",
  info: { title: "fixture", version: "1" },
  paths: {
    "/api/upload": {
      post: {
        tags: ["Widgets"],
        summary: "Upload audio",
        requestBody: {
          required: true,
          content: {
            "multipart/form-data": {
              schema: {
                type: "object",
                required: ["file"],
                properties: {
                  file: { type: "string", format: "binary" },
                  model: { type: "string" },
                },
              },
            },
          },
        },
        responses: { "200": { description: "ok" } },
      },
    },
    "/api/raw": {
      post: {
        tags: ["Widgets"],
        summary: "Raw upload",
        requestBody: {
          required: true,
          content: {
            "application/zip": { schema: { type: "string", format: "binary" } },
          },
        },
        responses: { "200": { description: "ok" } },
      },
    },
    "/api/raw-optional": {
      post: {
        tags: ["Widgets"],
        summary: "Optional raw upload",
        requestBody: {
          required: false,
          content: {
            "application/zip": { schema: { type: "string", format: "binary" } },
          },
        },
        responses: { "200": { description: "ok" } },
      },
    },
    "/api/items": {
      get: {
        tags: ["Widgets"],
        summary: "Items",
        parameters: [
          {
            name: "capability",
            in: "query",
            schema: { type: "array", items: { type: "string" } },
            description: "Repeatable or comma-separated",
          },
          { name: "baseUrl", in: "query", schema: { type: "string" }, description: "Target" },
          {
            name: "x-omniroute-config-api-key",
            in: "header",
            required: true,
            schema: { type: "string" },
            description: "Config key",
          },
        ],
        responses: { "200": { description: "ok" } },
      },
    },
    "/api/refresh": {
      post: {
        tags: ["Widgets"],
        summary: "Refresh",
        requestBody: {
          required: true,
          content: { "application/json": { schema: { type: "object" } } },
        },
        responses: { "200": { description: "ok" } },
      },
    },
    "/api/optional-preview": {
      post: {
        tags: ["Widgets"],
        summary: "Preview",
        requestBody: {
          required: false,
          content: { "application/json": { schema: { type: "object" } } },
        },
        responses: { "200": { description: "ok" } },
      },
    },
    "/api/note": {
      post: {
        tags: ["Widgets"],
        summary: "Note",
        requestBody: {
          required: false,
          content: { "application/json": { schema: { type: "object" } } },
        },
        responses: { "200": { description: "ok" } },
      },
    },
    "/api/bodyless": {
      post: {
        tags: ["Widgets"],
        summary: "Maintenance action",
        responses: { "200": { description: "ok" } },
      },
    },
    "/api/oauth/codex/import-token": {
      post: {
        tags: ["Widgets"],
        summary: "Import Codex token",
        responses: { "200": { description: "ok" } },
      },
    },
    "/api/settings/reasoning-routing-rules": {
      post: {
        tags: ["Widgets"],
        summary: "Create reasoning routing rule",
        responses: { "200": { description: "ok" } },
      },
    },
    "/api/settings/proxies/pool": {
      put: {
        tags: ["Widgets"],
        summary: "Add proxy pool member",
        responses: { "200": { description: "ok" } },
      },
      delete: {
        tags: ["Widgets"],
        summary: "Remove proxy pool member",
        responses: { "200": { description: "ok" } },
      },
      patch: {
        tags: ["Widgets"],
        summary: "Set proxy pool strategy",
        responses: { "200": { description: "ok" } },
      },
    },
    "/api/pricing-sync": {
      post: {
        tags: ["Widgets"],
        summary: "Sync pricing",
        "x-cli-default-body": "{}",
        responses: { "200": { description: "ok" } },
      },
    },
    "/api/legacy": {
      get: {
        tags: ["Widgets"],
        summary: "Legacy compat",
        "x-cli-target-path": "/api/canonical",
        responses: { "200": { description: "ok" } },
      },
    },
    "/api/skip": {
      get: {
        tags: ["Widgets"],
        summary: "Browser only",
        "x-cli-skip": true,
        responses: { "200": { description: "ok" } },
      },
    },
    "/api/audio": {
      post: {
        tags: ["Widgets"],
        summary: "Generate audio",
        responses: {
          "200": {
            description: "Audio bytes",
            content: { "audio/mpeg": { schema: { type: "string", format: "binary" } } },
          },
        },
      },
    },
    "/api/artifact": {
      get: {
        tags: ["Widgets"],
        summary: "Download artifact",
        "x-cli-binary-response-query": "artifact",
        parameters: [{ name: "artifact", in: "query", schema: { type: "string" } }],
        responses: { "200": { description: "ok" } },
      },
    },
  },
};

const STUB_API = `import { basename, extname } from "node:path";
export const calls = [];
const UPLOAD_TYPES = { ".mp3": "audio/mpeg", ".wav": "audio/wav", ".zip": "application/zip" };
export async function apiFetch() { throw new Error("unused"); }
export function getUploadMeta(filePath) {
  const filename = basename(String(filePath).replace(/\\\\/g, "/")) || "file";
  return {
    filename,
    contentType: UPLOAD_TYPES[extname(filename).toLowerCase()] || "application/octet-stream",
  };
}
export function parseJsonBodyArg(value, readFileSyncFn) {
  if (!value) return undefined;
  const raw = value.startsWith("@") ? readFileSyncFn(value.slice(1), "utf8") : value;
  return JSON.parse(raw);
}
export async function runApiCommand(url, opts, gOpts, emitFn) {
  calls.push({ url, opts, gOpts });
  emitFn({}, gOpts);
}`;

function createFixture(t: { after(fn: () => void): void }) {
  const dir = mkdtempSync(join(tmpdir(), "omniroute-cli-hardening-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const out = join(dir, "commands");
  mkdirSync(out);
  writeFileSync(join(dir, "spec.json"), JSON.stringify(SPEC));
  writeFileSync(join(dir, "api.mjs"), STUB_API);
  writeFileSync(join(dir, "output.mjs"), "export function emit() {}\n");
  execFileSync(process.execPath, [GENERATOR], {
    cwd: ROOT,
    env: {
      ...process.env,
      OPENAPI_SPEC: join(dir, "spec.json"),
      OPENAPI_OUT_DIR: out,
    },
    stdio: "pipe",
  });
  return { dir, sourcePath: join(out, "widgets.mjs") };
}

function commandBlock(source: string, name: string) {
  const match = source.match(
    new RegExp(`tag\\s*\\.command\\("${name}"\\)[\\s\\S]*?(?=\\n\\s*tag\\s*\\.command\\(|\\n\\})`)
  );
  assert.ok(match, `missing generated command ${name}`);
  return match[0];
}

test("generator emits multipart, raw, repeatable, header, override and skip semantics", (t) => {
  const { sourcePath } = createFixture(t);
  const source = readFileSync(sourcePath, "utf8");

  const upload = commandBlock(source, "post-api-upload");
  assert.match(upload, /\.requiredOption\("--file <path>"/);
  assert.match(upload, /\.option\("--model <model>"/);
  assert.match(upload, /const form = new FormData\(\);/);
  assert.match(upload, /const fileUpload = getUploadMeta\(opts\.file\);/);
  assert.match(
    upload,
    /form\.append\("file", new Blob\(\[readFileSync\(opts\.file\)\], \{ type: fileUpload\.contentType \}\), fileUpload\.filename\);/
  );
  assert.doesNotMatch(upload, /--body/);
  assert.match(
    upload,
    /if \(cmd\.getOptionValueSourceWithGlobals\("timeout"\) !== "cli"\) delete gOpts\.timeout;/
  );

  const raw = commandBlock(source, "post-api-raw");
  assert.match(raw, /\.requiredOption\("--file <path>", "Path to raw request body file"\)/);
  assert.match(raw, /headers\["content-type"\] = "application\/zip";/);
  assert.match(raw, /const rawBody = readFileSync\(opts\.file\);/);
  assert.doesNotMatch(raw, /--body/);

  const optionalRaw = commandBlock(source, "post-api-raw-optional");
  assert.match(optionalRaw, /\.option\("--file <path>", "Path to raw request body file"\)/);
  assert.match(optionalRaw, /let rawBody;/);
  assert.match(optionalRaw, /if \(opts\.file != null\) rawBody = readFileSync\(opts\.file\);/);
  assert.match(
    optionalRaw,
    /if \(opts\.file != null\) headers\["content-type"\] = "application\/zip";/
  );
  assert.doesNotMatch(optionalRaw, /requiredOption\("--file/);

  const items = commandBlock(source, "get-api-items");
  assert.match(items, /\.option\("--capability <capability>", .*?\(value, previous\) =>/);
  assert.match(items, /qs\.append\("capability", String\(value\)\);/);
  assert.match(items, /\.option\("--target-base-url <baseUrl>"/);
  assert.doesNotMatch(items, /\.option\("--base-url /);
  assert.match(items, /qs\.set\("baseUrl", String\(opts\.targetBaseUrl\)\)/);
  assert.match(items, /\.requiredOption\("--x-omniroute-config-api-key <value>"/);
  assert.match(
    items,
    /headers\["x-omniroute-config-api-key"\] = String\(opts\.xOmnirouteConfigApiKey\)/
  );

  assert.match(commandBlock(source, "post-api-refresh"), /\.requiredOption\("--body <jsonOrPath>"/);
  assert.match(
    commandBlock(source, "post-api-optional-preview"),
    /\.option\("--body <jsonOrPath>"/
  );
  const note = commandBlock(source, "post-api-note");
  assert.match(note, /\.option\("--body <jsonOrPath>"/);
  assert.match(note, /parseJsonBodyArg\(opts\.body, readFileSync\)/);

  const bodyless = commandBlock(source, "post-api-bodyless");
  assert.doesNotMatch(bodyless, /--body|parseJsonBodyArg/);
  for (const name of [
    "post-api-oauth-codex-import-token",
    "post-api-settings-reasoning-routing-rules",
    "put-api-settings-proxies-pool",
    "delete-api-settings-proxies-pool",
    "patch-api-settings-proxies-pool",
  ]) {
    const block = commandBlock(source, name);
    assert.match(block, /\.option\("--body <jsonOrPath>"/, `${name} must expose an optional body`);
    assert.match(block, /parseJsonBodyArg\(opts\.body, readFileSync\)/);
  }
  const pricingSync = commandBlock(source, "post-api-pricing-sync");
  assert.match(pricingSync, /\.option\("--body <jsonOrPath>"/);
  assert.match(pricingSync, /parseJsonBodyArg\(opts\.body \?\? "\{\}", readFileSync\)/);

  assert.match(commandBlock(source, "get-api-legacy"), /let url = "\/api\/canonical";/);
  assert.doesNotMatch(source, /get-api-skip/);

  const audio = commandBlock(source, "post-api-audio");
  assert.match(audio, /\.option\("--out-file <file>"/);
  assert.match(audio, /outFile: opts\.outFile/);
  const artifact = commandBlock(source, "get-api-artifact");
  assert.match(artifact, /\.\.\.\(opts\.artifact != null \? \{ binary: true \} : \{\}\)/);
  assert.match(artifact, /outFile: opts\.outFile/);
});

test("generated commands dispatch multipart, raw, repeatable/header/query, optional body and compat URLs", async (t) => {
  const { dir, sourcePath } = createFixture(t);
  const generated = await import(pathToFileURL(sourcePath).href);
  const api = await import(pathToFileURL(join(dir, "api.mjs")).href);

  async function parseArgs(args: string[]) {
    api.calls.length = 0;
    const program = new Command()
      .exitOverride()
      .configureOutput({ writeErr: () => {} })
      .option("--base-url <url>")
      .option("--api-key <key>")
      .option("--timeout <ms>", "timeout", "30000");
    generated.register_widgets(program);
    await program.parseAsync(["--base-url", "http://mgmt.example", ...args], { from: "user" });
    return api.calls.at(-1);
  }

  const audioFile = join(dir, "clip.mp3");
  writeFileSync(audioFile, "audio-bytes");
  const uploadCall = await parseArgs([
    "widgets",
    "post-api-upload",
    "--file",
    audioFile,
    "--model",
    "whisper-1",
  ]);
  assert.ok(uploadCall.opts.body instanceof FormData);
  assert.equal(uploadCall.opts.body.get("model"), "whisper-1");
  const uploadedFile = uploadCall.opts.body.get("file");
  assert.ok(uploadedFile instanceof Blob);
  assert.equal(uploadedFile.name, "clip.mp3");
  assert.equal(uploadedFile.type, "audio/mpeg");
  assert.equal(await uploadedFile.text(), "audio-bytes");

  const zipFile = join(dir, "tokens.zip");
  const zipBytes = Buffer.from("PK\x03\x04raw-zip");
  writeFileSync(zipFile, zipBytes);
  const rawCall = await parseArgs(["widgets", "post-api-raw", "--file", zipFile]);
  assert.ok(Buffer.isBuffer(rawCall.opts.body));
  assert.deepEqual(rawCall.opts.body, zipBytes);
  assert.equal(rawCall.opts.headers["content-type"], "application/zip");

  const optionalRawCall = await parseArgs(["widgets", "post-api-raw-optional"]);
  assert.equal(optionalRawCall.opts.body, undefined);
  assert.equal(optionalRawCall.opts.headers["content-type"], undefined);

  const itemsCall = await parseArgs([
    "widgets",
    "get-api-items",
    "--capability",
    "vision",
    "--capability",
    "tool_calling",
    "--target-base-url",
    "http://target.example",
    "--x-omniroute-config-api-key",
    "config-secret",
  ]);
  const parsedUrl = new URL(itemsCall.url, "http://placeholder.example");
  assert.equal(parsedUrl.pathname, "/api/items");
  assert.deepEqual(parsedUrl.searchParams.getAll("capability"), ["vision", "tool_calling"]);
  assert.equal(parsedUrl.searchParams.get("baseUrl"), "http://target.example");
  assert.equal(itemsCall.opts.headers["x-omniroute-config-api-key"], "config-secret");
  assert.equal(
    itemsCall.gOpts.baseUrl,
    "http://mgmt.example",
    "local query option must not shadow the global --base-url destination"
  );

  const noteCall = await parseArgs(["widgets", "post-api-note", "--body", '{"note":"hello"}']);
  assert.deepEqual(noteCall.opts.body, { note: "hello" });
  const emptyNoteCall = await parseArgs(["widgets", "post-api-note"]);
  assert.equal(emptyNoteCall.opts.body, undefined);

  const bodylessCall = await parseArgs(["widgets", "post-api-bodyless"]);
  assert.equal(bodylessCall.opts.body, undefined);

  const pricingSyncCall = await parseArgs(["widgets", "post-api-pricing-sync"]);
  assert.deepEqual(pricingSyncCall.opts.body, {});

  const legacyCall = await parseArgs(["widgets", "get-api-legacy"]);
  assert.equal(legacyCall.url, "/api/canonical");
  assert.equal(legacyCall.gOpts.timeout, undefined);

  const timedCall = await parseArgs(["--timeout", "180000", "widgets", "get-api-legacy"]);
  assert.equal(timedCall.gOpts.timeout, "180000");
});

test("shipped generated commands match the hardened CodeRabbit fixes", () => {
  const read = (tag: string) =>
    readFileSync(join(ROOT, "bin/cli/api-commands", `${tag}.mjs`), "utf8");

  assert.match(
    commandBlock(read("compression"), "post-api-compression-compare"),
    /\.option\(\s*"--body <jsonOrPath>"/
  );
  assert.match(
    commandBlock(read("models"), "post-api-models-test"),
    /\.option\(\s*"--body <jsonOrPath>"/
  );
  assert.match(
    commandBlock(read("settings"), "post-api-settings-import-json"),
    /\.requiredOption\(\s*"--body <jsonOrPath>"/
  );
  assert.match(
    commandBlock(read("pricing"), "post-api-pricing-sync"),
    /parseJsonBodyArg\(opts\.body \?\? "\{\}", readFileSync\)/
  );
  for (const [tag, name] of [
    ["system", "post-api-restart"],
    ["system", "post-api-shutdown"],
    ["settings", "post-api-settings-purge-request-history"],
  ]) {
    const block = commandBlock(read(tag), name);
    assert.doesNotMatch(block, /--body|parseJsonBodyArg/);
  }

  const transcriptions = commandBlock(read("audio"), "post-api-v1-audio-transcriptions");
  assert.match(transcriptions, /\.requiredOption\(\s*"--file <path>"/);
  assert.match(transcriptions, /new FormData\(\)/);
  assert.match(transcriptions, /getUploadMeta\(opts\.file\)/);
  assert.match(transcriptions, /fileUpload\.filename/);
  assert.match(transcriptions, /fileUpload\.contentType/);

  const speechToText = commandBlock(read("audio"), "post-api-v1-speech-to-text");
  // ElevenLabs marks only model_id required: the audio may come from a
  // source_url instead of an uploaded file, so --file stays optional.
  assert.match(speechToText, /\.option\(\s*"--file <path>"/);
  assert.doesNotMatch(speechToText, /\.requiredOption\(\s*"--file <path>"/);
  assert.match(speechToText, /\.requiredOption\(\s*"--model-id <model_id>"/);
  assert.match(speechToText, /\.option\(\s*"--source-url <source_url>"/);
  assert.match(speechToText, /form\.append\("source_url", String\(opts\.sourceUrl\)\)/);
  assert.match(speechToText, /form\.append\("model_id", String\(opts\.modelId\)\)/);

  for (const [tag, name] of [
    ["settings", "delete-api-settings-free-proxies"],
    ["settings", "delete-api-settings-oneproxy"],
  ]) {
    const block = commandBlock(read(tag), name);
    assert.match(block, /\.option\(\s*"--id <id>"/);
    assert.match(block, /\.option\(\s*"--source <source>"/);
    assert.match(block, /qs\.set\("id", String\(opts\.id\)\)/);
    assert.match(block, /qs\.set\("source", String\(opts\.source\)\)/);
  }
  const pool = commandBlock(read("settings"), "get-api-settings-proxies-pool");
  assert.match(pool, /\.requiredOption\(\s*"--scope <scope>"/);
  assert.match(pool, /\.option\(\s*"--scope-id <scopeId>"/);

  const zipExtract = commandBlock(read("providers"), "post-api-providers-claude-auth-zip-extract");
  assert.match(zipExtract, /\.requiredOption\(\s*"--file <path>"/);
  assert.match(zipExtract, /const rawBody = readFileSync\(opts\.file\);/);
  assert.match(zipExtract, /headers\["content-type"\] = "application\/zip"/);

  const zedImport = commandBlock(read("providers"), "post-api-providers-zed-import");
  assert.match(zedImport, /\.requiredOption\(\s*"--body <jsonOrPath>"/);

  const commandCodeCallback = commandBlock(
    read("providers"),
    "post-api-providers-command-code-auth-callback"
  );
  assert.match(commandCodeCallback, /\.requiredOption\(\s*"--body <jsonOrPath>"/);

  const commandCodeStatus = commandBlock(
    read("providers"),
    "get-api-providers-command-code-auth-status"
  );
  assert.match(commandCodeStatus, /\.requiredOption\(\s*"--state <state>"/);
  assert.match(
    commandBlock(read("providers"), "post-api-providers-command-code-auth-status"),
    /\.option\(\s*"--body <jsonOrPath>"/
  );
  assert.match(
    commandBlock(read("providers"), "post-api-providers-command-code-auth-status"),
    /\.option\(\s*"--state <state>"/
  );

  const agentBridgeCert = commandBlock(read("agentbridge"), "post-api-tools-agent-bridge-cert");
  assert.match(agentBridgeCert, /\.option\(\s*"--body <jsonOrPath>"/);

  const proxiesDelete = commandBlock(read("settings"), "delete-api-settings-proxies");
  assert.match(proxiesDelete, /\.requiredOption\(\s*"--id <id>"/);
  assert.match(proxiesDelete, /\.option\(\s*"--force <force>"/);
  assert.match(proxiesDelete, /qs\.set\("id", String\(opts\.id\)\)/);

  for (const name of [
    "post-api-settings-proxies",
    "patch-api-settings-proxies",
    "put-api-settings-proxies-assignments",
    "put-api-settings-proxies-bulk-assign",
  ]) {
    assert.match(
      commandBlock(read("settings"), name),
      /\.requiredOption\(\s*"--body <jsonOrPath>"/
    );
  }
  assert.match(
    commandBlock(read("settings"), "patch-api-settings-database"),
    /\.requiredOption\(\s*"--body <jsonOrPath>"/
  );
  assert.match(
    commandBlock(read("settings"), "put-api-settings-database"),
    /\.requiredOption\(\s*"--body <jsonOrPath>"/
  );

  const comboHealth = commandBlock(read("usage"), "get-api-usage-combo-health");
  assert.match(comboHealth, /\.requiredOption\(\s*"--range <range>"/);
  assert.match(comboHealth, /\.option\(\s*"--combo-id <comboId>"/);
  const utilization = commandBlock(read("usage"), "get-api-usage-utilization");
  assert.match(utilization, /\.requiredOption\(\s*"--range <range>"/);
  assert.match(utilization, /\.option\(\s*"--provider <provider>"/);
  assert.match(utilization, /\.option\(\s*"--aggregate-by <aggregateBy>"/);

  const mfaVerify = commandBlock(read("system"), "post-api-auth-mfa-verify");
  assert.match(mfaVerify, /\.option\(\s*"--cookie <value>"/);
  assert.match(mfaVerify, /headers\["Cookie"\] = String\(opts\.cookie\)/);
  const telegramUpdate = commandBlock(read("system"), "post-api-telegram-update");
  assert.match(telegramUpdate, /\.option\(\s*"--x-telegram-bot-api-secret-token <value>"/);
  assert.match(
    telegramUpdate,
    /headers\["x-telegram-bot-api-secret-token"\] = String\(opts\.xTelegramBotApiSecretToken\)/
  );

  const config = commandBlock(read("cli-tools"), "get-api-cli-tools-config");
  assert.match(config, /\.option\(\s*"--target-base-url <baseUrl>"/);
  assert.match(config, /\.requiredOption\(\s*"--x-omniroute-config-api-key <value>"/);

  assert.match(
    commandBlock(read("usage"), "get-api-usage-token-limits"),
    /\.requiredOption\(\s*"--api-key-id <apiKeyId>"/
  );
  assert.match(
    commandBlock(read("models"), "get-api-v1-models"),
    /\.option\(\s*"--capability <capability>",[\s\S]*?\(value, previous\) =>/
  );
  assert.match(
    commandBlock(read("providers"), "get-api-providers-id-fal"),
    /\.option\(\s*"--endpoint-id <endpoint_id>"/
  );
  assert.match(
    commandBlock(read("settings"), "get-api-settings-oneproxy"),
    /let url = "\/api\/settings\/free-proxies";/
  );
  assert.doesNotMatch(read("system"), /oidc/i);
});
