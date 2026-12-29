// Guard for how the Meta AI validator reads `data:` lines of a streamed body: the equivalence
// table pins which lines yield a frame, and the long-line case pins the time it takes to read one.
import "../_setup/isolateDataDir.ts";
import test, { afterEach } from "node:test";
import assert from "node:assert/strict";

import {
  __setMuseSparkBrowserProbeForTesting,
  validateMuseSparkWebProvider,
} from "../../src/lib/providers/validation/webProvidersB.ts";

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
  __setMuseSparkBrowserProbeForTesting(undefined);
});

const COOKIE = "ecto_1_sess=any-session-value";
const FRAME = '{"errors":[{"message":"rejected"}]}';

async function validateWithBody(body: string) {
  // Only the body reading is under test here; the host's Chromium must not decide the result.
  __setMuseSparkBrowserProbeForTesting(async () => "available");
  globalThis.fetch = async () =>
    new Response(body, { status: 200, headers: { "Content-Type": "text/event-stream" } });
  return validateMuseSparkWebProvider({ apiKey: COOKIE });
}

// A line that yields a frame carrying the error object makes the validation fail; a line that
// yields no frame leaves the (otherwise healthy) response valid.
const READ_TABLE: Array<{ name: string; body: string; frameRead: boolean }> = [
  { name: "plain data line", body: `data: ${FRAME}\n\n`, frameRead: true },
  { name: "no space after the colon", body: `data:${FRAME}\n\n`, frameRead: true },
  { name: "spaces before the field", body: `   data: ${FRAME}\n`, frameRead: true },
  {
    name: "tab and no-break space before the field",
    body: `\t\u00a0data:\t${FRAME}\n`,
    frameRead: true,
  },
  { name: "CRLF line ending", body: `data: ${FRAME}\r\n\r\n`, frameRead: true },
  { name: "frame on a later line", body: `event: next\ndata: ${FRAME}\n`, frameRead: true },
  { name: "trailing spaces after the value", body: `data: ${FRAME}   \n`, frameRead: true },
  { name: "empty value", body: "data:\n", frameRead: false },
  { name: "only spaces after the colon", body: "data:   \n", frameRead: false },
  { name: "different field", body: `event: ${FRAME}\n`, frameRead: false },
  { name: "empty line", body: "\n\n", frameRead: false },
  { name: "field name in a different case", body: `Data: ${FRAME}\n`, frameRead: false },
  { name: "field name with a prefix", body: `xdata: ${FRAME}\n`, frameRead: false },
  {
    name: "bare carriage return at the end of the line",
    body: `data: ${FRAME}\r\r\n`,
    frameRead: false,
  },
  {
    name: "line separator inside the value",
    body: 'data: {"errors":[{"message":"a\u2028b"}]}\n',
    frameRead: false,
  },
];

for (const row of READ_TABLE) {
  test(`data line reading: ${row.name}`, async () => {
    const result = await validateWithBody(row.body);
    assert.equal(result.valid, !row.frameRead);
  });
}

test("data line reading: a long line is read within a short time", async () => {
  const body = `data:${" ".repeat(50_000)}\u2028\n`;
  const startedAt = performance.now();
  const result = await validateWithBody(body);
  const elapsedMs = performance.now() - startedAt;

  assert.equal(result.valid, true);
  assert.ok(elapsedMs < 1000, `reading one long line took ${Math.round(elapsedMs)} ms`);
});
