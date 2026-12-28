// #22573: a Qoder Personal Access Token saved from a remote dashboard (for example one served
// behind a reverse proxy) is refused before the token is checked, because the check runs the
// local qodercli. The add-key modal labelled that refusal "Invalid", which reads as a bad token.
// The validator now marks it `localOnly` with a message that the save is accepted only from a
// local connection, the validate route passes the flag on, and the modal shows a "Local only"
// badge. The access rule is unchanged: a remote caller is still refused and qodercli never
// starts for it, while a local caller still runs the PAT check.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-qoder-local-only-"));
process.env.DATA_DIR = TEST_DIR;
process.env.QODER_CLI_CONFIG_DIR = path.join(TEST_DIR, "qoder-config");
const MARKER = path.join(TEST_DIR, "spawned");
const FAKE_QODER = path.join(TEST_DIR, "qodercli");
fs.writeFileSync(FAKE_QODER, `#!/bin/sh\ntouch "${MARKER}"\necho "[]"\n`, { mode: 0o755 });

const savedBin = process.env.CLI_QODER_BIN;
const savedStampToken = process.env.OMNIROUTE_PEER_STAMP_TOKEN;
process.env.CLI_QODER_BIN = FAKE_QODER;
// Without a stamping server the route reads the caller's locality from the request host.
delete process.env.OMNIROUTE_PEER_STAMP_TOKEN;

const core = await import("../../src/lib/db/core.ts");
const { validateQoderProvider } =
  await import("../../src/lib/providers/validation/specialtyInline.ts");
const validateRoute = await import("../../src/app/api/providers/validate/route.ts");
const { validationBadgeProps, validationResultState } =
  await import("../../src/app/(dashboard)/dashboard/providers/[id]/providerPageHelpers.ts");

const PAT = "pt-test-personal-access-token";
const LOCAL_ONLY_MESSAGE = /only accepted from a local connection/i;

test.after(() => {
  core.resetDbInstance();
  if (savedBin === undefined) delete process.env.CLI_QODER_BIN;
  else process.env.CLI_QODER_BIN = savedBin;
  if (savedStampToken === undefined) delete process.env.OMNIROUTE_PEER_STAMP_TOKEN;
  else process.env.OMNIROUTE_PEER_STAMP_TOKEN = savedStampToken;
  fs.rmSync(TEST_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test.beforeEach(() => fs.rmSync(MARKER, { force: true }));

test("a remote Qoder PAT save is refused as local-only, without running qodercli", async () => {
  const result = await validateQoderProvider({ apiKey: PAT, allowLocalSpawn: false });
  assert.equal(fs.existsSync(MARKER), false, "qodercli must not be executed");
  assert.equal(result.valid, false, "the save stays refused for a remote caller");
  assert.equal(result.localOnly, true);
  assert.match(String(result.error), LOCAL_ONLY_MESSAGE);
});

test("POST /api/providers/validate from a remote host answers localOnly with the message", async () => {
  const request = new Request("https://omniroute.example.com/api/providers/validate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-omniroute-auth-kind": "management_key",
      "x-omniroute-auth-label": "local-cli-token",
    },
    body: JSON.stringify({ provider: "qoder", apiKey: PAT }),
  });

  const response = await validateRoute.POST(request);
  const body = await response.json();

  assert.equal(fs.existsSync(MARKER), false, "qodercli must not be executed");
  assert.equal(body.valid, false);
  assert.equal(body.localOnly, true);
  assert.match(String(body.error), LOCAL_ONLY_MESSAGE);
});

test("the add-key modal shows Local only, not Invalid, for that response", () => {
  const state = validationResultState({ valid: false, localOnly: true, error: "refused" });
  assert.equal(state, "localOnly");
  assert.deepEqual(validationBadgeProps(state), {
    variant: "warning",
    labelKey: "localOnly",
    fallback: "Local only",
  });
});

test("the other validation results keep their badge state", () => {
  assert.equal(validationResultState({ valid: true }), "success");
  assert.equal(validationResultState({ valid: false, unsupported: true }), "unsupported");
  assert.equal(validationResultState({ valid: false, error: "Invalid API key" }), "failed");
});

test("a local caller still runs the qodercli PAT check", async () => {
  const result = await validateQoderProvider({ apiKey: PAT, allowLocalSpawn: true });
  assert.equal(fs.existsSync(MARKER), true, "the local probe runs");
  assert.notEqual(result.localOnly, true);
});
