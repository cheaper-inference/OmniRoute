/**
 * "Export prompts and responses": what the export ships, and what the dialog says about it.
 *
 * A payload is redacted when the call is logged, not when it is exported. Credential fields are
 * always hidden. Personal data is masked only while PII_RESPONSE_SANITIZATION is on, and Hard
 * Rule 20 keeps that flag off by default, so the notice cannot promise a clean payload.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import type { LogExportRecord } from "../../src/lib/logExport/types.ts";
import { nativeCoverageArgs } from "../_helpers/nativeCoverageArgs.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-export-notice-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.STORAGE_ENCRYPTION_KEY = "log-export-notice-test-key";
delete process.env.PII_RESPONSE_SANITIZATION;
delete process.env.PII_RESPONSE_SANITIZATION_MODE;

const core = await import("../../src/lib/db/core.ts");
const featureFlags = await import("../../src/lib/db/featureFlags.ts");
const callLogs = await import("../../src/lib/usage/callLogs.ts");
const destinations = await import("../../src/lib/db/logExportDestinations.ts");
const secrets = await import("../../src/lib/logExport/secrets.ts");
const runner = await import("../../src/lib/logExport/runner.ts");
const fixture = await import("./fixtures/logExportTestDestination.ts");

test.after(() => {
  runner.__setLogExportChildOptionsForTest(null);
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function logCall(id: string) {
  await callLogs.saveCallLog({
    id,
    timestamp: new Date().toISOString(),
    method: "POST",
    path: "/v1/chat/completions",
    status: 200,
    model: "openai/gpt-4.1",
    provider: "openai",
    duration: 1,
    requestBody: {
      model: "gpt-4.1",
      access_token: "visible",
      messages: [{ role: "user", content: "Write to jane.doe@example.com" }],
    },
    responseBody: { choices: [{ message: { content: "Wrote to jane.doe@example.com" } }] },
  });
  assert.equal(await callLogs.waitForCallLogSaves(10_000), true, "the call log must be stored");
}

async function exportWithPayloads() {
  fixture.register();
  const output = path.join(TEST_DATA_DIR, "shipped.jsonl");
  const [, coveragePreload] = nativeCoverageArgs();
  runner.__setLogExportChildOptionsForTest({
    modulePath: path.join(import.meta.dirname, "fixtures/logExportTestDestination.ts"),
    coveragePreload,
  });
  const type = fixture.testDestination.id;
  const result = await runner.runDestinationExport(
    destinations.createLogExportDestination({
      name: "fixture",
      type,
      enabled: true,
      batchSize: 10,
      maxRowsPerRun: 10,
      includeBodies: true,
      config: secrets.encryptDestinationConfig(type, { secret: "unused", output }),
    })
  );
  assert.equal(result.success, true, result.error ?? "");

  const batches = fs.readFileSync(output, "utf8").trim().split("\n");
  const records = batches.flatMap((line) => JSON.parse(line) as LogExportRecord[]);
  return (id: string) => {
    const record = records.find((candidate) => candidate.id === id);
    return { request: String(record?.requestBody), response: String(record?.responseBody) };
  };
}

test("an export ships personal data unless PII_RESPONSE_SANITIZATION was on when the call was logged", async () => {
  await logCall("logged-by-default");
  featureFlags.setFeatureFlagOverride("PII_RESPONSE_SANITIZATION", "true");
  await logCall("logged-with-the-flag-on");

  const shipped = await exportWithPayloads();

  // The flag is on by now, but it does not change a call that is already logged.
  const byDefault = shipped("logged-by-default");
  assert.match(byDefault.request, /Write to jane\.doe@example\.com/);
  assert.match(byDefault.response, /Wrote to jane\.doe@example\.com/);

  const flagOn = shipped("logged-with-the-flag-on");
  assert.match(flagOn.request, /Write to \[EMAIL_REDACTED\]/);
  assert.match(flagOn.response, /Wrote to \[EMAIL_REDACTED\]/);

  assert.match(byDefault.request, /"access_token":"\[REDACTED\]"/);
  assert.match(flagOn.request, /"access_token":"\[REDACTED\]"/);
});

test("the notice under the checkbox says so and names the flag", () => {
  const catalog = path.join(import.meta.dirname, "../../src/i18n/messages/en.json");
  const { fieldIncludeBodiesNotice: notice } = JSON.parse(
    fs.readFileSync(catalog, "utf8")
  ).logExport;

  assert.match(notice, /Personal data in prompts and replies ships unmasked/);
  assert.match(notice, /PII_RESPONSE_SANITIZATION, off by default/);
});
