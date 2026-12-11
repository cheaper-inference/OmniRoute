import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { SignJWT } from "jose";
import { buildErrorBody, sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { CORS_HEADERS } from "@/shared/utils/cors";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-radar-route-gate-"));
const JWT_SECRET = "test-jwt-secret-for-radar-route-gate";
const RADAR_URL = "http://localhost:20128/api/radar/promotions";
const FAILURE_MESSAGE = "Failed to load Radar promotions";
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.JWT_SECRET = JWT_SECRET;
process.env.INITIAL_PASSWORD = "test-bootstrap-password-for-radar-route-gate";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { radarRouteGate, handleRadarRead } = await import("../../src/app/api/radar/routeGate.ts");

test.beforeEach(() => {
  process.env.RADAR_ENABLED = "true";
});

test.after(() => {
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  delete process.env.RADAR_ENABLED;
});

async function authenticatedRequest(): Promise<Request> {
  const token = await new SignJWT({ authenticated: true })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(JWT_SECRET));
  return new Request(RADAR_URL, { headers: { Cookie: `auth_token=${token}` } });
}

function assertCorsHeaders(response: Response): void {
  for (const [name, value] of Object.entries(CORS_HEADERS)) {
    assert.equal(response.headers.get(name), value);
  }
}

async function assertErrorResponse(
  response: Response,
  status: number,
  message: string
): Promise<void> {
  assert.equal(response.status, status);
  const expectedBody = JSON.parse(JSON.stringify(buildErrorBody(status, message)));
  assert.deepEqual(await response.json(), expectedBody);
  assertCorsHeaders(response);
}

test("radarRouteGate returns 404 before checking credentials when Radar is disabled", async (t) => {
  process.env.RADAR_ENABLED = "false";
  const request = new Request(RADAR_URL);
  const getHeader = t.mock.method(request.headers, "get");

  const response = await radarRouteGate(request);

  assert.ok(response);
  await assertErrorResponse(response, 404, "Not found");
  assert.equal(getHeader.mock.callCount(), 0);
});

test("radarRouteGate returns 401 when Radar is enabled and the request has no credentials", async () => {
  const response = await radarRouteGate(new Request(RADAR_URL));

  assert.ok(response);
  await assertErrorResponse(response, 401, "Unauthorized");
});

test("radarRouteGate allows an authenticated request when Radar is enabled", async () => {
  assert.equal(await radarRouteGate(await authenticatedRequest()), null);
});

test("handleRadarRead returns the denial response without loading data", async (t) => {
  const load = t.mock.fn(() => ({ promotions: [] }));
  const response = await handleRadarRead(new Request(RADAR_URL), load, FAILURE_MESSAGE);

  assert.equal(response.status, 401);
  assert.equal(load.mock.callCount(), 0);
});

test("handleRadarRead returns the loaded data with no-store and CORS headers", async () => {
  const data = { promotions: [{ id: "example" }] };
  const response = await handleRadarRead(await authenticatedRequest(), () => data, FAILURE_MESSAGE);

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), data);
  assert.equal(response.headers.get("Cache-Control"), "no-store");
  assertCorsHeaders(response);
});

test("handleRadarRead returns a sanitized 500 response when loading throws", async () => {
  const error = new Error("boom /secret/path");
  const response = await handleRadarRead(
    await authenticatedRequest(),
    () => {
      throw error;
    },
    FAILURE_MESSAGE
  );

  await assertErrorResponse(response, 500, sanitizeErrorMessage(error));
});

test("handleRadarRead uses the failure message when sanitization yields an empty string", async () => {
  const error = "";
  assert.equal(sanitizeErrorMessage(error), "");
  const response = await handleRadarRead(
    await authenticatedRequest(),
    () => {
      throw error;
    },
    FAILURE_MESSAGE
  );

  await assertErrorResponse(response, 500, FAILURE_MESSAGE);
});
