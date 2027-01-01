import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import {
  BASH_SIGNATURE_SNIPPET,
  NODE_SIGNATURE_SNIPPET,
  PYTHON_SIGNATURE_SNIPPET,
} from "../../src/app/(dashboard)/dashboard/webhooks/webhookSignatureSnippets";
import { signedWebhookHeaders } from "../../src/lib/webhooks/transport";

// The dashboard offers these snippets with a copy button, so they are run here as a receiver
// would run them, against the header the sender really writes.
const SECRET = "whsec_test_secret";
const BODY = JSON.stringify({ event: "test", data: { note: 'ação "ok" $HOME\n' } });

function headerFor(body: string): string {
  const payload = { event: "test", timestamp: "2026-01-01T00:00:00.000Z", data: {} };
  return signedWebhookHeaders(payload as Parameters<typeof signedWebhookHeaders>[0], body, SECRET)[
    "X-Webhook-Signature"
  ];
}

const SIGNATURE = headerFor(BODY);
const CASES = [
  { name: "the header OmniRoute sends", signature: SIGNATURE, valid: true },
  { name: "the header of another body", signature: headerFor(`${BODY} `), valid: false },
  { name: "the digest without its prefix", signature: SIGNATURE.slice(7), valid: false },
  { name: "an empty header", signature: "", valid: false },
  { name: "a header that is not ASCII", signature: "sha256=é", valid: false },
];

const dir = mkdtempSync(path.join(tmpdir(), "webhook-snippets-"));
test.after(() => rmSync(dir, { recursive: true, force: true }));
writeFileSync(path.join(dir, "body.json"), BODY);

function run(command: string, args: string[], signature: string): string {
  const result = spawnSync(command, args, {
    cwd: dir,
    encoding: "utf8",
    env: { ...process.env, NODE_OPTIONS: "", SECRET, SIGNATURE: signature },
  });
  assert.equal(result.status, 0, result.stderr || String(result.error));
  return result.stdout.trim();
}

const available = (command: string, args: string[]) => spawnSync(command, args).status === 0;

test("the sender signs with the sha256= prefix the snippets compare", () => {
  assert.match(SIGNATURE, /^sha256=[0-9a-f]{64}$/);
});

test("the Node.js snippet accepts only the header OmniRoute sends", () => {
  writeFileSync(
    path.join(dir, "receiver.mjs"),
    `${NODE_SIGNATURE_SNIPPET}
import { readFileSync } from "node:fs";
const { SECRET, SIGNATURE } = process.env;
console.log(verifySignature(readFileSync("body.json"), SIGNATURE, SECRET) ? "valid" : "invalid");
console.log(verifySignature(readFileSync("body.json"), undefined, SECRET) ? "valid" : "invalid");
`
  );
  for (const { name, signature, valid } of CASES) {
    assert.equal(
      run(process.execPath, ["receiver.mjs"], signature),
      `${valid ? "valid" : "invalid"}\ninvalid`,
      name
    );
  }
});

test("the Python snippet accepts only the header OmniRoute sends", (t) => {
  if (!available("python3", ["--version"])) return t.skip("python3 is not installed");
  writeFileSync(
    path.join(dir, "receiver.py"),
    `${PYTHON_SIGNATURE_SNIPPET}

import os
raw = open("body.json", "rb").read()
print("valid" if verify_signature(raw, os.environ["SIGNATURE"], os.environ["SECRET"]) else "invalid")
print("valid" if verify_signature(raw, None, os.environ["SECRET"]) else "invalid")
`
  );
  for (const { name, signature, valid } of CASES) {
    assert.equal(
      run("python3", ["-I", "receiver.py"], signature),
      `${valid ? "valid" : "invalid"}\ninvalid`,
      name
    );
  }
});

test("the Bash snippet accepts only the header OmniRoute sends", (t) => {
  if (!available("bash", ["-c", "command -v openssl"])) return t.skip("openssl is not installed");
  writeFileSync(path.join(dir, "receiver.sh"), `${BASH_SIGNATURE_SNIPPET}\n`);
  for (const { name, signature, valid } of CASES) {
    assert.equal(run("bash", ["receiver.sh"], signature), valid ? "valid" : "invalid", name);
  }
});
