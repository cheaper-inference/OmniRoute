import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { cleanupTempDataDir } from "../_setup/tempDataDir.ts";

const TEST_DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-bad-key-400-"));
process.env.DATA_DIR = TEST_DATA_DIR;
test.after(() => cleanupTempDataDir(TEST_DATA_DIR));

const providersDb = await import("../../src/lib/db/providers.ts");
const { markAccountUnavailable } = await import("../../src/sse/services/auth.ts");

// What the chat handler passes on a failed attempt: the extracted upstream message as the error
// text, and the parsed upstream body next to it.
const geminiError = (message: string, reason?: string) => ({
  error: {
    code: 400,
    message,
    status: "INVALID_ARGUMENT",
    ...(reason
      ? {
          details: [
            {
              "@type": "type.googleapis.com/google.rpc.ErrorInfo",
              reason,
              domain: "googleapis.com",
            },
          ],
        }
      : {}),
  },
});

async function failedAttempt(provider: string, name: string, message: string, body: unknown) {
  const conn = (await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name,
    apiKey: "synthetic-key",
    testStatus: "active",
  })) as { id: string };
  const verdict = await markAccountUnavailable(
    conn.id,
    400,
    message,
    provider,
    "some-model",
    null,
    {
      structuredError: { code: undefined, type: undefined },
      upstreamErrorBody: body,
    }
  );
  const after = await providersDb.getProviderConnectionById(conn.id);
  return { verdict, testStatus: after?.testStatus };
}

test("an expired Gemini key (400) moves on to the next account and parks the connection as expired", async () => {
  const message = "API key expired. Please renew the API key.";
  for (const reason of ["API_KEY_INVALID", "API_KEY_EXPIRED"]) {
    const { verdict, testStatus } = await failedAttempt(
      "gemini",
      `gemini expired ${reason}`,
      message,
      geminiError(message, reason)
    );
    assert.equal(verdict.shouldFallback, true, reason);
    assert.equal(testStatus, "expired", reason);
  }
});

test("a 400 that only mentions a bad key in its text does not park the connection", async () => {
  // A synthetic answer: the wording sits inside the message, as when a request field is echoed back.
  // xAI is not covered here: this path treats every xAI 400 as a request-shape error and never
  // parks the connection for it (src/sse/services/requestShape.ts).
  const geminiMention =
    "Invalid JSON payload received. Unknown name \"API key not valid\" at 'contents[0]': Cannot find field.";
  const gemini = await failedAttempt(
    "gemini",
    "gemini mention",
    geminiMention,
    geminiError(geminiMention)
  );
  assert.notEqual(gemini.testStatus, "expired");
});
