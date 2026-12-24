import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";

const DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-chat-routes-key-check-"));
process.env.DATA_DIR = DATA_DIR;
process.env.REQUIRE_API_KEY = "true";
process.env.API_KEY_SECRET ||= "chat-routes-key-check-secret";

const core = await import("../../src/lib/db/core.ts");
const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");

const API = path.resolve("src/app/api/v1");
/** These answer with model metadata and never send a request to a provider. */
const METADATA_ROUTES = [/\/api\/show\/route\.ts$/, /\/combos\/\[token\]\//];

function editorChatRoutes(): string[] {
  const vscode = path.join(API, "vscode");
  return fs
    .readdirSync(vscode, { recursive: true, encoding: "utf8" })
    .map((file) => path.join("vscode", file).split(path.sep).join("/"))
    .filter((file) => file.endsWith("/route.ts"))
    .filter((file) => !METADATA_ROUTES.some((pattern) => pattern.test(file)))
    .filter((file) =>
      /export (?:async function|function|const) POST\b|export \{[^}]*\bPOST\b/.test(read(file))
    );
}

function read(file: string): string {
  return fs.readFileSync(path.join(API, file), "utf8");
}

const EDITOR_ROUTES = editorChatRoutes();
const ROUTES = [
  "api/chat/route.ts",
  "chat/completions/route.ts",
  "completions/route.ts",
  "messages/route.ts",
  "responses/route.ts",
  ...EDITOR_ROUTES,
];

async function post(file: string, key: string): Promise<Response> {
  const route = await import(pathToFileURL(path.join(API, file)).href);
  const url = `http://localhost/api/v1/${file.replace("/route.ts", "").replace("[token]", key)}`;
  const text = "hello";
  const request = new Request(url, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: "openai/gpt-4o-mini",
      max_tokens: 16,
      messages: [{ role: "user", content: text }],
      ...(file.endsWith("responses/route.ts") ? { input: text } : {}),
      ...(file === "completions/route.ts" ? { prompt: text } : {}),
      stream: false,
    }),
  });
  return route.POST(request, { params: Promise.resolve({ token: key }) });
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
});

test("the list of editor chat routes is read from the source tree", () => {
  assert.ok(EDITOR_ROUTES.length >= 8, EDITOR_ROUTES.join(", "));
});

for (const file of ROUTES) {
  test(`${file} refuses an unknown key while a key is required`, async () => {
    const response = await post(file, "sk-unknown");
    const body = await response.text();

    assert.equal(response.status, 401, body);
    assert.match(body, /Invalid API key/);
  });
}

test("api/chat/route.ts lets a known key through", async () => {
  const { key } = await createApiKey("known", "machine-test");
  const response = await post("api/chat/route.ts", key);

  // It gets as far as the provider lookup, and this test has no provider.
  assert.match(await response.text(), /No active credentials for provider/);
});
