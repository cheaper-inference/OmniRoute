import test from "node:test";
import assert from "node:assert/strict";

import {
  applyCodexClientIdentityHeaders,
  applyCodexClientMetadata,
  resolveCodexFingerprintIdentity,
} from "../../open-sse/config/codexIdentity.ts";

// The client escapes every non-ASCII character of this header as \uXXXX, so the value is ASCII
// and an HTTP client accepts it. Workspace keys are repository paths.
const WORKSPACES = {
  "/work/\u043f\u0440\u043e\u0435\u043a\u0442": { has_changes: true },
  "/\u5de5\u4f5c/\u9879\u76ee": { has_changes: false },
  "/tmp/\u{1F680}": { has_changes: true },
};
const CLIENT_VALUE =
  '{"workspaces":{"/work/\\u043f\\u0440\\u043e\\u0435\\u043a\\u0442":{"has_changes":true},' +
  '"/\\u5de5\\u4f5c/\\u9879\\u76ee":{"has_changes":false},' +
  '"/tmp/\\ud83d\\ude80":{"has_changes":true}},"custom":"kept\\u007f"}';
const ESCAPED_KEYS = [
  "/work/\\u043f\\u0440\\u043e\\u0435\\u043a\\u0442",
  "/\\u5de5\\u4f5c/\\u9879\\u76ee",
  "/tmp/\\ud83d\\ude80",
];

const identity = resolveCodexFingerprintIdentity({
  credentials: {
    accessToken: "synthetic-oauth-token",
    connectionId: "synthetic-connection",
    providerSpecificData: { codexFingerprintMode: "session" },
  },
  clientHeaders: { "session-id": "client-session" },
  body: {},
});

function assertAsciiCarrier(value: string) {
  assert.match(value, /^[\x20-\x7e]*$/, "value must be ASCII only");
  for (const key of ESCAPED_KEYS) assert.ok(value.includes(key), `missing escaped key ${key}`);
  const parsed = JSON.parse(value);
  assert.deepEqual(parsed.workspaces, WORKSPACES);
  assert.equal(parsed.custom, "kept\u007f");
  assert.equal(parsed.installation_id, identity?.installationId);
  assert.doesNotThrow(() => new Headers({ "x-codex-turn-metadata": value }));
  assert.equal(new Headers({ "x-codex-turn-metadata": value }).get("x-codex-turn-metadata"), value);
}

test("merged x-codex-turn-metadata header stays ASCII for non-Latin workspace keys", () => {
  assert.ok(identity);
  const headers: Record<string, string> = { "x-codex-turn-metadata": CLIENT_VALUE };
  applyCodexClientIdentityHeaders(headers, identity);
  assertAsciiCarrier(headers["x-codex-turn-metadata"]);
});

test("merged client_metadata turn metadata stays ASCII for non-Latin workspace keys", () => {
  assert.ok(identity);
  const body: Record<string, unknown> = {
    client_metadata: { "x-codex-turn-metadata": CLIENT_VALUE },
  };
  applyCodexClientMetadata(body, identity);
  const metadata = body.client_metadata as Record<string, string>;
  assertAsciiCarrier(metadata["x-codex-turn-metadata"]);
});
