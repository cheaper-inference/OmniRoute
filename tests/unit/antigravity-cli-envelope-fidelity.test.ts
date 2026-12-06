import test from "node:test";
import assert from "node:assert/strict";

import { antigravityCliUserAgent } from "../../open-sse/services/antigravityHeaders.ts";
import { applyAntigravityClientProfileHeaders } from "../../open-sse/services/antigravityClientProfile.ts";
import { applyFingerprint } from "../../open-sse/config/cliFingerprints.ts";
import { AntigravityExecutor } from "../../open-sse/executors/antigravity.ts";
import {
  clearAntigravityVersionCaches,
  seedAntigravityCliVersionCache,
} from "../../open-sse/services/antigravityVersion.ts";

// The native agy CLI (1.5.18) sends `Accept-Encoding: gzip` and no Accept header on Cloud Code
// content requests; the IDE profile keeps the browser-style values (#21454).
const cliCreds = {
  accessToken: "ag-cli-token",
  projectId: "proj-cli-1",
  providerSpecificData: { clientProfile: "cli" },
};
const ideCreds = { accessToken: "ide-token", providerSpecificData: { clientProfile: "ide" } };

test.afterEach(() => {
  clearAntigravityVersionCaches();
});

test("CLI profile sends Accept-Encoding: gzip and no Accept on the final request headers", () => {
  seedAntigravityCliVersionCache("1.5.18");
  const executor = new AntigravityExecutor();
  const { headers } = applyFingerprint(
    "antigravity",
    { ...executor.buildHeaders(cliCreds, true), Accept: "text/event-stream" },
    { project: "p", requestId: "r", request: {}, model: "m", userAgent: "antigravity" }
  );

  applyAntigravityClientProfileHeaders(headers, cliCreds, { project: "proj-cli-1" });

  assert.equal(headers["Accept-Encoding"], "gzip");
  assert.equal(headers.Accept, undefined);
  assert.equal(headers["x-goog-user-project"], undefined);
});

test("IDE profile keeps its Accept and Accept-Encoding headers", () => {
  const executor = new AntigravityExecutor();
  const headers = executor.buildHeaders(ideCreds, true);

  applyAntigravityClientProfileHeaders(headers, ideCreds, { project: "proj-ide-1" });

  assert.equal(headers["Accept-Encoding"], "gzip, deflate, br");
  assert.equal(headers.Accept, "text/event-stream");
});

test("CLI profile overwrites headers with duplicate case variants", () => {
  seedAntigravityCliVersionCache("1.5.18");
  const headers: Record<string, string> = {
    "User-Agent": "first agent",
    "user-agent": "second agent",
    "Accept-Encoding": "br",
    "accept-encoding": "deflate",
  };

  applyAntigravityClientProfileHeaders(headers, cliCreds, {});

  assert.deepEqual(headers, {
    "User-Agent": antigravityCliUserAgent("1.5.18"),
    "Accept-Encoding": "gzip",
  });
});
