import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { NextRequest } from "next/server";
import { seedDataDirFromTemplate } from "../../_setup/dbTemplate.ts";
import { APP_CONFIG } from "../../../src/shared/constants/appConfig.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omr-client-api-version-"));
const ENV_KEYS = [
  "DATA_DIR",
  "API_KEY_SECRET",
  "JWT_SECRET",
  "INITIAL_PASSWORD",
  "REQUIRE_API_KEY",
];
const originalEnv = new Map(ENV_KEYS.map((key) => [key, process.env[key]]));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-secret";
process.env.JWT_SECRET = "client-api-version-jwt";
process.env.INITIAL_PASSWORD = "client-api-version-password";

const core = await import("../../../src/lib/db/core.ts");
seedDataDirFromTemplate(core, TEST_DATA_DIR);
const { runAuthzPipeline } = await import("../../../src/server/authz/pipeline.ts");
const { proxy } = await import("../../../src/proxy.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  for (const [key, value] of originalEnv) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

const VERSION_HEADER = "x-omniroute-version";
const CLIENT_API_ROUTES: Array<[method: string, pathname: string]> = [
  ["POST", "/v1/chat/completions"],
  ["POST", "/v1/messages"],
  ["POST", "/v1/models/query"],
  ["GET", "/v1/api/tags"],
  ["POST", "/v1/messages/count_tokens"],
  ["POST", "/v1/responses/input_tokens"],
];

const request = (method: string, pathname: string, headers?: Record<string, string>) =>
  new NextRequest(`http://localhost${pathname}`, { method, headers });

/** Status, headers and body with the per-request id masked, so two runs can be compared. */
async function snapshot(response: Response) {
  const requestId = response.headers.get("x-request-id") ?? "";
  assert.ok(requestId, "every pipeline answer carries a request id");
  const mask = (text: string) => text.replaceAll(requestId, "<request-id>");
  return {
    status: response.status,
    headers: Object.fromEntries([...response.headers].map(([name, value]) => [name, mask(value)])),
    body: mask(await response.text()),
  };
}

/** The pipeline's own answer and the proxy's answer to the same request. */
async function bothAnswers(method: string, pathname: string, headers?: Record<string, string>) {
  return {
    pipeline: await snapshot(
      await runAuthzPipeline(request(method, pathname, headers), { enforce: true })
    ),
    proxied: await snapshot(await proxy(request(method, pathname, headers))),
  };
}

for (const [method, pathname] of CLIENT_API_ROUTES) {
  test(`${method} ${pathname} admitted: the version goes out with the route's answer`, async () => {
    process.env.REQUIRE_API_KEY = "false";
    const { pipeline, proxied } = await bothAnswers(method, pathname);

    assert.equal(proxied.headers["x-middleware-next"], "1", "the request still reaches its route");
    assert.deepEqual(proxied, {
      ...pipeline,
      headers: { ...pipeline.headers, [VERSION_HEADER]: APP_CONFIG.version },
    });
  });

  test(`${method} ${pathname} without a key: the 401 is the pipeline's, unchanged`, async () => {
    process.env.REQUIRE_API_KEY = "true";
    const { pipeline, proxied } = await bothAnswers(method, pathname);

    assert.equal(proxied.status, 401);
    assert.equal(proxied.headers[VERSION_HEADER], undefined);
    assert.deepEqual(proxied, pipeline);
  });
}

test("a CORS preflight is the pipeline's, unchanged", async () => {
  process.env.REQUIRE_API_KEY = "false";
  const { pipeline, proxied } = await bothAnswers("OPTIONS", "/v1/chat/completions");

  assert.equal(proxied.status, 204);
  assert.equal(proxied.headers[VERSION_HEADER], undefined);
  assert.deepEqual(proxied, pipeline);
});

test("a body over the limit: the 413 is the pipeline's, unchanged", async () => {
  process.env.REQUIRE_API_KEY = "false";
  const { pipeline, proxied } = await bothAnswers("POST", "/v1/chat/completions", {
    "content-length": String(99 * 1024 * 1024),
  });

  assert.equal(proxied.status, 413);
  assert.equal(proxied.headers[VERSION_HEADER], undefined);
  assert.deepEqual(proxied, pipeline);
});

test("management and public routes do not gain the version header", async () => {
  process.env.REQUIRE_API_KEY = "true";
  const answers: Array<[method: string, pathname: string, routeClass: string]> = [
    ["GET", "/api/settings", "MANAGEMENT"],
    ["GET", "/dashboard", "MANAGEMENT"],
    ["GET", "/api/health/ping", "PUBLIC"],
  ];
  for (const [method, pathname, routeClass] of answers) {
    const response = await proxy(request(method, pathname));
    assert.equal(response.headers.get("x-omniroute-route-class"), routeClass, pathname);
    assert.equal(response.headers.get(VERSION_HEADER), null, pathname);
  }
});
